<template>
    <section>
      <div v-if="full">
        <div class="col-md-12" v-if="loading" style="width: 80px">
          <LoadingSpinnerBar></LoadingSpinnerBar>
        </div>
        <div v-else class="row text-black border m-2">
          <small>Total apollo: {{targetresult.total_contacts}}</small>
          <div
          v-if="targetresult.total_contacts > 0"
          class="progress border bg-secondary"
          :style="'height: 21px;padding-right:10px; padding-left:5px'">
            <div
            class="progress-bar pt-2  bg-secondary"
            role="progressbar"
            :style="'width: 100%;margin-top: -7px;'">

              <div class="row  px-2">
                <ProgressBar  
                v-if="targetresult.used_target > 0"
                :title="'Used'" 
                :quantity="targetresult.used_target" 
                :total="parseInt(total)"></ProgressBar>
                <ProgressBar 
                v-else
                :title="'Used'" 
                :quantity="0" 
                :total="parseInt(total)"></ProgressBar>
              </div>
              <span v-if="loading"  class="loadingres mr-1 ml-1 spinner-border loading-spinner text-white"></span>
            </div>
          </div>
        </div>
      </div>
        <div v-if="!full && targetresult.imported">
            <span class=" text-danger pb-1" v-if="finished()"><i class="icon-warning float-right m-1" ></i>Finished</span>
            <span class="badge w-100" :class="getclass()"> <i class="icon-email"></i> {{getPercentage()}} % <small>(of {{(targetresult.imported/1000).toFixed(1)}}K imported)</small></span>
            <span class="badge w-100" :class="getclassUsed()" v-if="targetresult.success && (targetresult.avg_emails < 15)"><i class="icon-search"></i>  {{ (targetresult.success * 100).toFixed(1) }}% search success,
            <small> {{((total - targetresult.imported)/1000).toFixed(1)}}K</small> remaining</span>

            <span class="badge w-100" :class="getclassUsed()" v-if="!targetresult.success && (targetresult.avg_emails < 15)"><i class="icon-search"></i>  0
            <small>remaining: {{total - targetresult.imported}}</small></span>

            <span class="badge w-100" :class="getclassSent()" > <i class="icon-mail"></i>  F.C {{targetresult.avg_emails}}</span>
            <span class=" text-danger" v-if="!finished() && targetresult.avg_emails < 10"><i class="icon-warning float-left m-1" ></i> <small>({{targetresult.avg_emails}} F.C avg 3 days)</small></span>
            <br>
         

        </div>
        <div v-if="!full && !targetresult.imported">
          - no info -
        </div>
    </section>
</template>

<script>
import { targetsService } from "@/_services";

import ProgressBar from "@/components/Common/ProgressBar.vue"; 
import LoadingSpinnerBar from "@/components/LoadingSpinnerBar.vue";



export default {
  data() {
    return { 
      targetresult:[],
      loading:true,
      total: 0
    }
  },
  components:{
    ProgressBar,
    LoadingSpinnerBar
  },
  props: {
    target_id:false,
    full:{
      type:Boolean,
      default:false
    }
  },

  created() {
    this.loading = true;
      targetsService.getTargetApolloDetails(this.target_id).then((result) => {
          if(result[0] != undefined){
            this.targetresult = result[0]
            if(!this.targetresult.avg_emails){
              this.targetresult.avg_emails = 0
            }
          }

          if(parseInt(this.targetresult.imported) >= parseInt(this.targetresult.total_contacts)) {
            this.total = this.targetresult.imported
          }else{
            this.total = this.targetresult.total_contacts
          }
          this.loading=false
      });
  },

  methods: {  
    potentialTotal(){
      if(this.targetresult.total_contacts > this.targetresult.imported){
        return true
      }
      return false
    },  
    calculatedetails(){
      this.loading = true;
      targetsService.calculateDetails(this.target_id).then((result) => {
        this.loading = false;
      });
    },
    getPercentage(){
      if(this.total)
       return ((this.targetresult.used_target * 100) / this.total).toFixed(2);
    },
    getclass(){
      if(((this.targetresult.used_target * 100) / this.total).toFixed(2) > 90){
        return "badge-danger text-white";
      }
      if(((this.targetresult.used_target * 100) / this.total).toFixed(2) > 60){
        return "badge-warning text-white";
      }
      return "badge-success text-white";
    },
    getclassSent(){

      if(this.targetresult.avg_emails < 15){
        return "badge-danger text-white";
      }
      if(this.targetresult.avg_emails < 20){
        return "badge-warning text-white";
      }
      return "badge-success text-white";
    },
    finished(){
      if(this.getPercentage() > 90 && targetresult.avg_emails == 0){
        return true;
      }
      return false;
    },
    getclassUsed(){
      if(this.targetresult.success < 0.1){
        return "badge-danger text-white";
      }
      if(this.targetresult.success < 0.5){
        return "badge-warning text-white";
      }
      return "badge-success text-white";
    }
  }

}
</script>