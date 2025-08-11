<template>
  <div>
    <p class="text-bold mb-4" v-if="isBdrUser">
      <span class="text-bold">Your referral link:</span>
      <a
        class="ml-1 text-primary"
        :href="`/bookerregistration/referrer/` + userId"
        target="_blank"
        >{{ baseUrl }}/bookerregistration/referrer/{{ userId }}</a
      >

      <button
        class="btn btn-primary btn-sm ml-3"
        @click="
          copyToClipboard(baseUrl + '/bookerregistration/referrer/' + userId)
        "
      >
        {{ $t("lang.label.copy") }}
      </button>
      <span v-if="copied" class="ml-2">{{ $t("lang.label.copied") }}!</span>
    </p>

    <Tabs :tabSelected="tabSelected" :tabs="tabs" @change="changeTab($event)" />
    <LoadingSpinner v-if="loading || loadingTotal" />

    <div v-else>
      <div class="row w-100 my-3 card p-2" v-if="!loading && !loadingTotal">
        <!-- paginacion y totales -->
        <div class="col-md-12" v-if="!isBdrUser">
          <div class="row my-2">
            <div class="col-md-12">
              <span class="mr-1">{{ $t("lang.label.results") }}:</span>
              <small v-if="total < 0" class="ml-1 text-primary mr-4"
                >{{ $t("lang.search.calculating") }}...</small
              >
              <strong class="mr-5" v-else>{{ total }}</strong>
              <div class="row">
                <div class="col-md-12 text-center">
                  <Pagination
                    :total="total"
                    :totalpage="totalPageStep"
                    :model="pagination"
                    :limit="false"
                    :color="'primary'"
                    @changePage="getData"
                    key="paginationkey"
                  ></Pagination>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="mx-0 px-0 table-responsive">
          <Table
            v-if="userData.length > 0"
            class="mx-2 w-100"
            :headers="headers"
            :cols="cols"
            :data="userData"
            :checkbox="false"
            :notselect="true"
            :key="100"
            @goToEditUser="goToEditUser"
            @typeFormInteractions="typeFormInteraction"
            @deleteInteraction="deleteInteraction"
          >
          </Table>
          <div class="row" v-else>
            <div class="col-sm-12 col-md-10 offset-md-1 text-center">
              <div class="alert alert-primary mx-5 my-2 px-2 py-4">
                <h6>
                  <i class="fas fa-exclamation-triangle mr-2"></i>
                  No booker with status '{{ returnBDRName() }}' to show
                </h6>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Tabs from "@/components/Common/Tabs.vue";
import Table from "@/components/Common/Table.vue";
import Pagination from "@/components/Common/Pagination.vue";
import { bookersService } from "@/_services";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import { mapState } from "vuex";

