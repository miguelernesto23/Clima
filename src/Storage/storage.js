//New Storage
const name = "ubicacion_actual";

export function setStorage(key, value) { 
  return localStorage.setItem(key, value);
}

export function getStorage(name) {
  return localStorage.getItem(name);
}

// Agregar Ubicacion Actualizada
export function LActually(location) {
  const Storage = setStorage(name, location);
  if (Storage) {
    console.log("Historial Guardado");
  }
}

