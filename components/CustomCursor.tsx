"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [facingRight, setFacingRight] = useState(false);

  const lastXRef = useRef<number | null>(null);
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  // Snappy spring so the wand tip follows clicks accurately
  const springConfig = { damping: 32, stiffness: 520, mass: 0.3 };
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
      // Flip facing direction smoothly based on horizontal movement direction
      if (lastXRef.current !== null) {
        const dx = e.clientX - lastXRef.current;
        if (dx > 2) {
          setFacingRight(true);
        } else if (dx < -2) {
          setFacingRight(false);
        }
      }
      lastXRef.current = e.clientX;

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

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[110] hidden sm:block"
      style={{ x, y }}
      animate={{
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.15 }}
    >
      {/* Pivoting right around the wand tip (11%, 21%) keeps clicks pinpoint-accurate when flipped */}
      <motion.div
        style={{
          translateX: "-11%",
          translateY: "-21%",
          transformOrigin: "11% 21%",
        }}
        animate={{
          scaleX: facingRight ? -1 : 1,
          scaleY: pressed ? 0.92 : hovered ? 1.08 : 1,
          rotate: pressed ? (facingRight ? 8 : -8) : hovered ? (facingRight ? 4 : -4) : 0,
        }}
        transition={{ type: "spring", stiffness: 360, damping: 24 }}
        className="relative h-[118px] w-[70px] select-none"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/cursor-chalat.png"
          alt=""
          draggable={false}
          className="h-full w-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]"
        />
      </motion.div>

      {/* Subtle contextual action pill near the wand tip */}
      {label && (
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`absolute top-[-22px] rounded-full bg-sun px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-forest-dark shadow-md whitespace-nowrap ${
            facingRight ? "right-4" : "left-4"
          }`}
        >
          {label}
        </motion.span>
      )}
    </motion.div>
  );
}
