<template>
  <div id="app" class="p-2">
    <div class="d-flex">


      <div class="w-100" v-if="!business_apollo">

              <p class="mb-3" v-if="business.logo">
                <img
                  :src="business.logo"
                  alt=""
                  class="rounded border-color mr-4"
                  width="40px"
                />
              </p>
             <small class="nameClient mb-2 d-inline" v-if="business.name">
             <i class="icon-flag mr-2"></i>
             <a class="text-primary cursor-pointer" v-if="(this.user.role_id == 1)" :href="'/dashboard/tabs/19?b-name='+business.name" target="_blank">{{ business.name }}</a>
             <span v-else class="font-weight-bold">{{ business.name }}</span>

             <a  class="ml-1 badge badge-primary text-white cursor-pointer" v-if="(this.user.role_id == 1)" :href="'/dashboard/tabs/19?b-id='+business.id" target="_blank">{{ business.id }}</a>
             </small>

            <div>

              <small class="mb-2" v-if="business.category_name"><i class="icon-book mr-2"></i><span>{{ business.category_name }}</span></small>
          
            </div>

             <small class="nameClient mb-2 d-inline" v-if="business.salaries"><i class="icon-users mr-2"></i><span>{{ business.salariesmin }} - {{ business.salaries }} employees</span>
             </small>

              <small class="mb-2" v-if="false">
              <a :href="'https://google.com/search?q='+ business.name + ' ' + business.city" target="_blank"> <i class="icon-google mr-2"></i></a>
              <a :href="'https://google.com/search?q='+ business.name + ' ' + business.city" target="_blank">
              <i class="icon-star ml-1" :class="business.stars > 0 ? 'text-warning' : 'text-secondary'"></i>
              <i class="icon-star ml-1" :class="business.stars > 1 ? 'text-warning' : 'text-secondary'"></i>
              <i class="icon-star ml-1" :class="business.stars > 2 ? 'text-warning' : 'text-secondary'"></i>
              <i class="icon-star ml-1" :class="business.stars > 3 ? 'text-warning' : 'text-secondary'"></i>
              <i class="icon-star ml-1" :class="business.stars > 4 ? 'text-warning' : 'text-secondary'"></i>
              </a>
              </small>
      </div>

      <div class="d-flex align-items-left flex-column col-9" v-if="business_apollo">
         <img :src="business.logo" alt="" class="mb-1" width="40" />
         <div class="d-flex align-items-left col-12 p-0 mt-1 ">
            <h5 class="">{{ business.name }}</h5>
         </div>
      </div>
      <div class="d-flex col-3 justify-content-end" v-if="business_apollo">
                             <a :href="business_apollo.linkedin_url"  v-if="business_apollo.linkedin_url" target="_blank"><i class="icon-linkedin text-primary"></i></a>
        <a :href="business_apollo.facebook_url" v-if="business_apollo.facebook_url" target="_blank"><i class="icon-facebook ml-2 mr-2 text-primary"></i></a>
        <a :href="business_apollo.twitter_url" v-if="business_apollo.twitter_url" target="_blank"><i class="icon-twitter mr-2 text-primary"></i></a>
      </div>
   

    </div>
    


    <div class="tab-content text-justify" >
      <div v-show="selectedTab === 1">        
        <ul class="d-flex-row">
          <li v-if="business.domain">
           <p class="font-12"><i class="icon-desktop mr-2"></i><a :href="'http://'+business.domain" target="_blank" class="text-primary" rel="noopener noreferrer">{{ business.domain }}</a></p>
          </li>

        <li v-if="business.address">
          <p class=" font-12"><i class="icon-location mr-2"></i>{{ business.address }}</p>
          </li>
         
          <li v-if="false">
            <Phone 
             :phone="business.phone"
             icon="icon-building""></Phone>
          </li>


          <li v-if="business_apollo && business_apollo.industry">
           <p class="font-12"><i class="icon-book mr-2"></i>{{ business_apollo.industry }}</p>
          </li>
          <li v-if="business_apollo && business_apollo.estimated_num_employees">
             <p class="font-12">
            <i class="icon-users mr-2"></i>
            <span class="font-12">{{
              business_apollo.estimated_num_employees
            }}</span><span class="ml-1  font-12">Employees</span></p>
          </li>
          <li v-if="business_apollo && business_apollo.founded_year"><i class="icon-home mr-2"></i>
        
            <span class="font-12">{{ business_apollo.founded_year }}</span>
          </li>
          <!-- <li>Revenue: <span class="ml-2">TEXTo</span></li> -->
          <!-- <li>Funding: <span class="ml-2">TEXTo</span></li> -->
          <!-- <li>Headquarters: <span class="ml-2">TEXTo</span></li> -->
        </ul>
            <p v-if="business_apollo && business_apollo.keywords" class="mt-3">Keywords :</p>
            <div class="row" v-if="business_apollo && business_apollo.keywords">
                <div class="col-12" v-for="tag in business_apollo.keywords">
                <span class="bg_grayKey rounded-lg px-2 font-10" > {{tag}}</span>

            </div>
            </div>

        <h6 v-if="business.snippet"  class="mt-4">{{$t('lang.label.summary')}}</h6>
        <p v-if="business.snippet" class="font-12">
          {{business.snippet}}
        </p>

     
      </div>

      <div v-show="selectedTab === 2">
        <h2>Funding</h2>
        <p>N/A</p>
      </div>

      <div v-show="null" class="mt-2"  v-if="business_apollo">
        <p class="mb-4">
          Current Technology : {{ business_apollo.industries.length }}
        </p>

        <div
          v-for="(tech, index) in business_apollo.industries"
          v-key="index"
        >
          <p>{{ tech }}</p>
        </div>
      </div>

     
    </div>
  </div>
</template>
<script>

import { mapState, mapActions } from "vuex";
import { statusBadgeMixin, urlMixin, logoMixin } from "@/_mixins/";
import Phone from "@/components/Common/Phone.vue";
import Tabs from "@/components/Common/Tabs.vue";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
export default {
  mixins: [urlMixin, logoMixin],
  components: {
    LoadingSpinner,
    Tabs,
    Phone
  },
  computed: {
    ...mapState({
      user: (state) => state.authentication.user,
    }),
  },
  data() {
    return {
      tabs: {
        1: {
          id: 1,
          name: "Summary",
        },
      },
      selectedTab: 1,
    };
  },
  props: {
    business: Object,
    business_apollo: Object,
  },
  mounted() {
  },
  methods: {
    loadTab(tab) {
      this.selectedTab = tab;
    },
  },
};
</script>
<style scoped>
.bg_grayKey{
    background-color: #eef0f2;
}
.font-10{
  font-size: 10px !important;
}
.font-12{
  font-size: 12px !important;
}
</style>