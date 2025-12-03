import { useEffect, useRef } from "react";

const AnimatedCursor = () => {
  const cursorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const cursor = cursorRef.current;

    if (!cursor) return;

    // Smooth follow variables
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let targetX = x;
    let targetY = y;
    const speed = 0.15; // smoothness

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const animate = () => {
      // interpolate toward mouse position
      x += (targetX - x) * speed;
      y += (targetY - y) * speed;

      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;

      requestAnimationFrame(animate);
    };

    animate();
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "22px",
        height: "22px",
        backgroundColor: "#7ab8ff", // ← Lighter blue
        borderRadius: "50%",
        pointerEvents: "none",
        zIndex: 9999,
        transform: "translate3d(-50%, -50%, 0)",
        transition: "background-color 0.2s ease",
        mixBlendMode: "normal",
      }}
    ></div>
  );
};

export default AnimatedCursor;
