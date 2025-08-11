<template>
    <div class="container-fluid">
      <div class="table-responsive">
        <table class="table table-bordered text-center">
          <thead class="thead-light">
            <tr>
              <th></th>
              <th v-for="hour in 24" :key="hour">{{ hour - 1 }}h</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(day, dayIndex) in days" :key="dayIndex">
              <th class="align-middle">{{ day }}</th>
              <td
                v-for="hour in 24"
                :key="hour"
                :style="{ backgroundColor: getRedIntensity(getValue(dayIndex, hour - 1)) }"
                class="cell-square"
              >
                <span class="text-dark font-weight-bold">
                  {{ getValue(dayIndex, hour - 1) || "" }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
  
      <!-- <div class="bg-secondary text-white text-center py-2 rounded-pill mb-3">
        Total
      </div> -->
  
      <!-- <div class="text-center mb-2">
        <button
          v-for="category in categories"
          :key="category"
          class="btn btn-outline-secondary m-1"
          @click="activeCategory = category"
          :class="{ active: activeCategory === category }"
        >
          {{ category }}
        </button>
      </div> -->
    </div>
  </template>
  
  <script>
  export default {
    name: "CallsPerDays",
    props: {
      data: {
        type: Array,
        required: true,
      },
    },
    computed: {
        days() {
            return [
            this.$t("lang.label.monday"),
            this.$t("lang.label.tuesday"),
            this.$t("lang.label.wednesday"),
            this.$t("lang.label.thursday"),
            this.$t("lang.label.friday"),
            this.$t("lang.label.saturday"),
            this.$t("lang.label.sunday"),
            ];
        },
    },
    data() {
      return {
        categories: [
          "Positif",
          "Neutre",
          "Pas De Réponse",
          "Secrétariat",
          "Mauvais Numéro",
          "Contact Hors Cible",
          "Entreprise Hors Cible",
          "Négatif",
        ],
        activeCategory: "Positif",
      };
    },
    methods: {
      getValue(dayIndex, hour) {
        const cell = this.data.find(
          (item) =>
            item.dayIndex === dayIndex &&
            item.hour === hour &&
            item.category === this.activeCategory
        );
        return cell ? cell.value : 0;
      },
      getRedIntensity(value) {

        if (!value || value <= 0) return 'rgb(255, 230, 230)'

        const maxValue = 100
        const factor = Math.min(value, maxValue) / maxValue

        const greenBlue = Math.floor(230 - (factor * 180))

        return `rgb(255, ${greenBlue}, ${greenBlue})`
       }

    },
  };
  </script>
  
  <style scoped>
  .cell-square {
    width: 35px;
    height: 35px;
    padding: 0;
  }
  .btn.active {
    font-weight: bold;
  }
  </style>
  