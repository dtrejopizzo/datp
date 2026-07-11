export default function Home() {
  return (
    <main className="flex min-h-screen max-h-screen">
      <div className="flex-1 p-10 space-y-7 text-base leading-7 overflow-hidden">
        <h1 className="text-xl font-semibold">David Alejandro Trejo Pizzo</h1>

        <p>
          I am David. Electronic engineer, mathematician in training, and researcher
          with a deep passion for physics, mathematics, and the frontier where
          science meets engineering. I think in equations and build in code.
        </p>

        <p>
          I spent years studying how matter behaves at the nanoscale — memristors,
          resistive memories, neuromorphic hardware — and that work eventually led
          me to AI systems, energy infrastructure, and the question of how silicon
          can learn. I co-author papers, file patents, and teach. I also read
          voraciously: scientific literature, speculative fiction, and anything that
          sits at the edge of what we think we understand.
        </p>

        <p>
          This site is a public notebook. Above are four sections: ventures,
          academic work, notes, and other things that do not fit neatly elsewhere.
          It is meant to work like a logbook, not a showcase.
        </p>

        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          Buenos Aires, Argentina &mdash; dtrejopizzo at gmail dot com &mdash;{" "}
          <a
            href="https://www.linkedin.com/in/dtrejopizzo/"
            className="underline decoration-neutral-300 underline-offset-4 hover:decoration-black dark:decoration-neutral-700 dark:hover:decoration-white"
          >
            LinkedIn
          </a>
        </p>
      </div>

      <div className="flex-1 flex items-start justify-center p-4 overflow-hidden">
        <img
          src="/ceros-riemann.png"
          alt="Non-trivial zeros of the Riemann zeta function"
          className="max-h-[70%] max-w-[70%] object-contain"
        />
      </div>
    </main>
  );
}
