<template>
  <div>
      <div v-if="this.$route.path !== '/dashboard'">

        <Empty :loading="loadingContacts2" :condition="totalContacts2 == 0" ></Empty>
        <div class="animated fadeIn faster" v-if="!loadingContacts2">

          <!-- <div v-if="false" class="w-100 float-left px-4 pt-2 bg-light border-bottom border-grey">
              <div v-for="(tab, index) in tabs">
                <div class="mr-2 float-left d-inline">
                  <span
                    type="button"
                    :class="tab.classActive ? 'active' : ''"
                    class="it-tabs pb-2 mr-2"
                    @click="changeTab(index)"
                  >
                    <span class="d-inline">{{ tab.nombre }}</span>
                  </span>
                </div>
            </div>
          </div> -->
          <div class="row mt-4" v-if="totalContacts2 > 0">
            <div class="col-md-12">
              <div class="effect-blur mt-2">
                <div class="px-3">
                  <table class="table table-hover min-width-table">
                    <thead>
                      <tr class="">
                        <th style="white-space: nowrap">
                          {{ $t("lang.column.date") }}
                        </th>
                        <th style="white-space: nowrap">
                          {{ $t("lang.label.step") }}
                        </th>
                        <th></th>
                        <th style="white-space: nowrap">
                          {{ $t("lang.label.name") }}
                        </th>
                        <th style="white-space: nowrap">
                          {{ $t("lang.label.email") }}
                        </th>
                        <th style="white-space: nowrap">
                          {{ $t("lang.column.jobtitle") }}
                        </th>
                        <th style="white-space: nowrap">
                          {{ $t("lang.label.company") }}
                        </th>
                        <th style="white-space: nowrap">
                          {{ $t("lang.label.companysize") }}
                        </th>
                        <th style="white-space: nowrap">
                          {{ $t("lang.label.city") }}
                        </th>
                        <th style="white-space: nowrap">
                          {{ $t("lang.column.campaign") }}
                        </th>
                        <th style="white-space: nowrap">
                          {{ $t("lang.column.prospect") }}
                        </th>
                        <th style="white-space: nowrap">
                          {{ $t("lang.label.creationdate") }}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr
                        v-for="contact in this.contacts2.list"
                        :key="contact.id"
                      >
                        <td style="min-width: 150px">  {{ formatLastMailDate(contact.last_mail_date) }} </td>
                        <td><h6 style="min-width: 150px; color: #8580f2"> {{ contact.campaign_step }} </h6></td>
                        <td class="right-align"></td>
                        <td style="white-space: nowrap; min-width: 250px">
                          <div class="wrapper-img-person float-left mr-2">
                            <img
                              :src="getBusinessPhoto(contact.photo)"
                              class="rounded-circle img-profile"
                              width="25"
                              height="25"
                              alt="person image"
                            />
                          </div>
                          <span>
                            <a v-if="contact.linkedinurl" :href="contact.linkedinurl" target="_blank" class="linkedin-link" >
                              {{ contact.contact_name | formatContactName(contact.email) }}
                            </a>
                            <span v-else>
                              {{ contact.contact_name | formatContactName(contact.email) }}
                            </span>
                        </span>
                        </td>
                        <td style="white-space: nowrap">{{ contact.email }} <div class="small">({{ contact.provider_email }})</div></td>
                        <td style="min-width: 250px">   {{ contact.job }}</td>
                        <td style="min-width: 150px">   {{ contact.business_name }} </td>
                        <td style="min-width: 150px">
                          <div
                            class="badge"
                            style="background-color: #5155ea; color: white"
                          >
                            <span
                              v-if="
                                contact.salariesmin == 0 ||
                                contact.salariesmin == null
                              "
                              >0 -</span
                            >
                            <span v-else>{{ contact.salariesmin }} - </span>
                            <span
                              v-if="
                                contact.salaries == 0 ||
                                contact.salaries == null
                              "
                              >0</span
                            >
                            <span v-else> {{ contact.salaries }}</span>
                          </div>
                        </td>
                        <td style="min-width: 150px">{{ contact.city }}</td>
                        <td style="min-width: 150px">{{ contact.campaign_id }}</td>
                        <td style="min-width: 150px">{{ contact.email_prospector }}</td>
                        <td style="min-width: 150px">  {{ formatLastMailDate(contact.creation_date) }} </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div v-if="totalContacts2 > 0" class="table-footer row mb-2 mt-2">
                <div class="col-12 text-left mb-3">
                  <span class="font-weight-bold"
                    >{{ $t("lang.label.showing") }} {{ firstInPage }}
                    {{ $t("lang.label.to") }} {{ lastInPage }}
                    {{ $t("lang.label.of") }} {{ totalContacts2 }}
                    {{ $t("lang.label.actions") }}.</span
                  >
                </div>

                <!-- BUTTONS-->
                <div class="col-md-9 col-8">
                  <!-- BUTTON: Previous-->
                  <button
                    type="button"
                    class="btn btn-primary btn-sm themed-button btnNavTabla"
                    :disabled="isFirstPage"
                    @click="currentPage--"
                  >
                    <span class="icon-angle-double-left mr-2" />{{
                      $t("lang.button.previous")
                    }}
                  </button>

                  <!-- BUTTON: Next-->
                  <button
                    type="button"
                    class="
                      btn btn-primary btn-sm
                      themed-button
                      ml-2
                      btnNavTabla
                    "
                    :disabled="isLastPage"
                    @click="currentPage++"
                  >
                    {{ $t("lang.button.next") }}
                    <span class="icon-angle-double-right ml-2" />
                  </button>
                </div>

                <!-- BUTTON: Cant Per Page-->
                <div class="col-3 dropdown text-right">
                  <button
                    type="button"
                    class="
                      btn btn-secondary btn-sm
                      dropdown-toggle
                      themed-button
                      btnNavTabla
                    "
                    id="dropdownCantPerPage"
                    data-toggle="dropdown"
                    aria-haspopup="true"
                    aria-expanded="false"
                    data-offset="10,20"
                  >
                    <span
                      >{{ cantPerPage }} {{ $t("lang.button.perpage") }}</span
                    >
                  </button>
                  <div
                    class="dropdown-menu"
                    aria-labelledby="dropdownCantPerPage"
                  >
                    <a
                      class="dropdown-item cursor-pointer"
                      v-for="(optionCant, index) in cantPerPageOptions"
                      :key="index"
                      @click="cantPerPage = optionCant"
                      >{{ optionCant }} {{ $t("lang.button.perpage") }}</a
                    >
                  </div>
                </div>

              </div>
            </div>
          </div>

          <!-- Logo de emails vacios-->


        </div>
      </div>
    </div>
