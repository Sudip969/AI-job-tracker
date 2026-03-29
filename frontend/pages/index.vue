<template>
  <v-container fluid class="mt-4">
    <v-row class="mb-4">
      <v-col cols="12" class="d-flex justify-space-between align-center">
        <h2>Job Dashboard</h2>
        <v-btn color="primary" @click="openModal">
          <v-icon start>mdi-plus</v-icon>
          Add Job Application
        </v-btn>
      </v-col>
    </v-row>
    <ClientOnly>
      <KanbanBoard @edit="openModal" />
      <JobModal ref="jobModal" />
    </ClientOnly>
  </v-container>
</template>

<script>
export default {
  name: 'IndexPage',
  mounted() {
    // Fetch initial jobs from Vuex
    this.$store.dispatch('fetchJobs')
  },
  methods: {
    openModal(job = null) {
      // Access child component's open() method via ref
      if (this.$refs.jobModal) {
        this.$refs.jobModal.open(job); 
      }
    }
  }
}
</script>
