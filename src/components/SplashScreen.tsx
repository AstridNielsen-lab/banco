import React, { useEffect, useState } from 'react';

interface SplashScreenProps {
  onFinish: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(onFinish, 1000); // Wait for fade out animation
    }, 3000); // Show splash for 3 seconds

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 transition-opacity duration-1000 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="text-center text-white space-y-8 animate-pulse">
        {/* Game Title */}
        <div className="space-y-4 mb-12">
          <h1 className="text-8xl font-bold bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 bg-clip-text text-transparent drop-shadow-2xl">
            BANCO
          </h1>
          <p className="text-2xl font-semibold text-gray-200 drop-shadow-lg">
            O Jogo de Tabuleiro Clássico
          </p>
        </div>

        {/* Developer Info */}
        <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-8 mx-4 border border-purple-500/30">
          <div className="space-y-4">
            <div className="text-lg font-medium">
              <span className="text-purple-300">Desenvolvido por:</span>
            </div>
            
            <div className="text-2xl font-bold text-yellow-400">
              Julio Campos Machado
            </div>
            
            <div className="space-y-2 text-gray-300">
              <div className="flex items-center justify-center space-x-2">
                <span className="text-blue-400 font-semibold">Like Look Solutions</span>
              </div>
              
              <div className="text-sm">
                <a 
                  href="https://likelook.wixsite.com/solutions" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:text-cyan-300 underline transition-colors"
                >
                  likelook.wixsite.com/solutions
                </a>
              </div>
              
              <div className="text-sm text-gray-400">
                📱 (11) 97060-3441
              </div>
            </div>
          </div>
        </div>

        {/* Loading indicator */}
        <div className="mt-8">
          <div className="flex justify-center space-x-2">
            <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce"></div>
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-3 h-3 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
          <p className="text-sm text-gray-400 mt-4">Carregando...</p>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-purple-500/20 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-blue-500/20 rounded-full blur-xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-20 w-16 h-16 bg-pink-500/20 rounded-full blur-xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-20 right-20 w-24 h-24 bg-yellow-500/20 rounded-full blur-xl animate-pulse" style={{ animationDelay: '0.5s' }}></div>
    </div>
  );
};

export default SplashScreen;
