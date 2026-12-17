/*
** Datos de la sección "Sobre nosotros".
** Los textos están en static/lang/*.js (profileLanding.<key>_*); aquí solo
** van claves, íconos (Ionicons 3) y números.
*/
export const FOUNDED_YEAR = 2019

// Colores: primary (azul/cian), secondary (verde), accent (naranja), como los cubos del logo

// Insignias junto a la foto
export const badges = [
  { key: 'about_badge1', icon: 'ion-ios-calendar-outline', color: 'primary' },
  { key: 'about_badge2', icon: 'ion-ios-briefcase-outline', color: 'accent' },
  { key: 'about_badge3', icon: 'ion-ios-apps-outline', color: 'secondary' }
]

// Trayectoria: de lo más reciente a lo más antiguo
export const timeline = [
  'timeline_item1',
  'timeline_item2',
  'timeline_item3',
  'timeline_item4',
  'timeline_item5',
  'timeline_item6'
]

// Lo que hacemos: porcentaje de la barra (autoevaluación del equipo)
export const skills = [
  { key: 'skill_web', icon: 'ion-ios-globe-outline', value: 95 },
  { key: 'skill_backend', icon: 'ion-ios-code-working', value: 90 },
  { key: 'skill_desktop', icon: 'ion-ios-desktop-outline', value: 85 },
  { key: 'skill_mobile', icon: 'ion-ios-phone-portrait', value: 85 },
  { key: 'skill_ui', icon: 'ion-ios-color-wand', value: 80 }
]

// Contadores
export const counters = [
  { key: 'counter_completed', icon: 'ion-ios-briefcase-outline', color: 'primary', value: 10 },
  { key: 'counter_years', icon: 'ion-ios-calendar-outline', color: 'accent', value: new Date().getFullYear() - FOUNDED_YEAR },
  { key: 'counter_platforms', icon: 'ion-ios-apps-outline', color: 'secondary', value: 3 } // web, escritorio y móvil
]
