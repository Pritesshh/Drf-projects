import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const onMouse = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      gsap.set(cursorRef.current, { x: e.clientX, y: e.clientY });
    };

    const onHover = (e) => {
      const target = e.target.closest(
        'a, button, input, textarea, select, [data-cursor="hover"]'
      );
      gsap.to(dot, {
        scale: target ? 1.8 : 1,
        backgroundColor: target ? "rgba(58, 107, 88, 0.25)" : "transparent",
        duration: 0.25,
        ease: "power2.out",
      });
      gsap.to(ring, {
        scale: target ? 2.5 : 1,
        borderColor: target
          ? "rgba(58, 107, 88, 0.4)"
          : "rgba(58, 107, 88, 0.25)",
        opacity: target ? 0.8 : 0.4,
        duration: 0.35,
        ease: "power3.out",
      });
    };

    const onLeave = () => {
      gsap.to(cursorRef.current, { opacity: 0, duration: 0.2 });
    };
    const onEnter = () => {
      gsap.to(cursorRef.current, { opacity: 1, duration: 0.2 });
    };

    document.addEventListener("mousemove", onMouse);
    document.addEventListener("mousemove", onHover);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    const animate = () => {
      const mx = mouse.current.x;
      const my = mouse.current.y;
      pos.current.x += (mx - pos.current.x) * 0.12;
      pos.current.y += (my - pos.current.y) * 0.12;
      gsap.set(ring, { x: pos.current.x - 16, y: pos.current.y - 16 });
      requestAnimationFrame(animate);
    };
    const raf = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", onMouse);
      document.removeEventListener("mousemove", onHover);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={cursorRef} className="pointer-events-none fixed left-0 top-0 z-[99999]" style={{ willChange: "transform" }}>
      <div
        ref={dotRef}
        className="absolute -left-1.5 -top-1.5 h-3 w-3 rounded-full border border-emerald-400/50"
        style={{ willChange: "transform" }}
      />
      <div
        ref={ringRef}
        className="absolute -left-4 -top-4 h-8 w-8 rounded-full border border-emerald-400/25"
        style={{ willChange: "transform" }}
      />
    </div>
  );
}
