/* eslint-disable no-unused-vars */
import { SearchCountry, CurrentClimate, ForecastApi } from "./Api/api";
import { useEffect, useMemo, useState } from "react";
import "./Style/global.css";
import { Forecast } from "./Components/Forecast";
import { Astro } from "./Components/Astro";
import { AnimatePresence, motion } from "framer-motion";
import { LActually, getStorage } from "./Storage/storage";
import Button from "./Theme/Button";

function App() {
  const [selectCountry, setSelect] = useState("");
  const [country, setCountry] = useState("");
  const [countrys, setCountrys] = useState([]);
  const [clim, setClim] = useState(null);
  const [hour, setHour] = useState([]);
  const [astro, setAstro] = useState([]);
  const [showAlert, setShowAlert] = useState(true);
  // Ubicacion Guardada
  useEffect(() => {
    const name = "ubicacion_actual";
    const actually = getStorage(name);
    setSelect(actually);
  }, []);

  // Datos de la ubicacion actual
  useEffect(() => {
    const loadForecast = async () => {
      if (!selectCountry) return;
      const data = await ForecastApi(selectCountry);
      if (data) {
        setHour(data.hours || []);
        setAstro(data.astro || null);
      }
    };
    loadForecast();
  }, [selectCountry]);

  // Variants para animaciones reutilizables
  const fadeUp = useMemo(
    () => ({
      hidden: { opacity: 0, y: 8 },
      show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.35, ease: "easeOut" },
      },
    }),
    []
  );

  const containerStagger = useMemo(
    () => ({
      hidden: { opacity: 0 },
      show: {
        opacity: 1,
        transition: { staggerChildren: 0.06, delayChildren: 0.05 },
      },
    }),
    []
  );

  const itemFade = useMemo(
    () => ({
      hidden: { opacity: 0, y: 6 },
      show: { opacity: 1, y: 0, transition: { duration: 0.25 } },
    }),
    []
  );

  // Buscar por Ciudades disponibles
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        if (country.length === 0) {
          setCountrys([]);
          return;
        }
        const isValid = /^[a-zA-Z\s]*$/.test(country);
        if (!isValid) {
          setCountry("");
          return;
        }
        const res = await SearchCountry(country);
        if (Array.isArray(res)) {
          setCountrys(res);
        } else {
          setCountrys([]);
        }
      } catch (e) {
        console.error("Error al buscar país:", e);
        setCountrys([]);
      }
    };

    fetchCountries();
  }, [country]);

  // Clima actual por selección
  useEffect(() => {
    const Currentclimate = async () => {
      if (selectCountry.length === 0) return;
      try {
        const climate = await CurrentClimate(selectCountry, "en");
        LActually(selectCountry);
        if (climate && climate.current && climate.location) {
          setClim(climate);
        } else {
          setClim(null);
        }
      } catch (e) {
        console.log("Error", e);
        setClim(null);
      }
    };
    Currentclimate();
  }, [selectCountry]);

  // Key para re-animar tarjetas cuando cambia la ciudad
  const cityKey = clim?.location?.name || "no-city";

  return (
    <div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="  min-h-screen  w-full p-4 md:p-6
                   bg-linear-to-br from-[#eaf0ff] via-[#ecf6ff] to-[#efe8ff]
                   dark:from-[#0d1117] dark:via-[#161b22] dark:to-[#0d1117]
                   text-slate-900 dark:text-white"
      >
        {/* Top Bar */}
        <motion.header
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className=" relative flex items-center justify-between z-50  rounded-3xl shadow-sm backdrop-blur
                     bg-white/80 border border-white/60
                     dark:bg-[#161b22]/80 dark:border-[#30363d]"
        >
          <div className="flex items-center gap-2 px-2 py-3 relative text-center">
            <h2 className="font-semibold text-lg text-slate-800 dark:text-white">
              <i className="bi bi-cloud-moon text-xl"></i> Lunaris
            </h2>
          </div>

          {/* Buscador */}
          <div className="flex relative w-lg flex-1 max-w-xl px-2">
            <input
              className="w-full px-2 py-2 rounded-xl text-sm focus:outline-none transition
                         bg-white/80 border border-slate-200 text-slate-900 placeholder:text-slate-400
                         dark:bg-[#0d1117]/70 dark:border-[#30363d] dark:text-white dark:placeholder:text-gray-400"
              placeholder="Search Location...."
              value={country}
              onChange={(e) => setCountry(e.target.value)}
            />
            {/* Dropdown resultados animado */}
            <AnimatePresence>
              {countrys.length > 0 && (
                <motion.div
                  key="dropdown"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18 }}
                  className="absolute z-70 top-11 w-full rounded-lg shadow-lg  px-2 py-2 gap-1 max-h-[350px] h-max bg-white border border-gray-200 dark:bg-[#161b22]/95 dark:border-[#30363d]"
                >
                  <motion.div
                    variants={containerStagger}
                    initial="hidden"
                    animate="show"
                  >
                    {countrys.map((value, index) => (
                      <motion.div
                        variants={itemFade}
                        className="flex items-center justify-between p-2 rounded-md cursor-pointer
                                   hover:bg-gray-50 dark:hover:bg-[#21262d]"
                        key={index}
                        onClick={() => {
                          setSelect(value.name);
                          setCountry("");
                          setCountrys([]);
                        }}
                      >
                        <div>
                          <h1 className="font-medium tracking-tight text-md text-gray-700 dark:text-white">
                            {value.name}
                          </h1>
                          <p className="text-sm font-light tracking-tight text-gray-600 dark:text-gray-400">
                            {value.country}
                          </p>
                        </div>
                        <button className="px-2 py-1 text-xs font-normal text-white rounded-md transition-colors duration-200">
                          <i className="bi bi-eye text-black size-3.5"></i>
                        </button>
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="pr-4 py-3">
            <Button />
          </div>
        </motion.header>

        {/* Grid */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Left column */}
          <div className="lg:col-span-2 space-y-5">
            {/* Current Weather */}
            <AnimatePresence mode="wait">
              {clim ? (
                <motion.div
                  key={`weather-${cityKey}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                >
                  <Card>
                    <motion.div
                      variants={containerStagger}
                      initial="hidden"
                      animate="show"
                      className="p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
                    >
                      {/* Clima principal con ubicación */}
                      <motion.div
                        variants={itemFade}
                        className="flex items-center gap-4"
                      >
                        {/* Icono */}
                        <div className="p-3 rounded-2xl bg-white/80 border border-white/60 dark:bg-[#161b22]/60 dark:border-[#30363d]">
                          <CloudSunIcon className="w-10 h-10 text-yellow-500" />
                        </div>

                        {/* Información del clima y ubicación */}
                        <div>
                          <div className="text-xs uppercase tracking-wide text-slate-500 dark:text-gray-300">
                            Current Weather
                          </div>

                          {/* Temperatura */}
                          <div className="font-bold text-3xl text-slate-800 dark:text-white">
                            {clim?.current?.temp_c ?? "--"}°
                            <span className="align-top text-base font-medium ml-1">
                              C
                            </span>
                          </div>

                          {/* Condición + Sensación */}
                          <div className="text-sm mt-1 text-slate-500 dark:text-gray-300">
                            {clim?.current?.condition?.text ?? "—"} · Feels like{" "}
                            {clim?.current?.feelslike_c ?? "--"}°
                          </div>

                          {/* Ubicación (nombre, región, país) */}
                          <div className="text-sm mt-2 text-slate-600 dark:text-gray-300">
                            {clim?.location?.name ?? "—"},{" "}
                            {clim?.location?.region ?? "—"},{" "}
                            {clim?.location?.country ?? "—"}
                          </div>
                        </div>
                      </motion.div>
                      {/* Extras */}
                      <motion.div
                        variants={itemFade}
                        className="flex items-center gap-2 self-start md:self-auto"
                      >
                        <Chip>{clim?.location?.localtime ?? "—"}</Chip>
                      </motion.div>
                    </motion.div>
                  </Card>
                </motion.div>
              ) : (
                <motion.div
                  key="weather-placeholder"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  <Card>
                    <div className="p-5 text-sm text-slate-500 dark:text-gray-300">
                      Selecciona una ubicación para ver el clima actual.
                    </div>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Metrics grid */}
            <Card>
              <motion.div
                variants={containerStagger}
                initial="hidden"
                animate="show"
                className="grid grid-cols-2 md:grid-cols-3 gap-5 "
              >
                <motion.div variants={itemFade}>
                  <Row
                    label="Cloud"
                    value={clim?.current?.cloud ? `${clim.current.cloud}` : "—"}
                    icon={<DropletIcon className="w-5 h-5" />}
                  />
                </motion.div>
                <motion.div variants={itemFade}>
                  <Row
                    label="Wind"
                    value={
                      clim?.current?.wind_kph
                        ? `${clim.current.wind_kph} kph`
                        : "—"
                    }
                  />
                </motion.div>
                <motion.div variants={itemFade}>
                  <Row
                    label="humidity"
                    value={
                      clim?.current?.humidity
                        ? `${clim.current.humidity}%`
                        : "—"
                    }
                    icon={<DropletIcon className="w-5 h-5" />}
                  />
                </motion.div>
                <motion.div variants={itemFade}>
                  <Row
                    label="Visibility"
                    value={
                      clim?.current?.vis_km ? `${clim.current.vis_km} km` : "—"
                    }
                    icon={<CloudIcon className="w-5 h-5" />}
                  />
                </motion.div>
                <motion.div variants={itemFade}>
                  <Row
                    label="Pressure"
                    value={
                      clim?.current?.pressure_mb
                        ? `${clim.current.pressure_mb} mb`
                        : "—"
                    }
                    icon={<CloudIcon className="w-5 h-5" />}
                  />
                </motion.div>
                <motion.div variants={itemFade}>
                  <Row
                    label="UV Index"
                    value={clim?.current?.uv ?? "—"}
                    icon={<SunIcon className="w-5 h-5" />}
                  />
                </motion.div>
              </motion.div>
            </Card>

            <Card>
              <Astro data={astro} currentTime={new Date().toString()} />
            </Card>
          </div>

          {/* Right column: Forecast list */}
          <motion.div
            variants={containerStagger}
            initial="hidden"
            animate="show"
            className="space-y-5"
          >
            <Card>
              <Forecast
                itemFade={itemFade}
                country={selectCountry}
                data={hour}
              />
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

// Simple inline icons (no external libs)
const SunIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    {...props}
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4 12H2M22 12h-2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
  </svg>
);

const CloudSunIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    {...props}
  >
    <path d="M7 17h9a4 4 0 0 0 0-8 5 5 0 0 0-9.8 1" />
    <circle cx="6" cy="9" r="3" />
  </svg>
);

const CloudIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    {...props}
  >
    <path d="M3 17a4 4 0 0 1 4-4h1a6 6 0 1 1 11 3h-1" />
  </svg>
);

const DropletIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    {...props}
  >
    <path d="M12 2s7 7 7 12a7 7 0 0 1-14 0C5 9 12 2 12 2z" />
  </svg>
);

const Chip = ({ children }) => (
  <div
    className="px-2 py-1 rounded-full text-xs shadow-sm
                  bg-white/70 border border-white/60 text-slate-600
                  dark:bg-[#161b22]/60 dark:border-[#30363d] dark:text-white/80"
  >
    {children}
  </div>
);

const Card = ({ children, className = "" }) => (
  <div
    className={`rounded-2xl backdrop-blur shadow-sm ${className}
                bg-white/60 border border-white/50
                dark:bg-[#161b22]/80 dark:border-[#30363d]`}
  >
    {children}
  </div>
);

const Row = ({ label, value, icon }) => (
  <div className="flex items-center justify-between gap-3 p-4 text-md">
    <div className="flex items-center gap-2 text-slate-500 dark:text-white/80">
      {icon}
      <span className="text-sm">{label}</span>
    </div>
    <div className="font-semibold text-slate-800 dark:text-white">{value}</div>
  </div>
);

export default App;
