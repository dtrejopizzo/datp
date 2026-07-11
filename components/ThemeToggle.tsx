"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { setTheme, theme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <select
      aria-label="Tema"
      className="bg-transparent text-sm text-neutral-700 outline-none dark:text-neutral-300"
      onChange={(event) => setTheme(event.target.value)}
      value={mounted ? theme : "system"}
    >
      <option value="system">System</option>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>
  );
}
