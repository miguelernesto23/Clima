import React, { useEffect, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { ForecastApi } from "../Api/api";
export const Forecast = ({ itemFade, data }) => {
  const [forecast, setForecast] = useState([]);

  useEffect(() => {
    if (!data) return;
    setForecast(data);
  }, [data]);

  return (
    <>
      <div className="p-4 flex items-center justify-between ">
        <h2 className="text-slate-700 font-semibold text-lg">
          Today's forecast
        </h2>
      </div>

      <div className="  max-h-[440px] scroll-y">
        {forecast.map((hour, index) => (
          <motion.div
            key={index}
            variants={itemFade}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-20px" }}
            className="flex items-center justify-between content-center p-4 "
          >
            <div className="flex items-center gap-3">
              <img
                src={hour.condition.icon}
                alt={hour.condition.text}
                className="w-10 h-10"
              />
              <div>
                <div className="text-slate-700 text-sm font-medium">
                  {new Date(hour.time).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
                <div className="text-slate-500 text-xs max-w-[60px]">
                  {hour.condition.text}
                </div>
              </div>
            </div>

            <div className="text-slate-800 text-xl dark:text-white/50 font-semibold ">
              {hour.temp_c}°
            </div>

            <div className="text-right text-xs text-slate-500 leading-5 min-w-[120px]">
              <div>Wind: {hour.wind_kph} km/h</div>
              <div>Humidity: {hour.humidity}%</div>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
};
