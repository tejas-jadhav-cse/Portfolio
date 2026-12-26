"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content";

/** My favourite review, typed out in front of you. */
export function Chat() {
  const { chat, caption } = site.review;
  const list = useRef<HTMLUListElement>(null);
  const inView = useInView(list, { once: true, amount: 0.35 });
  const reduced = useReducedMotion();
  // Everything is in the page from the start; "said" only controls what is shown
  const [said, setSaid] = useState(-1);

  useEffect(() => {
    if (!inView || reduced || said >= chat.length) return;
    const wait = said < 0 ? 250 : 500 + chat[said].text.length * 14;
    const id = setTimeout(() => setSaid((n) => n + 1), wait);
    return () => clearTimeout(id);
  }, [inView, reduced, said, chat]);

  return (
    <div className="mx-auto w-full max-w-[42.5rem]">
      <ul ref={list} className="chat flex flex-col gap-2.5" data-said={said}>
        {chat.map((message, i) => {
          const state = i < said ? "said" : i === said ? "typing" : "waiting";
          return (
            <li
              key={message.text}
              data-state={state}
              className={`bubble relative max-w-[82%] text-lg leading-[1.3] sm:text-xl ${
                message.me ? "origin-bottom-right self-end" : "origin-bottom-left self-start"
              }`}
            >
              <p
                className={`bubble-text rounded-3xl px-5 py-3 text-left ${
                  message.me ? "rounded-br-md bg-ink text-white" : "rounded-bl-md bg-[#f1f1f4]"
                }`}
              >
                <span className="sr-only">{message.me ? "My brother: " : "Student: "}</span>
                {message.text}
              </p>
              <span
                aria-hidden
                className={`bubble-dots absolute bottom-0 flex h-12 items-center gap-1.5 rounded-3xl px-5 ${
                  message.me ? "right-0 rounded-br-md bg-ink text-white" : "left-0 rounded-bl-md bg-[#f1f1f4]"
                }`}
              >
                <i /> <i /> <i />
              </span>
            </li>
          );
        })}
      </ul>
      <p className={`chat-caption mt-7 text-center text-muted transition-opacity duration-700 ${said >= chat.length ? "" : "chat-caption-wait"}`}>
        {caption}
      </p>
    </div>
  );
}
