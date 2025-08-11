<template>
  <main class="main" :class="{ 'expand-main': isMenuCollapse }">

    <template v-if="!checkTimeValid">

      <LoadingOliver v-if="currentTimeValid" />

      <div class="row" v-else>
        <div class="col-12 col-md-10 offset-md-1 text-center " >
          <div class="alert alert-primary mx-5 my-2 px-2 py-4 ">
            <h6>
              <i class="fas fa-exclamation-triangle mr-2"></i>
              {{ $t("lang.label.lead_room_access")}}
             </h6>
          </div>

        </div>
      </div>

    </template>

    <template v-else>

    <LoadingOliver v-if="showSpinner" />
    <span v-if="error">{{error}}</span>

      <div class="p-2 px-3" v-if="tasks.length > 0">
      <small class="text-success"> Opportunity {{showTask}} of <span v-if="!loadingMore">{{tasks.length}}</span> <span v-if="loadingMore" class="loadingres mr-1 ml-1 spinner-border loading-spinner text-success"></span> preloaded</small>



      <div class="progress">
        <div
          class="progress-bar"
          role="progressbar"
          :style="getProgress()"
          aria-valuenow="25"
          aria-valuemin="0"
          aria-valuemax="100"
        ></div>
      </div>
      </div>

    <div v-if="showTask == 1 && !showSpinner && !error">
        <AdminTasks :key="3982348923489243" @showNext="loadNext($event)"></AdminTasks>
    </div>

    <div v-if="showTask > 1 && !showSpinner && !error" >
        <AdminTasks :key="linkId" @showNext="loadNext()" :linkId="linkId" :link="link"></AdminTasks>
    </div>
  </template>
  </main>
</template>

<script>
import moment from "moment";
import AdminTasks from "@/components/Opportunities/SingleOpportunity/AdminTasks.vue";
import { mapState } from "vuex";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import LoadingOliver from "@/components/LoadingOliver.vue";
import {
  opportunitiesService, adminService
} from "@/_services";
export default {
  name: 'AdminTasksPage',


  computed:  {
  ...mapState({
      isMenuCollapse: (state) => state.sidebar.isNavOpen,
      currentPage: (state) => state.opportunities.currentPage,
      loading: (state) => state.opportunities.loading,
      currentUser: (state) => state.authentication.user,
    }),
  },

  created(){
    if(this.currentUser.booker && !['Training', 'Suspended', 'Stopped', 'Rejected'].includes(this.currentUser.booker.status)){
      this.checkTime()
    } else {
      // redirigo a dashboard
      this.$router.push('/dashboard')
    }

  },

  data() {
    return {
      rangeTimeAvailable: {
        min: "08:00:00",
        max: "20:00:00"
      },
      checkTimeValid: false,
      currentTimeValid: true,
      loadTask: 1,
      showTask: 1,
      linkId: false,
      link: false,
      tasks:[],
      loadingMore: false,
      tasksProcessed: 0,
      showSpinner: false,
      error:""
    };
  },

  components: {
    AdminTasks,
    LoadingSpinner,
    LoadingOliver
  },
  methods:{
    checkTime(fromOpportunity = false){
    if(this.currentUser.id == 46129){
      // Usuario de prueba, no valido el tiempo
      this.checkTimeValid = true;
      this.currentTimeValid = true;
      return;
    }
      opportunitiesService.getCurrentTime()
        .then((res ) => {

          if(res){
            const currentTime = moment(res).format('HH:mm:ss');

            //Comparo si la currentTime esta dentro de las 8 a 20 horas

            //Sino se encuentra en el rango entonces muestro mensaje de aviso de no acceso Ejemplo min -> 08:00:00 max -> 20:00:00
            if(!(currentTime >= this.rangeTimeAvailable.min && currentTime <= this.rangeTimeAvailable.max)){

              if(fromOpportunity){

                this.checkTimeValid = false
                this.currentTimeValid = false;

              } else {

                this.currentTimeValid = false;

              }

            } else { //En este caso sigue curso normal de la carga de la vista
              this.checkTimeValid = true
            }

          } else {
            this.checkTimeValid = true
          }
      })
      .catch((err) => {
        this.checkTimeValid = true
        console.log(err)
      })
    },

    getProgress() {
      let percentage = (this.showTask * 100) / this.tasks.length;
      return "width: " + percentage + "%";
    },

    loadNext(tasks){
      this.checkTime(true)

      if(tasks){
        this.tasks = tasks
      }

      if(!this.loadingMore && this.showTask == (this.tasks.length)) {
          this.error = "We were unable to preload more, please refresh your browser";
          return;
      }


      this.error = "";

      if(this.loadingMore && this.showTask == (this.tasks.length-1)) {
          this.showSpinner = true;
          return;
      }

      this.tasksProcessed++;

      if((this.tasks.length - 2) <= this.tasksProcessed && !this.loadingMore){
         this.loadingMore = true;

          opportunitiesService.getNextTask().then(({ result, status }) => {
              if(result && status == '200' && result.task.length > 0) {
                  // Filtrar objetos de array2 que no existan en array1
                  const nuevosObjetos = result.task.filter(obj2 =>
                      !this.tasks.some(obj1 => obj1.link_id === obj2.link_id)
                  );

                  // Agregar al final del array1
                  this.tasks = [...this.tasks, ...nuevosObjetos];
              }

              this.loadingMore = false;
              if(this.showSpinner){

                this.showSpinner = false;
                if(tasks){
                  this.tasks = tasks
                }

                this.linkId = this.tasks[this.showTask].link_id
                this.link =  this.tasks[this.showTask]
                this.showTask++

                return;
              }

          });
      }


      this.linkId = this.tasks[this.showTask].link_id
      this.link =  this.tasks[this.showTask]
      this.showTask++


    }
  }

};
</script>
