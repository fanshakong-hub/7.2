import { useEffect, useRef } from "react";

export default function GlobalSpotlight() {
  const divRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const div = document.createElement("div");
    div.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:9999;";
    document.body.appendChild(div);
    divRef.current = div;

    const onMove = function(e) {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(function() {
        rafRef.current = null;
        div.style.background = "radial-gradient(250px circle at " + e.clientX + "px " + e.clientY + "px, rgba(196,74,74,0.2), transparent 80%)";
      });
    };

    document.addEventListener("mousemove", onMove, { passive: true });
    return function() {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      document.removeEventListener("mousemove", onMove);
      if (div.parentNode) div.parentNode.removeChild(div);
    };
  }, []);

  return null;
}
