<template>
  <div>
    


    <nav id="main-navbar" class="navbar navbar-expand-lg notCollapseNav" :class="isMobile ? 'mobilenav' : ''">

         <button v-show="false" class="navbar-toggler float-left position-absolute left0 card bg-primary" type="button" data-toggle="collapse" data-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation" ref="toggleMenu2">
            <span class="icon-more_horiz text-white"></span>
          </button>


      <div class="collapse navbar-collapse" :style="bgGrayBooker" id="navbarSupportedContent">
        <ul class="navbar-nav">
          <img :src="logo"  v-if="!isMobile"
            :class="user.role_id == 2 && user.team_role_id == 2 ? 'rounded mx-auto d-block mb-4 logoMerciHubert' : 'rounded mx-auto d-block mb-4 logooliver'" />

          <div v-if="menu && !isBdrUser(['Screening', 'Onboarding', 'Rejected (interview)', 'Outdated', 'Rejected (trial)', 'Stopped'])">
            <div v-if="(agency_signed && user.role_id != 4)
              || (user.role_id == 4 && user.order_created == 1)">
              <div v-for="(link, index) in menu" :key="index" >
                <router-link :class="hoverClassBooker" v-if="!link.submenu" :to="link.linkTo" @mousedown.native="
                  checkPlan(index)
                    ? mousedown(link.linkTo)
                    : restrictedAccess()
                  ">
                  <li class="nav-item py-0 px-1 m-0" :style="bgGrayBooker"  v-if="checkRol(index)" @click="openCloseSubmenu(null, true)">

                    <div :class="'text-left my-0 py-1 ' + textDark " class="nav-link">
                      <div class="d-inline "">
                        <i :class="[link.icon, textDark]" ></i>
                        <small  class="pl-0"
                          v-if="false && link.linkTo == '/opportunities'">
                          <transition enter-active-class="animated tada">
                            <span v-show="notifications > 0 &&
                              !(
                                user.team_role_id !== undefined &&
                                user.team_role_id == 3
                              )
                              " enter-active-class="animated tada" class="
                                minimize-linkedin
                                mr-1
                                position-absolute
                                float-right
                                btn btn-sm btn-primary
                              ">
                              {{ notifications }}
                            </span>
                          </transition>
                        </small>
                      </div>
                      <span class="item-name ml-2 " :class="textDark">
                        <span class="title">{{ link.name }}</span>

                        <span v-if="link.count && link.count != '0'" class="ml-1 p-0 circle bg-primary text-center">{{
                          link.count }}</span>
                        <span v-if="link.hasCounter && !link.count"
                          class="ml-1 p-0 circle bg-primary text-center">...</span>
                      </span>
                    </div>
                  </li>
                </router-link>

                <!-- si tiene submenu -->
                <div class="d-inline p-0 m-0" v-else>
                     
                  <li class="nav-item py-1 px-1 " v-if="checkRol(index)">
                    <div class="text-left pl-2">
                      <i class="text-white" :class="link.icon"></i>
                      <span @click="openCloseSubmenu(link.id)" class="ml-2 cursor-pointer text-white">
                        {{ link.name }}
                      <small v-if="link.showSubmenu" ><i class="text-white fa-solid fa-chevron-down"></i></small>
                      <small v-else ><i class="text-white fa-solid fa-chevron-up"></i></small>
                      <small v-if="link.hasTasks && false" ><i class="ml-2 text-primary icon-circle"></i></small>
                      </span>
                
                      
                      
                      <template v-if="link.showSubmenu">

                        <div class="h6" v-for="(sublink, i) in linkSubmenu(link.submenu) " :key="i">
                          <router-link :class="hoverClassBooker" :to="sublink.linkTo" @mousedown.native="
                            checkPlan(index)
                              ? mousedown(sublink.linkTo)
                              : restrictedAccess()
                            ">
                  <li class="nav-item my-2 px-0 py-0">

                    <div 
                      class="text-left small ml-0 pl-2 pr-0 nav-link my-0 py-0">
                      <div class="d-inline">
                        <i :class="sublink.icon"></i>
                        <small  class="pl-0"
                          v-if="false && sublink.linkTo == '/opportunities'">
                          <transition enter-active-class="animated tada">
                            <span v-show="notifications > 0 &&
                              !(
                                user.team_role_id !== undefined &&
                                user.team_role_id == 3
                              )
                              " enter-active-class="animated tada" class="
                                            minimize-linkedin
                                            mr-1
                                            position-absolute
                                            float-right
                                            btn btn-sm btn-primary
                                          ">
                              {{ notifications }}
                            </span>
                          </transition>
                        </small>
                      </div>
                      <span class="title-name ml-1">
                        <span class="title">{{ sublink.name }}</span>
                        <span v-if="sublink.count && sublink.count != '0'"
                          class="ml-1 p-0 circle bg-primary text-center">{{ sublink.count }}</span>
                        <span v-if="sublink.hasCounter && !sublink.count"
                          class="ml-1 p-0 circle bg-primary text-center">...</span>
                      </span>
                    </div>
                  </li>
                  </router-link>
                </div>
              </template>
            </div>
            </li>
          </div>

<span v-if="
  minlink &&
  link.linkTo == '/dashboard' &&
  $route.fullPath !== '/mysearchs/mysearch' &&
  $route.fullPath !== '/mysearchs'
" @click="toggleMinLink()" class="
                    pb-4
                    align-center
                    position-absolute
                    p-1
                    notif
                    cursor-pointer
                    text-white
                  ">
  <strong class="ease-in-out bg-primary pt-1 px-1 mb-2 rounded">
    <i class="icon-plus"></i></strong>
</span>

<span v-if="
  minondemand &&
  link.linkTo == '/dashboard' &&
  $route.fullPath !== '/mysearchs/mysearch' &&
  $route.fullPath !== '/mysearchs'
" @click="toggleMinOndemand()" class="
                    pb-4
                    align-center
                    position-absolute
                    p-1
                    notif
                    cursor-pointer
                    text-white
                  ">
  <strong class="ease-in-out bg-primary pt-1 px-1 mb-2 rounded">
    <i class="icon-plus"></i></strong>
</span>
</div>
</div>
<div v-if="user.role_id == 4 || user.role_id == 3">
  <router-link :class="hoverClassBooker" :to="'/onboarding'" @mousedown.native="mousedown('/onboarding')">
    <li class="nav-item py-0 px-1 m-0">
      <div :class="isUserBilling ? 'billingClassMenu nav-link text-left' : 'nav-link text-left'" href>
        <div class="d-inline" >
          <i class="icon-clock"></i>
        </div>
        <span class="item-name ml-2 d-flex">
          <span class="title">
            {{ $t("lang.onBoarding.onboarding") }}
            <span
              v-if="user.role_id == 4 && loadingStatusOnboarding && user.order_created != '0' && computedStatusOnboarding != 0"
              class="ml-1 p-0 circle bg-primary text-center">
              {{ computedStatusOnboarding }}
            </span>
            <span v-else>
              <span v-if="computedStatusOnboarding != 0" class="ml-1 p-0 circle bg-primary text-center">
                {{ computedStatusOnboarding }}
              </span>
            </span>
          </span>
        </span>
      </div>
    </li>
  </router-link>
</div>

<!-- Team -->
<div v-if="user.role_id == 4">
  <router-link :class="hoverClassBooker" :to="'/my_team'" @mousedown.native="mousedown('/my_team')">
    <li class="nav-item py-0 px-1 m-0">
      <div :class="isUserBilling ? 'billingClassMenu nav-link text-left' : 'nav-link text-left'" href>
        <div class="d-inline" >
          <i class="icon-tree"></i>
        </div>
        <span class="item-name ml-2 d-flex">
          <span class="title">
            {{ $t("lang.label.team") }}
          </span>
        </span>
      </div>
    </li>
  </router-link>
</div>

<!-- Calnedar -->
<div v-if="user.role_id == 4 || user.role_id == 3">
  <router-link :class="hoverClassBooker" :to="'/calendar_config'" @mousedown.native="mousedown('/my_team')">
    <li class="nav-item py-0 px-1 m-0">
      <div :class="isUserBilling ? 'billingClassMenu nav-link text-left' : 'nav-link text-left'" href>
        <div class="d-inline" >
          <i class="icon-calendar"></i>
        </div>
        <span class="item-name ml-2 d-flex">
          <span class="title">
            Calendar
          </span>
        </span>
      </div>
    </li>
  </router-link>
</div>

<div v-if="user.role_id == 4 || user.role_id == 3">
  <router-link :class="hoverClassBooker" :to="'/blacklist'" @mousedown.native="mousedown('/my_team')">
    <li class="nav-item py-0 px-1 m-0">
      <div :class="isUserBilling ? 'billingClassMenu nav-link text-left' : 'nav-link text-left'" href>
        <div class="d-inline" >
          <i class="icon-globe"></i>
        </div>
        <span class="item-name ml-2 d-flex">
          <span class="title">
            Blacklist
          </span>
        </span>
      </div>
    </li>
  </router-link>
</div>

