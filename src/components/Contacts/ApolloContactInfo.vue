<template>

      <button
         @click="businessContactEnrich()"
         class="float-left btn btn-outline-dark rounded-pill">
         <small>
         <i class="icon-search"></i><span class="ml-2">{{$t('lang.orders.name_link_banner')}}</span>
         {{result}}
         <span v-if="false" class="loadingres spinner-border  loading-spinner"></span>
         </small>
      </button>

</template>


<script>
import { apolloService} from "@/_services";

export default {
   data(){
      return{
            result:false
      }
   },
   props:{
      business_contact_id:false
   },
   methods: {
       businessContactEnrich(id){
         apolloService.businessContactEnrich(this.business_contact_id).then(result => {
           this.result = result
         })
    },
   }

}
</script>
