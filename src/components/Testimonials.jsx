import React from 'react';

const testimonials = [
  {
    quote:
      'Since joining, my mornings are sacred. I finish one meaningful thing before noon and feel calmer the rest of the day.',
    author: 'Amina — product designer'
  },
  {
    quote:
      'The check-ins keep me honest. Fewer apps, fewer tabs, more flow. I shipped my book draft in six weeks.',
    author: 'Luca — writer'
  },
  {
    quote:
      'It feels like a library: quiet, focused, respectful. I finally enjoy working without the background noise.',
    author: 'Priya — researcher'
  }
];

const Testimonials = () => {
  return (
    <section className="bg-neutral-950 py-20 text-neutral-100">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="font-serif text-3xl sm:text-4xl">What members say</h2>
        <p className="mt-3 max-w-2xl font-serif text-neutral-300">
          Quiet praise from people who value depth over noise.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure
              key={i}
              className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-white/5 p-6"
            >
              <blockquote className="font-serif text-lg text-white/90">“{t.quote}”</blockquote>
              <figcaption className="mt-4 text-sm text-neutral-400">{t.author}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
