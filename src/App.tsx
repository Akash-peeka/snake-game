import React from 'react';
import { Cpu, HardDrive, Wifi, AlertTriangle } from 'lucide-react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden">
      <div className="bg-noise" />
      
      <header className="mb-8 text-center z-10 tear">
        <h1 className="text-4xl md:text-6xl font-pixel tracking-tighter mb-2 glitch-text" data-text="SYS.ERR//0x99">
          SYS.ERR//0x99
        </h1>
        <p className="text-cyan tracking-widest text-sm md:text-base uppercase bg-magenta text-dark px-2 inline-block font-bold mt-2">
          UNAUTHORIZED ACCESS DETECTED
        </p>
      </header>

      <main className="w-full max-w-5xl flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8 lg:gap-16 z-10">
        <div className="flex-1 w-full flex justify-center tear" style={{ animationDelay: '1s' }}>
          <SnakeGame />
        </div>

        <div className="w-full lg:w-96 flex flex-col gap-6 shrink-0 mt-4 lg:mt-16">
          <div className="bg-dark p-4 border-glitch-alt">
            <h3 className="text-magenta text-sm font-pixel tracking-widest mb-4 flex items-center gap-2 border-b border-magenta pb-2">
              <AlertTriangle className="w-4 h-4 animate-pulse" />
              DIAGNOSTICS // OVERRIDE
            </h3>
            <div className="space-y-3 text-sm text-gray-300 font-sys mt-4">
              <div className="flex justify-between items-center p-2 border border-cyan/30 bg-cyan/5">
                <span className="flex items-center gap-2"><Cpu className="w-4 h-4 text-cyan" /> CORE</span> 
                <span className="text-cyan font-bold tracking-widest animate-pulse">UNSTABLE</span>
              </div>
              <div className="flex justify-between items-center p-2 border border-magenta/30 bg-magenta/5">
                <span className="flex items-center gap-2"><HardDrive className="w-4 h-4 text-magenta" /> MEM</span> 
                <span className="text-magenta font-bold tracking-widest">CORRUPTED</span>
              </div>
              <div className="flex justify-between items-center p-2 border border-cyan/30 bg-cyan/5">
                <span className="flex items-center gap-2"><Wifi className="w-4 h-4 text-cyan" /> UPLINK</span> 
                <span className="text-cyan font-bold tracking-widest line-through">SEVERED</span>
              </div>
            </div>
          </div>
          
          <div className="tear" style={{ animationDelay: '2.5s' }}>
            <MusicPlayer />
          </div>
          
          <div className="text-center text-xs text-gray-500 mt-4 font-sys uppercase">
            <p>AUDIO_NODE: SOUNDHELIX_AI</p>
            <p>SEQ_ID: 88392 // AWAITING INPUT</p>
          </div>
        </div>
      </main>
    </div>
  );
}