<!-- Admin Tasks -->
<div v-if="user.role_id == 2 && user.team_role_id == 2">
  <router-link :class="hoverClassBooker" :to="'/allbdr/2'" @mousedown.native="mousedown('/allbdr/2')">
    <li class="nav-item py-0 px-1 m-0" :style="bgGrayBooker">
      <div class="nav-link text-left" href>
        <div class="d-inline  " >
          <i class="icon-handshake-o" :class="textDark"></i>
        </div>
        <span class="item-name ml-2 d-flex" :class="textDark">
          <span class="title">
            Booker Tasks
          </span>
        </span>
      </div>
    </li>
  </router-link>

  <router-link :class="hoverClassBooker" :to="'/allbdr/5'" @mousedown.native="mousedown('/allbdr/5')">
    <li class="nav-item py-0 px-1 m-0" :style="bgGrayBooker">
      <div class="nav-link text-left my-0" :class="textDark" href>
        <div class="d-inline" >
          <i class="fa fa-medal" :class="textDark"></i>
        </div>
        <span class="item-name ml-2 d-flex" :class="textDark">
          <span class="title">
            Booker Ranking
          </span>
        </span>
      </div>
    </li>
  </router-link>

  <router-link :class="hoverClassBooker" :to="'/allbdr/16'" @mousedown.native="mousedown('/allbdr/16')" v-if="user.role_id == 2 && user.booker && user.booker.status == 'Booker Manager'">
    <li class="nav-item py-0 px-1 m-0" :style="bgGrayBooker">
      <div class="nav-link text-left my-0" :class="textDark" href>
        <div class="d-inline" >
          <i class="fa fa-line-chart" :class="textDark"></i>
        </div>
        <span class="item-name ml-2 d-flex" :class="textDark">
          <span class="title">
            Booker Manager
          </span>
        </span>
      </div>
    </li>
  </router-link>

  <router-link :class="hoverClassBooker" :to="'/allbdr/10'" @mousedown.native="mousedown('/allbdr/10')">
    <li class="nav-item py-0 px-1 m-0" :style="bgGrayBooker">
      <div class="nav-link text-left" :class="textDark" href>
        <div class="d-inline" :class="isMenuCollapse ? ' mx-auto' : ''">
          <i class="fa fa-money-bills" :class="textDark"></i>
        </div>
        <span class="item-name ml-2 d-flex" :class="textDark">
          <span class="title">
            Booker Payment
          </span>
        </span>
      </div>
    </li>
  </router-link>

  <router-link :class="hoverClassBooker" :to="'/admin-tasks'" @mousedown.native="mousedown('/my_team')" 
  v-if="user.booker && !['Training', 'Suspended', 'Stopped', 'Rejected (interview)', 'Rejected (trial)'].includes(user.booker.status)">
    <li class="nav-item py-0 px-1 m-0" :style="bgGrayBooker">
      <div class="nav-link text-left" :class="textDark" href>
        <div class="d-inline" >
          <i class="icon-bullhorn" :class="textDark"></i>
        </div>
        <span class="item-name ml-2 d-flex" :class="textDark">
          <span class="title">
            Lead Room
          </span>
        </span>
      </div>
    </li>
  </router-link>
    <router-link :class="hoverClassBooker" :to="'/daily-reports'" @mousedown.native="mousedown('/my_team')" 
  v-if="user.booker && !['Training', 'Suspended', 'Stopped', 'Rejected (interview)', 'Rejected (trial)'].includes(user.booker.status)">
    <li class="nav-item py-0 px-1 m-0" :style="bgGrayBooker">
      <div class="nav-link text-left" :class="textDark" href>
        <div class="d-inline" >
          <i class="icon-clock-o" :class="textDark"></i>
        </div>
        <span class="item-name ml-2 d-flex" :class="textDark">
          <span class="title">
            Daily Reports
          </span>
        </span>
      </div>
    </li>
  </router-link>

  <router-link  :class="hoverClassBooker" :to="'/booker-onboarding'" >
    <li class="nav-item py-0 px-1 m-0" :style="bgGrayBooker">
      <div class="nav-link text-left" :class="textDark" href>
        <div class="d-inline" >
          <i class="icon-handshake-o" :class="textDark"></i>
        </div>
        <span class="item-name ml-2 d-flex" :class="textDark">
          <span class="title">
            Onboarding
          </span>
        </span>
      </div>
    </li>
  </router-link>

  <router-link  :class="hoverClassBooker" :to="'/bookers-calls'" >
    <li class="nav-item py-0 px-1 m-0" :style="bgGrayBooker">
      <div class="nav-link text-left" :class="textDark" href>
        <div class="d-inline" >
          <i class="icon-phone" :class="textDark"></i>
        </div>
        <span class="item-name ml-2 d-flex" :class="textDark">
          <span class="title">
            Calls
          </span>
        </span>
      </div>
    </li>
  </router-link>

  <router-link :class="hoverClassBooker" :to="'/allbdr/6'" @mousedown.native="mousedown('/allbdr/6')">
    <li class="nav-item py-0 px-1 m-0" :style="bgGrayBooker">
      <div class="nav-link text-left" :class="textDark" href>
        <div class="d-inline" >
          <i class="icon-clock-o" :class="textDark"></i>
        </div>
        <span class="item-name ml-2 d-flex" :class="textDark">
          <span class="title">
            Timing
          </span>
        </span>
      </div>
    </li>
  </router-link>  

  <router-link :class="hoverClassBooker" :to="'/booker-clients'" @mousedown.native="mousedown('/clients')">
    <li class="nav-item py-0 px-1 m-0" :style="bgGrayBooker">
      <div class="nav-link text-left" :class="textDark" href>
        <div class="d-inline" >
          <i class="fa fa-users" :class="textDark"></i>
        </div>
        <span class="item-name ml-2 d-flex" :class="textDark">
          <span class="title">
            Clients
          </span>
        </span>
      </div>
    </li>
  </router-link> 

  <router-link :class="hoverClassBooker" :to="'/allbdr/12'" @mousedown.native="mousedown('/allbdr/12')">
    <li class="nav-item py-0 px-1 m-0" :style="bgGrayBooker">
      <div class="nav-link text-left" :class="textDark" href>
        <div class="d-inline" >
          <i class="fa fa-balance-scale" :class="textDark"></i>
        </div>
        <span class="item-name ml-2 d-flex" :class="textDark">
          <span class="title">
            Consistency
          </span>
        </span>
      </div>
    </li>
  </router-link>  

  <router-link :class="hoverClassBooker" :to="'/allbdr/11'" @mousedown.native="mousedown('/allbdr/11')">
    <li class="nav-item py-0 px-1 m-0" :style="bgGrayBooker">
      <div class="nav-link text-left" :class="textDark" href>
        <div class="d-inline" >
          <i class="fa fa-link" :class="textDark"></i>
        </div>
        <span class="item-name ml-2 d-flex" :class="textDark">
          <span class="title">
            Referral
          </span>
        </span>
      </div>
    </li>
  </router-link>  

  <router-link :class="hoverClassBooker" :to="'/booker-commission'" @mousedown.native="mousedown('/booker-commission')">
    <li class="nav-item py-0 px-1 m-0" :style="bgGrayBooker">
      <div class="nav-link text-left" :class="textDark" href>
        <div class="d-inline" >
          <i class="fa fa-dollar-sign" :class="textDark"></i>
        </div>
        <span class="item-name ml-2 d-flex" :class="textDark">
          <span class="title">
            Commission
          </span>
        </span>
      </div>
    </li>
  </router-link>  
</div>

<!-- <div class="divider bg-white mt-3"></div> -->

<router-link :class="hoverClassBooker" :to="'/checklist'" v-if="false" @mousedown.native="mousedown('/checklist')">
  <li class="nav-item py-0 px-1 m-0" :style="bgGrayBooker">
    <div class="nav-link text-left" href>
      <div class="d-inline" >
        <i class="icon-checkmark"></i>
      </div>
      <span class="item-name ml-2">
        <span class="title">{{ $t("lang.checklist.link") }} </span>
        <span v-if="this.$store.state.authentication.checklist > 0" class="
                        minimize-linkedin
                        mr-1
                        position-absolute
                        float-right
                        btn btn-sm btn-primary
                      ">
          {{ this.$store.state.authentication.checklist }}
        </span>
      </span>
    </div>
  </li>
</router-link>

<router-link :class="hoverClassBooker" v-if="!isUserOperational" :to="'/settings-account'" @mousedown.native="mousedown('/settings-account')">
  <li class="nav-item py-0 px-1 m-0" :style="bgGrayBooker" @click="openCloseSubmenu(null, true)">
    <div class="nav-link text-left" :class="isUserBilling ? 'billingClassMenu nav-link text-left' : textDark" href>
      <div class="d-inline" >
        <i class="icon-gear" :class="textDark"></i>
      </div>
      <span class="item-name ml-2" :class="textDark">
        <span class="title">{{ $t("lang.button.settings") }}</span>
      </span>
    </div>
  </li>
</router-link>

