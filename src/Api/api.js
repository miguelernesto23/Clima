import axios from "axios";

const API_KEY = import.meta.env.VITE_API_KEY;
const API_BASE = "https://api.weatherapi.com/v1";
//Busqueda por ciudad  ,clima actual
export const CurrentClimate = async (q, lang) => {
  try {
    const response = await axios.get(`${API_BASE}/current.json`, {
      params: {
        key: API_KEY,
        q: q,
        lang: lang,
        days: 7,
      },
    });
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.error("Error al obtener el clima:", error);
  }
};
//Busqueda o autocompletar
export const SearchCountry = async (q) => {
  try {
    const response = await axios.get(`${API_BASE}/search.json`, {
      params: {
        key: API_KEY,
        q: q,
      },
    });
    if (response.status === 200) {
      return response.data;
    } else {
      console.log("No hay data Diponible");
      return [];
    }
  } catch (e) {
    console.log("Error", e);
    return [];
  }
};
// Busqueda Forecast
export const ForecastApi = async (q) => {
  try {
    const response = await axios.get(`${API_BASE}/forecast.json`, {
      params: {
        key: API_KEY,
        q: q,
        days: 7,
      },
    });
    if (response.status === 200) {
      const forecastDay = response.data.forecast.forecastday[0];
      console.log(forecastDay);
      return {
        hours: forecastDay.hour,
        astro: forecastDay.astro,
        alert: forecastDay.alert,
      };
    }
  } catch (e) {
    console.log("Erro", e);
  }
};
