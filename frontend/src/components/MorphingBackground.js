import React from 'react';

const MorphingBackground = ({ className = "" }) => {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Animated gradient blobs */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-20 blur-3xl animate-blob"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full opacity-20 blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-gradient-to-r from-green-400 to-blue-500 rounded-full opacity-20 blur-3xl animate-blob animation-delay-4000"></div>
      </div>
      
      {/* Floating geometric shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-4 h-4 bg-blue-500 rotate-45 animate-float opacity-30"></div>
        <div className="absolute top-40 right-32 w-6 h-6 bg-purple-500 rounded-full animate-float-delayed opacity-40"></div>
        <div className="absolute bottom-32 left-1/3 w-3 h-3 bg-green-500 animate-float opacity-25"></div>
        <div className="absolute top-1/3 right-1/4 w-5 h-5 bg-yellow-500 rotate-12 animate-float-delayed opacity-35"></div>
        <div className="absolute bottom-1/4 right-20 w-4 h-4 bg-pink-500 rounded-full animate-float opacity-30"></div>
      </div>

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(99, 102, 241, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99, 102, 241, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      ></div>
    </div>
  );
};

export default MorphingBackground;