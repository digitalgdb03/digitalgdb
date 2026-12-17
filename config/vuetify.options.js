let darkMode = 'true'
if (typeof Storage !== 'undefined') { // eslint-disable-line
  darkMode = localStorage.getItem('luxiDarkMode') || 'true'
}

/*
** Paletas GDB Software (ver referencias/BRANDING.md)
** primary = azul/cian, secondary = verde, accent = naranja (CTA)
*/
const palette = {
  // Modo claro — "Tech Clean"
  light: {
    primary: '#0284C7', // primary main
    primarylight: '#7DD3FC', // primary light
    primarydark: '#075985', // primary dark
    secondary: '#10B981', // secondary main
    secondarylight: '#A7F3D0', // secondary light
    secondarydark: '#047857', // secondary dark
    accent: '#EA580C', // CTA
    anchor: '#0284C7' // link
  },
  // Modo oscuro — "Dark Mode Studio"
  dark: {
    primary: '#22D3EE', // primary main
    primarylight: '#A5F3FC', // primary light
    primarydark: '#0E7490', // primary dark
    secondary: '#34D399', // secondary main
    secondarylight: '#A7F3D0', // secondary light
    secondarydark: '#047857', // secondary dark
    accent: '#FB923C', // CTA
    anchor: '#22D3EE' // link
  }
}

// Usado por nuxt.config.js (theme-color y barra de carga)
export const theme = {
  ...palette.light
}

export default {
  rtl: false,
  theme: {
    dark: darkMode === 'true',
    themes: {
      light: {
        ...palette.light
      },
      dark: {
        ...palette.dark
      }
    },
    options: {
      customProperties: true
    }
  }
}
