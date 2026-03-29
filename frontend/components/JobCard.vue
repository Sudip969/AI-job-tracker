<template>
  <v-card 
    class="mb-3 job-card"
    :draggable="true" 
    @dragstart="onDragStart"
    elevation="2"
    variant="elevated"
    :ripple="false"
  >
    <v-card-text>
      <div class="d-flex justify-space-between align-start">
        <h3 class="text-h6 text-truncate font-weight-bold" style="max-width: 15ch;">{{ job.company }}</h3>
        <v-chip size="small" :color="statusColor">{{ job.status }}</v-chip>
      </div>
      <div class="text-subtitle-1 mt-1 text-grey-lighten-1">{{ job.role }}</div>
      
      <div class="text-caption mt-2 text-grey">
        <v-icon size="small" start>mdi-calendar</v-icon>
        Applied: {{ job.dateApplied }}
      </div>
      
      <div v-if="job.notes" class="mt-3 text-caption text-grey-darken-1 overflow-hidden" style="display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">
        <v-icon size="small" class="mr-1">mdi-note-text-outline</v-icon>
        {{ job.notes }}
      </div>

    </v-card-text>
    
    <v-card-actions class="pt-0">
      <v-spacer></v-spacer>
      <v-btn size="small" variant="text" color="primary" @click="$emit('edit', job)">
        Edit
      </v-btn>
      <v-btn size="small" variant="text" color="error" @click="deleteJob">
        Delete
      </v-btn>
    </v-card-actions>

    <v-dialog v-model="deleteDialog" max-width="400" persistent>
      <v-card>
        <v-card-title class="text-h5 text-error pt-4">Confirm Deletion</v-card-title>
        <v-card-text class="pb-2">
          Are you sure you want to delete your job application for <strong>{{ job.company }}</strong>?<br><br>
          <span class="text-grey">This action cannot be undone.</span>
        </v-card-text>
        <v-card-actions class="pa-4 pt-0">
          <v-spacer></v-spacer>
          <v-btn color="grey-darken-1" variant="text" @click="deleteDialog = false">Cancel</v-btn>
          <v-btn color="error" variant="elevated" @click="confirmDelete">Delete</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

  </v-card>
</template>

<script>
export default {
  name: 'JobCard',
  props: {
    job: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      deleteDialog: false
    }
  },
  computed: {
    statusColor() {
      const colors = {
        'Applied': 'blue',
        'Interview': 'orange',
        'Rejected': 'red',
        'Offer': 'green'
      };
      return colors[this.job.status] || 'grey';
    }
  },
  methods: {
    onDragStart(evt) {
      evt.dataTransfer.effectAllowed = 'move';
      evt.dataTransfer.dropEffect = 'move';
      evt.dataTransfer.setData('jobId', this.job.id);
    },
    deleteJob() {
      this.deleteDialog = true;
    },
    confirmDelete() {
      this.$store.dispatch('deleteJob', this.job.id);
      this.deleteDialog = false;
    }
  }
}
</script>

<style scoped>
.job-card {
  cursor: grab;
  transition: transform 0.2s, box-shadow 0.2s;
}
.job-card:active {
  cursor: grabbing;
}
.job-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}
</style>
