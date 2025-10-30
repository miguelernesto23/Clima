// Astro.jsx
import React from "react";
import { motion } from "framer-motion";

export const Astro = ({ data, animate = true, delay = 0.1 }) => {
  if (!data) return null;
  const { sunrise, sunset, moonrise, moonset, moon_phase, moon_illumination } =
    data;

  // Variants
  const container = {
    hidden: { opacity: 0, y: 8 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        delay,
        duration: 0.35,
        ease: "easeOut",
        when: "beforeChildren",
        staggerChildren: 0.06,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 6 },
    show: { opacity: 1, y: 0, transition: { duration: 0.25, ease: "easeOut" } },
  };

  const Wrapper = animate ? motion.div : "div";
  const Cell = animate ? motion.div : "div";

  return (
    <Wrapper
      variants={container}
      initial={animate ? "hidden" : undefined}
      whileInView={animate ? "show" : undefined}
      viewport={animate ? { once: true, margin: "-20px" } : undefined}
      className="px-4 py-2"
    >
      <div className="text-lg font-semibold mb-4 flex items-center gap-2">
        Astronomical Data
      </div>

      <div className="grid lg:grid-cols-6 grid-cols-3 text-center gap-2 text-sm">
        <Cell variants={item}>
          <div className="text-center flex justify-center">
            <Sunrise></Sunrise>
          </div>
          <p className="font-medium text-slate-600"> Sunrise</p>
          <p className="text-slate-800 dark:text-white/50">{sunrise}</p>
        </Cell>
        <Cell variants={item}>
          <div className="flex justify-center">
            <Sunset></Sunset>
          </div>
          <p className="font-medium text-slate-600"> Sunset</p>
          <p className="text-slate-800 dark:text-white/50">{sunset}</p>
        </Cell>
        <Cell variants={item}>
          <div className="flex justify-center">
            <Moonrise></Moonrise>
          </div>
          <p className="font-medium text-slate-600"> Moonrise</p>
          <p className="text-slate-800 dark:text-white/50">{moonrise}</p>
        </Cell>
        <Cell variants={item}>
          <div className="flex justify-center">
            <Moonset></Moonset>
          </div>
          <p className="font-medium text-slate-600"> Moonset</p>
          <p className="text-slate-800 dark:text-white/50">{moonset}</p>
        </Cell>
        <Cell variants={item}>
          <div className="flex justify-center">
            <Moonphase></Moonphase>
          </div>
          <p className="font-medium text-slate-600">Moon phase</p>
          <p className="text-slate-800 dark:text-white/50">{moon_phase}</p>
        </Cell>
        <Cell variants={item}>
          <div className="flex justify-center">
            <MoonIllumination
              illumination={moon_illumination}
            ></MoonIllumination>
          </div>
          <p className="font-medium text-slate-600"> Illumination</p>
          <p className="text-slate-800 dark:text-white/50">
            {moon_illumination}%
          </p>
        </Cell>
      </div>
    </Wrapper>
  );
};

