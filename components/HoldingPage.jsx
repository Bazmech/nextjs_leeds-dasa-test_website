'use client';

import { Fish } from 'lucide-react';

export default function HoldingPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-river-900 via-river-800 to-river-950 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] bg-sunset-500/20 rounded-full blur-3xl animate-orb-pulse" />
        <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-river-400/20 rounded-full blur-3xl animate-orb-pulse-reverse" />
        <div className="absolute inset-0 bg-water-pattern opacity-10" />
      </div>

      {/* Content */}
      <div className="container-custom relative z-10 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <Fish className="w-24 h-24 text-sunset-400 mx-auto" aria-hidden="true" />
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sunset-300 to-sunset-500">
              Leeds DASA
            </span>
          </h1>

          <p className="text-xl sm:text-2xl text-river-100 mb-4">
            We'll be back soon
          </p>

          <p className="text-lg text-river-200 max-w-md mx-auto">
            Our website is currently under maintenance. 
            Please check back later.
          </p>
        </div>
      </div>
    </div>
  );
}
