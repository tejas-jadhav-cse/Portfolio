import { Fragment, type CSSProperties } from "react";

/** Words climb out from behind an invisible edge, one after another. */
export function RisingWords({ text, start = 0 }: { text: string; start?: number }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      <span className="word-mask">
        <span className="word-rise" style={{ "--delay": `${start + i * 0.07}s` } as CSSProperties}>
          {word}
        </span>
      </span>{" "}
    </Fragment>
  ));
}