<a 
v-if="
  !(
    (user.team_role_id !== undefined && user.team_role_id == 3) ||
    user.role_id == 4 || isUserOperational
  )
" target="_blank" :class="hoverClassBooker" href="https://help.oliverlist.com/knowledge">
  <li class="nav-item py-0 px-1 m-0" :style="bgGrayBooker">
    <div :class="getIsBdrUser() ? 'nav-link text-left' : 'nav-link text-left py-0'" href>
      <div class="d-inline" >
        <i class="icon-question" :class="textDark"></i>
      </div>
      <span class="item-name ml-2" :class="textDark">
        <span class="title">{{ $t("lang.button.help") }}</span>
      </span>
    </div>
  </li>
</a>

<router-link :class="hoverClassBooker" :to="'/login'">
  <li class="nav-item py-0 px-1 m-0" :style="bgGrayBooker">
    <div class="nav-link text-left" :class="isUserBilling ? 'billingClassMenu nav-link text-left' : textDark" href>
      <div class="d-inline" >
        <i class="icon-sign-out" :class="textDark"></i>
      </div>
      <span class="item-name ml-2" :class="textDark">
        <span class="title">{{ $t("lang.button.logout") }}</span>
      </span>
    </div>
  </li>
</router-link>
</div>  <!-- menu -->
<div v-else>

    <!-- Booker Screening -->
  <div v-if="user.role_id == 2 && user.team_role_id == 2 && isBdrUser(['Screening', 'Outdated'])">
    <router-link :class="hoverClassBooker" :to="'/merci-hubert'" @mousedown.native="mousedown('/allbdr/2')">
      <li class="nav-item py-0 px-1 m-0" :style="bgGrayBooker">
        <div class="nav-link text-left" href>
          <div class="d-inline  " >
            <i class="icon-handshake-o" :class="textDark"></i>
          </div>
          <span class="item-name ml-2 d-flex" :class="textDark">
            <span class="title">
              Entretien
            </span>
          </span>
        </div>
      </li>
    </router-link>
    </div>

    <!-- Booker Onboarding -->
    <div v-if="user.role_id == 2 && user.team_role_id == 2 && user.booker.status == 'Onboarding'">
    <router-link :class="hoverClassBooker" :to="'/booker-onboarding'" @mousedown.native="mousedown('/booker-onboarding')">
      <li class="nav-item py-0 px-1 m-0" :style="bgGrayBooker">
        <div class="nav-link text-left" href>
          <div class="d-inline  " >
            <i class="icon-handshake-o" :class="textDark"></i>
          </div>
          <span class="item-name ml-2 d-flex" :class="textDark">
            <span class="title">
              Onboarding
            </span>
          </span>
        </div>
      </li>
    </router-link>
    </div>

    <router-link :class="hoverClassBooker" :to="'/login'">
    <li class="nav-item py-0 px-1 m-0" :style="bgGrayBooker">
      <div class="nav-link text-left" :class="textDark" href>
        <div class="d-inline" >
          <i class="icon-sign-out" :class="textDark"></i>
        </div>
        <span class="item-name ml-2" :class="textDark">
          <span class="title">{{ $t("lang.button.logout") }}</span>
        </span>
      </div>
    </li>
  </router-link>

</div>
</ul>
</div>

</nav>
</div>
</template>
<script>
import { mapState, mapMutations, mapActions, mapGetters } from "vuex";
import { usersService, clientsService, targetsService, monitorService, adminService, workspaceService, opportunitiesService } from "@/_services";

import { tabsMixin } from "@/_mixins/";
import jQuery from "jquery";

import Modal from "@/components/Common/Modal.vue";
let $ = jQuery;

