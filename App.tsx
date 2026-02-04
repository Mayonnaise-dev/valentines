import React, { useState, useEffect } from 'react';
import { Bunny } from './components/Bunny';
import { RunawayButton } from './components/RunawayButton';
import { Confetti } from './components/Confetti';
import { BunnyProps } from './types';

const App: React.FC = () => {
  const [isValentine, setIsValentine] = useState(false);
  const [wrongAnswers, setWrongAnswers] = useState(0);
  const [bunnies, setBunnies] = useState<BunnyProps[]>([]);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Generate random bunnies for celebration
  useEffect(() => {
    if (isValentine) {
      const newBunnies: BunnyProps[] = Array.from({ length: 50 }).map((_, i) => ({
        delay: Math.random() * 2,
        scale: 0.5 + Math.random() * 1.5,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationType: Math.random() > 0.6 ? 'spin' : Math.random() > 0.3 ? 'bounce' : 'wiggle'
      }));
      setBunnies(newBunnies);
    }
  }, [isValentine]);

  const handleWrongAnswer = () => {
    setWrongAnswers(prev => prev + 1);
    const messages = [
        "Wrong answer!",
        "Try again, Doodles!",
        "Are you sure?",
        "Missed me!",
        "Not an option!",
        "Oops!",
        "Nice try!"
    ];
    setToastMsg(messages[Math.floor(Math.random() * messages.length)]);
    
    // Clear toast after 1.5s
    setTimeout(() => setToastMsg(null), 1500);
  };

  if (isValentine) {
    return (
      <div className="relative w-screen h-screen overflow-hidden bg-gradient-to-br from-pastel-pink to-pastel-yellow flex items-center justify-center">
        {/* Confetti Overlay */}
        <Confetti />
        
        {/* Background Chaos Bunnies */}
        {bunnies.map((bunny, i) => (
          <div
            key={i}
            className={`absolute pointer-events-none 
              ${bunny.animationType === 'spin' ? 'animate-spin-slow' : ''}
              ${bunny.animationType === 'bounce' ? 'animate-bounce-wild' : ''}
              ${bunny.animationType === 'wiggle' ? 'animate-wiggle' : ''}
            `}
            style={{
              left: bunny.left,
              top: bunny.top,
              width: `${bunny.scale * 100}px`,
              height: `${bunny.scale * 100}px`,
              animationDelay: `${bunny.delay}s`,
              opacity: 0.7
            }}
          >
            <Bunny />
          </div>
        ))}

        <div className="z-10 text-center p-8 bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border-4 border-white animate-bounce">
          <h1 className="text-6xl md:text-8xl font-black text-pink-500 mb-6 drop-shadow-sm font-lego">
            YAY!!!!
          </h1>
          <p className="text-2xl md:text-3xl text-pink-400 font-bold font-lego">
            I knew you'd say yes, Doodles! ❤️
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Bunny className="w-24 h-24 animate-bounce" color="#FF69B4" />
            <Bunny className="w-24 h-24 animate-pulse" color="#FF69B4" />
            <Bunny className="w-24 h-24 animate-bounce" color="#FF69B4" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-screen h-screen flex flex-col items-center justify-center bg-pastel-yellow p-4 overflow-hidden">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-10 left-10 w-32 h-32 opacity-20 rotate-12">
        <Bunny color="#FFB7B2" />
      </div>
      <div className="absolute bottom-10 right-10 w-48 h-48 opacity-20 -rotate-12">
        <Bunny color="#FFB7B2" />
      </div>
      <div className="absolute top-1/2 left-10 w-24 h-24 opacity-10 animate-bounce">
        <Bunny color="#C1E1C1" />
      </div>

      {/* Main Card */}
      <div className="relative z-10 bg-white p-8 md:p-12 rounded-[3rem] shadow-[0_20px_60px_-15px_rgba(255,183,178,0.5)] text-center max-w-2xl w-full border-8 border-pastel-pink">
        
        <div className="w-32 h-32 mx-auto mb-6 animate-wiggle">
           <Bunny color="#FFB7B2" />
        </div>

        <h1 className="text-4xl md:text-6xl font-black text-pink-400 mb-12 leading-tight font-lego tracking-wide">
          Will you be my valentine, <br/>
          <span className="text-pink-500 text-5xl md:text-7xl">Doodles?</span>
        </h1>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 min-h-[100px]">
            {/* Yes Button */}
            <button
                onClick={() => setIsValentine(true)}
                className="bg-pastel-green text-green-700 border-4 border-green-200 px-10 py-4 rounded-full text-2xl font-bold shadow-lg hover:scale-110 hover:bg-green-200 transition-all duration-300 font-lego"
            >
                YES! 🐰
            </button>

            {/* No Button */}
            <div className="relative w-32 h-16">
                 <RunawayButton onCatch={handleWrongAnswer}>
                    NO
                 </RunawayButton>
            </div>
        </div>
      </div>

      {/* Toast Notification for clicking No */}
      {toastMsg && (
          <div className="fixed top-20 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-6 py-3 rounded-full font-bold shadow-xl animate-bounce z-50">
              {toastMsg} 🐰
          </div>
      )}

      <div className="absolute bottom-4 text-pink-300 text-sm font-bold opacity-50 font-lego">
         made with love & bunnies
      </div>
    </div>
  );
};

export default App;