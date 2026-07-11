export default function Academic() {
  return (
    <main className="space-y-10 text-base leading-7">
      <h1 className="text-xl font-semibold">Academic</h1>

      <p>
        My academic work spans AI, semiconductor physics, autonomous robotics, and
        nanoelectronics. I have co-authored over several peer-reviewed papers, hold
        multiple patents, and have been recognized as an MIT Technology Review
        Innovator Under 35 for Latin America. I share my research publicly through
        arXiv papers and open-source projects on GitHub. I also serve as an IEEE
        Standards drafter and ethics committee member for the advancement of AI.
      </p>

      <div className="grid grid-cols-2 gap-x-8 relative">
        <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-neutral-300 dark:bg-neutral-700" />

        <div className="space-y-12">
          <section className="space-y-4">
            <h2 className="text-base font-semibold">Courses I teach</h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <a href="/academico/electronica" className="underline decoration-neutral-300 underline-offset-4 hover:decoration-black dark:decoration-neutral-700 dark:hover:decoration-white">
                  Electronics (Semiconductor Physics)
                </a>
              </li>
              <li>
                <a href="/academico/nanoelectronica" className="underline decoration-neutral-300 underline-offset-4 hover:decoration-black dark:decoration-neutral-700 dark:hover:decoration-white">
                  Nanoelectronics
                </a>
              </li>
              <li>
                <a href="/academico/robotica" className="underline decoration-neutral-300 underline-offset-4 hover:decoration-black dark:decoration-neutral-700 dark:hover:decoration-white">
                  Autonomous Mobile Robotics
                </a>
              </li>
              <li>
                <a href="/academico/automatizacion" className="underline decoration-neutral-300 underline-offset-4 hover:decoration-black dark:decoration-neutral-700 dark:hover:decoration-white">
                  Automation and Advanced Programming
                </a>
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-base font-semibold">Selected publications</h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <a target="_blank" rel="noopener noreferrer" href="https://arxiv.org/abs/2603.07947" className="underline decoration-neutral-300 underline-offset-4 hover:decoration-black dark:decoration-neutral-700 dark:hover:decoration-white">
                  Lattice: A Post-Quantum Settlement Layer
                </a>
              </li>
              <li>
                <a target="_blank" rel="noopener noreferrer" href="https://arxiv.org/abs/2602.05269" className="underline decoration-neutral-300 underline-offset-4 hover:decoration-black dark:decoration-neutral-700 dark:hover:decoration-white">
                  Hybrid Gated Flow (HGF): Stabilizing 1.58-bit LLMs via Selective Low-Rank Correction
                </a>
              </li>
              <li>
                <a target="_blank" rel="noopener noreferrer" href="https://arxiv.org/abs/1705.03008" className="underline decoration-neutral-300 underline-offset-4 hover:decoration-black dark:decoration-neutral-700 dark:hover:decoration-white">
                  Resistive Communications based on Neuristors &mdash; IEEE Nanotechnology, 2017
                </a>
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-base font-semibold">Awards</h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>MIT Technology Review &mdash; Innovator Under 35 LATAM (2019)</li>
              <li>Honorary Mention for Scientific Merit &mdash; Senate of the Argentine Nation (2019)</li>
              <li>Banco Santander Rio Research Stimulus Award (2013)</li>
            </ul>
          </section>
        </div>

        <div className="space-y-12">
          <section className="space-y-4">
            <h2 className="text-base font-semibold">Research and Study projects</h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <a href="https://github.com/dtrejopizzo/riemann" target="_blank" rel="noopener noreferrer" className="underline decoration-neutral-300 underline-offset-4 hover:decoration-black dark:decoration-neutral-700 dark:hover:decoration-white">
                  Riemann Hypothesis Research
                </a>
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-base font-semibold">Education</h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>M.Sc. in Economics &mdash; Universidad del CEMA (UCEMA), GPA 3.9</li>
              <li>B.Sc. in Mathematics &mdash; UCAECE (in progress), GPA 3.9</li>
              <li>B.Sc. in Electronic Engineering &mdash; Universidad de Palermo, GPA 3.8</li>
              <li>Executive Program in M&amp;A &mdash; Stanford University, 2023</li>
              <li>Hardware Architecture for Deep Learning &mdash; MIT, 2017</li>
              <li>Specialization in Venture Capital &mdash; UC Berkeley, 2021&ndash;2022</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-base font-semibold">Talks</h2>
          </section>
        </div>
      </div>
    </main>
  );
}
