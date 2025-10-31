import React from 'react';

const principles = [
  {
    title: 'Single-tasking over multitasking',
    desc: 'Protect long, uninterrupted blocks of time. Batch shallow work and notifications outside of focus windows.'
  },
  {
    title: 'Deliberate schedules',
    desc: 'Plan your day with intention. Define start/stop times and choose one important task to finish each day.'
  },
  {
    title: 'Minimal digital surfaces',
    desc: 'Reduce inputs. Curate your tools. Remove feeds that do not align with your goals.'
  },
  {
    title: 'Community accountability',
    desc: 'Build with others who value calm. Share check-ins and celebrate progress without the noise.'
  }
];

const Principles = () => {
  return (
    <section id="principles" className="relative bg-neutral-950 text-neutral-100">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="font-serif text-3xl sm:text-4xl">Principles of Parallel</h2>
        <p className="mt-3 max-w-2xl font-serif text-neutral-300">
          A few simple rules help us keep attention sacred and progress steady.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {principles.map((p) => (
            <div
              key={p.title}
              className="rounded-xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/10"
            >
              <h3 className="font-serif text-xl text-white">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-300">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Principles;
