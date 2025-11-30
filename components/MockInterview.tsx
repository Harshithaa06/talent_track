import React, { useEffect, useRef, useState } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { Mic, MicOff, PhoneOff, Volume2, Loader2, Sparkles, User, UserCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPcmBlob, decodeAudioData, decodeAudio } from '../services/audioUtils';

// Types for local transcript state
interface TranscriptItem {
  sender: 'user' | 'model';
  text: string;
  isComplete: boolean;
}

export const MockInterview: React.FC = () => {
  const navigate = useNavigate();
  const [isConnected, setIsConnected] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [transcripts, setTranscripts] = useState<TranscriptItem[]>([]);
  const [isThinking, setIsThinking] = useState(false);

  // Audio Context & Processing Refs
  const audioContextRef = useRef<AudioContext | null>(null);
  const inputContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  
  // Playback Refs
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  
  // Session Ref
  const sessionPromiseRef = useRef<Promise<any> | null>(null);
  const aiRef = useRef<GoogleGenAI | null>(null);

  // Transcription State Refs (for accumulation)
  const currentInputTranscription = useRef('');
  const currentOutputTranscription = useRef('');

  useEffect(() => {
    // Initialize AI instance
    const apiKey = process.env.API_KEY || '';
    aiRef.current = new GoogleGenAI({ apiKey });

    // Cleanup on unmount
    return () => {
      disconnectSession();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const disconnectSession = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }
    if (sourceRef.current) {
      sourceRef.current.disconnect();
      sourceRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    if (inputContextRef.current) {
      inputContextRef.current.close();
      inputContextRef.current = null;
    }
    
    // Stop all playing audio
    sourcesRef.current.forEach(source => source.stop());
    sourcesRef.current.clear();
    
    // Close session if possible (method depends on library, here just reset refs)
    // There isn't a direct .close() on the promise wrapper, but cleaning up the context kills the loop.
    sessionPromiseRef.current = null;
    
    setIsConnected(false);
    setIsThinking(false);
  };

  const startSession = async () => {
    setError(null);
    setIsConnected(true); // Optimistic UI
    setTranscripts([]);

    try {
      if (!aiRef.current) throw new Error("AI not initialized");

      // Setup Audio Contexts
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      inputContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      
      const outputNode = audioContextRef.current.createGain();
      outputNode.connect(audioContextRef.current.destination);

      // Get Microphone Stream
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const ai = aiRef.current;
      
      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        callbacks: {
          onopen: () => {
            console.log('Session opened');
            
            // Start processing microphone input
            if (!inputContextRef.current || !streamRef.current) return;
            
            const source = inputContextRef.current.createMediaStreamSource(streamRef.current);
            sourceRef.current = source;
            
            const processor = inputContextRef.current.createScriptProcessor(4096, 1, 1);
            processorRef.current = processor;
            
            processor.onaudioprocess = (e) => {
              // Skip if muted
              if (isMuted) return;

              const inputData = e.inputBuffer.getChannelData(0);
              const pcmBlob = createPcmBlob(inputData);
              
              if (sessionPromiseRef.current) {
                sessionPromiseRef.current.then(session => {
                    session.sendRealtimeInput({ media: pcmBlob });
                });
              }
            };

            source.connect(processor);
            processor.connect(inputContextRef.current.destination);
          },
          onmessage: async (message: LiveServerMessage) => {
            // Handle Audio Output
            const base64Audio = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
            if (base64Audio && audioContextRef.current) {
              setIsThinking(false); // Model is speaking
              const ctx = audioContextRef.current;
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
              
              const audioBuffer = await decodeAudioData(
                decodeAudio(base64Audio),
                ctx,
                24000,
                1
              );
              
              const source = ctx.createBufferSource();
              source.buffer = audioBuffer;
              source.connect(outputNode); // Re-use defined node if needed, or connect directly to dest
              source.connect(ctx.destination);
              
              source.addEventListener('ended', () => {
                sourcesRef.current.delete(source);
              });
              
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += audioBuffer.duration;
              sourcesRef.current.add(source);
            }

            // Handle Transcriptions
            if (message.serverContent?.outputTranscription) {
               const text = message.serverContent.outputTranscription.text;
               currentOutputTranscription.current += text;
               updateTranscript('model', currentOutputTranscription.current, false);
            }
            if (message.serverContent?.inputTranscription) {
               const text = message.serverContent.inputTranscription.text;
               currentInputTranscription.current += text;
               updateTranscript('user', currentInputTranscription.current, false);
            }

            if (message.serverContent?.turnComplete) {
                setIsThinking(false); // Turn done
                if (currentInputTranscription.current) {
                    updateTranscript('user', currentInputTranscription.current, true);
                    currentInputTranscription.current = '';
                    setIsThinking(true); // User finished, model thinking
                }
                if (currentOutputTranscription.current) {
                    updateTranscript('model', currentOutputTranscription.current, true);
                    currentOutputTranscription.current = '';
                }
            }

            // Handle interruptions
            if (message.serverContent?.interrupted) {
                sourcesRef.current.forEach(s => s.stop());
                sourcesRef.current.clear();
                nextStartTimeRef.current = 0;
                setIsThinking(false);
                currentOutputTranscription.current = ''; // Clear stale output
            }
          },
          onclose: () => {
            console.log('Session closed');
            setIsConnected(false);
          },
          onerror: (e) => {
            console.error(e);
            setError("Connection error");
            setIsConnected(false);
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } }
          },
          systemInstruction: `You are an experienced and encouraging Technical Interviewer for a Software Engineer position. 
          Conduct a mock interview. Start by asking me to introduce myself. 
          Keep your responses concise and conversational (under 3 sentences usually).
          Ask one question at a time.
          If I struggle, offer a small hint.
          `,
          inputAudioTranscription: { model: 'gemini-2.5-flash-native-audio-preview-09-2025' },
          outputAudioTranscription: { model: 'gemini-2.5-flash-native-audio-preview-09-2025' },
        }
      });

      sessionPromiseRef.current = sessionPromise;

    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to start interview");
      setIsConnected(false);
    }
  };

  const updateTranscript = (sender: 'user' | 'model', text: string, isComplete: boolean) => {
    setTranscripts(prev => {
        const last = prev[prev.length - 1];
        if (last && last.sender === sender && !last.isComplete) {
            // Update existing pending message
            const newPrev = [...prev];
            newPrev[prev.length - 1] = { sender, text, isComplete };
            return newPrev;
        } else {
            // New message
            return [...prev, { sender, text, isComplete }];
        }
    });
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <div className="h-full flex flex-col bg-slate-900 text-white relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0">
         <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[100px]"></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[100px]"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 p-6 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500 flex items-center justify-center">
                <Sparkles className="text-white" size={20} />
            </div>
            <div>
                <h1 className="text-xl font-bold">Mock Interview Session</h1>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                    <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-emerald-400 animate-pulse' : 'bg-gray-600'}`}></span>
                    {isConnected ? 'Live Connection' : 'Disconnected'}
                </div>
            </div>
        </div>
        <button onClick={() => navigate('/dashboard')} className="text-gray-400 hover:text-white transition-colors">
            Exit Session
        </button>
      </header>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex gap-6 p-6 overflow-hidden">
        {/* Visualizer Area (Center) */}
        <div className="flex-1 flex flex-col items-center justify-center relative">
            {!isConnected ? (
                <div className="text-center space-y-6">
                    <div className="w-32 h-32 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/10">
                        <UserCheck size={48} className="text-indigo-400" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold mb-2">Ready to practice?</h2>
                        <p className="text-gray-400 max-w-md mx-auto">Get real-time feedback on your answers. Ensure you are in a quiet environment.</p>
                    </div>
                    {error && <p className="text-rose-400 bg-rose-500/10 px-4 py-2 rounded-lg">{error}</p>}
                    <button 
                        onClick={startSession}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg shadow-indigo-500/25 transition-all transform hover:scale-105"
                    >
                        Start Interview
                    </button>
                </div>
            ) : (
                <div className="relative w-full max-w-2xl aspect-video bg-black/20 rounded-3xl border border-white/10 flex items-center justify-center overflow-hidden">
                    {/* Abstract Voice Visualizer */}
                    <div className="flex items-center gap-2 h-32">
                        {[...Array(8)].map((_, i) => (
                             <div 
                                key={i}
                                className={`w-4 bg-gradient-to-t from-indigo-500 to-purple-500 rounded-full transition-all duration-150 ${isThinking ? 'animate-pulse h-12' : 'animate-bounce'}`}
                                style={{ 
                                    height: isThinking ? '3rem' : `${Math.random() * 6 + 2}rem`,
                                    animationDelay: `${i * 0.1}s` 
                                }}
                             ></div>
                        ))}
                    </div>
                    {isThinking && <p className="absolute bottom-8 text-sm text-indigo-300 font-medium animate-pulse">Interviewer is listening...</p>}
                </div>
            )}
        </div>

        {/* Live Transcript (Right Sidebar) */}
        {isConnected && (
            <div className="w-96 bg-black/20 rounded-2xl border border-white/10 flex flex-col overflow-hidden backdrop-blur-sm">
                <div className="p-4 border-b border-white/5 font-semibold text-sm text-gray-300 flex items-center gap-2">
                    <Volume2 size={16} />
                    Live Transcript
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
                    {transcripts.length === 0 && (
                        <p className="text-gray-500 text-sm text-center italic mt-10">Conversation will appear here...</p>
                    )}
                    {transcripts.map((t, i) => (
                        <div key={i} className={`flex gap-3 ${t.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${t.sender === 'user' ? 'bg-gray-700' : 'bg-indigo-600'}`}>
                                {t.sender === 'user' ? <User size={14} /> : <Sparkles size={14} />}
                            </div>
                            <div className={`p-3 rounded-2xl text-sm ${
                                t.sender === 'user' 
                                ? 'bg-gray-800 text-gray-200 rounded-tr-none' 
                                : 'bg-indigo-600/20 text-indigo-100 border border-indigo-500/30 rounded-tl-none'
                            }`}>
                                {t.text}
                                {!t.isComplete && <span className="inline-block w-1 h-3 ml-1 bg-current animate-pulse"/>}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )}
      </div>

      {/* Controls Footer */}
      {isConnected && (
          <div className="relative z-20 p-6 flex justify-center gap-4 border-t border-white/10 bg-black/20 backdrop-blur-md">
            <button 
                onClick={toggleMute}
                className={`p-4 rounded-full transition-all ${isMuted ? 'bg-rose-500 hover:bg-rose-600 text-white' : 'bg-gray-700 hover:bg-gray-600 text-white'}`}
            >
                {isMuted ? <MicOff size={24} /> : <Mic size={24} />}
            </button>
            <button 
                onClick={disconnectSession}
                className="px-8 py-3 bg-red-500/20 hover:bg-red-500/30 text-red-200 border border-red-500/50 rounded-full font-medium flex items-center gap-2 transition-all"
            >
                <PhoneOff size={20} />
                End Session
            </button>
          </div>
      )}
    </div>
  );
};