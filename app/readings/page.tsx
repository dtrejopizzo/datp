interface ReadingEntry {
  week: string;
  title: string;
  author: string;
  read: boolean;
  pages?: number;
  hours?: number;
  rating?: number;
  notes?: string;
}

interface ReadingYear {
  year: number;
  entries: ReadingEntry[];
}

// Add new entries here as the year progresses. Fill in pages, hours, rating,
// and notes once a book is finished — this page has no in-browser editing.
const readingYears: ReadingYear[] = [
  {
    year: 2026,
    entries: [
      {
        week: "Week of Jan 5",
        title: "1984",
        author: "George Orwell",
        read: true,
        pages: 328,
      },
      {
        week: "Week of Jan 12",
        title: "Fooled by Randomness",
        author: "Nassim Nicholas Taleb",
        read: true,
        pages: 368,
      },
    ],
  },
];

function readingSpeed(pages?: number, hours?: number) {
  if (!pages || !hours) return null;
  return (pages / hours).toFixed(1);
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="text-neutral-900 dark:text-neutral-100">
      {"★".repeat(rating)}
      <span className="text-neutral-300 dark:text-neutral-700">
        {"★".repeat(5 - rating)}
      </span>
    </span>
  );
}

function EntryRow({ entry }: { entry: ReadingEntry }) {
  const speed = readingSpeed(entry.pages, entry.hours);

  return (
    <li className="space-y-1.5">
      <p>
        <span className="text-neutral-500 dark:text-neutral-400">
          {entry.week} &ndash;
        </span>{" "}
        <span className="font-semibold">{entry.title}</span> by {entry.author}
        {!entry.read && (
          <span className="text-neutral-500 dark:text-neutral-400"> (pending)</span>
        )}
      </p>

      {entry.read && (
        <div className="pl-4 text-sm text-neutral-600 dark:text-neutral-400 space-y-1">
          <p className="flex flex-wrap gap-x-4">
            {entry.pages !== undefined && <span>{entry.pages} pages</span>}
            {entry.hours !== undefined && <span>{entry.hours}h</span>}
            {speed && <span>{speed} pages/h</span>}
            {entry.rating !== undefined && <Stars rating={entry.rating} />}
          </p>
          {entry.notes && <p className="whitespace-pre-wrap">{entry.notes}</p>}
        </div>
      )}
    </li>
  );
}

export default function Readings() {
  const sortedYears = [...readingYears].sort((a, b) => b.year - a.year);
  const [currentYear, ...pastYears] = sortedYears;

  return (
    <main className="space-y-10 text-base leading-7">
      <h1 className="text-xl font-semibold">Readings</h1>

      <p className="text-neutral-600 dark:text-neutral-400">
        A week-by-week reading list, in the spirit of Lex Fridman&apos;s yearly book
        plans. I list what I intend to read for the year ahead, and fill in notes,
        pages, time, and a rating as I finish each one.
      </p>

      {currentYear && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold">{currentYear.year}</h2>
          <ul className="space-y-4 list-disc pl-5">
            {currentYear.entries.map((entry) => (
              <EntryRow key={entry.week} entry={entry} />
            ))}
          </ul>
        </section>
      )}

      {pastYears.map((yearData) => (
        <details key={yearData.year} className="group">
          <summary className="cursor-pointer text-lg font-semibold list-none flex items-center gap-2">
            <span className="text-neutral-400 transition-transform group-open:rotate-90">
              &#9656;
            </span>
            {yearData.year}
          </summary>
          <ul className="space-y-4 list-disc pl-5 mt-4">
            {yearData.entries.map((entry) => (
              <EntryRow key={entry.week} entry={entry} />
            ))}
          </ul>
        </details>
      ))}
    </main>
  );
}
