"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 360, mass: 0.5 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isFinePointer || prefersReduced) return;

    document.body.classList.add("has-custom-cursor");

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest("[data-cursor]") as HTMLElement | null;
      const interactive = target?.closest("a, button, [role='button']");

      if (cursorTarget) {
        setLabel(cursorTarget.dataset.cursor || null);
        setHovered(true);
      } else if (interactive) {
        setLabel(null);
        setHovered(true);
      } else {
        setLabel(null);
        setHovered(false);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full"
      style={{
        x,
        y,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        opacity: visible ? 1 : 0,
        width: label ? 76 : hovered ? 44 : 18,
        height: label ? 76 : hovered ? 44 : 18,
        backgroundColor: label
          ? "#F2C65D"
          : hovered
            ? "rgba(242, 198, 93, 0.22)"
            : "rgba(198, 107, 67, 0.85)",
        borderColor: hovered ? "#F2C65D" : "rgba(246, 240, 229, 0.65)",
        borderWidth: label ? 0 : 1.5,
      }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      {label && (
        <span className="text-[11px] font-bold tracking-[0.14em] text-forest uppercase select-none">
          {label}
        </span>
      )}
    </motion.div>
  );
}
