<template>
  <main>
    <div class="col-md-12">
     
      <div class="row">
        <div class="col-12" v-if="itemSelected == 7">
          <div class="float-right">
            <button
              class="text-center btn btn-primary mb-2"
              @click="generateTabs()"
            >
              Generate 30 Tabs
            </button>
          </div>
        </div>

        <!-- DomainList -->
        <template v-if="itemSelected === 8">
          <DomainList :condition="'all_inactive'" />
        </template>

        <div class="col-sm-12">
          <small
            class="badge small badge-primary cursor-pointer mb-3 p-2"
            @click="openModal('videotraining')"
            v-if="itemSelected == 7"
            >Tutorial MS Blocked SPAM</small
          >

          <Modal :name="'videotraining'">
            <div class="embed-responsive embed-responsive-16by9">
              <!-- <iframe v-if="false" class="embed-responsive-item" src="https://www.youtube.com/embed/CrMAy18VRg4"
                      allowfullscreen></iframe> -->
              <VideoToolToy
                :url="'https://www.loom.com/embed/8a6278085d644e42b1373bb0d10d865e?sid=d25ece06-579e-4423-aa00-32fbd34605a7'"
                :autoplay="false"
              />
            </div>
          </Modal>

          <div v-if="itemSelected < 8">
            <div v-if="!completeLoading">
              <LoadingSpinner />
            </div>
            <div v-else class="card my-2">
              <table class=" w-100 table table-hover bg-white" v-if="itemSelected < 8">
                <thead class="thead-dark border-0">
                  <td width="50px" class="border-0"></td>
                  <td width="50px" class="border-0">Time</td>
                  <td class="border-0">Workspace</td>

                  <td v-if="itemSelected == 1" class="border-0">Type</td>
                  <td class="border-0">Email</td>
                </thead>
                <tbody>
                  <tr v-for="(row, index) in list" :key="index">
                    <td>
                      {{ index + 1 }}
                    </td>

                    <td>
                      <span
                        v-if="row.task_open_hours !== null"
                        class="badge"
                        :class="taskOpenHoursClass(row.task_open_hours)"
                      >
                        {{ row.task_open_hours }} h
                      </span>
                    </td>

                    <td>
                      {{ row.workspace }}
                      <div v-if="itemSelected == 5">
                        <small
                          v-if="row.error !== undefined"
                          class="text-danger"
                          >{{ row.error }}</small
                        >
                        <small v-if="row.error == undefined" class="text-success"
                          >Waiting generator process (every 10 minutes)</small
                        >
                      </div>
                    </td>
                    <td v-if="itemSelected == 1">
                      {{ row.sync_type }}
                    </td>
                    <td>
                      <span class="mr-2"> {{ row.nylas_email_sync }}</span>
                      <span
                        v-if="
                          row.spark_email_sync_status == 1 && itemSelected != 7
                        "
                        @click="openEmails(row.id, 100, 0)"
                        class="badge-success badge text-white cursor-pointer"
                        ><i class="icon-mail mr-1"></i>Synced</span
                      >
                      <span
                        v-if="
                          row.spark_email_sync_status == 0 &&
                          itemSelected !== 4 &&
                          itemSelected != 7
                        "
                        @click="connect(row)"
                        class="badge btn-danger cursor-pointer"
                      >
                        <i class="icon-arrow-circle-o-right mr-1"></i> Sync now
                      </span>
                      <span
                        v-if="
                          row.spark_email_sync_status != 0 && itemSelected == 7
                        "
                        @click="openEmails(row.id, 100, 0)"
                        class="badge-success badge text-white cursor-pointer"
                        ><i class="icon-mail mr-1"></i>Synced</span
                      >
                      <span
                        v-if="
                          row.spark_email_sync_status == 0 && itemSelected == 7
                        "
                        @click="connectSpark(row)"
                        class="badge btn-danger cursor-pointer"
                      >
                        <i class="icon-arrow-circle-o-right mr-1"></i> Sync now
                        {{ row.provider }}
                        <small
                          v-if="row.client_status_id == '4'"
                          class="badge badge-success"
                          >client active</small
                        >
                        <small
                          v-if="row.client_status_id == '3'"
                          class="badge badge-primary"
                          >client prepearing</small
                        >
                        <small
                          v-if="row.client_status_id == '5'"
                          class="badge badge-warning"
                          >client stand by</small
                        >
                      </span>
                      <span
                        class="badge btn-warning ml-2"
                        v-if="
                          [1, 2].includes(itemSelected) && row.queue_emails > 0
                        "
                        ><small>QUEUE EMAILS: {{ row.queue_emails }}</small></span
                      >
                      <span
                        class="badge ml-2"
                        :class="
                          row.owarm_paused_status == 'blockedspam'
                            ? 'btn-warning'
                            : 'btn-secondary'
                        "
                        v-if="itemSelected == 3"
                        ><small>{{ row.owarm_paused_status }}</small> /
                        <small>{{ row.owarm_paused_status_date }}</small></span
                      >
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <!-- itemSelected >= 8 -->

          <!-- LandingPage -->
          <template v-if="itemSelected === 10">
            <AgencyLandingPageList />
          </template>

          <!-- Delete Domains -->
          <template v-if="itemSelected === 11">
            <DeleteDomainList :condition="'all_inactive'" />
          </template>

          <!-- Buy Domains -->
          <template v-if="itemSelected === 12">
            <AgencyBuyDomain />
          </template>

          <!-- Target Missing Data -->
          <template v-if="itemSelected === 13">
            <TargetMissingData />
          </template>

          <!-- List of target notes -->
          <template v-if="itemSelected === 18">
            <ListTargetNotes />
          </template>

          <!-- Owarm List -->
          <template v-if="itemSelected === 16">
            <OwarmList />
          </template>

          <!-- Commercial without prospectors -->
          <template v-if="itemSelected === 17">
            <CommercialWithoutProspectors />
          </template>

          <!-- Config SMTP -->
          <template v-if="itemSelected === 22">
            <ConfigSmtp @updateConfigSmtpTotal="updateConfigSmtpTotal" />
          </template>

          <!-- Client without Sales -->
          <template v-if="itemSelected === 23">
            <ClientWithoutOliverSales />
          </template>

          <!-- <Not Prospecting Sales />  -->
          <template v-if="itemSelected === 24">
            <NotProspectingSales />
          </template>

          <!-- Contact Supply -->
          <template v-if="itemSelected === 14">
            <ContactSupply :oliver_sale_id="oliver_sale_id"/>
          </template>

          <!-- Client Attribution -->
          <template v-if="itemSelected === 26">
            <ClientAttribution />
          </template>

          <!-- Burned Domains -->
          <template v-if="itemSelected === 27">
            <BurnedDomains />
          </template>

          <!-- PhoneLookup -->
          <template v-if="itemSelected === 28">
            <PhoneLookup />
          </template>
          
          <!-- Order Slowing Down -->
          <template v-if="itemSelected === 29">
            <OrderSlowingDown />
          </template>
        </div>
      </div>
    </div>
  </main>
