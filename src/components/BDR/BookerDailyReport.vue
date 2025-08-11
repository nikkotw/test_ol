<template>
  <section class="ml-0 pl-0 info w-100 col-sm-12">
    <main class="main animated fadeIn faster" :class="{ 'expand-main': isMenuCollapse }">
        <LoadingSpinner v-if="loading" />
      <div class="container-fluid" v-if="!loading">
        <div class="row">
          <div class="col-12">
            <h1>Booker Daily Report</h1>
          </div>
        </div>

        <!-- Acordeones dinámicos -->
        <div id="accordion">
          <div class="card mt-2" v-for="(item, index) in reports" :key="index">
            <div
              class="card-header p-0 d-flex align-items-center"
              :id="'heading-' + index"
            >
              <button
                class="btn btn-link w-100 text-left"
                type="button"
                data-toggle="collapse"
                :data-target="'#collapse-' + index"
                aria-expanded="false"
                :aria-controls="'collapse-' + index"
              >
                {{ item.date_sintesis }}
              </button>
            </div>

            <div
              class="collapse"
              :id="'collapse-' + index"
              :aria-labelledby="'heading-' + index"
              data-parent="#accordion"
            >
              <div class="card-body" v-html="item.response">
                
              </div>
            </div>
          </div>
        </div>

 
      </div>
    </main>
  </section>
</template>

<script>
import { bookersService } from "@/_services";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import { mapState, mapActions } from "vuex";
export default {
  name: "BookerDailyReport",
    computed: {
    ...mapState({
        currentUser: (state) => state.authentication.user,
      isMenuCollapse: (state) => state.sidebar.isNavOpen,
    }),
    },
  components: {    
    LoadingSpinner,
  },
  data() {
    return {
      loading: false,
      isMenuCollapse: false,
      reports: [ 
      ],
    };
  },
  created() {
    this.loading = true;
    this.getDailyReports()
  },

methods: {
     getDailyReports() {
        console.log("Cargando reportes diarios para el booker:", this.currentUser.id);
    bookersService.getBookerDailyReports(this.currentUser.id)
      .then(response => {
        console.log("Reportes cargados:", response);
        this.reports = response; 
        this.loading = false;
      })
      .catch(error => {
        console.error("Error al cargar los reportes:", error);
      });
  },
},
 
};
</script>