const Sunrise = () => {
  return (
    <div className="relative w-20 h-20 bg-linear-to-t from-orange-500 via-yellow-300 to-blue-200 overflow-hidden rounded-lg shadow-lg">
      {/* Sol subiendo y bajando en bucle */}
      <motion.div
        animate={{ y: [100, 0, 100] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-10 h-10 bg-yellow-400 rounded-full shadow-lg"
      />
    </div>
  );
};
const Sunset = () => {
  return (
    <div className="relative w-20 h-20 bg-linear-to-b from-purple-700 via-pink-400 to-orange-300 overflow-hidden rounded-lg shadow-lg">
      {/* Sol descendiendo hacia la derecha en bucle */}
      <motion.div
        animate={{ x: [0, 150, 0], y: [0, 100, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="absolute top-1 left-1/2 transform -translate-x-1/2 w-10 h-10 bg-yellow-300 rounded-full shadow-lg"
      />
    </div>
  );
};

const Moonrise = () => {
  return (
    <div className="relative w-20 h-20 bg-linear-to-t from-gray-900 via-indigo-900 to-blue-800 overflow-hidden rounded-lg shadow-lg">
      {/* Luna ascendiendo en bucle */}
      <motion.div
        animate={{ y: [100, 0, 100] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-10 h-10 bg-white rounded-full shadow-[0_0_30px_10px_rgba(255,255,255,0.6)]"
      />

      {/* Estrellas decorativas */}
      {[...Array(30)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full"
          style={{
            top: `${Math.random() * 90}%`,
            left: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.8 + 0.2,
          }}
        />
      ))}
    </div>
  );
};
const Moonset = () => {
  return (
    <div className="relative w-20 h-20 bg-linear-to-b from-blue-900 via-indigo-900 to-black overflow-hidden rounded-lg shadow-lg">
      {/* Luna descendiendo hacia la derecha en bucle */}
      <motion.div
        animate={{ x: [0, 150, 0], y: [0, 100, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="absolute top-1 left-1/2 transform -translate-x-1/2 w-10 h-10 bg-white rounded-full shadow-[0_0_30px_10px_rgba(255,255,255,0.6)]"
      />

      {/* Estrellas decorativas */}
      {[...Array(30)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full"
          style={{
            top: `${Math.random() * 90}%`,
            left: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.8 + 0.2,
          }}
        />
      ))}
    </div>
  );
};
const Moonphase = () => {
  const phases = [
    { name: "New Moon", style: "bg-gray-900" },
    {
      name: "Waxing Crescent",
      style: "bg-gradient-to-r from-gray-900 via-gray-300 to-gray-900",
    },
    {
      name: "First Quarter",
      style: "bg-gradient-to-r from-gray-900 to-gray-300",
    },
    {
      name: "Waxing Gibbous",
      style: "bg-gradient-to-r from-gray-900 via-gray-400 to-gray-100",
    },
    { name: "Full Moon", style: "bg-gray-100" },
    {
      name: "Waning Gibbous",
      style: "bg-gradient-to-r from-gray-100 via-gray-400 to-gray-900",
    },
    {
      name: "Third Quarter",
      style: "bg-gradient-to-r from-gray-300 to-gray-900",
    },
    {
      name: "Waning Crescent",
      style: "bg-gradient-to-r from-gray-900 via-gray-300 to-gray-900",
    },
  ];
  return (
    <motion.div
      className="relative w-20 h-20 rounded-lg shadow-lg  bg-black"
      animate={{ x: [0, 0], opacity: [0, 1, 1, 0] }}
      transition={{ repeat: Infinity, duration: phases.length * 1.5 }}
    >
      {phases.map((phase, i) => (
        <motion.div
          key={i}
          className={`absolute w-10 h-10 rounded-full bottom-5 left-5  ${phase.style}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{
            repeat: Infinity,
            duration: phases.length * 1.5,
            delay: i * 1.5,
            ease: "easeInOut",
          }}
        />
      ))}
    </motion.div>
  );
};
const MoonIllumination = ({ illumination }) => {
  const safeIllumination = Math.max(0, Math.min(illumination, 100));
  const shadowScale = 1 - safeIllumination / 100;

  return (
    <div className="flex items-center justify-center w-20 h-20 bg-linear-to-b from-gray-900 via-indigo-900 to-black relative overflow-hidden rounded-lg shadow-xl">
      {/* Estrellas decorativas */}
      {[...Array(40)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.8 + 0.2,
          }}
        />
      ))}

      {/* Luna con sombra animada */}
      <div className="relative w-10 h-10 rounded-full bg-white shadow-[0_0_40px_10px_rgba(255,255,255,0.3)] overflow-hidden">
        <motion.div
          animate={{ scaleX: shadowScale }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="absolute inset-0 bg-black origin-left"
        />
      </div>
    </div>
  );
};
