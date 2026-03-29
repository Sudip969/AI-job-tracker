// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: [
    'vuetify-nuxt-module'
  ],
  vuetify: {
    vuetifyOptions: {
      theme: {
        defaultTheme: 'dark',
        themes: {
          light: {
            dark: false,
            colors: {
              surface: '#FFFFFF',
              secondary: '#00338d',
              accent: '#76d2ff',
              lightThemeText: '#ffffff',
              background: '#F5F6FA',

              primary: '#1E49E2',
              'on-primary': '#FFFFFF',
              'primary-hover': '#00338D',
              'primary-border': '#C9D3F8',

              error: '#ED2124',
              'error-hover': '#CE0017',
              purple: '#7213EA',

              success: '#269924',
              info: '#00B8F5',
              warning: '#EEB82A',
              tooltipText: '#1E1E1E'
            }
          },
          dark: {
            dark: true,
            colors: {
              surface: '#1E1E1E',
              secondary: '#76d2ff',
              accent: '#00338D',
              darkThemeText: '#121212',
              background: '#121212',
              primary: '#FFA726',
              'on-primary': '#000000',
              'primary-hover': '#5472F5',
              'primary-border': '#3F51B5',
              error: '#FF6E6E',
              'error-hover': '#FF4C4C',
              purple: '#BB86FC',
              success: '#81C784',
              info: '#80D8FF',
              warning: '#FFD54F',
              yellow: '#FFEB3B',
              tooltipText: '#1E1E1E'
            }
          }
        }
      }
    }
  }
})
