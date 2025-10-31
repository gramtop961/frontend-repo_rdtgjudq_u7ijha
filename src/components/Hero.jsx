import React from 'react';
import Spline from '@splinetool/react-spline';

const Hero = () => {
  return (
    <section className="relative h-[90vh] w-full overflow-hidden bg-black text-white">
      {/* Spline Background */}
      <div className="absolute inset-0">
        <Spline
          scene="https://prod.spline.design/qMOKV671Z1CM9yS7/scene.splinecode"
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      {/* Subtle top gradient to improve text contrast (does not block interaction) */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-black/80" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-6 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 ring-1 ring-white/10">
          <span className="h-2 w-2 rounded-full bg-yellow-400" />
          <span className="text-xs tracking-wide text-white/80">Deep work, together</span>
        </div>
        <h1 className="font-serif text-5xl leading-tight tracking-tight sm:text-6xl">
          Parallel
        </h1>
        <p className="mt-4 max-w-2xl text-balance font-serif text-lg text-white/80 sm:text-xl">
          A calm community for people practicing deep work and digital minimalism.
          Learn to focus, build meaningful routines, and protect your attention.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#principles"
            className="rounded-md bg-yellow-400 px-5 py-3 font-serif text-black transition hover:bg-yellow-300"
          >
            Explore principles
          </a>
          <a
            href="#login"
            className="rounded-md bg-white/10 px-5 py-3 font-serif text-white ring-1 ring-white/20 transition hover:bg-white/20"
          >
            Optional login
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
