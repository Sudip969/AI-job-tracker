<template>
  <v-app>
    <v-app-bar color="primary" elevation="2">
      <v-app-bar-title>
        <div class="d-flex align-center">
          <v-icon start>mdi-zodiac-libra</v-icon>
          AI Job Tracker
        </div>
      </v-app-bar-title>
      <v-spacer></v-spacer>
      <v-btn icon @click="toggleTheme" class="mr-2">
        <v-icon>{{ isDark ? 'mdi-weather-sunny' : 'mdi-weather-night' }}</v-icon>
      </v-btn>
      <v-btn to="/" text>Dashboard</v-btn>
      <v-btn to="/analyzer" text color="accent">AI Analyzer</v-btn>
    </v-app-bar>
    <v-main>
      <NuxtPage />
    </v-main>
  </v-app>
</template>

<script>
export default {
  computed: {
    isDark() {
      return this.$vuetify.theme.global.name === 'dark'
    }
  },
  methods: {
    toggleTheme() {
      this.$vuetify.theme.global.name = this.isDark ? 'light' : 'dark'
    }
  }
}
</script>
