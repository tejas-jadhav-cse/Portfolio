"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";

type Props = { src: string; alt: string; tint: string; className: string; sizes: string; position?: string };

/** A photo that opens like a curtain, then slides gently inside its frame. */
export function Photo({ src, alt, tint, className, sizes, position = "50% 50%" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <div ref={ref} className={`group relative overflow-hidden rounded-[1.375rem] ${className}`} style={{ background: tint }}>
      <motion.div className="photo-slide absolute -inset-y-[6%] inset-x-0" style={{ y }}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-1000 ease-soft group-hover:scale-[1.06]"
          style={{ objectPosition: position }}
        />
      </motion.div>
      <motion.div
        aria-hidden
        data-curtain
        className="absolute inset-0 origin-top"
        style={{ background: tint }}
        initial={{ scaleY: 1 }}
        whileInView={{ scaleY: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
      />
    </div>
  );
}
