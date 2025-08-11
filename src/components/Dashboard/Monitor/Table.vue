<template>
  <section>
    <div>
      <div class="row">
        <div class="col-12">
          <div class="float-right">
            <!-- FILTRO -->
            <FilterSystem
              class=""
              :columns="filterColumns"
              :reset="resetFilterSystem"
              :sort="sort"
              :dir="dir"
              :filterSystem="filtersDash"
              :filterOldQuery="oldQuery"
              :key="filterkey"
              @callApi="filterNow($event)"
            />
          </div>
        </div>
      </div>
      <div class="col-12">
        <!-- GRAFICOS -->
        <template v-if="!graphsDataLoading">
          <div class="row mt-2">
            <div class="col-md-2" v-for="(item, label) in cardData">
              <div class="">
                <span class="card p-2 mb-2 text-center">
                  <h6>
                    {{ $t("lang.column." + label) }}
                    <Tooltip
                      :text="showTooltip(label)"
                      :width="''"
                      class="px-0 mx-0"
                      v-if="showTooltip(label)"
                    >
                      <div
                        class="ml-3 mt-0 pt-1 circle bg-secondary d-flex align-items-center justify-content-center"
                      >
                        <div class="question-mark text-white">?</div>
                      </div>
                    </Tooltip>
                  </h6>
                  <h4>{{ item.total }}</h4>
                </span>
              </div>
            </div>
            <div class="col-md-12">
              <div class="row">
                <div v-for="graph in graphsData" class="col-md-2">
                  <div class="p-2">
                    <doughnut-chart
                      class="py-2"
                      :chart-data="graph"
                      :options="graph.options"
                      :height="200"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </template>
        <LoadingSpinner v-if="graphsDataLoading" />
      </div>

      <span v-if="okstat && showOtherUsers && otherUsers == 0"
        >No users billing</span
      >

      <div v-if="showOtherUsers && otherUsers > 0">
        <div class="mt-5">
          <!--
          <button @click="executeAction('play')" :disabled="userselecteddata.length == 0"
            class="btn btn-sm btn-success mr-2">
            <i class="mr-1 icon-play"></i>{{ $t("lang.button.setlive") }}
          </button>
          <button @click="executeAction('pause')" :disabled="userselecteddata.length == 0"
            class="btn btn-sm btn-warning mr-2">
            <i class="mr-1 icon-pause"></i>{{ $t("lang.button.pause") }}
          </button>
          <button @click="executeAction('stop')" :disabled="userselecteddata.length == 0"
            class="btn btn-sm btn-danger mr-2">
            <i class="mr-1 icon-stop"></i>{{ $t("lang.button.stop") }}
          </button>
          -->
          <button
            @click="executeAction('newemail')"
            class="btn btn-sm btn-primary mr-2 float-right"
          >
            <i class="mr-1 icon-plus"></i>{{ $t("lang.label.addnewaccount") }}
          </button>
          <button
            @click="executeAction('delete')"
            :disabled="userselecteddata.length == 0 || loadingDeleteTeam"
            class="btn btn-sm btn-danger mr-2"
          >
            <i class="mr-1 icon-remove"></i>{{ $t("lang.button.deleteteam") }}
          </button>
          <Tooltip :text="$t('lang.label.deletedtooltipbutton')">
            <button
              @click="executeAction('Fulldelete')"
              :disabled="userselecteddata.length == 0 || loadingDeleteTeam"
              class="btn btn-sm btn-danger mr-2"
            >
              <i class="mr-1 icon-remove"></i
              >{{ $t("lang.button.fulldeletecontact") }}
            </button>
          </Tooltip>
          <button
            @click="executeAction('newUser')"
            :disabled="loadingDeleteTeam"
            class="btn btn-sm btn-primary mr-2"
          >
            <i class="mr-1 icon-plus"></i>{{ $t("lang.user.new") }}
          </button>
        </div>
        <h4 class="mt-2">Users</h4>
        <!-- USERS TABLE -->
        <table id="mytable" class="noselect w-100 table table-hover bg-white">
          <thead>
            <tr>
              <th>Select</th>
              <th>User</th>
              <th width="15px"></th>
              <th>Calendar</th>
              <th>Username</th>
              <th>Groups</th>
              <!-- <th>{{ $t("lang.label.orders") }}</th> -->
            </tr>
          </thead>
          <span
            v-if="loadingDeleteTeam"
            class="loadingres mr-1 ml-1 spinner-border loading-spinner text-primary"
          ></span>
          <tbody v-else>
            <template
              v-for="(row, key) in list"
              v-if="!row.parent_sales_representative_id"
            >
              <tr
                class="overflow-auto"
                :key="'table2' + key"
                v-if="row.role_id != 2"
              >
                <td>
                  <!-- checkbox -->
                  <input
                    :id="row.id"
                    v-model="userselected[key]"
                    @change="checkselectedusers"
                    class=""
                    type="checkbox"
                  />
                </td>
                <td class="overflowhide">
                  <!-- User -->
                  <div>
                    <span v-if="row.parent_sales_representative_id">Team</span>
                    {{ row.name }} {{ row.lastname }}
                    <span
                      class="ml-2 cursor-pointer"
                      @click="
                        updateSalesChild(row.parent_sales_representative_id)
                      "
                      v-if="row.parent_sales_representative_id"
                    >
                      <i class="icon-edit text-primary"></i>
                    </span>
                  </div>
                  <div
                    class="badge text-white"
                    :class="getClassUserStatus(row.user_status_id)"
                  >
                    {{ row.user_status_name }}
                  </div>
                  <div class="badge text-white badge-primary ml-2">
                    {{ row.role_name }}
                  </div>
                </td>
                <td>
                  <!-- Provider -->
                  <span
                    v-if="row.nylas_email_sync_status == '1' && row.provider"
                  >
                    <img
                      v-if="row.provider == 'custom'"
                      width="18px"
                      class="mr-2"
                      src="@/assets/images/generic-icon.svg"
                      alt
                    />
                    <img
                      v-if="row.provider == 'gmail'"
                      width="18px"
                      class="mr-2"
                      src="@/assets/images/gmail-new-icon.png"
                      alt
                    />
                    <img
                      v-if="row.provider == 'ews'"
                      width="18px"
                      class="mr-2"
                      src="@/assets/images/outlook-icon.png"
                      alt
                    />
                  </span>
                </td>
                <td class="overflowhide">
                  <!-- Calendar -->
                  <div class="d-flex flex-column">
                    <p
                      v-if="
                        row.nylas_email_sync_status == '1' && row.role_id == 2
                      "
                      class="text-success"
                    >
                      <span>{{ row.nylas_email_sync }}</span>
                    </p>
                    <p v-else class="mt-1">
                      <span v-if="row.referencing_calendar != '0'">
                        <span
                          :class="
                            row.referencig_calendar_sync_status == '1'
                              ? 'badge-success badge text-white'
                              : 'badge-danger badge text-white'
                          "
                          ><i class="icon-link mr-1"></i>Linked to
                          {{ row.referencing_calendar }}</span
                        >
                      </span>
                      <span
                        v-if="
                          row.referencing_calendar == '0' &&
                          row.nylas_calendar_sync_status != '1' &&
                          !row.parent_sales_representative_id &&
                          !row.nylas_calendar_email_sync
                        "
                      >
                        <span class="badge-danger badge text-white"
                          ><i class="icon-unlink mr-1"></i>Not-sync</span
                        >
                      </span>
                      <span
                        v-if="
                          row.referencing_calendar == '0' &&
                          row.nylas_calendar_sync_status == '0' &&
                          row.nylas_calendar_email_sync
                        "
                      >
                        <span class="badge-danger badge text-white"
                          ><i class="icon-unlink mr-1"></i
                          >{{ row.nylas_email_sync }}</span
                        >
                      </span>

                      <span
                        v-if="
                          row.referencing_calendar == '0' &&
                          row.nylas_calendar_sync_status == '1'
                        "
                      >
                        <span
                          class="badge-success badge text-white cursor-pointer"
                          ><i class="icon-mail mr-1"></i>Synced</span
                        >
                      </span>
                    </p>
                    <a
                      :ref="'url_' + row.id"
                      target="_blank"
                      :href="getCalendarLink(row.domaincalendar, row.id)"
                      class="text-primary ml-0"
                      >{{ getCalendarLink(row.domaincalendar, row.id) }}</a
                    >
                    <p class="mt-1">
                      <i
                        class="icon-copy"
                        @click="copyUrl(row.domaincalendar, row.id)"
                      ></i>
                    </p>
                  </div>
                </td>
                <td class="overflowhide">
                  <!-- Username -->
                  <div v-if="!row.parent_sales_representative_id">
                    <a
                      target="_blank"
                      :href="'/users/' + list[key].id"
                      class="text-primary"
                      >{{ row.email }}</a
                    >
                  </div>
                  <a
                    v-if="!row.parent_sales_representative_id"
                    :href="
                      '/login?user=' + row.email + '&pass=m0bL$,6RD&g0]?b_V'
                    "
                    target="_blank"
                    class="badge-primary badge text-white cursor-pointer"
                    >Login
                  </a>
                </td>
                <td class="overflowhide">
                  <!-- Groups -->
                  <div
                    v-if="row.team_name"
                    v-html="$options.filters.breakLines(row.team_name)"
                  ></div>
                </td>
                <!-- <td>
                  <div v-if="row.targets"> 
                    <div v-for="(target, key) in row.targets.split(',')" :key="key">
                      <span class="badge" :class="getBadgeTargetStatus(target.split('/')[1])">
                        {{ target.split("/")[0] }}
                      </span>
                    </div>
                  </div>
                  <div v-else>-</div>
                </td> -->
              </tr>
            </template>
          </tbody>
        </table>

        <h4 class="mt-5">Teams</h4>
        <!-- TEAMS TABLE-->
        <button
          class="btn btn-sm btn-primary mr-2 float-right"
          @click="addSalesChild"
          type="submit"
        >
          <i class="icon-plus1"></i> {{ $t("lang.label.team") }}
        </button>
        <br />
        <Modal :name="'saleschild'" :size="'50'" :max-width="350">
          <div class="p-4 text-center">
            <label>
              <h4>{{ $t("lang.user.add") }}</h4>
            </label>
          </div>
          <div class="px-4 pb-4 text-center">
            <AddTeamMember
              :add="true"
              :child="true"
              :client_id="team_id"
              @newForm="addChildMemberSales($event)"
            />
          </div>
        </Modal>
        <Modal :name="'updatesaleschild'" :size="'50'" :max-width="350">
          <div class="p-4 text-center">
            <label>
              <h4>Asign {{ updatesalesname }} to another sales</h4>
            </label>
          </div>
          <div class="px-4 pb-4 text-center">
            <AddTeamMember
              :add="false"
              :child="true"
              :client_id="team_id"
              @newForm="updateChildMemberSales($event)"
            />
          </div>
        </Modal>

        <br />
        <table class="noselect w-100 table table-hover bg-white mt-2">
          <thead>
            <tr>
              <th>Select</th>
              <th>User</th>
              <th>{{ $t("lang.label.orders") }}</th>
              <th>Prospectors</th>
              <th>Status</th>
            </tr>
          </thead>
          <span
            v-if="loadingDeleteTeam"
            class="loadingres mr-1 ml-1 spinner-border loading-spinner text-primary"
          ></span>
          <tbody v-else>
            <template v-for="(row, key) in list">
              <tr :key="'table2' + key" v-if="row.role_id != 2">
                <td>
                  <!-- checkbox-->
                  <input
                    :id="row.id"
                    v-model="userselected[key]"
                    @change="checkselectedusers"
                    v-if="row.user_status_id != 3"
                    class=""
                    type="checkbox"
                  />
                </td>
                <td>
                  <!-- User-->
                  <div class="d-inline-block text-truncate">
                    Team {{ row.name }} {{ row.lastname }} (
                    {{ row.id }} ) 
                    <span
                      class="ml-2 cursor-pointer"
                      @click="
                        updateSalesChild(
                          row.child_sales_representative_id,
                          row.name + ' ' + row.lastname
                        )
                      "
                      v-if="row.parent_sales_representative_id"
                    >
                      <i class="icon-edit text-primary"></i>
                    </span>
                  </div>
                </td>
                <td>
                  <!-- targets-->
                  <div v-if="row.targets">
                    <div
                      v-for="(target, key) in row.targets.split(',')"
                      :key="key"
                    >
                      <div v-if="row.user_status_id != 3">
                        <span
                          class="badge"
                          :class="getBadgeTargetStatus(target.split('/')[1])"
                        >
                          {{ target.split("/")[0] }} ++
                        </span>
                      </div>
                    </div>
                  </div>
                  <div v-else>-</div>
                </td>
                <td>
                  <div v-if="row.targets">
                    <div v-if="hasData(row)">
                      <Tooltip
                        :text="'Awaiting creation emails'"
                        :width="'130px'"
                      >
                        <i class="icon-circle text-ligth"> </i>
                        <span class="ml-2">{{ row.prospectors_total }}</span>
                      </Tooltip>
                    </div>
                    <div v-else>
                      <span
                        v-if="row.prospectors_warmingup != '0'"
                        class="ml-2"
                      >
                        <Tooltip :text="'Warming-up emails'" :width="'130px'">
                          <i class="icon-circle text-warning"></i>
                          <span class="ml-2">{{
                            row.prospectors_warmingup
                          }}</span>
                        </Tooltip>
                      </span>
                      <span v-if="row.prospectors_active != '0'" class="ml-2">
                        <Tooltip :text="'Ready-to-use emails'" :width="'130px'">
                          <i class="icon-circle text-success"></i>
                          <span class="ml-2">{{ row.prospectors_active }}</span>
                        </Tooltip>
                      </span>
                      <span v-if="row.prospectors_resting != '0'" class="ml-2">
                        <i class="icon-circle text-danger"></i>
                        <span class="ml-2">{{ row.prospectors_resting }}</span>
                      </span>
                    </div>
                  </div>
                </td>
                <td>
                  <!-- status-->
                  <div v-if="row.user_status_id == 3">
                    <span class="badge btn-danger">
                      {{ $t("lang.label.deleted") }}
                    </span>
                  </div>

                  <div
                    v-else-if="
                      row.warmup_activated > 0 &&
                      warmupDays(row.warmup_date) < 15
                    "
                  >
                    <span class="badge btn-warning cursor-pointer">
                      Warming-up
                    </span>
                    <div class="small">
                      {{ warmupDays(row.warmup_date) }}
                      / 15 {{ $t("lang.label.days") }}
                    </div>
                  </div>
                  <div
                    v-else-if="
                      row.warmup_activated > 0 &&
                      warmupDays(row.warmup_date) >= 15 &&
                      row.targets_active > 0
                    "
                  >
                    <Tooltip :text="$t('lang.general.teamactive')" :width="''">
                      <span class="badge btn-success cursor-pointer">
                        {{ $t("lang.appointments.active") }}
                      </span>
                    </Tooltip>
                  </div>
                </td>
              </tr>
            </template>
          </tbody>
        </table>

        <h4 class="mt-5">Prospecting users</h4>
        <ListSDRTeam :client_id="team_id"></ListSDRTeam>
      </div>

      <modal
        name="emails"
        :clickToClose="true"
        class="modal-preview p-4"
        :resizable="true"
        height="auto"
        width="70%"
        :scrollable="true"
        :max-width="800"
        :ref="modalkey"
      >
        <div class="row px-4 py-2" v-if="emails">
          <div v-for="email in emails" class="col-12 py-2 card my-2">
            <small>
              <i class="icon-checkmark text-success" v-if="email.link_id"></i>
              {{ email.from[0].email }}</small
            >
            <small>{{ getEmailDate(email.date) }}</small>
            <Fieldset :title="email.subject" :mykey="email.id" :open="false">
              {{ email.snippet }}
            </Fieldset>
          </div>
        </div>
        <LoadingSpinner v-else />
      </modal>
    </div>
  </section>