export default {
  created() {

    //  if( this.user.role_id == 1 ){
    //    this.getPerformancesTotals();
    //    this.getTargetNoteChatTotal();      
    //    this.getContactSupplyTotals();
    //    if(!this.isUserOliverSale){
    //      this.getConfigurationTotals();
    //    }
    //  }    
    this.CollapseNavOpen();
    if (this.user.role_id == 4) this.updateStatusOnboarding();
  },

  components: { Modal },
  data() {
    var self = this;
    return {
      oliver_sale_id: '0',
      itemSelected: false,
      loadingStatusOnboarding: false,
      dataUsers: [],
      sincronized: 0,
      avatar: null,
      keyLinkedin: 1,
      minlink: false,
      stopondemand: false,
      minondemand: false,
      agency_signed: true,
      menu: [
        {
          name: this.$t("lang.menu.reports"),
          linkTo: "/dashboard",
          event: "mousedown('/dashboard')",
          icon: "icon-dashboard",
          roles: [2, 3, 4, 6, 7, 8],
          team_roles: [1, 2, 3],
          afterTrialPeriodAvailable: false,
        },
        {
          name: this.$t("lang.menu.reports"),
          event: "mousedown('/dashboard')",
          icon: "icon-dashboard",
          roles: [1, 5],
          team_roles: [1, 2, 3],
          showSubmenu: false,
          hasTasks: false,
          id: "reports",
          submenu: [
            {
              name: this.$t('lang.label.agency'),
              linkTo: "/dashboard/tabs/1",
              icon: "fa-solid fa-building",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              id: 1,
            },
            {
              name: 'Meetings',
              linkTo: "/dashboard/tabs/8",
              icon: "fa-solid fa-calendar-check",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              id: 3,
            },
            {
              name: 'Workspaces',
              linkTo: "/dashboard/tabs/3",
              icon: "fa-solid fa-cogs",
              hideTo: self.hasPermissions('isAgencyManager'),
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              id: 4,
            },
            {
              name: 'QueueEmails',
              linkTo: "/dashboard/tabs/10",
              icon: "fa-solid fa-inbox",
              hideTo: self.hasPermissions('isAgencyManager'),
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              id: 5,
            },
            {
              name: 'Email Accounts',
              linkTo: "/dashboard/tabs/11",
              icon: "fa-solid fa-envelope",
              hideTo: self.hasPermissions('isAgencyManager'),
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              id: 6,
            },
            {
              name: 'Business Contacts',
              linkTo: "/dashboard/tabs/19",
              icon: "fa-solid fa-address-book",
              hideTo: self.hasPermissions('isAgencyManager'),
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              id: 7,
            },
            {
              name: 'Meetings dispertion',
              linkTo: "/dashboard/tabs/22",
              icon: "fa-solid fa-random",
              hideTo: self.hasPermissions('isAgencyManager'),
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              id: 8,
            },
            {
              name: 'Report Credit',
              linkTo: "/dashboard/tabs/14",
              icon: "fa-solid fa-file-alt",
              hideTo: self.hasPermissions('isAgencyManager'),
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              id: 10,
            },
            {
              name: 'Live Domain IP',
              linkTo: "/dashboard/tabs/18",
              icon: "fa-solid fa-laptop-code",
              hideTo: self.hasPermissions('isAgencyManager'),
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              id: 11,
            },
            {
              name: 'Metrics',
              linkTo: "/dashboard/tabs/21",
              icon: "fa-solid fa-chart-line",
              hideTo: self.hasPermissions('isAgencyManager'),
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              id: 12,
            },
            {
              name: 'Operators',
              linkTo: "/dashboard/tabs/24",
              icon: "fa-solid fa-users",
              hideTo: self.hasPermissions('isAgencyManager'),
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              id: 14,
            },
            {
               name: 'Calls Unreachable',
               linkTo: "/dashboard/tabs/28",
               icon: "fa-solid fa-users",
               hideTo: self.hasPermissions('isAgencyManager'),
               roles: [1, 5, 6, 8],
               team_roles: [1, 2],
               id: 15,
             },
          ]

        },
        {
          name: 'Performances',
          linkTo: "/allperformances",
          event: "mousedown('/allperformances')",
          icon: "icon-rocket",
          roles: [1, 5, 6, 8],
          team_roles: [1, 2],
          afterTrialPeriodAvailable: false,
          showSubmenu: false,
          hasTasks: false,
          id: "performances",
          submenu: [
            // {
            //   name: 'LCM',
            //   linkTo: "/allperformances/19",
            //   icon: "icon-caret-right1",
            //   roles: [1, 5, 6, 8],
            //   team_roles: [1, 2],
            //   hasCounter: true,
            //   count: false,
            //   id: 1,
            // },
            // {
            //   name: 'LOM',
            //   linkTo: "/allperformances/20",
            //   icon: "icon-caret-right1",
            //   roles: [1, 5, 6, 8],
            //   team_roles: [1, 2],
            //   hasCounter: true,
            //   count: false,
            //   id: 2,
            // },
            {
              name: 'COM',
              linkTo: "/allperformances/21",
              icon: "icon-caret-right1",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              hasCounter: true,
              count: false,
              id: 3,
            },
            {
              name: 'WAC',
              linkTo: "/allperformances/25",
              icon: "icon-caret-right1",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              hasCounter: true,
              count: false,
              id: 4,
            },
         
          ]
        },
        {
          name: 'Infrastructure',
          linkTo: "/allinfrastructure",
          event: "mousedown('/allinfrastructure')",
          icon: "icon-simplybuilt",
          roles: [1, 5, 6, 8],
          team_roles: [1, 2],
          afterTrialPeriodAvailable: false,
          showSubmenu: false,
          hasTasks: false,
          id: "infrastructure",
          submenu: [
            {
              name: 'Mailbox infra',
              linkTo: "/allinfrastructure/1",
              icon: "fa-solid fa-envelope-open-text",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              id: 1,
            },
            {
              name: 'Testing history',
              linkTo: "/allinfrastructure/2",
              icon: "fa-solid fa-history",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              id: 2,
            },
            {
              name: 'Deliverability overview',
              linkTo: "/allinfrastructure/3",
              icon: "fa-solid fa-chart-pie",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              id: 3,
            },
            {
              name: 'Invoice control',
              linkTo: "/allinfrastructure/4",
              icon: "fa-solid fa-file-invoice",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              id: 4,
            }
          ]

        },
        {
          name: 'Bookers',
          linkTo: "/allbdr",
          event: "mousedown('/allbdr')",
          icon: "icon-handshake-o",
          roles: [1, 5, 6, 8, 9],
          team_roles: [1, 2],
          afterTrialPeriodAvailable: false,
          showSubmenu: false,
          hasTasks: false,
          id: "bdr",
          submenu: [
            {
              name: 'Performances',
              linkTo: "/allbdr/1",
              icon: "icon-caret-right1",
              roles: [1, 5, 6, 8, 9],
              team_roles: [1, 2],
              id: 1,
            },
            {
              name: 'Tasks',
              linkTo: "/allbdr/2",
              icon: "icon-caret-right1",
              roles: [1, 5, 6, 8, 9],
              team_roles: [1, 2],
              id: 2,
            },
            {
              name: 'New Tasks',
              linkTo: "/allbdr/8",
              icon: "icon-caret-right1",
              roles: [1, 5, 6, 8, 9],
              team_roles: [1, 2],
              id: 9,
            },
            {
              name: 'Answers Emails',
              linkTo: "/allbdr/9",
              icon: "icon-caret-right1",
              roles: [1, 5, 6, 8, 9],
              team_roles: [1, 2],
              id: 10,
            },
            {
              name: 'Overview',
              linkTo: "/allbdr/3",
              icon: "icon-caret-right1",
              roles: [1, 5, 6, 8, 9],
              team_roles: [1, 2],
              id: 3,
            },
            {
              name: 'Ranking',
              linkTo: "/allbdr/5",
              icon: "icon-caret-right1",
              roles: [1, 5, 6, 8, 9],
              team_roles: [1, 2],
              id: 5,
            },
            {
              name: 'Timing',
              linkTo: "/allbdr/6",
              icon: "icon-caret-right1",
              roles: [1, 5, 6, 8, 9],
              team_roles: [1, 2],
              id: 6,
            },
            {
              name: 'Daily',
              linkTo: "/allbdr/7",
              icon: "icon-caret-right1",
              roles: [1, 5, 6, 8, 9],
              team_roles: [1, 2],
              id: 7,
            },
            {
              name: 'Calls',
              linkTo: "/bookers-calls",
              icon: "icon-caret-right1",
              roles: [1,2, 5, 6, 8,9],
              team_roles: [1, 2],
              id: 8,
            },
            {
              name: 'Payments',
              linkTo: "/allbdr/10",
              icon: "icon-caret-right1",
              roles: [1],
              team_roles: [1, 2],
              id: 10,
            },
            {
              name: 'Pipe',
              linkTo: "/allbdr/11",
              icon: "icon-caret-right1",
              roles: [1],
              team_roles: [1, 2],
              id: 11,
            },
            {
              name: 'Pipe Stats',
              linkTo: "/allbdr/17",
              icon: "icon-caret-right1",
              roles: [1],
              team_roles: [1, 2],
              id: 12,
            },
            {
              name: 'Commission',
              linkTo: "/booker-commission",
              icon: "icon-caret-right1",
              roles: [1],
              team_roles: [1, 2],
              id: 13,
            },
            {
              name: 'Consistency',
              linkTo: "/allbdr/12",
              icon: "icon-caret-right1",
              roles: [1],
              team_roles: [1, 2],
              id: 14,
            },
            {
              name: 'Call Statistics',
              linkTo: "/allbdr/13",
              icon: "icon-caret-right1",
              roles: [1],
              team_roles: [1, 2],
              id: 15,
            },
            {
              name: 'Order Distribution',
              linkTo: "/allbdr/14",
              icon: "icon-caret-right1",
              roles: [1],
              team_roles: [1, 2],
              id: 16,
            },
            // {
            //   name: 'Phone',
            //   linkTo: "/allbdr/15",
            //   icon: "icon-caret-right1",
            //   roles: [1],
            //   team_roles: [1, 2],
            //   id: 15,
            // },
            {
              name: 'Manager',
              linkTo: "/allbdr/16",
              icon: "icon-caret-right1",
              roles: [1],
              hideTo: self.hasPermissions('isBookerManager'),
              team_roles: [1, 2],
              id: 16,
            }
          ]
        },
        {
          name: 'Copywriting',
          linkTo: "/syncemails/18",
          event: "mousedown('/syncemails/18')",
          icon: "icon-wechat",
          roles: [1, 5, 6, 8],
          team_roles: [1, 2],
          afterTrialPeriodAvailable: false,
          showSubmenu: false,
          hasCounter: true,
          hasTasks: false,
          count: false,
          id: "targetNoteChat",
          submenu: [
            {
              name: 'Open L1',
              linkTo: "/syncemails/18/1",
              icon: "icon-caret-right1",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              hideTo: 'isUserOliverSale',
              hasCounter: true,
              count: false,
              id: 1,
            },
            {
              name: 'Open L2',
              linkTo: "/syncemails/18/2",
              icon: "icon-caret-right1",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              hasCounter: true,
              count: false,
              id: 2,
            },
          ]
        },
        {
          name: 'Contact Supp.',
          linkTo: "/syncemails/14",
          icon: "icon-people",
          roles: [1, 5, 6, 8],
          team_roles: [1, 2],
          showSubmenu: false,
          hasCounter: true,
          hasTasks: false,
          count: false,
          id: "contact_supply",
          submenu: [
            {
              name: 'Critical supply',
              linkTo: "/syncemails/14/1",
              icon: "icon-caret-right1",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              hasCounter: true,
              count: false,
              id: 1,
            },
            {
              name: 'Low supply',
              linkTo: "/syncemails/14/2",
              icon: "icon-caret-right1",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              hasCounter: true,
              count: false,
              id: 2,
            },
          ]
        },
        {
          name: 'Configuration',
          linkTo: "/syncemails/",
          event: "mousedown('/syncemails')",
          icon: "icon-search",
          roles: [1, 5, 6, 8],
          team_roles: [1, 2],
          afterTrialPeriodAvailable: false,
          showSubmenu: false,
          hasTasks: false,
          id: "configuration",
         submenu: [
            {
              name: 'Spark first sync',
              linkTo: "/syncemails/1",
              icon: "fa-solid fa-sync",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              hasCounter: true,
              count: false,
              id: 1,
            },
            {
              name: 'Spark Re-Sync',
              linkTo: "/syncemails/2",
              icon: "fa-solid fa-sync-alt",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              hasCounter: true,
              count: false,
              id: 2,
            },
            {
              name: 'Microsoft Licences',
              linkTo: "/microsoftlicences",
              icon: "fa-solid fa-sync-alt",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              hasCounter: true,
              count: true,
              id: 25,
            },
            {
              name: 'Blocked emails',
              linkTo: "/syncemails/3",
              icon: "fa-solid fa-ban",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              hasCounter: true,
              count: false,
              id: 3,
            },
            {
              name: 'E. waiting',
              linkTo: "/syncemails/5",
              icon: "fa-solid fa-clock",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              hasCounter: true,
              count: false,
              id: 4,
            },
            {
              name: 'SMTP Fail Auth',
              linkTo: "/syncemails/6",
              icon: "fa-solid fa-exclamation-triangle",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              hasCounter: true,
              count: false,
              id: 5,
            },
            {
              name: 'Domain Config',
              linkTo: "/syncemails/8",
              icon: "fa-solid fa-cogs",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              hasCounter: true,
              count: false,
              id: 6,
            },
            {
              name: 'Buy Domain',
              linkTo: "/syncemails/12",
              icon: "fa-solid fa-shopping-cart",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              hasCounter: true,
              count: false,
              id: 7,
            },
            {
              name: 'No target data',
              linkTo: "/syncemails/13",
              icon: "fa-solid fa-exclamation-circle",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              hasCounter: true,
              count: false,
              id: 8,
            },
            {
              name: 'HOM',
              linkTo: "/allperformances/32",
              icon: "fa-solid fa-house-user",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              hasCounter: true,
              count: false,
              id: 5,
            },
            {
              name: 'Warmy',
              linkTo: "/syncemails/16",
              icon: "fa-solid fa-temperature-high",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              hasCounter: true,
              count: false,
              id: 9,
            },
            {
              name: 'Without emails',
              linkTo: "/syncemails/17",
              icon: "fa-solid fa-envelope-open",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              hasCounter: true,
              count: false,
              id: 10,
            },
            {
              name: 'Config SMTP',
              linkTo: "/syncemails/22",
              icon: "fa-solid fa-cogs",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              hasCounter: true,
              count: false,
              id: 12,
            },
            {
              name: 'Oliver Sales',
              linkTo: "/syncemails/23",
              icon: "fa-solid fa-users-cog",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              hasCounter: true,
              count: false,
              id: 13,
            },
            {
              name: 'Not Prospecting',
              linkTo: "/syncemails/24",
              icon: "fa-solid fa-user-slash",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              hasCounter: true,
              count: false,
              id: 14,
            },
            {
              name: 'Client attribution',
              linkTo: "/syncemails/26",
              icon: "fa-solid fa-users",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              hasCounter: true,
              count: false,
              id: 16,
            },
            // {
            //   name: 'Burned domains',
            //   linkTo: "/syncemails/27",
            //   icon: "fa-solid fa-fire",
            //   roles: [1, 5, 6, 8],
            //   team_roles: [1, 2],
            //   hideTo: 'isUserOliverSale',
            //   hasCounter: true,
            //   count: false,
            //   id: 17,
            // },
            {
              name: 'Phone lookup',
              linkTo: "/syncemails/28",
              icon: "fa-solid fa-phone",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              hasCounter: true,
              count: false,
              id: 18,
            },
            {
              name: 'Orders missing email',
              linkTo: "/orders_warnings/missing",
              event: "mousedown('/oliver_sales_dashboard')",
              icon: "fa-solid fa-users",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              afterTrialPeriodAvailable: false,
              hasCounter: true,
              showSubmenu: false,
              count: false,
              id: 19,
            },
            {
              name: 'Unverified orders',
              linkTo: "/orders_warnings/unverified",
              event: "mousedown('/oliver_sales_dashboard')",
              icon: "fa-solid fa-user-check",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              afterTrialPeriodAvailable: false,
              hasCounter: true,
              showSubmenu: false,
              count: false,
              id: 20,
            },
            {
              name: 'Reported orders',
              linkTo: "/orders_warnings/reported",
              event: "mousedown('/oliver_sales_dashboard')",
              icon: "fa-solid fa-exclamation-circle",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              afterTrialPeriodAvailable: false,
              hasCounter: true,
              showSubmenu: false,
              count: false,
              id: 21,
            },
            {
              name: 'Order slowing down',
              linkTo: "/syncemails/29",
              icon: "fa-solid fa-tachometer-alt",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
              hasCounter: true,
              count: false,
              id: 22,
            },
          ]

        },
        {
          name: 'Sales Dashb.',
          linkTo: "/oliver_sales_dashboard",
          event: "mousedown('/oliver_sales_dashboard')",
          icon: "icon-group-outline",
          roles: [1, 5, 6, 8],
          team_roles: [1, 2],
          afterTrialPeriodAvailable: false,
          showSubmenu: false,
          id: "sale_dashboard",
          submenu: [
            {
              name: 'Monthly metrics',
              linkTo: "/oliver_sales_dashboard/1",
              icon: "fa-solid fa-calendar-alt",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
            },
            {
              name: 'Global metrics',
              linkTo: "/oliver_sales_dashboard/2",
              icon: "fa-solid fa-globe",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
            },
            {
              name: 'Sales Ranking',
              linkTo: "/oliver_sales_dashboard/3",
              icon: "fa-solid fa-trophy",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
            },
            {
              name: 'Actions',
              linkTo: "/oliver_sales_dashboard/4",
              icon: "fa-solid fa-cogs",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
            },
            {
              name: 'Sales Team',
              linkTo: "/oliver_sales_dashboard/5",
              icon: "fa-solid fa-users",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
            },
            {
              name: 'Achievements',
              linkTo: "/oliver_sales_dashboard/6",
              icon: "fa-solid fa-medal",
              roles: [1, 5, 6, 8],
              team_roles: [1, 2],
            }
          ]
        },
        {
          name: this.$t("lang.menu.contacts"),
          linkTo: "/businesses",
          event: "mousedown('/businesses')",
          icon: "icon-users",
          roles: [1, 2, 3, 4],
          team_roles: [1],
          afterTrialPeriodAvailable: false,
        },
        {
          name: this.$t("lang.menu.activity"),
          linkTo: "/activity",
          event: "mousedown('/activity')",
          icon: "icon-menu",
          roles: [4],
          team_roles: [1, 2],
          afterTrialPeriodAvailable: false,
        },
        {
          name: this.$t("lang.menu.calendars"),
          linkTo: "/calendars",
          event: "mousedown('/calendars')",
          icon: "icon-calendar",
          roles: [1, 5, 6],
          afterTrialPeriodAvailable: false,
        },
        {
          name: this.$t("lang.orders.orders"),
          linkTo: "/orders",
          event: "mousedown('/orders')",
          icon: "icon-barcode",
          roles: [4, 5, 6],
          afterTrialPeriodAvailable: false,
        },
        {
          name: this.$t("lang.orders.orders"),
          event: "mousedown('/orders')",
          icon: "icon-barcode",
          roles: [1],
          afterTrialPeriodAvailable: false,
          showSubmenu: false,
          id: "orders",
          submenu: [
            {
              name: 'All Orders',
              linkTo: "/orders",
              event: "mousedown('/orders')",
              icon: "fa-solid fa-list-alt",
              roles: [1],
              showSubmenu: false,
              id: 1,
            },
            {
              name: 'Bookers France',
              event: "mousedown('/orders')",
              linkTo: "/orders-by-lang/1",
              icon: "fa-solid fa-globe",
              roles: [1],
              id: 2,
            },
            {
              name: 'Bookers English',
              linkTo: "/orders-by-lang/2",
              icon: "fa-solid fa-globe",
              roles: [1],
              id: 3,
            },
            {
              name: 'Bookers Italy',
              linkTo: "/orders-by-lang/4",
              icon: "fa-solid fa-globe",
              roles: [1],
              id: 4,
            },
            {
              name: 'Bookers Spain',
              linkTo: "/orders-by-lang/3",
              icon: "fa-solid fa-globe",
              roles: [1],
              id: 5,
            },
          ]
        },
        {
          name: "Camp. health",
          linkTo: "/campaigns-health",
          event: "mousedown('/campaigns-health')",
          icon: "fa fa-stethoscope",
          roles: [1],
          afterTrialPeriodAvailable: false,
        },
        {
          name: this.$t("lang.menu.opportunities"),
          linkTo: "/opportunities",
          event: "mousedown('/opportunities')",
          icon: "icon-headset_mic",
          roles: [3, 4, 5, 6],
          team_roles: [1, 2, 3],
          afterTrialPeriodAvailable: false,
        },
        {
          name: this.$t("lang.menu.emails"),
          linkTo: "/emails",
          event: "mousedown('/emails')",
          icon: "icon-envelope-o",
          roles: [1, 8],
          team_roles: [2],
        },
        {
          name: this.$t("lang.menu.usages"),
          linkTo: "/usages",
          event: "mousedown('/usages')",
          icon: "icon-money",
          roles: [1, 5, 7],
        },
        {
          name: this.$t("lang.menu.users"),
          linkTo: "/users",
          event: "mousedown('/users')",
          icon: "icon-person",
          roles: [1, 5, 6],
        },
        {
          name: this.$t("lang.menu.clients"),
          linkTo: "/clients",
          event: "mousedown('/clients')",
          icon: "icon-briefcase2",
          roles: [1, 5, 6, 7, 8],
        },
        {
          name: this.$t("lang.menu.subcriptions"),
          linkTo: "/client-subscriptions",
          event: "mousedown('/client-subscriptions')",
          icon: "icon-suitcase",
          roles: [1, 5, 6, 7, 8],
        },
      ],
    };
  },
  mounted() {
    // this.getAgencySigned();
    if(this.getIsBdrUser()) {
      //console.log('isBdrUser.................')
    }
  },

  mixins: [tabsMixin],

  computed: {
    linkSubmenu() {
      return (submenu) => {

        submenu.forEach(el => {
          if (el.hideTo) {
            if (this[el.hideTo]) {
              el.hideTo = true;
            }
          }
        })
        return submenu.filter(el => el.hideTo != true)
      }
    },

    logo() {  
      if (this.user.role_id == 2 && this.user.team_role_id == 2) {
        return require("@/assets/images/booker/Merci_hubert_by_oliverlist.png");
      }

      return require("@/assets/images/logomenu.png");
    },

    hoverClassBooker() {
      if (this.user.role_id == 2 && this.user.team_role_id == 2) {
        return  "hover-booker active-booker";
      }
      return "";
    },

    navBooker() {
      if (this.user.role_id == 2 && this.user.team_role_id == 2) {
        return  "nav-booker";
      }
      return "";
    },

    

    bgGrayBooker() {
      if (this.user.role_id == 2 && this.user.team_role_id == 2) {
        return  "background: #f8f9fa";
      }
      return "";
    },    
    textDark() {
      if (this.user.role_id == 2 && this.user.team_role_id == 2) {
        return "text-blue";
      }

      return "text-white";
    },
    user() {
      return this.$store.state.authentication.user;
    },
    ...mapGetters('onboarding', ['getStatusOnboarding']),
    ...mapGetters('authentication', ['isUserOliverSale', 'isSaleOrAccountExecutive']),
    computedStatusOnboarding() {
      if (this.hasPermissions('billing')) {
        return this.statusOnboarding.filter(el => el.value === false).length;
      } else if (this.hasPermissions('sale')) {

        const consideredStates = ["emailSincronized", "avatar"];

        return this.statusOnboarding
          .filter(e => consideredStates.includes(e.name))
          .filter(el => el.value === false).length;
      }

    },
    toastNotificationData() {
      return this.$store.state.authentication.toastNotificationData;
    },
    ...mapState({
      isMenuCollapse: (state) => state.sidebar.isNavOpen,
      user: (state) => state.authentication.user,
      statusOnboarding: (state) => state.onboarding.statusOnboarding
    }),
    notifications() {
      return this.$store.state.authentication.notifications;
    },
    vueAppEnv() {
      return process.env.VUE_APP_ENV;
    },
    isUserOperational() {
      return (this.user.role_id == 1 && this.user.user_constraint_id == 1);
    },
    isUserBilling() {
      return (this.user.role_id == 4 && this.user.team_role_id == 3);
    },
    isBookerManager() {
      return (this.user.role_id == 9);
    },
    isBdrUser() {
      return (status) => {
        if(status){
          if (this.user.team_role_id == 2 && this.user.role_id == 2 && status.includes(this.user.booker.status)) {
            return true
          }
        } else {
          if (this.user.team_role_id == 2 && this.user.role_id == 2) {
            return true
          }
        }        
        return false
      }
    },
  },
  methods: {
    ...mapMutations("sidebar", {
      CollapseNav: "toggleNav",
      CollapseNavOpen: "toggleNavOpen",
      CollapseNavClose: "toggleNavClose",
      NavigationClicked: "navigationClicked",
    }),
    ...mapActions("onboarding", {
      setStatusOnboarding: "setStatusOnboarding",
    }),
    getIsBdrUser() {
      if (this.user.team_role_id == 2 && this.user.role_id == 2) {
        this.bdr_user_id = this.user.id;
        return true
      } else {
        return false
      }
    },
    hasPermissions(perm) {
      return this.$store.getters["authentication/hasPermissions"](perm);
    },

    getContactSupplyTotals() {
      if (this.isUserOliverSale) {
        this.oliver_sale_id = this.user.id
      }
      this.getTargetContactSupply('count', 14, this.oliver_sale_id, 'contact_supply', 1);
      this.getTargetContactSupply('count', 14, this.oliver_sale_id, 'contact_supply', 2);
    },

    openCloseSubmenu(id, all = false) {
      if (all) {
        this.menu.forEach(el => {
          if (el.submenu) {
            el.showSubmenu = false
          }
        })

        return false
      }

      this.menu.forEach(el => {
        if (el.submenu) {
          if (el.id != id) {
            el.showSubmenu = false
          }
        }
      })


      if (id == 'configuration' || id == 'performances') {
        this.menu.find(el => el.id == id).submenu.forEach(e => { e.count = false })
      }


      this.menu.find(el => el.id == id).showSubmenu = !this.menu.find(el => el.id == id).showSubmenu

      if (id == 'targetNoteChat' && this.menu.find(el => el.id == id).showSubmenu) {
        this.getTargetNoteChatTotal()
      }

      if (id == 'configuration' && this.menu.find(el => el.id == id).showSubmenu) {
        this.getConfigurationTotals()
      }

      if (id == 'performances' && this.menu.find(el => el.id == id).showSubmenu) {
        this.getPerformancesTotals()
      }

      if (id == 'contact_supply' && this.menu.find(el => el.id == id).showSubmenu) {
        this.getContactSupplyTotals()
      }
    },

    getTargetNoteChatTotal() {
      if (this.isUserOliverSale) {
        this.oliver_sale_id = this.user.id
      }
      this.getTargetNotes('count', '18', 2, this.oliver_sale_id, 'targetNoteChat', 2);

      if (!this.isUserOliverSale) {
        this.getTargetNotes('count', '18', 1, this.oliver_sale_id, 'targetNoteChat', 1);
      }
    },

    getPerformancesTotals() {
      if (this.isUserOliverSale) {
        this.oliver_sale_id = this.user.id
      }

      this.getTargetToProfitability('count', 19, 'LowCashableMargin', this.oliver_sale_id, 'performances', 1);
      this.getTargetToProfitability('count', 20, 'LowOperatingMargin', this.oliver_sale_id, 'performances', 2);
      this.getTargetToProfitability('count', 21, 'CriticalOperatingMargin', this.oliver_sale_id, 'performances', 3);
      this.getTargetToProfitability('count', 32, 'HomCashableMargin', this.oliver_sale_id, 'performances', 5);

      this.getCountWac('count', 25, this.oliver_sale_id, 'performances', 4);

    },


    getConfigurationTotals() {
      this.getEmailSyncList("count", 1, 0, 'configuration', 1);
      this.getEmailSyncList("count", 2, 0, 'configuration', 2);
      this.getEmailSyncList("count", 3, 0, 'configuration', 3);
      this.getEmailSyncList("count", 5, 0, 'configuration', 4);
      this.getEmailSyncList("count", 6, 0, 'configuration', 5);
      this.getCalendarDomains('configuration', 6)
      this.getDomainsToBuy("count", 12, 0, 'configuration', 7);
      this.getTargetMissingData("count", 13, 0, 'configuration', 8);
      this.getOwarmStats("count", 16, 0, 'configuration', 9);
      this.getCommercialWithoutEmailsTotal("count", 17, 0, 'configuration', 10);
      //this.getTargetListNotesTotal("count", 18, 0, 'configuration', 11);
      this.getEmailsConfigSmtp("count", 22, 0, 'configuration', 12);
      this.getClientWithoutOliverSales("count", 23, 0, 'configuration', 13);
      this.getNotProspectingSales("count", 24, 0, 'configuration', 14);
      this.getClientAttribution('count', 26, 0, 'configuration', 16);
      this.getSalesBurnedDomains('count', 27, 0, 'configuration', 17);
      this.getPhoneLookup('count', 28, 0, 'configuration', 18);
      this.getOrderWarning('missing', 'configuration', 19);
      this.getOrderWarning('unverified', 'configuration', 20);
      this.getOrderWarning('reported', 'configuration', 21);
      this.getMicrosoftLicences('count', 25, 0, 'configuration', 25);
    },

    openModal() {
      this.$modal.show('support');
    },
    async updateStatusOnboarding() {

      const requireBlacklist = (this.user.require_blacklist == '1') ? true : false
      if (requireBlacklist) {
        const item = {
          name: 'blacklist',
          value: true
        };
        this.setStatusOnboarding(item);
      } else {
        //get blacklist status
        await this.getBlacklist();
      }

      // get Email Sicronized status
      await this.getData();

      // get user avatar status
      const item = {
        name: 'avatar',
        value: (this.user.avatar) ? true : false
      }
      this.setStatusOnboarding(item)
      this.loadingStatusOnboarding = true;
    },
    async getBlacklist() {
      try {
        const result = await clientsService.getBlacklistTotal();
        const item = {
          name: 'blacklist',
          value: Number(result.total) > 0 ? true : false
        };
        this.setStatusOnboarding(item);
      } catch (error) {
        console.log(error);
      }
    },
    async getData() {
      try {
        if (this.user.is_agency == 1) {
          const result = await usersService.getGroupList();
          this.dataUsers = result;
        } else {
          const result = await usersService.getAll();
          this.dataUsers = result;
        }

        this.dataUsers.forEach((res) => {
          if (res.nylas_email_sync_status == 1) {
            this.sincronized++;
          }
        });

        const item = {
          name: 'emailSincronized',
          value: this.sincronized == this.dataUsers.length ? true : false
        };

        this.setStatusOnboarding(item);
      } catch (error) {
        console.log(error);
      }
    },
    goToPage(url) { },
    stopOndemand() {
      this.stopondemand = true;
    },
    toggleMinLink() {
      this.minlink = !this.minlink;
    },
    toggleMinOndemand() {
      this.minondemand = !this.minondemand;
    },
    refreshLinkedin() {
      this.keyLinkedin++;
    },

    mousedown(routeTo) {

      if (this.isMobile && this.$route.fullPath !== routeTo) {
      this.$refs.toggleMenu2.click();
        this.$router.push({
          path: routeTo,
        });
      }

      if (this.$route.fullPath == routeTo) {
        return;
      }

      if (this.$route.path.includes(routeTo)) {

        this.NavigationClicked();
        this.$router.push({
          path: routeTo,
        });
      }
    },
    checkRol(item) {

      const itemMenu = this.menu[item];
      const { linkTo } = this.menu[item]

      /*Si es usuario tipo Operativo (role_id = 1 y user_contraint_id = 1)
      Entonces esa opcion del menu no se mostrara */

      if(this.hasPermissions('superAdmin')){
          const menuContraintsToUserAdmin = ["/orders","/activity", "/dashboard"]

        return (menuContraintsToUserAdmin.includes(linkTo)) ? false : true
      }

      if (this.isUserBilling && linkTo == '/activity') {
        
        let hasPermission = false

        if(this.user.plan_id == '5'){
          hasPermission = true
        }

        return (hasPermission) ? true: false
        }

      if (this.isUserOperational) {

        const menuContraintsToUserOperational = [
          "/allperformances",
          "/dashboard",
          "/campaigns",
          "/campaigns-health",
          "/usages",
          "/activity",
          "/opportunities",
          "/oliver_sales_dashboard",
          "/businesses",
          "/users",
          "/syncemails/14"]

        return (menuContraintsToUserOperational.includes(linkTo)) ? false : true
      }
      if (this.isSaleOrAccountExecutive) {

        const menuContraintsToUserOperational = [
          "/allinfrastructure",
          "/syncemails/14",
          "/syncemails/",
          "/dashboard",
          "/activity",
          "/campaigns",
          "/campaigns-health",
          "/opportunities",
          "/emails",
          "/calendars",
          "/usages",
          "/orders"
        ]

        return (menuContraintsToUserOperational.includes(linkTo)) ? false : true
      }

      //console.log('itemMenu...', itemMenu, 'link..', linkTo)

      if (itemMenu.submenu) {

        const findItemwithoutSubmenu = this.menu.find(el => el.linkTo == linkTo && !el.submenu)
        if (findItemwithoutSubmenu) {

          if (itemMenu.roles.includes(Number(this.user.role_id))) {
            return true
          } else {
            return false
          }
        }
      } else {
        const findItemWithSubmenu = this.menu.find(el => el.linkTo == linkTo && el.submenu)

        if (findItemWithSubmenu) {
          //console.log('this.user.role_id....', this.user.role_id, 'link....', linkTo, 'itemMenu', itemMenu, 'roles...', itemMenu.roles, 'itemMenu.roles.includes(this.user.role_id)', itemMenu.roles.includes(this.user.role_id))
          if (itemMenu.roles.includes(Number(this.user.role_id))) {
            return true
          } else {
            return false
          }
        }
      }


      if (
        this.menu[item]["linkTo"] == "/emails" &&
        this.menu[item]["team_roles"] != undefined &&
        this.user.team_role_id !== null &&
        this.user.role_id != 4 &&
        $.inArray(
          parseInt(this.user.team_role_id),
          this.menu[item]["team_roles"]
        ) !== -1 &&
        $.inArray(parseInt(this.user.role_id), this.menu[item]["roles"]) !== -1
      ) {
        return true;
      } else {
        if (this.user.role_id == 1 && this.menu[item]["linkTo"] != "/activity") {
          return true;
        }

        if (this.menu[item]["linkTo"] == "/emails" && this.user.role_id != 8) {
          return false;
        }

      }

      if (
        $.inArray(parseInt(this.user.role_id), this.menu[item]["roles"]) == -1
      ) {
        return false;
      } else {
        if (
          this.menu[item]["team_roles"] != undefined &&
          this.user.team_role_id !== null &&
          this.user.role_id != 4 &&
          $.inArray(
            parseInt(this.user.team_role_id),
            this.menu[item]["team_roles"]
          ) == -1
        ) {
          return false;
        }
      }
      return true;
    },
    checkPlan(item) {
      if (this.toastNotificationData.dontChargePayments == 1) {
        return true;
      } else if (
        this.user.subscription_status_id == 0 &&
        this.toastNotificationData.trialPeriodData.trial_period_ended == 0 &&
        this.menu[item]["trialPeriodAvailable"] != undefined &&
        this.menu[item]["trialPeriodAvailable"] == false
      ) {
        return false;
      } else if (
        this.menu[item]["planIdAccess"] != undefined &&
        $.inArray(
          parseInt(this.user.plan_id),
          this.menu[item]["planIdAccess"]
        ) == -1
      ) {
        return false;
      } else {
        return true;
      }
    },
    getAgencySigned() {
      if (this.user && this.user.role_id == 4 && this.user.agency_signed == 0) {
        this.agency_signed = false;
      }
    },

    updateStatusMenu(menuOption) {
      this.menu.find(el => el.id == menuOption).submenu.forEach(e => {
        if (e.count != false && e.count != '0') {
          this.menu.find(el => el.id == menuOption).hasTasks = true
        }
      })
    },
    getCalendarDomains(menu = null, submenuId = null) {
      this.completeLoading = false;
      workspaceService
        .getWorkspaceDomains("", "all_inactive", true)
        .then((result) => {
          this.menu.find(el => el.id == menu).submenu.find(el => el.id == submenuId).count = result.count ? result.count : "0";
          this.updateStatusMenu(menu)
        });
    },
    getClientWithoutOliverSales(count = 0, tab = null, oliver_sale_id = 0, menu = null, submenuId = null) {
      const itemSelected = tab ? tab : this.itemSelected;
      monitorService
        .getClientWithoutOliverSales(itemSelected, count)
        .then((result) => {
          if (count) {
            this.menu.find(el => el.id == menu).submenu.find(el => el.id == submenuId).count = result.result.count ? result.result.count : "0";
            this.updateStatusMenu(menu)
          }
        });
    },

    getNotProspectingSales(count = 0, tab = null, oliver_sale_id = 0, menu = null, submenuId = null) {
      const itemSelected = tab ? tab : this.itemSelected;
      targetsService
        .getNotProspectingSales(itemSelected, count)
        .then((result) => {
          if (count) {
            this.menu.find(el => el.id == menu).submenu.find(el => el.id == submenuId).count = result.result.count ? result.result.count : "0";
            this.updateStatusMenu(menu)
          }
        });
    },

    getEmailsConfigSmtp(count = 0, tab = null, oliver_sale_id = 0, menu = null, submenuId = null) {
      const itemSelected = tab ? tab : this.itemSelected;
      monitorService.getEmailsConfigSmtp(itemSelected, count)
        .then((result) => {
          if (count) {
            this.menu.find(el => el.id == menu).submenu.find(el => el.id == submenuId).count = result.result.count ? result.result.count : "0";
            this.updateStatusMenu(menu)
          }
        });
    },

    getTargetListNotesTotal(count = 0, tab = null, oliver_sale_id = 0, menu = null, submenuId = null) {
      const itemSelected = tab ? tab : this.itemSelected;
      targetsService.getTargetListNotes(itemSelected, count).then((result) => {
        this.owarmStats = result.result;
        if (count) {
          this.menu.find(el => el.id == menu).count = result.result.count ? result.result.count : "0";
          this.updateStatusMenu(menu)
        }
      });
    },

    getDomainsToBuy(count = 0, tab = null, oliver_sale_id = 0, menu = null, submenuId = null) {
      workspaceService.getDomainsToBuy("count").then((result) => {
        if (count) {
          this.menu.find(el => el.id == menu).submenu.find(el => el.id == submenuId).count = result.count ? result.count : "0";
          this.updateStatusMenu(menu)
        }
      });
    },

    getCommercialWithoutEmailsTotal(count = 0, tab = null, oliver_sale_id = 0, menu = null, submenuId = null) {
      const itemSelected = tab ? tab : this.itemSelected;
      adminService
        .getTargetSalesWithoutProspectors(itemSelected, count)
        .then((result) => {
          this.owarmStats = result.result;
          if (count) {
            this.menu.find(el => el.id == menu).submenu.find(el => el.id == submenuId).count = result.result.count ? result.result.count : "0";
            this.updateStatusMenu(menu)
          }
        });
    },
    getOwarmStats(count = 0, tab = null, oliver_sale_id = 0, menu = null, submenuId = null) {
      const itemSelected = tab ? tab : this.itemSelected;
      adminService.getListOwarm(itemSelected, count).then((result) => {
        this.owarmStats = result.result;
        if (count) {
          this.menu.find(el => el.id == menu).submenu.find(el => el.id == submenuId).count = result.result.count ? result.result.count : "0";
          this.updateStatusMenu(menu)
        }
      });
    },
    getTargetMissingData(count = 0, tab = null, oliver_sale_id = 0, menu = null, submenuId = null) {
      const itemSelected = tab ? tab : this.itemSelected;

      targetsService.getTargetMissingData(itemSelected, count).then((result) => {
        this.targetMissinDataItems = result;
        if (count) {
          this.menu.find(el => el.id == menu).submenu.find(el => el.id == submenuId).count = result.count ? result.count : "0";
          this.updateStatusMenu(menu)
        }
      });
    },
    getListOwarm(count = 0, tab = null) {
      const itemSelected = tab ? tab : this.itemSelected;

      targetsService
        .getTargetContactSupply(itemSelected, count)
        .then((result) => {
          if (count) {
            this.tabs[tab].total = result.count ? result.count : "0";
          }
        });
    },
    getTargetContactSupply(count = 0, tab = null, oliver_sale_id = 0, menu = null, submenuId = null) {
      this.completeLoading = false;
      const itemSelected = tab ? tab : this.itemSelected;

      this.menu.find(el => el.id == menu).submenu.find(el => el.id == submenuId).count = 0;


      targetsService.getTargetContactSupply(itemSelected, count, oliver_sale_id, submenuId)
        .then((result) => {
          if (count) {
            this.menu.find(el => el.id == menu).submenu.find(el => el.id == submenuId).count = result.count ? result.count : "0";
            this.updateStatusMenu(menu)
          }

          this.completeLoading = true;
        });
    },
    getClientAttribution(count = 0, tab = null, oliver_sale_id = 0, menu = null, submenuId = null) {
      this.completeLoading = false;
      const itemSelected = tab ? tab : this.itemSelected;

      targetsService.getClientAttribution(itemSelected, count)
        .then((result) => {
          //this.targetMissinDataItems = result;
          if (count) {
            //this.tabs[tab].total = result.count ? result.count : "0";
            this.menu.find(el => el.id == menu).submenu.find(el => el.id == submenuId).count = result.count ? result.count : "0";
          }

          this.completeLoading = true;
        });
    },


    getSalesBurnedDomains(count = 0, tab = null, oliver_sale_id = 0, menu = null, submenuId = null) {
      this.completeLoading = false;
      const itemSelected = tab ? tab : this.itemSelected;

      usersService.getSalesBurnedDomains(itemSelected, count)
        .then((result) => {
          //this.targetMissinDataItems = result;
          if (count) {
            //this.tabs[tab].total = result.count ? result.count : "0";
            this.menu.find(el => el.id == menu).submenu.find(el => el.id == submenuId).count = result.result.count ? result.result.count : "0";
          }

          this.completeLoading = true;
        });
    },
    getOrderWarning(type, menu, submenuId) {
      let body = {
        [type]: true,
        count: true
      }

      targetsService.getOrderWarning(body).then(result => {
        this.menu.find(el => el.id == menu).submenu.find(el => el.id == submenuId).count = result.count ? result.count : "0";
      });
    },

    getPhoneLookup(count = 0, tab = null, oliver_sale_id = 0, menu = null, submenuId = null) {
      this.completeLoading = false;
      const itemSelected = tab ? tab : this.itemSelected;

      opportunitiesService.getPhoneLookup(itemSelected, count)
        .then((result) => {
          //this.targetMissinDataItems = result;
          if (count) {
            //this.tabs[tab].total = result.count ? result.count : "0";
            this.menu.find(el => el.id == menu).submenu.find(el => el.id == submenuId).count = result.count ? result.count : "0";
          }

          this.completeLoading = true;
        });
    },

    getEmailSyncList(count = null, tab = null, oliver_sale_id = 0, menu = null, submenuId = null) {
      if (!count) {
        this.lastGetListRequest = tab;
        this.completeLoading = false;
      }

      const itemSelected = tab ? tab : this.itemSelected;
      adminService.getEmailSyncList(itemSelected, count)
        .then(result => {
          if (count) {
            this.menu.find(el => el.id == menu).submenu.find(el => el.id == submenuId).count = result.count ? result.count : "0";
            this.updateStatusMenu(menu)
          }
          // else {
          //   if (itemSelected == this.lastGetListRequest) {
          //     this.list = result;
          //     this.completeLoading = true;
          //   }
          // }
        },
          (error) => {
            this.$store.dispatch("alert/error", error, { root: true });
          }
        );
    },
    getTargetNotes(count = 0, tab = null, status = 0, oliver_sale_id = 0, menu = null, submenuId = null) {

      this.menu.find(el => el.id == menu).submenu.find(el => el.id == submenuId).count = 0;
      targetsService.getTargetListNotes(tab, count, status)
        .then((result) => {
          if (count) {
            this.menu.find(el => el.id == menu).submenu.find(el => el.id == submenuId).count = result.result.count ? result.result.count : "0";
            this.updateStatusMenu(menu)
          }
        });

    },
    getMicrosoftLicences(count = 0, tab = null, status = 0, oliver_sale_id = 0, menu = null, submenuId = null){
      adminService.getMicrosoftLicences().then((result) => {
        let totalCount = 0
        result.result.forEach((item)=>{
            totalCount += parseInt(item.count)
        })
        this.menu.find(el => el.id == 'configuration').submenu.find(el => el.id == 25).count = totalCount ? totalCount : "0";
        this.updateStatusMenu('configuration')
      });
    },

    getTargetToProfitability(count = 0, tab = null, condition = 0, oliver_sale_id = 0, menu = null, submenuId = null) {
      this.completeLoading = false;
      const itemSelected = tab ? tab : this.itemSelected;

      targetsService.getTargetListToProfitability(itemSelected, count, condition, oliver_sale_id)
        .then((result) => {
          //this.targetMissinDataItems = result;
          if (count) {
            this.menu.find(el => el.id == menu).submenu.find(el => el.id == submenuId).count = result.result.count ? result.result.count : "0";
            this.updateStatusMenu(menu)
          }
          this.completeLoading = true;
        })
    },
    getCountWac(count, tab = null, oliver_sale_id = 0, menu = null, submenuId = null) {
      targetsService.getFinishedTarget(count, tab, oliver_sale_id).then((res) => {
        if (count) {
          this.menu.find(el => el.id == menu).submenu.find(el => el.id == submenuId).count = res.count ? res.count : "0";
          this.updateStatusMenu(menu)
        }
      })
    },
  },
};
</script>


