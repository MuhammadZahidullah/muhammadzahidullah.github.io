"use client";

import { type ReactNode, useState } from "react";
import type { Category } from "@/content/projects";

const filters: ("All Projects" | Category)[] = ["All Projects", "Mobile Apps", "Web Apps", "Firebase"];

type Item = { id: string; categories: Category[]; card: ReactNode };

export function ProjectFilter({ items }: { items: Item[] }) {
  const [filter, setFilter] = useState(filters[0]);

  return (
    <>
      <div className="needs-js">
        <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-3">
          {filters.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
              className={`min-h-12 cursor-pointer rounded-full border px-5 font-semibold ${
                filter === name ? "border-violet bg-violet" : "border-edge bg-panel hover:border-lilac"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map(({ id, categories, card }) => (
          <li
            key={id}
            hidden={filter !== "All Projects" && !categories.includes(filter as Category)}
          >
            {card}
          </li>
        ))}
      </ul>
    </>
  );
}
