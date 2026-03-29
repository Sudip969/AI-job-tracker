import { createStore } from 'vuex'

const store = createStore({
  state() {
    return {
      jobs: []
    }
  },
  mutations: {
    setJobs(state, jobs) {
      state.jobs = jobs
    },
    addJob(state, job) {
      state.jobs.unshift(job)
    },
    updateJob(state, updatedJob) {
      const index = state.jobs.findIndex(j => j.id === updatedJob.id)
      if (index !== -1) {
        state.jobs.splice(index, 1, updatedJob)
      }
    },
    removeJob(state, id) {
      state.jobs = state.jobs.filter(j => j.id !== id)
    }
  },
  actions: {
    async fetchJobs({ commit }) {
      try {
        const response = await $fetch('http://localhost:5000/jobs')
        commit('setJobs', response)
      } catch (err) {
        console.error('Error fetching jobs:', err)
      }
    },
    async createJob({ commit }, jobData) {
      try {
        const newJob = await $fetch('http://localhost:5000/jobs', {
          method: 'POST',
          body: jobData
        })
        commit('addJob', newJob)
      } catch (err) {
        console.error('Error creating job:', err)
      }
    },
    async updateJobStatus({ commit, state }, { id, status }) {
      try {
        const existingJob = state.jobs.find(j => j.id === id)
        if (!existingJob) return;

        const updatedJob = await $fetch(`http://localhost:5000/jobs/${id}`, {
          method: 'PUT',
          body: { ...existingJob, status }
        })
        commit('updateJob', updatedJob)
      } catch (err) {
        console.error('Error updating status:', err)
      }
    },
    async updateJobDetails({ commit }, job) {
      try {
        const updatedJob = await $fetch(`http://localhost:5000/jobs/${job.id}`, {
          method: 'PUT',
          body: job
        })
        commit('updateJob', updatedJob)
      } catch (err) {
        console.error('Error updating job:', err)
      }
    },
    async deleteJob({ commit }, id) {
      try {
        await $fetch(`http://localhost:5000/jobs/${id}`, {
          method: 'DELETE'
        })
        commit('removeJob', id)
      } catch (err) {
        console.error('Error deleting job:', err)
      }
    }
  }
})

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(store)
})