</template>
<script>
import {
  usersService,
  monitorService,
  clientsService,
  campaignsService,
} from "@/_services";
import { mapState, mapMutations } from "vuex";
import ItemMonitor from "@/components/Dashboard/Monitor/row.vue";
import ListSDRTeam from "@/components/SalesRepresentative/ListSDRTeam.vue";
import AddTeamMember from "@/components/Onboarding/AddTeamMember.vue";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import Fieldset from "@/components/Common/Fieldset.vue";
import FilterSystem from "@/components/FilterSystem.vue";
import moment from "moment";
import Tooltip from "@/components/Common/Tooltip.vue";
import DoughnutChart from "@/components/DoughnutChart.vue";

export default {
  data() {
    return {
      updatesalesfrom: false,
      updatesalesname: false,
      graphsDataLoading: true,
      graphsData: [],
      cardData: {},
      filterColumns: [
        {
          name: "Email Provider",
          name_: "email",
          type: "list",
          list: [
            { id: "gmail", name: "gmail" },
            { id: "outlook", name: "outlook" },
          ],
          field: "cn.provider",
        },
        {
          name: "Email Sync",
          name_: "email sync",
          type: "list",
          list: [
            { id: 1, name: "yes" },
            { id: 0, name: "no" },
          ],
          field: "cn.activated",
        },
        {
          name: "Sending method",
          name_: "sending method",
          type: "list",
          list: [
            { id: 1, name: "Nylas" },
            { id: 2, name: "SMTP" },
            { id: 3, name: "Google Api" },
          ],
          field: "cn.send_method",
        },
        {
          name: "Email status",
          name_: "user status id",
          type: "list",
          list: [
            { id: 1, name: "Activated" },
            { id: 2, name: "Inactive" },
            { id: 3, name: "Deleted" },
            { id: 4, name: "Pending Workspace" },
            { id: 5, name: "Waiting Replace" },
          ],
          field: "u.user_status_id",
        },
        {
          name: "Campaign status",
          name_: "email",
          type: "list",
          list: [
            { id: 1, name: "Pending" },
            { id: 2, name: "Active" },
            { id: 3, name: "Stop" },
            { id: 4, name: "Deleted" },
          ],
          field: "csh.campaign_status_id",
        },
      ],
      filtersDash: {},
      sort: "",
      dir: "",
      oldQuery: "",
      resetFilterSystem: false,
      filterkey: 3444,
      loadingDeleteTeam: false,
      userselected: [],
      userselecteddata: [],
      cantexecuted: 0,
      usersAction: false,
      emails: false,
      modalkey: 212112,
      list: Array,
      stats: [],
      okstat: false,
      total_danger_sent: 0,
      total_new_emails_sent_today: 0,
      total_warning_sent: 0,
      total_calendly: 0,
      total_campaign: 0,
      total_viewer: 0,
      total_nylas: 0,
      total_contacts: 0,
      total_available_contacts: 0,
      total_quantity_per_day: 0,
      total_recurring_emails_sent_today: 0,
      total_deliv: 0,
      bounce_total: 0,
      total_spam_rate: 0,
      total_opening: 0,
      total_answering: 0,
      total_apoint: 0,
      total_av: 0,
      total_meeting_valid: 0,
      total_meeting_absent: 0,
      total_meeting_canceled: 0,
      lines: 0,
      otherUsers: 0,
      adminUsers: 0,
    };
  },
  props: {
    filters: Array,
    team_id: String, //esto en realidad es client_id
    showOtherUsers: {
      type: Boolean,
      default: false,
    },
  },
  created() {
    this.filtersDash.getEmailTeam = false;
    this.filterNow();
  },
  components: {
    ItemMonitor,
    LoadingSpinner,
    Fieldset,
    FilterSystem,
    Tooltip,
    DoughnutChart,
    AddTeamMember,
    ListSDRTeam,
  },
  computed: {
    showTooltip() {
      return (label) => {
        if (label == "first_contact") {
          return this.$t("lang.label.email_step");
        } else {
          return false;
        }
      };
    },
  },
  methods: {
    hasData(row) {
      if (
        row.prospectors_warmingup == "0" &&
        row.prospectors_active == "0" &&
        row.prospectors_resting == "0" &&
        row.prospectors_total != "0"
      ) {
        return true;
      } else {
        return false;
      }
    },
    addSalesChild() {
      this.$modal.show("saleschild");
    },
    updateSalesChild(from, actualsalesname) {
      this.updatesalesfrom = from;
      this.updatesalesname = actualsalesname;
      this.$modal.show("updatesaleschild");
    },
    updateChildMemberSales(member) {
      usersService
        .updateSalesRepParent(
          this.updatesalesfrom,
          member.sales_representative_id.id
        )
        .then((resp) => {
          this.$modal.hide("updatesaleschild");
          this.$swal({
            type: "success",
            title: this.$t("lang.label.great"),
            text: this.$t("lang.label.datasavedsuccessfully"),
            showConfirmButton: false,
            timer: 1500,
          });
          this.saleskey++;
          this.updatesalesfrom = false;
          this.updatesalesname = false;
          this.filterNow();
        });
    },
    addChildMemberSales(member) {
      this.updatesalesfrom = false;
      usersService
        .addSalesRepChild(member.sales_representative_id.id, member.client_id)
        .then((resp) => {
          this.$swal({
            type: "success",
            title: this.$t("lang.label.great"),
            text: this.$t("lang.label.datasavedsuccessfully"),
            showConfirmButton: false,
            timer: 1500,
          });
          this.$modal.hide("saleschild");
          this.saleskey++;
          this.filterNow();
        });
    },
    getBadgeTargetStatus(status) {
      switch (status) {
        case "1":
          return "btn-success";
          break;
        case "2":
          return "btn-danger";
          break;
        case "3":
          return "btn-warning";
          break;
        case "4":
          return "btn-success";
          break;
        case "5":
          return "btn-secondary";
          break;
      }
    },
    loadEmailTeam() {
      this.filtersDash.getEmailTeam = true;
      this.filterNow();
    },
    dataTarget() {
      usersService.getGroupList(this.team_id).then((result) => {
        this.dataUsers = result;
        this.list.forEach((el) => {
          const targets = result.find((e) => e.id === el.id);
          if (targets) el.targets = targets.targets;
        });
        this.loadingteam = false;
      });
    },
    copyUrl(domain, row) {
      const url = this.getCalendarLink(domain, row);
      this.copyToClipboard(url);
    },
    getCalendarLink(domain, id) {
      let sales_id = btoa(id);
      return "https://" + domain + "/calendar/" + sales_id;
    },
    vueAppEnv() {
      return process.env.VUE_APP_ENV;
    },
    isOliverCalendar(link) {
      if (link && link.includes("/calendar/")) {
        return true;
      }
      return false;
    },
    copyCalendarLink(calendar_link) {
      if (this.copyToClipboard(calendar_link)) {
        this.$swal({
          type: "success",
          title: this.$t("lang.label.great"),
          text: this.$t("lang.general.copiedtoclipboard"),
          showConfirmButton: false,
          timer: 1500,
        });
      }
    },
    copyEmbedCode(calendar_link) {
      var copyText =
        '<div style="min-width:320px;height:630px;"><iframe width="100%" height="100%" style="border:0" src="' +
        calendar_link +
        '" frameborder="0" allowfullscreen></iframe></div>';
      if (this.copyToClipboard(copyText)) {
        this.$swal({
          type: "success",
          title: this.$t("lang.label.great"),
          text: this.$t("lang.general.copiedtoclipboard"),
          showConfirmButton: false,
          timer: 1500,
        });
      }
    },

    copyToClipboard(text) {
      if (window.clipboardData && window.clipboardData.setData) {
        // Internet Explorer-specific code path to prevent textarea being shown while dialog is visible.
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
          return document.execCommand("copy"); // Security exception may be thrown by some browsers.
        } catch (ex) {
          console.warn("Copy to clipboard failed.", ex);
          return prompt("Copy to clipboard: Ctrl+C, Enter", text);
        } finally {
          document.body.removeChild(textarea);
        }
      }
    },
    checkselectedusers() {
      this.userselecteddata = [];
      this.usersAction = "";
      this.userselected.forEach((result, key) => {
        if (result) {
          this.userselecteddata.push(this.list[key].id);
          this.usersAction =
            this.usersAction +
            "<br>" +
            this.list[key].name +
            " " +
            this.list[key].lastname;
        }
      });
    },
    executeAction(type, params) {
      if (type == "newemail") {
        this.$emit("newemail");
        return;
      }

      if (type == "newUser") {
        this.$emit("newUser");
        return;
      }

      if (type == "opencalendar") {
        this.$emit("opencalendar", params);
        return;
      }
      if (type == "openTeam") {
        this.$emit("openTeam", params);
        return;
      }

      this.$swal({
        type: "warning",
        title: this.$t("lang.refuse.sure"),
        html: this.usersAction,
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33a2c",
        confirmButtonText: this.$t("lang.button.ok"),
        cancelButtonText: this.$t("lang.button.cancel"),
      }).then((result) => {
        if (result.value) {
          switch (type) {
            case "Fulldelete":
              this.loadingDeleteTeam = true;
              let data = {
                users: this.userselecteddata,
                fullDelete: true,
              };
              usersService.deleteUsers(data).then((r) => {
                this.$emit("refresh");
                this.loadingDeleteTeam = false;
              });
              break;
            case "delete":
              this.loadingDeleteTeam = true;
              usersService.deleteUsers(this.userselecteddata).then((r) => {
                this.$emit("refresh");
                this.loadingDeleteTeam = false;
              });
              break;
            case "play":
              campaignsService
                .changeStatusByUser(this.userselecteddata, 2)
                .then((r) => {
                  this.$emit("refresh");
                });
              break;
            case "pause":
              campaignsService.pauseByUser(this.userselecteddata).then((r) => {
                this.$emit("refresh");
              });
              break;
            case "stop":
              campaignsService
                .changeStatusByUser(this.userselecteddata, 3)
                .then((r) => {
                  this.$emit("refresh");
                });
              break;
          }
        }
      });
    },
    connect(user) {
      usersService
        .getAuthenticationUrl(
          user.nylas_email_sync,
          user.name,
          user.lastname,
          user.id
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
    openEmails(user_id, limit, page) {
      this.emails = false;
      this.$modal.show("emails");
      this.modalkey++;
      clientsService.getNylasEmails(user_id, limit, page).then((result) => {
        this.emails = result;
      });
    },
    closeModal() {
      this.emails = false;
      this.$modal.hide("emails");
    },
    getEmailDate(emaildate) {
      var momentObj = moment(emaildate * 1000);
      var momentString = momentObj.format("YYYY-MM-DD H:m:s");
      return momentString;
    },
    warmupDays(date) {
      var date1 = new Date(date);
      var date2 = new Date();

      // To calculate the time difference of two dates
      var days = parseInt(
        (date2.getTime() - date1.getTime()) / (1000 * 3600 * 24)
      );
      return days;
    },
    getClassUserStatus(id) {
      switch (id) {
        case "1":
          return "badge-success";
        case "2":
          return "badge-secondary";
        case "3":
          return "badge-danger";
        case "4":
          return "badge-warning";
      }
    },
    loadMonitors(results) {
      let cantstats;
      cantstats = 0;
      results.forEach((result) => {
        if (result.role_id != "2") {
          this.otherUsers++;
          return true;
        } else {
          this.adminUsers++;
        }
        monitorService
          .getMonitorUser(result.id, "stats")
          .then((result2) => {
            this.stats[result.id] = result2;
            cantstats++;
            if (cantstats >= this.list.length - this.otherUsers) {
              this.loadTotals();
            }
          })
          .then((r) => {
            this.okstat = true;
            this.$forceUpdate();
          });
      });
      this.okstat = true;
    },
    loadTotals() {
      this.totalDangerSent();
      this.totalViewer();
      this.totalNylas();
      this.totalCalendly();
    },

    totalDangerSent() {
      this.stats.forEach((result) => {
        if (result === undefined || result === false) {
          return true;
        }
        this.lines++;

        if (result.emails_per_day_total.danger) {
          this.total_danger_sent =
            this.total_danger_sent + result.emails_per_day_total.danger;
        }
        if (result.emails_per_day_total.warning) {
          this.total_warning_sent =
            this.total_warning_sent + result.emails_per_day_total.warning;
        }

        let quantity_per_day = Object.entries(result.quantity_per_day);
        let available_contacts = Object.entries(result.available_contacts);
        let new_emails_sent_today = Object.entries(
          result.new_emails_sent_today
        );
        let recurring_emails_sent_today = Object.entries(
          result.recurring_emails_sent_today
        );

        let workflow = Object.entries(result.workflow);

        available_contacts.forEach((res, key) => {
          if (
            res[1] <= 50 &&
            quantity_per_day[key] !== undefined &&
            quantity_per_day[key][1] > 0 &&
            workflow[key] !== undefined &&
            workflow[key][1] == 0
          ) {
            this.total_campaign++;
          }

          if (quantity_per_day[key][1] > 0) {
            this.total_quantity_per_day =
              this.total_quantity_per_day +
              parseFloat(quantity_per_day[key][1]);
          }

          if (available_contacts[key][1] > 0) {
            this.total_available_contacts =
              this.total_available_contacts +
              parseFloat(available_contacts[key][1]);
          }

          if (new_emails_sent_today[key][1] > 0) {
            this.total_new_emails_sent_today =
              this.total_new_emails_sent_today +
              parseFloat(new_emails_sent_today[key][1]);
          }

          if (recurring_emails_sent_today[key][1] > 0) {
            this.total_recurring_emails_sent_today =
              this.total_recurring_emails_sent_today +
              parseFloat(recurring_emails_sent_today[key][1]);
          }
        });

        this.total_contacts = this.total_contacts + result.emails_sent_b;

        if (result.deliverability) {
          this.total_deliv = this.total_deliv + result.deliverability;
        }

        if (result.bounce_total) {
          this.bounce_total =
            this.bounce_total +
            this.getPercentage(result.bounce_total, result.emails_sent);
        }

        if (result.spam_rate) {
          this.total_spam_rate =
            this.total_spam_rate + parseFloat(result.spam_rate);
        }

        let percentage = this.getPercentage(
          result.emails_opened,
          result.emails_sent_b
        );

        percentage = this.getPercentage(result.events, result.emails_sent_b);
        if (percentage > 0) {
          this.total_apoint = parseFloat(this.total_apoint) + percentage;
        }

        this.total_answering =
          parseFloat(this.total_answering) + result.answering_rate_max;

        this.total_meeting_valid =
          this.total_meeting_valid + parseInt(result.events_total);
        this.total_meeting_absent =
          this.total_meeting_absent + parseInt(result.absent);
        this.total_meeting_canceled =
          this.total_meeting_canceled + parseInt(result.canceled);

        this.total_av = parseFloat(this.total_av) + parseFloat(result.avday);
      });
    },
    filterNow(filter) {
      this.graphsData = [];
      this.list = [];
      this.cardData = {};
      this.okstat = false;
      if (filter != undefined) {
        this.filtersDash = filter;
        this.filtersDash.getGraphData = true;
      }
      monitorService
        .getMonitorList(this.team_id, this.filtersDash)
        .then((result) => {
          if (result.length == 0) {
            this.okstat = true;
            this.graphsDataLoading = false;
          } else {
            this.list = result;
            this.filterNowGraphData();
            // this.dataTarget(); Esta funcion es innecesaria, ya que getMonitorList ya obtiene toda la informacion del target.
            this.loadMonitors(result);
          }
        });
    },

    filterNowGraphData() {
      this.filtersDash.getGraphData = true;
      this.filtersDash.getEmailTeam = true;
      monitorService
        .getMonitorList(this.team_id, this.filtersDash)
        .then((result) => {
          if (result) {
            this.graphsData = [];
            this.cardData = {};
            Object.entries(result).forEach((value, index) => {
              if (value[1].graph_type != "pie") {
                this.cardData[value[0]] = value[1].data;
                return;
              }

              if (value[1].data[0].label == null) {
                return;
              }

              let graphsDataN = {
                labels: [],
                datasets: [{ data: [], backgroundColor: [] }],
                options: {
                  cutoutPercentage: 10,
                  responsive: true,
                  aspectRatio: 1,
                  maintainAspectRatio: false,
                  devicePixelRatio: 2,
                  title: {
                    display: true,
                    text: this.$t("lang.column." + value[0]),
                    innerText: "",
                  },
                  legend: {
                    display: false,
                  },
                },
              };
              value[1].data.forEach((item, index2) => {
                graphsDataN.labels.push(item.label);
                var randomColor = Math.floor(Math.random() * 16777215).toString(
                  16
                );
                graphsDataN.datasets[0].backgroundColor.push("#" + randomColor);
                graphsDataN.datasets[0].data.push(item.total);
              });
              this.graphsData.push(graphsDataN);
            });

            //('cardData', this.cardData);
            this.graphsDataLoading = false;
          }
        });
      this.filtersDash.getGraphData = false;
    },

    loadAgencyStatsGraphs() {
      this.graphsDataLoading = true;
      this.filtersDash.getGraphData = true;
      campaignsService
        .getAgencyStatsRange(
          this.range.startDate,
          this.range.endDate,
          this.client,
          this.filtersDash
        )
        .then((result) => {
          this.graphsData = [];
          this.cardData = {};
          Object.entries(result.activity_by_date).forEach((value, index) => {
            if (value[1].graph_type != "pie") {
              this.cardData[value[0]] = value[1].data;
              return;
            }

            if (value[1].data[0].label == null) {
              return;
            }

            let graphsDataN = {
              labels: [],
              datasets: [{ data: [], backgroundColor: [] }],
              options: {
                cutoutPercentage: 10,
                responsive: true,
                aspectRatio: 1,
                maintainAspectRatio: false,
                devicePixelRatio: 2,
                title: {
                  display: true,
                  text: this.$t("lang.column." + value[0]),
                  innerText: "",
                },
                legend: {
                  display: false,
                },
              },
            };
            value[1].data.forEach((item, index2) => {
              graphsDataN.labels.push(item.label);
              var randomColor = Math.floor(Math.random() * 16777215).toString(
                16
              );
              graphsDataN.datasets[0].backgroundColor.push("#" + randomColor);
              graphsDataN.datasets[0].data.push(item.total);
            });
            this.graphsData.push(graphsDataN);
          });

          this.graphsDataLoading = false;
        });
      this.filtersDash.getGraphData = false;
    },

    getPercentage(cant, total) {
      if (total == 0 || cant == 0) {
        return parseFloat(0);
      }

      var result = (cant * 100) / total;

      result = parseFloat(result);

      return result;
    },
    totalCalendly() {
      this.list.forEach((result) => {
        if (!result.calendly && result.role_id == 2) {
          this.total_calendly++;
        }
      });
    },
    totalNylas() {
      this.list.forEach((result) => {
        if (
          (result.nylas_email_sync_status == "0" ||
            result.nylas_email_sync_status == "") &&
          result.role_id == 2
        ) {
          this.total_nylas++;
        }
      });
    },
    totalViewer() {
      this.list.forEach((result) => {
        if (!result.team_viewer && result.role_id == 2) {
          this.total_viewer++;
        }
      });
    },
  },
};
</script>
<style scoped>
.circle {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  font-size: 10px;
}
</style>

