const ventures = [
  {
    name: "Carbo Energy",
    href: "https://carbo.energy",
    period: "2024 – 2025",
    description:
      "AI-driven grid-scale energy storage. I led corporate strategy, R&D, and fundraising for a deep-tech infrastructure firm focused on long-duration storage solutions. We developed ML optimization models for non-aqueous redox flow battery chemistries and achieved an independently validated active material cost of $126/kWh. Secured enterprise pilots with YPF, DHL, and Total Energies. Submitted a commercial bid for Argentina's national AlmaSADI grid tender (10 MW / 120 MWh).",
  },
  {
    name: "Bootcamp Argentina NGO",
    href: "https://bootcamp.ar",
    period: "2023 – present",
    description:
      "Gamified educational platform teaching entrepreneurship, MVP creation, and enterprise sales to high school students. Started as a way to give back to Pico Truncado, Santa Cruz—the city where I grew up—this project has scaled to 247 students nationwide within the first months of operation, and I hope to see it become a national movement. Today the barrier is no longer economic: any kid with access to AI becomes a builder. The limit is creativity, and that is extraordinary.",
  },
  {
    name: "NyVind",
    href: undefined,
    period: "2022 – 2024",
    description:
      "Neuromorphic hardware startup based in San Francisco. I founded it, led all R&D, and managed the IP strategy for a 256-neuron memristor-based AI processor. Filed 6 patents covering resistive memory architectures and analog AI accelerators. Negotiated the sale of the full IP portfolio to a strategic investor.",
  },
  {
    name: "OpenCoresAI",
    href: "https://opencores.ai",
    period: "2021 – present",
    description:
      "Founding member and Executive AI Lead. We build an AI-native execution engine for silicon design and highly efficient large language models (1.58-bit quantization). I oversee the architectural roadmap for the Hybrid Gated Flow (HGF) architecture, balancing algorithmic research with commercial viability and hardware-software co-design.",
  },
  {
    name: "Nydro Energy",
    href: undefined,
    period: "2017 – 2020",
    description:
      "Physical observability platform for power grids. I expanded from Argentina to Saudi Arabia and the UAE, acting as a utility-scale developer across MENA (AB Power, DEWA) and LATAM (Ecopetrol). Built Nydro OS: an enterprise platform combining a pre-built utility ontology — a typed graph mapping every asset, sensor, EV charger, and battery — with an AI-native agent layer capable of complaint triage, regulatory drafting, and operator copilot functions in Spanish and English. Acquired by a strategic investor in 2021.",
  },
];

function VentureCard({ venture }: { venture: (typeof ventures)[number] }) {
  return (
    <div className="space-y-2">
      <h2 className="text-base font-semibold">
        {venture.href ? (
          <a
            href={venture.href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-neutral-300 underline-offset-4 hover:decoration-black dark:decoration-neutral-700 dark:hover:decoration-white"
          >
            {venture.name}
          </a>
        ) : (
          venture.name
        )}
      </h2>
      <p className="text-sm font-normal text-neutral-500 dark:text-neutral-400">
        {venture.period}
      </p>
      <p>{venture.description}</p>
    </div>
  );
}

export default function Ventures() {
  return (
    <main className="space-y-10 text-base leading-7">
      <h1 className="text-xl font-semibold">Ventures</h1>

      <p>
        Over the past decade I have founded three companies and been part of
        two acquisitions, moving between energy infrastructure, deep hardware,
        and applied AI as each problem demanded. It started with Nydro Energy,
        building physical observability for power grids across Argentina, the
        Gulf, and Latin America, and led to NyVind, a neuromorphic hardware
        startup whose IP portfolio I eventually sold to a strategic investor.
        In parallel I helped found OpenCoresAI, pushing efficient silicon and
        language model architectures, co-founded Bootcamp Argentina to teach
        entrepreneurship to high schoolers nationwide, and most recently led
        strategy and R&amp;D at Carbo Energy on grid-scale battery storage. Each
        venture built on the last — the timeline below traces how one problem
        kept leading to the next.
      </p>

      <div className="relative space-y-10 pl-8">
        <div className="absolute left-0 top-1.5 bottom-1.5 w-px bg-neutral-300 dark:bg-neutral-700" />

        {ventures.map((venture) => (
          <div key={venture.name} className="relative">
            <span className="absolute -left-8 top-1.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-neutral-900 dark:bg-neutral-100" />
            <VentureCard venture={venture} />
          </div>
        ))}
      </div>
    </main>
  );
}