</template>

<script>

import LoadingSpinner from "@/components/LoadingSpinner.vue";
import Tabs from "@/components/Common/Tabs.vue";
import AgencyLandingPageList from "@/components/Agencies/AgencyLandingPageList.vue";
import AgencyBuyDomain from "@/components/Agencies/AgencyBuyDomain.vue";
import DomainList from "@/components/Dashboard/DomainList.vue";
import DeleteDomainList from "@/components/Dashboard/DeleteDomainList.vue";
import TargetMissingData from "@/components/Campaigns/TargetMissingData.vue";
import ListTargetNotes from "@/components/Targets/ListTargetNotes.vue";
import ConfigSmtp from "@/components/Emails/ConfigSmtp.vue";
import ClientWithoutOliverSales from "@/components/Agencies/ClientWithoutOliverSales.vue";
import Modal from "@/components/Common/Modal.vue";
import VideoToolToy from "@/components/Onboarding/VideoToolToy.vue";
import OwarmList from "@/components/Agencies/OwarmList.vue";
import CommercialWithoutProspectors from "@/components/Configuration/CommercialWithoutProspectors.vue";
import ContactSupply from "@/components/Agencies/ContactSupply.vue";
import NotProspectingSales from "@/components/Configuration/NotProspectingSales.vue";
import ClientAttribution from "@/components/Configuration/ClientAttribution.vue";
import BurnedDomains from "@/components/Configuration/BurnedDomains.vue";
import PhoneLookup from "@/components/Configuration/PhoneLookup.vue";
import OrderSlowingDown from "@/components/Configuration/OrderSlowingDown.vue";

