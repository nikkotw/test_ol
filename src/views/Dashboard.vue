<template>
  <section class="campaign">
    <Header :user="user" />
    <main class="main  animated fadeIn faster" :class="{ 'expand-main' : isMenuCollapse }">
      <ViewDashboard v-if="!hasPermissions('adminClients')"></ViewDashboard>
      <DashboardAdmin v-else></DashboardAdmin>
    </main>
  </section>
</template>

<script>
import { mapState, mapActions } from "vuex";
import Header from "@/components/Header.vue";
import ViewDashboard from "@/components/Dashboard/ViewDashboard.vue";
import DashboardAdmin from "@/components/Dashboard/DashboardAdmin.vue";
import ToastNotifications from "@/components/ToastNotifications.vue";
import {
  adminService
} from "@/_services";


export default {

  data(){
    return{
        pmethods:[],
        loading:true
    }
  },
   mounted(){
    //window.onbeforeunload  = null;   

    if (this.$route.query.code) {
      let code = this.$route.query.code;
      adminService.sendCodeGoogle(code).then((res) => {
        if (res) {
          this.$swal({
            type: "success",
            title: "success",
            text: "account synced successfully",
            showConfirmButton: false,
            timer: 2000,
          });
        }
      });
    }

    this.udpdateHeader(this.$route.name);
    this.setCurrentRouteChild({child:''});    


  },

  created() {
    this.changeHeaderTab({ tab: "ALL" });
    if (typeof this.$route.params.id !== "undefined") {
      this.changeHeaderTab({ tab: "SELECTED" });
    }
  },

  components: {
    ToastNotifications,
    ViewDashboard,
    DashboardAdmin
  },

  computed: {
    ...mapState({
      headerTab: state => state.header.tab,
      isMenuCollapse: state => state.sidebar.isNavOpen,

      paymentMethods: state => state.billings.all
    }),

    user() {
      return this.$store.state.authentication.user;
    },
  },

  methods: {
    ...mapActions("header", {
      changeHeaderTab: "changeTab"
    }),
     ...mapActions("headertopbar", {
         setCurrentRoute:"setRoute",
         setCurrentRouteChild:"setRouteChild"
    }),
    hasPermissions(perm){
      return this.$store.getters['authentication/hasPermissions'](perm)
    },
     udpdateHeader(route){
      this.setCurrentRoute({page:route});
    },
  }
};
</script>