export default {
  name: "BookerPipe",
  components: {
    Tabs,
    Table,
    LoadingSpinner,
    Pagination,
  },
  props: {},
  data() {
    //Screening > Onboarding > Standby > Booker Level 1 > Booker Level 2 > Booker Manager > Stopped > Rejected
    return {
      total: -1,
      pagination: {
        imported: false,
        refreshlist: false,
        selectfirst: false,
        cantPerPage: 25,
        currentPage: 1,
      },
      filtersPage: {
        user_bdr_status_id: null,
        getTotal: 0,
      },
      isReferrer: false,
      copied: false,
      baseUrl: window.location.origin,
      loading: true,
      loadingTotal: true,
      userData: [],
      booker_essai: "",
      tabSelected: 1,
      nameInTabs: {},
      auxTabs: {},
      tabs: {
        1: {
          id: 1,
          name: "Screening",
        },
        2: {
          id: "1-1",
          name: "Interviewed",
        },
        3: {
          id: 2,
          name: "Onboarding",
        },
        4: {
          id: 3,
          name: "Validated",
        },
        5: {
          id: 4,
          name: this.$t("lang.column.booker_essai"),
        },
        6: {
          id: 5,
          name: "Booker Level 2",
        },
        7: {
          id: 6,
          name: "Booker Manager",
        },
        8: {
          id: 10,
          name: "Booker France",
        },
        9: {
          id: 11,
          name: "Booker Hivy",
        },
        10: {
          id: 7,
          name: "Stopped",
        },
        11: {
          id: 8,
          name: "Rejected Interview",
        },
        12: {
          id: 12,
          name: "Rejected Trial",
        },
        13: {
          id: 13,
          name: "Outdated",
        },
      },
      headers: [
        {
          label: "Photo",
          percentage: "0.1%",
          class: "overflowhide",
          permission: ["AgencyBilling", "isBookerManager", "isBdr"],
          id: 1,
        },
        {
          label: "Annotations",
          percentage: "0.1%",
          class: "overflowhide",
          permission: ["AgencyBilling", "isBookerManager", "isBdr"],
          id: 1,
        },
        {
          label: "Name",
          percentage: "0.1%",
          class: "overflowhide",
          permission: ["AgencyBilling", "isBookerManager", "isBdr"],
          id: 2,
        },
        {
          label: "",
          percentage: "10.5%",
          class: "overflowhide",
          permission: ["AgencyBilling", "isBookerManager", "isBdr"],
          id: 3,
        },
        {
          label: "Status",
          percentage: "10.5%",
          class: "overflowhide",
          permission: ["AgencyBilling", "isBookerManager", "isBdr"],
          id: 3,
        },
        {
          label: "Creation date",
          percentage: "12.5%",
          class: "overflowhide",
          permission: ["AgencyBilling", "isBookerManager", "isBdr"],
          id: 4,
        },
        {
          label: "Email",
          percentage: "10.5%",
          class: "overflowhide",
          permission: ["AgencyBilling", "isBookerManager", "isBdr"],
          id: 5,
        },
        {
          label: "Phone",
          percentage: "10.5%",
          class: "overflowhide",
          permission: ["AgencyBilling", "isBookerManager", "isBdr"],
          id: 6,
        },
        {
          label: "Setup Calls",
          percentage: "10.5%",
          class: "overflowhide",
          permission: ["AgencyBilling", "isBookerManager", "isBdr"],
          id: 6,
        },
        {
          label: "Tasks Done",
          percentage: "10.5%",
          class: "overflowhide",
          permission: ["AgencyBilling", "isBookerManager", "isBdr"],
          id: 6,
        },
        {
          label: "VideoAsk",
          percentage: "10.5%",
          class: "overflowhide",
          permission: ["AgencyBilling", "isBookerManager", "isBdr"],
          id: 7,
        },
        {
          label: "",
          percentage: "10.5%",
          class: "overflowhide",
          permission: ["AgencyBilling", "isBookerManager", "isBdr"],
          id: 3,
        },
        {
          label: "Starting date",
          percentage: "10.5%",
          class: "overflowhide",
          permission: ["AgencyBilling", "isBookerManager", "isBdr"],
          id: 8,
        },
        {
          label: "Cooptation",
          percentage: "10.5%",
          class: "overflowhide",
          permission: ["AgencyBilling", "isBookerManager", "isBdr"],
          id: 9,
        },
        {
          label: "Saved bank details",
          percentage: "12.5%",
          class: "overflowhide",
          permission: ["AgencyBilling", "isBookerManager", "isBdr"],
          id: 17,
        },
        {
          label: "Manager",
          percentage: "12.5%",
          class: "overflowhide",
          permission: ["AgencyBilling", "isBookerManager", "isBdr"],
          id: 18,
        },
      ],
      cols: [
        [
          {
            value: "avatar",
            type: "image",
            width: "25px",
          },
        ],
        [
          {
            value: "booker_notes",
            value2: "booker_level_id",
            type: "tooltipNote",
          },
        ],
        [
          {
            value_label: "name",
            value_emit: "id",
            type: "emit",
            emit: "goToEditUser",
          },
          {
            condition: "googleform_score >= 45 && googleform_score !=null",
            value_if: "googleform_score",
            type: "bubble",
            class: "ml-3 bg-success text-white",
          },
          {
            condition: "googleform_score < 45 && googleform_score !=null",
            value_if: "googleform_score",
            type: "bubble",
            class: "ml-3 bg-danger text-white",
          },
        ],
        [
          {
            value: "bdr_status",
            value2: "days_since_status_change",
            type: "iconIfPipe",
          },
        ],
        [
          {
            value: "bdr_status",
            value2: "days_since_status_change",
            value_label: "bdr_status",
            type: "itemBadge",
            class: "badge",
            colors: [
              {
                id: "1",
                label: "Screening",
                bgColor: "gray",
                textColor: "#FFFFFF",
              },
              {
                id: "2",
                label: "Onboarding",
                bgColor: "orange",
                textColor: "#FFFFFF",
              },
              {
                id: "3",
                label: "Validated",
                bgColor: "#008080",
                textColor: "#FFFFFF",
              },
              {
                id: "4",
                label: this.$t("lang.column.booker_essai"),
                bgColor: "green",
                textColor: "#FFFFFF",
              },
              {
                id: "5",
                label: "Booker Level 2",
                bgColor: "#FF8C00",
                textColor: "#FFFFFF",
              },
              {
                id: "6",
                label: "Booker Manager",
                bgColor: "#4B0082",
                textColor: "#FFFFFF",
              },
              {
                id: "7",
                label: "Stopped",
                bgColor: "#B22222",
                textColor: "#FFFFFF",
              },
              {
                id: "8",
                label: "Rejected Interview",
                bgColor: "red",
                textColor: "#FFFFFF",
              },
              {
                id: "9",
                label: "Test",
                bgColor: "black",
                textColor: "#FFFFFF",
              },
              {
                id: "10",
                label: "Booker France",
                bgColor: "blue",
                textColor: "#FFFFFF",
              },
              {
                id: "11",
                label: "Booker Hivy",
                bgColor: "yellow",
                textColor: "black",
              },
              {
                id: "12",
                label: "Rejected Trial",
                bgColor: "red",
                textColor: "#FFFFFF",
              },
              {
                id: "13",
                label: "Outdated",
                bgColor: "#DCDCDC",
                textColor: "black",
              },
              {
                id: "empty",
                label: "",
                bgColor: "white",
                textColor: "#FFFFFF",
              },
            ],
          },
        ],
        [
          {
            value: "creation_date",
          },
        ],
        [
          {
            value: "email",
          },
        ],
        [
          {
            value: "phone",
          },
        ],
        [
          {
            value1: "setup_call",
            value2: "setup_call_updated",
            type: "twoValueParenthesis",
          },
        ],
        [
          {
            value: "verified_tasks",
          },
        ],
        [
          {
            type: "multiple",
            conditions: [
              {
                value_if: "has_interaction",
                value: "1",
                class: "icon-video-camera text-primary mr-2",
                type: "icon",
                type2: "emit",
                emit: "typeFormInteractions",
              },
              {
                value_if: "has_interaction",
                value: "1",
                class: "icon-cross text-danger   mr-2",
                type: "icon",
                type2: "emit",
                emit: "deleteInteraction",
              },
            ],
          },
          {
            value: "typeform_date_created",
            class: "text-primary",
          },
        ],
        [
          {
            value: "bdr_status",
            value2: "starting_date",
            type: "iconIfPipe",
          },
        ],
        [
          {
            value: "starting_date",
          },
        ],
        [
          {
            value: "isReferrer",
            show_text: "false",
            icons: [
              {
                icon_if_value: true,
                icon_true: "icon-check-circle text-success icon-small",
              },
              {
                icon_if_value: false,
                icon_true: "icon-times-circle text-danger icon-small",
              },
            ],
          },
        ],
        [
          {
            value: "saved_bank_detail",
            value_label: "bdr_status",
            type: "itemBadge",
            class: "badge",
            colors: [
              {
                id: "1",
                label: "Yes",
                bgColor: "green",
                textColor: "#FFFFFF",
              },
              {
                id: "0",
                label: "No",
                bgColor: "red",
                textColor: "#FFFFFF",
              },
              {
                id: "2",
                label: "Bad data",
                bgColor: "red",
                textColor: "#FFFFFF",
              },
            ],
          },
        ],
        [
          {
            value: "booker_manager_name",
          },
        ],
      ],
    };
  },
  computed: {
    ...mapState({
      currentUser: (state) => state.authentication.user,
    }),
    isBdrUser() {
      return (
        this.currentUser.team_role_id == 2 && this.currentUser.role_id == 2
      );
    },
    userId() {
      return this.currentUser.id;
    },
    totalPageStep() {
      return this.userData.length;
    },
  },
  watch: {},
  methods: {
    typeFormInteraction(type) {
      const url =
        "https://app.videoask.com/app/organizations/aba166ca-2d19-488f-b7e2-5b7397250501/all-interactions?interactionId=" +
        type.typeform_interaction_id;
      window.open(url, "_blank");
    },
    changeTab(value) {
      if (value == this.tabSelected) return;
      this.tabSelected = value;
      this.user_bdr_status_id = value;
      this.pagination.cantPerPage = 25;
      this.pagination.currentPage = 1;
      this.getData();
    },
    returnBDRName() {
      for (let id in this.tabs) {
        if (this.tabs[id].id == this.tabSelected) {
          return this.tabs[id].name;
        }
      }
    },
    isUserReferrer(data) {
      this.userData = data.map((user) => ({
        ...user,
        isReferrer: user.referrer_id !== null,
      }));
    },
    goToEditUser(user_id) {
      let url = "/users/" + user_id;
      window.open(url, "_blank");
    },
    getData() {
      this.getTotalData();
      this.loading = true;
      let videoAsk = 0;

      if (this.tabSelected == "1-1") {
        videoAsk = 1;
        this.filtersPage.user_bdr_status_id = 1;
      } else {
        this.filtersPage.user_bdr_status_id = this.tabSelected;
      }
      this.filtersPage.getTotal = 0;
      let filters = this.filtersPage;
      filters.cantPerPage = this.pagination.cantPerPage;
      filters.currentPage = this.pagination.currentPage;
      filters.user_bdr_status_id = this.filtersPage.user_bdr_status_id;
      filters.getTotal = this.filtersPage.getTotal;
      filters.videoAsk = videoAsk;

      bookersService
        .getBookerPipe(filters)
        .then((res) => {
          res.result.list.forEach((element) =>{
            if(element.has_avatar == 1){
              let base64 = '';
              base64 = btoa(`usr-${element.id}`);
              element.avatar = process.env.VUE_APP_ROOT_API + '/redirect/image/' + base64;
            }else{
              element.avatar = require('@/assets/images/emptyperson.png');
            }
          })

          this.userData = res.result.list;
          if (this.userData != undefined) this.isUserReferrer(res.result.list);
          this.loading = false;
        })
        .catch((err) => console.log(err));
    },
    getTotalData() {
      this.loadingTotal = true;
      let videoAsk = 0;

      this.filtersPage.user_bdr_status_id = this.tabSelected;
      if (this.tabSelected == "1-1") {
        videoAsk = 1;
        this.filtersPage.user_bdr_status_id = 1;
      }
      this.filtersPage.getTotal = 1;
      let filters = this.filtersPage;
      filters.cantPerPage = this.pagination.cantPerPage;
      filters.currentPage = this.pagination.currentPage;
      filters.user_bdr_status_id = this.filtersPage.user_bdr_status_id;
      filters.getTotal = this.filtersPage.getTotal;
      filters.videoAsk = videoAsk;

      bookersService
        .getBookerPipe(filters)
        .then((res) => {
          const totals = res.result.stats;
          this.total = -1;
          for (let item in totals) {
            if (totals[item].user_bdr_status_id === "1-1" && this.tabSelected == "1-1") {
              this.total = totals[item].total;
            }
          }
          if (this.total == -1){
            this.total = res.result.total;
          }

          if (totals != undefined && totals != null) {
            totals.forEach((item) => {
              const id = item.user_bdr_status_id;
              const total = item.total;
              const tabKey = this.auxTabs[id];

              if (this.nameInTabs[id]) {
                this.tabs[tabKey].name =
                  this.nameInTabs[id] + " (" + total + ")";
              }
            });
          }
          this.loadingTotal = false;
        })
        .catch((err) => console.log(err));
    },
    deleteInteraction(interaction) {
      const bookerId = interaction.id;
      this.$swal({
        type: "warning",
        title: this.$t("lang.label.areyousure"),
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33a2c",
        confirmButtonText: this.$t("lang.button.yes"),
        cancelButtonText: this.$t("lang.button.cancel"),
      }).then((result) => {
        if (result.value) {
          console.log("interaction..", interaction);
          bookersService.removeInteraction(bookerId).then((res) => {
            this.$swal({
              title: this.$t("lang.label.success"),
              icon: "success",
            });

            this.getData();
          });
        }
      });
    },
    copyToClipboard(text) {
      console.log("url..", text);
      if (window.clipboardData && window.clipboardData.setData) {
        this.copied = true;
        setTimeout(() => {
          this.copied = false;
        }, 2000);
        return window.clipboardData.setData("Text", text);
      } else if (
        document.queryCommandSupported &&
        document.queryCommandSupported("copy")
      ) {
        var textarea = document.createElement("textarea");
        textarea.textContent = text;
        textarea.style.position = "fixed"; // Prevent scrolling to bottom of page in Microsoft Edge.
        document.body.appendChild(textarea);
        textarea.select();
        try {
          this.copied = true;
          setTimeout(() => {
            this.copied = false;
          }, 2000);
          return document.execCommand("copy"); // Security exception may be thrown by some browsers.
        } catch (ex) {
          console.warn("Copy to clipboard failed.", ex);
          return prompt("Copy to clipboard: Ctrl+C, Enter", text);
        } finally {
          document.body.removeChild(textarea);
        }
      }
    },
  },
  created() {
    this.booker_essai = this.$t("lang.column.booker_essai");
    this.getData();
    for (let key in this.tabs) {
      const status = this.tabs[key].id;
      this.auxTabs[status] = key;
      this.nameInTabs[status] = this.tabs[key].name;
    }
  },
};
</script>

<style scoped>
.icon-small {
  font-size: 1rem !important;
}
</style>