import {
  adminService,
  usersService,
  workspaceService,
  targetsService,
  monitorService,
} from "@/_services";

export default {
  data() {
    return {
      noteStatus: 0,
      itemSelected: 2,
      totals: {
        buyDomains: null,
      },
      dowloadcsv: false,
      clickverif: false,
      empty: false,
      verifiedimport: false,
      pendingUpload: false,
      list: [],
      completeLoading: false,
      oliver_sale_id: "0",
      tabs: {
        // ids from task_history, check use unique values (EmailSyncList.vue and Performances.vue)
        1: {
          id: 1,
          name: "Spark first sync",
          total: null,
        },
        2: {
          id: 2,
          name: "Spark Re-Sync",
          total: null,
        },
        3: {
          id: 3,
          name: "Blocked Outlook emails ",
          total: null,
        },
        // 4: {
        //   id: 4,
        //   name: this.$t("lang.campaigns_dashboard.waiting"),
        //   total: null
        // },
        5: {
          id: 5,
          name: this.$t("lang.label.EmailsWaitingCreated"),
          total: null,
        },
        6: {
          id: 6,
          name: this.$t("lang.label.failAuth"),
          total: null,
        },

        8: {
          id: 8,
          name: "Domain Config",
          total: null,
        },
        // 9: {
        //   id: 9,
        //   name: "Export apollo CSV",
        //   total: null,
        // },
        // 10: {
        //   id: 10,
        //   name: "Landing Page",
        //   total: null,
        // },
        // 11: {
        //   id: 11,
        //   name: "Delete Domain",
        //   total: null
        // },
        12: {
          id: 12,
          name: "Buy Domain",
          total: null,
        },
        13: {
          id: 13,
          name: this.$t("lang.column.targetMissingData"),
          total: null,
        },
        14: {
          id: 14,
          name: "Contact Supply",
          total: null,
        },
        16: {
          id: 16,
          name: "Warmy",
          total: null,
        },
        17: {
          id: 17,
          name: "Commercial without emails",
          total: null,
        },
        18: {
          id: 18,
          name: "Copywriting chat",
          total: null,
        },
        22: {
          id: 22,
          name: "Config SMTP",
          total: null,
        },
        23: {
          id: 23,
          name: "Client without Oliver Sales",
          total: null,
        },
        24: {
          id: 24,
          name: "Not Prospecting Sales",
          total: null,
        },
        26: {
          id: 26,
          name: "Client attribution",
          total: null,
        },
        27: {
          id: 27,
          name: "Burned domains",
          total: null,
        },
        28: {
          id: 28,
          name: "Phone lookup",
          total: null,
        },
        29: {
          id: 29,
          name: "Order slowing down",
          total: null,
        },
      },
      itemSelected2: 12,
      lastGetListRequest: 1,
    };
  },
  components: {
    ContactSupply,
    LoadingSpinner,
    Tabs,
    VideoToolToy,
    Modal,
    AgencyLandingPageList,
    DomainList,
    DeleteDomainList,
    AgencyBuyDomain,
    TargetMissingData,
    OwarmList,
    CommercialWithoutProspectors,
    ListTargetNotes,
    ConfigSmtp,
    ClientWithoutOliverSales,
    NotProspectingSales,
    ClientAttribution,
    BurnedDomains,
    PhoneLookup,
    OrderSlowingDown,
  },
  computed: {
    front() {
      return process.env.VUE_APP_FRONT_URL;
    },
  },
  created() {
    if (
      typeof this.$route.params.item !== "undefined" &&
      typeof this.$route.params.status !== "undefined"
    ) {
      this.noteStatus = this.$route.params.status;
      this.itemSelected = this.$route.params.item;
      //this.setInfoHeader(this.itemSelected)
      this.changeTab(this.itemSelected);
    } else {
      if (typeof this.$route.params.item !== "undefined") {
        this.itemSelected = this.$route.params.item;
        this.changeTab(this.itemSelected);
      }
    }
  },
  mounted() {
    // this.getDomainsToBuy();
    // this.getLandingPage();
    // this.getCalendarDomains();
    // this.getCsv("count");
    // this.getEmailSyncList("count", 1);
    // this.getEmailSyncList("count", 2);
    // //this.getEmailSyncList('count', 4);
    // this.getEmailSyncList("count", 5);
    // this.getEmailSyncList("count", 6);
    // this.getEmailSyncList("count", 3);
    // this.getTargetMissingData("count", 13);
    // this.getOwarmStats("count", 16);
    // this.getCommercialWithoutEmailsTotal("count", 17);
    //this.getTargetListNotesTotal("count", 18, this.noteStatus);
    // this.getEmailsConfigSmtp("count", 22);
    // this.getClientWithoutOliverSales("count", 23);
    // this.getNotProspectingSales("count", 24);
    // this.getTargetContactSupply('count', 25, 0);
    // this.getClientAttribution('count', 26);
  },
  methods: {
    updateConfigSmtpTotal() {
      this.tabs[22].total = this.tabs[22].total - 1;
    },

    getClientWithoutOliverSales(count = 0, tab = null) {
      const itemSelected = tab ? tab : this.itemSelected;
      monitorService
        .getClientWithoutOliverSales(itemSelected, count)
        .then((result) => {
          if (count) {
            this.tabs[tab].total = result.result.count
              ? result.result.count
              : "0";
          }
        });
    },

    getNotProspectingSales(count = 0, tab = null) {
      const itemSelected = tab ? tab : this.itemSelected;
      targetsService
        .getNotProspectingSales(itemSelected, count)
        .then((result) => {
          if (count) {
            this.tabs[tab].total = result.result.count
              ? result.result.count
              : "0";
          }
        });
    },

    getEmailsConfigSmtp(count = 0, tab = null) {
      const itemSelected = tab ? tab : this.itemSelected;
      monitorService.getEmailsConfigSmtp(itemSelected, count).then((result) => {
        if (count) {
          this.tabs[tab].total = result.result.count
            ? result.result.count
            : "0";
        }
      });
    },

    getTargetListNotesTotal(count = 0, tab = null, status = 0) {
      const itemSelected = tab ? tab : this.itemSelected;
      targetsService
        .getTargetListNotes(itemSelected, count, status)
        .then((result) => {
          this.owarmStats = result.result;
          if (count) {
            this.tabs[tab].total = result.result.count
              ? result.result.count
              : "0";
          }
        });
    },

    getCommercialWithoutEmailsTotal(count = 0, tab = null) {
      const itemSelected = tab ? tab : this.itemSelected;
      adminService
        .getTargetSalesWithoutProspectors(itemSelected, count)
        .then((result) => {
          this.owarmStats = result.result;
          if (count) {
            this.tabs[tab].total = result.result.count
              ? result.result.count
              : "0";
          }
        });
    },
    getOwarmStats(count = 0, tab = null) {
      const itemSelected = tab ? tab : this.itemSelected;
      adminService.getListOwarm(itemSelected, count).then((result) => {
        this.owarmStats = result.result;
        if (count) {
          this.tabs[tab].total = result.result.count
            ? result.result.count
            : "0";
        }
      });
    },
    getTargetMissingData(count = 0, tab = null) {
      const itemSelected = tab ? tab : this.itemSelected;

      targetsService
        .getTargetMissingData(itemSelected, count)
        .then((result) => {
          this.targetMissinDataItems = result;
          if (count) {
            this.tabs[tab].total = result.count ? result.count : "0";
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
    getTargetContactSupply(count = 0, tab = null, oliver_sale_id = 0) {
      this.completeLoading = false;
      const itemSelected = tab ? tab : this.itemSelected;

      targetsService
        .getTargetContactSupply(itemSelected, count, oliver_sale_id)
        .then((result) => {
          //this.targetMissinDataItems = result;
          if (count) {
            this.tabs[tab].total = result.count ? result.count : "0";
          }

          this.completeLoading = true;
        });
    },
    getClientAttribution(count = 0, tab = null) {
      this.completeLoading = false;
      const itemSelected = tab ? tab : this.itemSelected;

      targetsService
        .getClientAttribution(itemSelected, count)
        .then((result) => {
          //this.targetMissinDataItems = result;
          if (count) {
            this.tabs[tab].total = result.count ? result.count : "0";
          }

          this.completeLoading = true;
        });
    },

    // getDomainFree(count = null){
    //   workspaceService.getFreeDomainsByClient(false, true, count)
    //   .then((result) => {
    //     this.tabs['11'].total = (result.count) ? result.count : '0';
    //   });
    // },
    closeModal(modal) {
      this.$modal.hide(modal);
    },
    openModal(modal) {
      this.$modal.show(modal);
    },
    verifyApollo() {
      this.clickverif = true;
      adminService.verifyApollo().then((result) => {
        this.clickverif = false;
        if (result.contacts.length == 0) {
          this.verifiedimport = false;
        } else {
          this.verifiedimport = true;
        }
      });
    },
    getCsv(count = null) {
      this.list = [];
      this.completeLoading = false;
      adminService.getCsv(count).then(
        (result) => {
          if (count) {
            this.tabs["9"].total = result.count ? result.count : "0";
          }
          this.empty = false;
          this.pendingUpload = false;
          if (result != "pending-upload" && result != "empty") {
            this.list = result;
          } else {
            if (result == "pending-upload") {
              this.pendingUpload = true;
            }
            if (result == "empty") {
              this.empty = true;
            }
          }

          this.completeLoading = true;
        },
        (error) => {
          this.$store.dispatch("alert/error", error, { root: true });
        }
      );
    },
    downloadCSV(emails) {
      // Convierte los datos en formato CSV
      const csvData = emails.map((emailObj) => emailObj.email).join("\n");

      adminService.setCsv();
      // Crea un Blob con los datos CSV
      const blob = new Blob([csvData], { type: "text/csv" });

      // Crea un objeto URL para el Blob
      const blobUrl = URL.createObjectURL(blob);

      // Crea un enlace de descarga
      const a = document.createElement("a");
      a.href = blobUrl;

      const now = new Date();
      // Obtener el año, mes, día, hora y minutos
      let year = now.getFullYear();
      let month = String(now.getMonth() + 1).padStart(2, "0");
      let day = String(now.getDate()).padStart(2, "0");
      let hours = String(now.getHours()).padStart(2, "0");
      let minutes = String(now.getMinutes()).padStart(2, "0");
      let fechaDiaHora =
        year + "-" + month + "-" + day + "-" + hours + "-" + minutes;
      a.download = "emails-apollo-" + fechaDiaHora + ".csv";

      // Simula un clic en el enlace para iniciar la descarga
      a.click();

      // Libera el objeto URL
      URL.revokeObjectURL(blobUrl);
      this.getCsv();
      this.list = [];
      this.$forceUpdate();

      this.dowloadcsv = true;
    },
    getEmailSyncList(count = null, tab = null) {
      if (!count) {
        this.lastGetListRequest = tab;
        this.completeLoading = false;
      }

      const itemSelected = tab ? tab : this.itemSelected;
      adminService.getEmailSyncList(itemSelected, count).then(
        (result) => {
          if (count) {
            this.tabs[tab].total = result.count ? result.count : "0";
          } else {
            if (itemSelected == this.lastGetListRequest) {
              this.list = result;
              this.completeLoading = true;
            }
          }
        },
        (error) => {
          this.$store.dispatch("alert/error", error, { root: true });
        }
      );
    },

    changeTab(index) {
      this.itemSelected = this.tabs[index].id;
      // this.udpdateHeader("allbdr", this.tabs[index].name);
      // this.$emit("udpdateHeader", "allbdr", this.tabs[index].name )
      // if(this.itemSelected == 8){
      //   this.getCalendarDomains();
      // }else{
        if (this.itemSelected == 9) {
          this.getCsv();
        } else {
          if (this.itemSelected < 8) {
            this.getEmailSyncList(null, this.itemSelected);
          }
        }
      //}
    },
    connect(user) {
      usersService
        .getAuthenticationUrl(
          user.nylas_email_sync,
          user.name,
          user.lastname,
          user.id,
          "spark",
          user.provider
        )
        .then(
          (result) => {
            window.open(result, "_blank");
          },
          (error) => {
            this.$store.dispatch("alert/error", error, { root: true });
          }
        );
    },

 

    connectSpark(user) {
      if (user.provider == "gmail") {
        var scopes = [
          //"https://www.googleapis.com/auth/gmail.readonly",
          "https://www.googleapis.com/auth/userinfo.profile",
          "https://www.googleapis.com/auth/gmail.modify",
          "https://www.googleapis.com/auth/userinfo.email",
          "https://www.googleapis.com/auth/gmail.labels",
          "https://www.googleapis.com/auth/calendar",
        ];
        // var redirect_uri = "https://oliver-api.localhost.com/oauth/callback";
        //var redirect_uri = "https://app.oliverlist.com/dashboard";
        var redirect_uri = process.env.VUE_APP_FRONT_URL + "/dashboard";
        //console.log(redirect_uri);
        var client_id =
          "679504478551-85b7vh81acj9h8176g9fmpo0pomicgl3.apps.googleusercontent.com";
        var scope = scopes.join(" ");
        var auth_url = "https://accounts.google.com/o/oauth2/auth";
        auth_url += "?redirect_uri=" + encodeURIComponent(redirect_uri);
        auth_url += "&client_id=" + encodeURIComponent(client_id);
        auth_url += "&scope=" + encodeURIComponent(scope);
        auth_url += "&approval_prompt=force";
        auth_url += "&access_type=offline";
        auth_url += "&response_type=code";
        auth_url += "&login_hint=" + user.nylas_email_sync;

        window.open(auth_url, "_blank");
      } else {
        let client_id = "0d136df4-3c69-4c23-b7b9-54217c864e0c"; //APP OLIVER
        let redirect_uri = process.env.VUE_APP_FRONT_URL + "/dashboard";
        let scope =
          "Calendars.Read.Shared Calendars.ReadWrite Calendars.ReadWrite.Shared Contacts.Read Contacts.ReadWrite Mail.Read Mail.ReadWrite Mail.Send OnlineMeetings.ReadWrite Team.Create User.Read profile openid offline_access";
        let state = Math.random().toString(36).substring(7);
        let auth_url =
          "https://login.microsoftonline.com/common/oauth2/v2.0/authorize" +
          "?client_id=" +
          encodeURIComponent(client_id) +
          "&response_type=code" +
          "&redirect_uri=" +
          encodeURIComponent(redirect_uri) +
          "&scope=" +
          encodeURIComponent(scope) +
          "&state=" +
          encodeURIComponent(state) +
          "&login_hint=" +
          user.nylas_email_sync;

        window.open(auth_url, "_blank");
      }
    },

    generateTabs() {
      for (let index = 0; index < 30; index++) {
        this.connectSpark(this.list[index]);
      }
    },

    getDomainsToBuy() {
      workspaceService.getDomainsToBuy("count").then((result) => {
        this.tabs["12"].total = result.count;
      });
    },

    getLandingPage() {
      adminService.getLandingPage("count").then((res) => {
        const { error, result } = res;
        if (!error) this.tabs["10"].total = result.count ? result.count : "0";
      });
    },

    getCalendarDomains() {
      this.completeLoading = false;
      workspaceService
        .getWorkspaceDomains("", "all_inactive", true)
        .then((res) => {
          this.tabs["8"].total = res.count ? res.count : "0";
          this.completeLoading = true;
        });
    },
    taskOpenHoursClass(task_open_hours) {
      if (this.itemSelected == 6 && task_open_hours < 24) {
        return "badge-warning";
      } else if (task_open_hours < 12) {
        return "badge-warning";
      }
      return "badge-danger";
    },
  },
};
</script>