<style scoped>

.mobilenav{
  max-height: 500px;
    overflow-y: scroll;
}

.mobilenav .nav-item .nav-link{ 
    padding-left: 10px !important;
}

#main-navbar,
#main-navbar ul li,
#main-navbar img,
#main-navbar .dropdown-description {
  transition: all 0.5s;
}

.supporttechnique {
  position: fixed;
  bottom: 4px;
  right: 140px;
  z-index: 9999;
}


.collapseNav {
  width: 60px !important;

  .logooliver {
    width:55px;
  }

  .item-name .title,
  .dropdown-description {
    display: none;
  }

  .navbar-nav {
    width: 60px;
  }

  .img-user {
    width: 25px;
  }

  .nav-link i {
    font-size: 15px;
  }

  .navbar-nav .dropdown-menu {
    min-width: 60px;
    border-radius: 0px;

    .dropdown-item {
      padding: 0.25rem 1.4rem;
    }
  }

  .btn-toggleCollapse i.icon-angle-left {
    -moz-transform: rotate(180deg);
    -webkit-transform: rotate(180deg);
    transform: rotate(180deg);
  }
}

.notif {
  right: 10px;
}

.navbar-nav .btn-toggleCollapse i.icon-angle-left {
  -moz-transition: all 0.3s linear;
  -webkit-transition: all 0.3s linear;
  transition: all 0.3s linear;
}

