import React, { useEffect, useState } from "react";
import { getStorage, setStorage } from "../Storage/storage";

export default function Button() {
  const [isDark, setIsDark] = useState(null); // null para evitar aplicar antes de tiempo
  const [glow, setGlow] = useState(false);

  useEffect(() => {
    const stored = getStorage("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const dark = stored ? stored === "dark" : prefersDark;
    setIsDark(dark);
    document.documentElement.classList.toggle("dark", dark);
  }, []);

  useEffect(() => {
    if (isDark === null) return; // esperar a que se defina
    document.documentElement.classList.toggle("dark", isDark);
    setStorage("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const handleToggle = () => {
    setIsDark((prev) => !prev);
    setGlow(true);
    setTimeout(() => setGlow(false), 700);
  };


  if (isDark === null) return null;
  return (
    <>
      <style>{`
        @keyframes glowPulse {
          0% { box-shadow: 0 0 0 rgba(0,0,0,0); }
          30% { box-shadow: 0 0 15px 6px rgba(255, 255, 255, 0.25); }
          60% { box-shadow: 0 0 20px 8px rgba(255, 255, 255, 0.35); }
          100% { box-shadow: 0 0 0 rgba(0,0,0,0); }
        }
        .animate-glow { animation: glowPulse 0.8s ease-out both; }
      `}</style>

      <button
        onClick={handleToggle}
        className={`flex items-center gap-2 px-2 py-1 text-center rounded-xl font-semibold transition-all duration-300 shadow-md
                    bg-linear-to-r from-[#1f2937] to-[#111827] text-white hover:from-[#374151] hover:to-[#1f2937]
                    dark:from-[#e5e7eb] dark:to-[#d1d5db] dark:text-[#111827] dark:hover:from-[#f3f4f6] dark:hover:to-[#e5e7eb]
                    ${glow ? "animate-glow" : ""}`}
      >
        <span className="text-lg" aria-hidden>
          {isDark ? IconSun() : IconMonn()}
        </span>
        <span className="hidden lg:inline">{isDark ? "Light" : "Dark"}</span>
      </button>
    </>
  );
}
const IconSun = () => {
  return (
    <i className="bi bi-brightness-high-fill text-amber-300 text-sm lg:text-md"></i>
  );
};
const IconMonn = () => {
  return <i className="bi bi-moon-fill  text-blue-300 text-sm lg:text-md"></i>;
};
