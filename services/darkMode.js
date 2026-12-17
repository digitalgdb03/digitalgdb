/*
** Preferencia de modo oscuro guardada en el navegador.
** Seguro en el build/servidor: Node 22+ define `Storage` pero no `localStorage`,
** así que nunca se accede directo a localStorage sin comprobarlo.
*/
const STORAGE_KEY = 'luxiDarkMode'
const DEFAULT_DARK = 'true' // la página abre en modo oscuro por defecto

function getStorage() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage
    }
  } catch (e) {
    // Acceso bloqueado (modo privado, cookies deshabilitadas, etc.)
  }
  return null
}

// Devuelve 'true' o 'false' (string, como lo guarda la plantilla)
export function getStoredDarkMode() {
  const storage = getStorage()
  if (!storage) return DEFAULT_DARK
  try {
    return storage.getItem(STORAGE_KEY) || DEFAULT_DARK
  } catch (e) {
    return DEFAULT_DARK
  }
}

export function saveDarkMode(isDark) {
  const storage = getStorage()
  if (!storage) return
  try {
    storage.setItem(STORAGE_KEY, String(isDark))
  } catch (e) {
    // Sin almacenamiento disponible: la preferencia solo dura la visita
  }
}
