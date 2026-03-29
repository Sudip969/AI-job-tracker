<template>
  <v-container class="mt-4">
    <v-row class="mb-4">
      <v-col cols="12">
        <h2 class="text-h4 font-weight-bold mb-2 d-flex align-center"><v-icon start>mdi-creation</v-icon> AI Resume Analyzer</h2>
        <p class="text-grey">Paste your resume and the job description below to get AI-powered insights, missing keywords, and improvement suggestions.</p>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="6">
        <v-card variant="elevated" elevation="2">
          <v-card-title>Target Job Description</v-card-title>
          <v-card-text>
            <v-textarea
              v-model="jobDescription"
              placeholder="Paste the job requirements here..."
              rows="10"
              variant="outlined"
              auto-grow
            ></v-textarea>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card variant="elevated" elevation="2">
          <v-card-title>Your Resume</v-card-title>
          <v-card-text>
            <v-textarea
              v-model="resumeText"
              placeholder="Paste your resume content here..."
              rows="10"
              variant="outlined"
              auto-grow
            ></v-textarea>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" class="text-center">
        <v-btn
          color="accent"
          size="x-large"
          class="px-8 mt-2 mb-6"
          :loading="loading"
          @click="analyze"
          :disabled="!jobDescription || !resumeText"
        >
          <v-icon start>mdi-creation</v-icon>
          Analyze Resume
        </v-btn>
      </v-col>
    </v-row>

    <v-row v-if="analysisResult || error">
      <v-col cols="12">
        <v-card elevation="3" class="pa-4 bg-surface-variant">
          <v-card-title v-if="!error" class="text-h5 text-primary mb-2">
            <v-icon start>mdi-robot-outline</v-icon> Feedback Analysis
          </v-card-title>
          
          <v-card-text v-if="error">
            <v-alert type="error" variant="tonal">{{ error }}</v-alert>
          </v-card-text>

          <v-card-text v-else style="white-space: pre-wrap; font-family: monospace; font-size: 1.1em; line-height: 1.6;">
            {{ analysisResult }}
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: 'AnalyzerPage',
  data() {
    return {
      jobDescription: '',
      resumeText: '',
      analysisResult: null,
      loading: false,
      error: null
    }
  },
  methods: {
    async analyze() {
      this.loading = true;
      this.error = null;
      this.analysisResult = null;

      try {
        const response = await $fetch('http://localhost:5000/analyze', {
          method: 'POST',
          body: {
            jobDescription: this.jobDescription,
            resumeText: this.resumeText
          }
        });
        
        if (response.analysis) {
          this.analysisResult = response.analysis;
        } else {
          this.error = 'No feedback received. Please check backend setup.';
        }
      } catch (err) {
        console.error('API Error:', err);
        // Display user friendly error
        let msg = 'Failed to connect to AI server.';
        if(err.data && err.data.error) msg = msg + ' Detail: ' + err.data.error;
        this.error = msg;
      } finally {
        this.loading = false;
      }
    }
  }
}
</script>