</template>
<script>
import {  statusBadgeMixin, statusPointMixin, formattersMixin,} from "@/_mixins/";
import { mapState, mapActions } from "vuex";
import moment from "moment";
import Header from "@/components/Header.vue";
import Empty from "@/components/Common/Empty.vue";
import { campaignsService, categoriesService } from "@/_services";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
export default {
  data() {
    return {
      typeListSelected: "lastemails",
      checkBilling: false,
      currentPage: 1,
      cantPerPage: 50,
      cantPerPageOptions: [5, 10, 20, 50, 100],
      // selected: [],
      // selectedSearch: [],
      // selectedGoogle: [],
      searchFilter: [],
      day: "",
      date: "",
      // datePickerConfig: {
      //   format: "YYYY-MM-DD",
      //   useCurrent: false,
      //   // minDate: moment().startOf("day")
      //   maxDate: moment().endOf("day"),
      // },
      // datePickerConfigEndDate: {
      //   format: "YYYY-MM-DD",
      //   useCurrent: false,
      //   maxDate: moment().endOf("day"),
      // },

      range: {
        startDate: moment().subtract(7, "days").format("YYYY-MM-DD"),
        endDate: moment().format("YYYY-MM-DD"),
      },

      tabs: [
        // {
        //   typeList: "nextemails",
        //   nombre: this.$t("lang.label.nextemails"),
        //   classActive: "active",
        //   emptyMessage: "lang.label.noemailstoday",
        // },
        {
          typeList: "lastemails",
          nombre: this.$t("lang.label.tasksoliver"),
          classActive: "",
          emptyMessage: "lang.label.noresultsfound",
        },
      ],
    };
  },

  props: {
    selTargetId: String,
    // selectedCampaignName: String,
  },

  components: {
    LoadingSpinner,
    Header,
    Empty
  },

  mixins: [statusBadgeMixin, statusPointMixin, formattersMixin],

  computed: {
    user() {
      return this.$store.state.authentication.user;
    },

    ...mapState({
      currentUser: (state) => state.authentication.user,
      stats: (state) => state.campaigns.stats.data,
      loadingContacts2: (state) => state.contacts.loading,
      contacts2: (state) => state.contacts.all2.data,
      headerTab: (state) => state.header.tab,
    }),

    isFirstPage() {
      return this.currentPage === 1;
    },

    isLastPage() {
      return this.currentPage === this.pageCount;
    },

    pageCount() {
      var cantPage = this.totalContacts2 / this.cantPerPage;
      var fixedCantPage = parseInt(cantPage.toFixed());
      if (cantPage > fixedCantPage) {
        return fixedCantPage + 1;
      } else {
        return fixedCantPage;
      }
    },

    firstInPage() {
      return (this.currentPage - 1) * this.cantPerPage + 1;
    },

    lastInPage() {
      if (
        this.contacts2.total >= this.firstInPage &&
        this.contacts2.total <= this.currentPage * this.cantPerPage
      ) {
        return this.contacts2.total;
      } else {
        return this.currentPage * this.cantPerPage;
      }
    },

    totalContacts2() {
      if (this.contacts2 !== undefined && this.contacts2.total !== undefined) {
        return this.contacts2.total;
      } else {
        return 0;
      }
    },

    emptyMessage() {
      let tab = this.tabs.find(
        (item) => item.typeList === this.typeListSelected
      );
      return this.$t(tab.emptyMessage);
    },
  },

  watch: {
    currentPage() {
      this.searchContacts2();
    },
    cantPerPage() {
      this.searchContacts2WithPageReset();
    },
  },

  created() {
    const selTargetId= this.$attrs.targetId;
    // if(this.selTargetId == undefined && this.$route.params.id != undefined){
    //   this.selTargetId = this.$route.params.id
    // }
    this.searchContacts2();
  },

  methods: {
    ...mapActions("contacts", {
      getAll2Contacts: "getAll3",
    }),

    // getContacts2() {
    //   this.searchContacts2();
    // },
    searchContacts2() {
      const selTargetId= this.$attrs.targetId;
      if (selTargetId != undefined) {
        this.getAll2Contacts({
          currentPage: this.currentPage,
          cantPerPage: this.cantPerPage,
          searchFilter: this.searchFilter,
          typeList: this.typeListSelected,
          targetId: selTargetId != undefined ? selTargetId : 0,
        });
      }
    },

    searchContacts2WithPageReset() {
      this.getAll2Contacts({
        currentPage: this.currentPage,
        cantPerPage: this.cantPerPage,
        searchFilter: this.searchFilter,
        typeList: this.typeListSelected,
        targetId: selTargetId != undefined ? selTargetId : 0,
      }).then((result) => (this.currentPage = 1));
    },

    formatLastMailDate(date) {
      return date.split(" ")[0];
    },

  },
};
</script>
<style>
.eff-blur {
  z-index: 20;
  position: absolute;
  display: block;
  width: 100%;
  height: 100%;

  left: 0;
  top: 0;
  right: 0;
  bottom: 0;

  filter: blur(3px);
  -webkit-filter: blur(3px);
  -moz-filter: blur(3px);
  -o-filter: blur(3px);
  -ms-filter: blur(3px);
}
.eff-blur + div.effect-blur .table-responsive {
  filter: blur(3px);
  -webkit-filter: blur(3px);
  -moz-filter: blur(3px);
  -o-filter: blur(3px);
  -ms-filter: blur(3px);
}

  .linkedin-link {
    color: #0077b5; /* Color típico de LinkedIn */
    text-decoration: none; /* Quita el subrayado predeterminado */
    font-weight: bold; /* Puedes ajustar la fuente a tu gusto */
  }

  .linkedin-link:hover {
    text-decoration: underline; /* Subraya el enlace al pasar el ratón sobre él */
  }
</style>