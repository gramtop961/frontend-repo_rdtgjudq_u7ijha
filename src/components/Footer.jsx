import React from 'react';

const Footer = () => {
  return (
    <footer id="login" className="border-t border-white/10 bg-neutral-950 py-12 text-neutral-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
        <div>
          <h3 className="font-serif text-xl text-white">Parallel</h3>
          <p className="mt-1 text-sm text-neutral-400">A calm community for deep work.</p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="#"
            className="rounded-md bg-white/10 px-4 py-2 font-serif text-white ring-1 ring-white/20 transition hover:bg-white/20"
          >
            Join the newsletter
          </a>
          <a
            href="/login"
            className="rounded-md bg-yellow-400 px-4 py-2 font-serif text-black transition hover:bg-yellow-300"
          >
            Log in to private forum
          </a>
        </div>
      </div>
      <div className="mx-auto mt-8 max-w-6xl px-6 text-xs text-neutral-500">
        © {new Date().getFullYear()} Parallel. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
