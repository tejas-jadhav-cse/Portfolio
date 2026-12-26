"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { site } from "@/content";

/** A shelf you can pull books from, and the three apps I can't close. */
export function RabbitHoles() {
  const { shelf, apps } = site.rabbitHoles;
  const [book, setBook] = useState(0);
  const [app, setApp] = useState(0);

  return (
    <div className="mt-9 grid gap-5 text-left md:grid-cols-[1.25fr_1fr]">
      <div className="flex flex-col rounded-[1.75rem] bg-[#FFF1C2] p-7 sm:p-9">
        <h3 className="text-[1.75rem] tracking-[-0.055em]">{shelf.title}</h3>
        <div role="group" aria-label={shelf.title} className="mt-auto flex h-60 items-end gap-1.5 border-b-8 border-[#C98A3B] px-1 pt-10 sm:gap-2">
          {shelf.books.map((b, i) => (
            <motion.button
              key={b.name}
              type="button"
              aria-pressed={book === i}
              data-cursor="Pull me"
              onClick={() => setBook(i)}
              animate={{ y: book === i ? -20 : 0, rotate: book === i ? -4 : 0 }}
              whileHover={{ y: book === i ? -20 : -9 }}
              transition={{ type: "spring", stiffness: 360, damping: 17 }}
              className="grid min-w-0 flex-1 place-items-center rounded-t-md"
              style={{ height: `${b.tall}%`, background: b.color, color: b.ink }}
            >
              <span className="rotate-180 text-base font-semibold whitespace-nowrap [writing-mode:vertical-rl] sm:text-lg">{b.name}</span>
            </motion.button>
          ))}
        </div>
        <p key={book} role="status" className="flash mt-5 block min-h-14 text-xl leading-snug">
          {shelf.books[book].line}
        </p>
      </div>
      <div className="flex flex-col rounded-[1.75rem] bg-[#EFEBFF] p-7 sm:p-9">
        <h3 className="text-[1.75rem] tracking-[-0.055em]">{apps.title}</h3>
        <ul className="my-auto space-y-3 py-6">
          {apps.list.map((a, i) => (
            <li key={a.name}>
              <button
                type="button"
                aria-pressed={app === i}
                onClick={() => setApp(i)}
                className={`flex min-h-16 w-full items-center gap-4 rounded-2xl p-2.5 text-left text-xl transition-[background-color,scale] duration-300 ease-soft hover:scale-[1.03] active:scale-[0.98] ${app === i ? "bg-white shadow-soft" : ""}`}
              >
                <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-xl text-2xl font-bold text-white" style={{ background: a.color }}>
                  {a.name[0]}
                </span>
                {a.name}
                <span aria-hidden className={`ml-auto size-3 rounded-full ${app === i ? "bg-[#FF5FA8]" : "bg-transparent"}`} />
              </button>
            </li>
          ))}
        </ul>
        <p key={app} role="status" className="flash block min-h-14 text-xl leading-snug">
          {apps.list[app].line}
        </p>
      </div>
    </div>
  );
}
