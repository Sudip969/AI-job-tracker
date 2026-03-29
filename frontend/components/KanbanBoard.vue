<template>
  <v-row class="kanban-board" wrap>
    <v-col 
      cols="12" 
      sm="6" 
      md="3" 
      v-for="status in statuses" 
      :key="status"
    >
      <v-card 
        variant="flat" 
        :color="columnColor"
        class="kanban-column pb-2" 
        height="100%"
        @dragover.prevent="onDragOver"
        @dragenter.prevent="onDragEnter"
        @drop="onDrop($event, status)"
      >
        <v-card-title class="font-weight-bold text-center pb-0 pt-3">
          {{ status }} ({{ jobsByStatus(status).length }})
        </v-card-title>
        <v-divider class="my-3"></v-divider>
        
        <v-card-text class="d-flex flex-column gap-2" style="min-height: 200px">
          <!-- Iterate over jobs for this status -->
          <JobCard 
            v-for="job in jobsByStatus(status)" 
            :key="job.id" 
            :job="job" 
            @edit="openEditModal" 
          />
          <div v-if="jobsByStatus(status).length === 0" class="text-center text-grey text-caption mt-8">
            Drop jobs here
          </div>
        </v-card-text>
      </v-card>
    </v-col>
  </v-row>
</template>

<script>
export default {
  name: 'KanbanBoard',
  data() {
    return {
      statuses: ['Applied', 'Interview', 'Rejected', 'Offer']
    }
  },
  computed: {
    jobs() {
      return this.$store.state.jobs;
    },
    columnColor() {
      // Lighten for Light Mode, Darken for Dark Mode
      return this.$vuetify.theme.global.name === 'dark' ? 'grey-darken-3' : 'grey-lighten-3';
    }
  },
  methods: {
    jobsByStatus(status) {
      return this.jobs.filter(j => j.status === status);
    },
    openEditModal(job) {
      this.$emit('edit', job);
    },
    onDragOver(evt) {
      evt.dataTransfer.dropEffect = 'move'
    },
    onDragEnter(evt) {
      // Optional stylistic updates
    },
    onDrop(evt, newStatus) {
      const jobId = evt.dataTransfer.getData('jobId');
      if(jobId) {
        this.$store.dispatch('updateJobStatus', { id: jobId, status: newStatus });
      }
    }
  }
}
</script>

<style scoped>
.kanban-column {
  border-radius: 8px;
  transition: background-color 0.2s;
}
</style>