.navbar-nav .dropdown-menu {
  min-width: 140px;
  border-radius: 0px;

  .dropdown-item {
    padding: 0.25rem 1.4rem;
  }
}

.notification-linkedin {
  position: fixed;
  bottom: 0;
  z-index: 999;
  width: 200px;
}

.minimize-linkedin {
  z-index: 1000;
  right: 0;
  padding: 0px 5px;
}

.user-name {
  display: block;
}

div#navbarSupportedContent {
  background-color: #1f2041;
}

.btn-toggleCollapse {
  position: absolute;
  right: -10px;
  border-radius: 50%;
  height: 25px;
  width: 25px;
  z-index: 3;
  background: #1f2041;
  border: none;
  color: #fff;
  font-size: 12px;
  bottom: 30px;

  &:hover {
    background: #13143a;
  }
}

.img-user {
  width: 35px;
}

.logooliver {
  width: 100px;
}

.logoMerciHubert{
  width: 150px;
}

.navbar .nav-item .nav-link {
  display: flex;
  align-items: center;
  justify-content: flex-start;
}

.billingClassMenu{
  padding: 4.5px;
}

.link-logout {
  padding-bottom: 40px;
}

.link-logout .nav-link {
  line-height: 0;
}

.navbar .navbar-nav {
  padding-top: 2em !important;
}

.mobilenav.navbar .navbar-nav{
  padding-top: 0em !important;
}

.border-color {
  border: 2px solid #ffffff;
}

.circle {
width: 20px;
    height: 20px;
    border-radius: 50%;
    font-size: 9px;
    padding-top: 5px !important;
}

/* .nav-item {
  background: aqua;
} */



.text-blue {
  color:rgb(28, 30, 151)
}

.hover-booker:hover .nav-link:hover {
  background-color: #bec2da !important; /* Amarillo */
}

</style>

<style>
@media (max-width: 900px){
  div.w-50{
    width:100% !important;
    max-width: 100% !important;
  }
}
@media (max-width: 900px){
  div.w-25{
    width:100% !important;
    max-width: 100% !important;
  }
}

.table-hover tbody tr:hover {
    color: #212529;
    background-color: rgb(68 60 236 / 14%) !important;
}
</style>