<template>
  <v-dialog v-model="dialog" max-width="500px">
    <v-card>
      <v-card-title>
        <span class="text-h5">{{ formTitle }}</span>
      </v-card-title>

      <v-card-text>
        <v-container>
          <v-form ref="form" v-model="valid">
            <v-text-field
              v-model="editedItem.company"
              label="Company Name"
              :rules="[v => !!v || 'Company is required']"
              required
            ></v-text-field>

            <v-text-field
              v-model="editedItem.role"
              label="Role"
              :rules="[v => !!v || 'Role is required']"
              required
            ></v-text-field>

            <v-select
              v-model="editedItem.status"
              :items="['Applied', 'Interview', 'Rejected', 'Offer']"
              label="Status"
            ></v-select>

            <v-text-field
              v-model="editedItem.dateApplied"
              label="Date Applied (YYYY-MM-DD)"
              type="date"
            ></v-text-field>

            <v-textarea
              v-model="editedItem.notes"
              label="Notes"
              rows="3"
            ></v-textarea>
          </v-form>
        </v-container>
      </v-card-text>

      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn plain color="primary" @click="close">
          Cancel
        </v-btn>
        <v-btn color="primary" variant="elevated" @click="save" :disabled="!valid">
          Save
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: 'JobModal',
  data() {
    return {
      dialog: false,
      valid: true,
      originalId: null,
      editedItem: {
        company: '',
        role: '',
        status: 'Applied',
        notes: '',
        dateApplied: new Date().toISOString().substring(0, 10),
      },
      defaultItem: {
        company: '',
        role: '',
        status: 'Applied',
        notes: '',
        dateApplied: new Date().toISOString().substring(0, 10),
      },
    }
  },
  computed: {
    formTitle() {
      return this.originalId ? 'Edit Application' : 'New Application'
    },
  },
  methods: {
    open(job) {
      if (job) {
        this.originalId = job.id;
        this.editedItem = { ...job };
      } else {
        this.originalId = null;
        this.editedItem = { ...this.defaultItem };
        this.editedItem.dateApplied = new Date().toISOString().substring(0, 10);
      }
      this.dialog = true;
    },
    close() {
      this.dialog = false;
      setTimeout(() => {
        this.editedItem = { ...this.defaultItem }
        if(this.$refs.form) this.$refs.form.resetValidation();
      }, 300);
    },
    save() {
      if(this.$refs.form.validate()) {
        if (this.originalId) {
          // Edit
          this.$store.dispatch('updateJobDetails', { id: this.originalId, ...this.editedItem });
        } else {
          // Create
          this.$store.dispatch('createJob', this.editedItem);
        }
        this.close();
      }
    },
  },
}
</script>
