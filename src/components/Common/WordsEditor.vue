<template>
  <div>
    {{ desc }}

    <i
      v-if="!editnow"
      @click="editnow = true"
      class="cursor-pointer ml-2 icon-pencil text-primary"
    ></i>
    <i
      v-if="editnow"
      class="icon-close text-danger ml-1 cursor-pointer"
      @click="editnow = false"
    ></i>
    <span
      class="ml-4"
      v-if="type == 'targetKeyword'"
      v-bind:class="
        words.split(',').length > 100
          ? 'text-danger font-weight-bold'
          : 'text-success'
      "
    >
      Total Keywords {{ words.split(",").length }}</span
    >
    <div
      v-if="!editnow && words && type != 'opneaiprompts'"
      style="max-height:200px;overflow:scroll"
    >
      <small
        v-for="word in words.split(',')"
        class="text-lowercase bg-secondary text-white mx-1 "
      >
        |{{ word }}|
      </small>
    </div>
    <div
      v-if="!editnow && words && type == 'opneaiprompts'"
      style="max-height:200px;overflow:scroll"
    >
      <small class="mx-1 ">
        {{ words }}
      </small>
    </div>
    <div class="bg-light p-3" v-if="editnow">
      <textarea type="text" class="form-control" v-model="words" rows="5">
      </textarea>
      <button @click="updateWords()" class="btn btn-sm btn-primary mt-2">
        {{ $t("lang.button.save") }}
      </button>
    </div>
  </div>
</template>

<script>
import {
  adminService,
  targetSequencesService,
  targetsService
} from "@/_services";
import Fieldset from "@/components/Common/Fieldset.vue";

export default {
  components: {
    Fieldset
  },

  data() {
    return {
      editnow: false
    };
  },
  props: {
    desc: false,
    type: false,
    words: false,
    id: false
  },

  methods: {
    updateWords() {
      if (this.type == "opneaiprompts") {
        targetSequencesService
          .savePromptSequenceType(this.id, this.words)
          .then(response => {
            this.editnow = false;
          });
      } else {
        if (this.type == "targetKeyword") {
          if (this.words.split(",").length < 101) {
            targetsService
              .updateJobWords({ id: this.id, words: this.words })
              .then(res => {
                if (res) {
                  this.$swal({
                    type: "success",
                    title: "Update Words",
                    text: this.$t("lang.label.datasavedsuccessfully"),
                    showConfirmButton: false,
                    timer: 2000
                  });
                }
                this.editnow = false;

                this.$emit("update", { id: this.id, words: this.words });
              });
          } else {
            this.$swal({
              type: "error",
              title: "Max Words",
              text: "max words should be 100",
              showConfirmButton: false,
              timer: 2000
            });
          }
        } else {
          adminService
            .updateOliverVariables(this.words, this.type)
            .then(response => {
              this.editnow = false;
            });
        }
      }
    }
  }
};
</script>
