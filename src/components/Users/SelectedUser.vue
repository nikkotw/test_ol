<template>
  <div class="person-sheet">
    <LoadingSpinner v-if="loading" />
    <main class="" v-if="!loading">
      {{ udpdateHeader("users", selected.user.name) }}
      <div class="contenedor" v-if="selected">
        <div class="contentCenter all">
          <div class="row mt-4">
            <div class="col-12">
              <div>
                <!-- HEADER -->
                <div class="card-top rounded-top">
                  <div
                    v-if="
                      selected.user.client_id != null ||
                      selected.user.role_id != '1'
                    "
                    class="d-flex justify-content-end p-4"
                  >
                    <div class="" v-if="!hasPermissions('isAgencyManager')">
                      <button
                        type="button"
                        id="dropMenuUser"
                        data-toggle="dropdown"
                        aria-haspopup="true"
                        aria-expanded="false"
                        class="btn btn-light rounded-pill menu-btn dropdown-toggle"
                      >
                        <small><i class="icon-ellipsis-v"></i></small>
                      </button>
                      <div class="dropdown-menu">
                        <form class="px-4 py-3">
                          <div class="form-group mb-2">
                            <label for="modify-credid">Credit</label>
                            <input
                              type="number"
                              min="1"
                              max="500"
                              v-model="amount"
                              class="form-control"
                              id="modify-credit"
                              placeholder="Example: 10.00"
                            />
                          </div>
                          <div class="form-group mb-2">
                            <label for="modify-credid">Select Target</label>
                            <select
                              class="form-control"
                              @click.stop
                              v-model="target"
                            >
                              <option
                                v-for="target in selected.targets"
                                :key="target.id"
                                :value="target"
                              >
                                {{ target.name }}
                              </option>
                            </select>
                          </div>
                          <div class="form-group mb-2">
                            <label for="modify-credid">{{
                              $t("lang.label.description")
                            }}</label>
                            <textarea
                              type="text"
                              class="form-control"
                              v-model="creditDescription"
                              rows="4"
                            >
                            </textarea>
                          </div>
                          <div v-if="error">
                            <small style="color: #dc3545"
                              ><i class="icon-warning"></i> Enter value greater
                              than zero.</small
                            >
                          </div>
                          <button
                            type="button"
                            @click="modifyCredit()"
                            class="btn btn-primary btn-sm mt-2"
                            :disabled="!disabled"
                          >
                            Add
                          </button>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- MAIN -->
                <div class="col-12">
                  <div class="row">
                    <div class="col-md-2">
                      <div class="wrapper-img-person">
                        <img
                          :src="selected.user.avatar"
                          class="rounded-circle img-profile"
                          alt="person image"
                          v-if="selected.user.avatar"
                        />
                        <img
                          src="@/assets/images/emptyperson.png"
                          class="rounded-circle img-profile ml-5"
                          alt="person image"
                          v-else
                        />
                      </div>
                      <h5 class="ml-3">
                        {{ selected.user.name + " " + selected.user.lastname }}
                      </h5>
                      <hr />
                      <div>
                        <ListOptions
                          v-if="options.length > 0"
                          :options="options"
                          :defaultOption="optionDefault"
                          @optionSelected="optionSelected"
                        />
                      </div>
                      <hr />
                    </div>

                    <!-- CONTENT LIST -->
                    <div class="col-10 my-0">
                      <div class="card p-1 mt-3">
                        <!-- GENERAL -->
                        <div
                          class="mx-4 mt-1"
                          v-if="isOptionSelected('general')"
                        >
                          <UserGeneral 
                          :selected="selected"
                          :unBlock="unBlock"
                          :bdr_status="bdr_status"
                          >
                          </UserGeneral>
                        </div>

                        <!-- BOOKER WORKING HOURS -->
                        <div
                          class="mx-4 my-1"
                          v-if="isOptionSelected('booker_work_hour')"
                        >
                          <div
                            class="col-md-12 my-4"
                            v-if="
                              hasPermissions('superAdmin') &&
                              userSelectedIsBdrUser
                            "
                          >
                            <h5 class="mb-2 text-center">
                              Calendar Availability
                            </h5>
                            <CalendarAvailability
                              :hours="hours"
                              :avalibleSlots="calendarAvailability"
                              @SetAvailability="SetAvailability"
                            />
                          </div>
                          <hr />
                          <div
                            class="col-12 col-md-12 my-2"
                            v-if="
                              hasPermissions('superAdmin') &&
                              userSelectedIsBdrUser
                            "
                          >
                            <h5>Non working days</h5>
                            <div
                              class="col-12 col-md-12 mb-4 p-0"
                              style="margin-bottom: 310px"
                            >
                              <date-picker
                                id="startDatePicker"
                                class=""
                                v-model="filterMonth"
                                :config="datePickerConfigNonWorkingDays"
                                placeholder="Start Date"
                              ></date-picker>
                            </div>

                            <div
                              class="col-12 col-md-12 p-0"
                              v-if="loadingDayNonWorking"
                            >
                              <multi-date-calendar
                                v-model="daysNonWorking"
                                :month="dateNonWorking.month"
                                :year="dateNonWorking.year"
                                :key="keyCalendar"
                              >
                              </multi-date-calendar>
                            </div>
                          </div>
                        </div>

                        <!-- ORDERS -->
                        <div
                          class="mx-2 my-1"
                          v-if="isOptionSelected('orders')"
                        >
                          <OrdersBooker
                            :selected="selected"
                          />
                        </div>

                        <!-- BOOKER PAYMENT DETAIL -->
                        <div
                          class="mx-4 my-2"
                          v-if="isOptionSelected('booker_payment_detail')"
                        >
                          <UserBookerPaymentDetail
                            :selected="selected"
                          ></UserBookerPaymentDetail>
                        </div>

                        <!-- BOOKER LEADROOM CONFIG -->
                        <div
                          class="m-4"
                          v-if="isOptionSelected('booker_leadroom')"
                        >
                          <UserBookerLeadConfig
                            :selected="selected"
                            :filteredClients="filteredClients"
                            :loading="loading"
                            :clients="clients"
                            :filteredTargets="filteredTargets"
                            :spokenLangs="spokenLangs"
                            :temperatureStatuseOptions="
                              temperatureStatuseOptions
                            "
                          ></UserBookerLeadConfig>
                        </div>

                        <!-- SENDING NOTIFICATIONS -->
                         <div class="mr-4 my-3" v-if="isOptionSelected('emails')">
                            <div class="col-md-12">
                               <select v-model="templateEmail" class="form-control w-50 mb-3">
                                <option :value="81">{{ $t("lang.label.tracking_registration") }}</option>
                                <option :value="82">{{ $t("lang.label.training_mereci_hubert") }}</option>
                                <option :value="83">{{ $t("lang.label.virtual_problem") }}</option>
                               </select>
                              <button class="btn w-50 btn-primary" @click="bookerNotification(selectedUserId, templateEmail)">{{ $t("lang.button.enqueue") }}</button>
                            </div>
                         </div>

                        <!-- CLIENT ROLE CALENDAR -->
                        <div
                          class="m-4"
                          v-if="isOptionSelected('client_role_calendar')"
                        >
                          <div class="col-md-12">
                            <EmailSettings
                              :selectedUserId="selectedUserId"
                              v-if="selected.user.role_id != 1"
                            />
                          </div>
                        </div>

                        <!-- CLIENT ROLE DETAILS -->
                        <div
                          class="d-flex flex-column align-items-left"
                          v-if="isOptionSelected('client_role_detail')"
                        >
                          <UserDetailClient
                            :selected="selected"
                            :star="star"
                            :mygroups="mygroups"
                            :groups="groups"
                            :deleteMember="deleteMember"
                            @update:star="star = $event"
                          ></UserDetailClient>
                        </div>

                        <!-- CLIENT ROLE BILLING INFO -->
                        <div
                          class="m-4"
                          v-if="isOptionSelected('client_role_billing')"
                        >
                          <div class="col-md-12">
                            <BillingInfo :selected="selected" />
                          </div>
                        </div>

                        <!-- CHANGE PASSWORD -->
                        <div class="m-4" v-if="isOptionSelected('password')">
                          <div class="col-md-12">
                            <ChangePassword :user_id="selected.user.id" />
                          </div>
                        </div>

                        <template v-if="!isOptionSelected('orders') && !isOptionSelected('emails')">                        
                          <div :class="isOptionSelected('booker_work_hour') ? 'col-md-12 text-center' : 'col-md-12'" >
                            <button
                              @click="trialModify()"
                              class="ml-1 btn btn-primary w-25 font-weight-bold rounded-pill"
                            >
                              {{ $t("lang.button.update") }}
                            </button>
                          </div>
                      </template>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!--end contentCenter -->
      </div>
    </main>
  </div>
</template>
<script>
import { mapState, mapActions } from "vuex";
import { router } from "@/_helpers";
import {
  statusBadgeMixin,
  statusPointMixin,
  pdfInvoiceMixin,
} from "@/_mixins/";
import Header from "@/components/Header.vue";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import {
  usersService,
  clientsService,
  monitorService,
  lenguagesService,
  bookersService,
} from "@/_services";
import BillingInfo from "./BillingInfo.vue";
import UserGeneral from "./UserGeneral.vue";
import UserBookerPaymentDetail from "./UserBookerPaymentDetail.vue";
import OrdersBooker from "./OrdersBooker.vue";
import UserBookerLeadConfig from "./UserBookerLeadConfig.vue";
import UserDetailClient from "./UserDetailClient.vue";
import EmailSettings from "@/components/Account/EmailSettings.vue";
import ChangePassword from "@/components/Account/ChangePassword";
import MultiDateCalendar from "@/components/Common/MultipleDateCalendar.vue";
import ListOptions from "@/components/Common/ListOptions.vue";
import Treeselect from "@riophae/vue-treeselect";
import CalendarAvailability from "@/components/Calendar/CalendarAvailability.vue";
import moment from "moment";

export default {
  mixins: [statusBadgeMixin, statusPointMixin, pdfInvoiceMixin],
  data() {
    return {
      loadingDayNonWorking: true,
      options: [],
      optionDefault: 1,
      keyCalendar: 1,
      dateNonWorking: {
        month: moment().month(),
        year: moment().year(),
      },
      daysNonWorking: [],
      datePickerConfigAllDays: {
        format: "YYYY-MM-DD",
        inline: true,
        viewMode: "days",

        minDate: moment("2025-04-01"),
        maxDate: moment("2025-04-30"),
      },
      datePickerConfigNonWorkingDays: {
        format: "YYYY-MMM",
        viewMode: "months",
        minDate: moment().subtract(12, "month"),
        maxDate: moment().endOf("day"),
      },
      filterMonth: moment().format("YYYY-MMM"),
      langs: [],
      spokenLangs: [],
      filteredTargets: [],
      targetOptions: [],
      loadingClient: false,
      target: null,
      clients: [],
      filteredClients: [],
      amount: 1,
      creditDescription: null,
      groups: [],
      meeting_price: 1,
      mygroups: [],
      group_role: 1,
      group: false,
      groupnew: "",
      error: false,
      client_star: "-1",
      client_trial_period_ended: "-1",
      client_trial_days: "-1",
      client_trial_emails: false,
      login_attempt: 0,
      model_landing_link: false,
      model_calendar_link: false,
      model_warm_update: false,
      model_calendly: false,
      model_role_id: false,
      model_bdr_status: false,
      model_bdr_saved_bank_details: false,
      model_starting_date: false,
      model_link_temperatures: [],
      model_spoken_langs: [],
      model_status_date: null,
      model_client_ids: [],
      model_target_ids: [],
      model_fixed_salary: "",
      model_commission_meeting: "",
      templateEmail: null,
      temperatureStatuseOptions: [
        { id: "1", label: "Urgent" },
        { id: "2", label: "Positive" },
        { id: "3", label: "Introduction" },
        { id: "4", label: "Wrong contact" },
        { id: "5", label: "Negative" },
        { id: "6", label: "Calendar inspection" },
        { id: "7", label: "Reschedule" },
        { id: "8", label: "Cold" },
        { id: "9", label: "Other Answer" },
      ],
      hours: [
        { id: 8, label: "08:00 hs" },
        { id: 9, label: "09:00 hs" },
        { id: 10, label: "10:00 hs" },
        { id: 11, label: "11:00 hs" },
        { id: 12, label: "12:00 hs" },
        { id: 13, label: "13:00 hs" },
        { id: 14, label: "14:00 hs" },
        { id: 15, label: "15:00 hs" },
        { id: 16, label: "16:00 hs" },
        { id: 17, label: "17:00 hs" },
        { id: 18, label: "18:00 hs" },
        { id: 19, label: "19:00 hs" },
      ],
      calendarAvailability: [],
    };
  },
  props: {
    selectedUserId: String,
  },

  components: {
    Header,
    LoadingSpinner,
    BillingInfo,
    EmailSettings,
    ChangePassword,
    Treeselect,
    CalendarAvailability,
    MultiDateCalendar,
    ListOptions,
    UserGeneral,
    UserBookerPaymentDetail,
    UserBookerLeadConfig,
    UserDetailClient,
    OrdersBooker,
  },
  watch: {
    filterMonth(newValue) {
      this.dateNonWorking.month = moment(newValue).month();
      this.dateNonWorking.year = moment(newValue).year();
      this.getDayByMonth(
        `${this.dateNonWorking.year}-${moment(newValue).format("MM")}`
      );
      this.keyCalendar++;
    },
    Page() {
      this.$route.fullPath == "/users"
        ? this.changeHeaderTab({ tab: "ALL" })
        : "";
      return;
    },
    loading(newValue) {
      if (!newValue) {
        if (
          this.selected &&
          this.selected.user &&
          this.selected.user.link_temperatures_ids
        ) {
          this.model_link_temperatures =
            this.selected.user.link_temperatures_ids;
          this.model_spoken_langs = this.selected.user.spoken_language_ids;
          // this.model_fixed_salary = this.selected.user.fixed_salary;
          this.daysNonWorking = this.selected.user.days_non_working;
          // this.model_commission_meeting = this.selected.user.commission_meeting
          this.model_bdr_saved_bank_details =
            this.selected.user.saved_bank_detail;
          this.model_starting_date = this.selected.user.starting_date;
          this.model_bdr_status = this.selected.user.user_bdr_status_id;
          // if (this.userSelectedIsBdrUser) {
          //   this.getBookerStatuses();    ////pasado al nuevo componente UserGeneral.vue
          // }
        }

        if (
          this.selected &&
          this.selected.user &&
          this.selected.user.status_date
        ) {
          this.model_status_date = this.selected.user.status_date;
        }

        if (
          this.selected &&
          this.selected.user &&
          this.selected.user.client_bdr_ids
        ) {
          this.model_client_ids = this.selected.user.client_bdr_ids;
          this.calendarAvailability = JSON.parse(
            this.selected.user.working_hours_availability
          );
          this.filteredClients = this.clients.filter((client) =>
            this.model_client_ids.includes(client.id)
          );
        }

        if (
          this.selected &&
          this.selected.user &&
          this.selected.user.bdr_target_ids
        ) {
          this.model_target_ids = this.selected.user.bdr_target_ids;
        }
      }
    },
    model_client_ids(newValue, beforeValue) {
      if (JSON.stringify(newValue) != JSON.stringify(beforeValue)) {
        this.getTargetsActives(newValue);
      }
    },
  },
  computed: {
    ...mapState({
      loading: (state) => state.users.loading,
      selected: (state) => state.users.selected.data,
      currentUser: (state) => state.authentication.user,
    }),
    ...mapState({
      headerTab: (state) => state.header.tab,
    }),
    disabled: function () {
      if (this.amount != "" && this.amount > 0 && this.amount <= 500) {
        return true;
      }
    },
    user() {
      return this.$store.state.authentication.user;
    },
    userSelectedIsBdrUser() {
      return this.selected.user.team_role_id == 2 &&
        this.selected.user.role_id == 2
        ? true
        : false;
    },
    Page() {
      this.$route.fullPath == "/users"
        ? this.changeHeaderTab({ tab: "ALL" })
        : "";
      return;
    },
    trial_period_ended: {
      get: function () {
        if (this.client_trial_period_ended !== "-1")
          return this.client_trial_period_ended;
        return this.selected.client.trial_period_ended;
      },
      set: function (newValue) {
        this.client_trial_period_ended = newValue;
      },
    },
    star: {
      get: function () {
        if (this.client_star !== "-1") return this.client_star;

        this.meeting_price = this.selected.client.meeting_price;

        return this.selected.client.dont_charge_payments == "1";
      },
      set: function (newValue) {
        this.client_star = newValue;
      },
    },
    trial_days: {
      get: function () {
        if (this.client_trial_days !== "-1") return this.client_trial_days;
        return this.selected.client.trial_days;
      },
      set: function (newValue) {
        this.client_trial_days = newValue;
      },
    },
    trial_emails: {
      get: function () {
        if (this.client_trial_emails !== false) return this.client_trial_emails;
        return this.selected.client.trial_emails;
      },
      set: function (newValue) {
        this.client_trial_emails = newValue;
      },
    },
    calendar_link: {
      get: function () {
        if (this.model_calendar_link !== false) return this.model_calendar_link;
        return this.selected.user.calendar_link;
      },
      set: function (newValue) {
        this.model_calendar_link = newValue;
      },
    },
    landing_link: {
      get: function () {
        if (this.model_landing_link !== false) return this.model_landing_link;
        return this.selected.user.landing_link;
      },
      set: function (newValue) {
        this.model_landing_link = newValue;
      },
    },
    warm_update: {
      get: function () {
        if (this.model_warm_update !== false) return this.model_warm_update;
        return this.selected.user.warm_update;
      },
      set: function (newValue) {
        this.model_warm_update = newValue;
      },
    },
    calendly: {
      get: function () {
        if (this.model_calendly !== false) return this.model_calendly;
        return this.selected.user.calendly;
      },
      set: function (newValue) {
        this.model_calendly = newValue;
      },
    },
    role_id: {
      get: function () {
        if (this.model_role_id !== false) return this.model_role_id;
        return this.selected.user.role_id;
      },
      set: function (newValue) {
        this.model_role_id = newValue;
      },
    },

    bdr_status: {
      get: function () {
        if (this.model_bdr_status !== false) return this.model_bdr_status;
        return this.selected.user.user_bdr_status_id;
      },
      set: function (newValue) {
        this.model_bdr_status = newValue;
      },
    },

    bdr_saved_bank_details: {
      get: function () {
        if (this.model_bdr_saved_bank_details !== false)
          return this.model_bdr_saved_bank_details;
        return this.selected.user.saved_bank_detail;
      },
      set: function (newValue) {
        this.model_bdr_saved_bank_details = newValue;
      },
    },

    starting_date: {
      get: function () {
        if (this.model_starting_date !== false) return this.model_starting_date;
        return this.selected.user.starting_date;
      },
      set: function (newValue) {
        this.model_starting_date = newValue;
      },
    },

    status_date: {
      get: function () {
        if (this.model_status_date !== false) return this.model_status_date;
        return this.selected.user.status_date;
      },
      set: function (newValue) {
        this.model_status_date = newValue;
      },
    },

    link_temperatures_ids: {
      get: function () {
        if (this.model_link_temperatures.length != 0)
          return this.model_link_temperatures;

        return this.selected.user.link_temperatures_ids;
      },
      set: function (newValue) {
        this.model_link_temperatures = newValue;
      },
    },

    langs_ids: {
      get: function () {
        if (this.model_spoken_langs.length != 0) return this.model_spoken_langs;

        return this.selected.user.spoken_language_ids;
      },
      set: function (newValue) {
        this.model_spoken_langs = newValue;
      },
    },

    client_bdr_ids: {
      get: function () {
        if (this.model_client_ids.length != 0) return this.model_client_ids;
        if (
          this.selected &&
          this.selected.user &&
          this.selected.user.client_bdr_ids
        ) {
          return this.selected.user.clients_bdr_ids;
        }
        return null;
      },
      set: function (newValue) {
        this.model_client_ids = newValue;
        // this.getTargetsActives(); no se puede porque llama demasiadas veces al endpoint
      },
    },

    fixed_salary: {
      get: function () {
        if (this.model_fixed_salary !== "") return this.model_fixed_salary;

        return this.selected.user.fixed_salary;
      },
      set: function (newValue) {
        this.model_fixed_salary = newValue;
      },
    },
    // commission_meeting: {
    //   get: function () {
    //     if (this.model_commission_meeting !== "") return this.model_commission_meeting;

    //     return this.selected.user.commission_meeting;
    //   },
    //   set: function (newValue) {
    //     this.model_commission_meeting = newValue;
    //   },
    // },
    isOptionSelected() {
      return (value) => {
        const idOptionSelected = this.options.find(
          (el) => el.selected == true && el.name === value
        );
        if (idOptionSelected) {
          return idOptionSelected.name === value ? true : false;
        } else {
          return false;
        }
      };
    },
  },
  mounted() {
    this.dateNonWorking.month = 4;
    this.dateNonWorking.year = 2025;
    this.keyCalendar++;
    if (this.$store.state.authentication.user.role_id == 1) {
      this.options = [
        {
          id: 1,
          name: "general",
          label: "General",
          selected: false,
          hasPermission: true,
        },
        {
          id: 2,
          name: "booker_work_hour",
          label: "Booker Working Hours",
          selected: false,
          hasPermission: true,
        },
        {
          id: 3,
          name: "orders",
          label: "Orders",
          selected: false,
          hasPermission: true,
        },
        {
          id: 4,
          name: "booker_payment_detail",
          label: "Booker Payment Detail",
          selected: false,
          hasPermission: true,
        },
        {
          id: 5,
          name: "booker_leadroom",
          label: "Booker Leadroom Config",
          selected: false,
          hasPermission: !this.isUserOperational,
        },
        {
          id: 6,
          name: "emails",
          label: "Sending Notifications",
          selected: false,
          hasPermission: true,
        },
        {
          id: 7,
          name: "client_role_calendar",
          label: "Client Role Calendar",
          selected: false,
          hasPermission: !this.isUserOperational,
        },
        {
          id: 8,
          name: "client_role_detail",
          label: "Client Role Details",
          selected: false,
          hasPermission: true,
        },
        {
          id: 9,
          name: "client_role_billing",
          label: "Client Role Billing Info",
          selected: false,
          hasPermission: true,
        },
        {
          id: 10,
          name: "password",
          label: "Password",
          selected: false,
          hasPermission: true,
        },
      ];
    }
  },

  created() {
    this.getUser();
    if (this.currentUser !== undefined && this.currentUser.role_id == 1) {
      usersService.getAllGroupsByUser(this.$route.params.id).then((result) => {
        this.groups = result;
      });
    }
    this.myGroups();
    this.getClients();
    this.getLanguages();
  },

  methods: {
    ...mapActions("header", {
      changeHeaderTab: "changeTab",
    }),
    ...mapActions("users", {
      getUserById: "getUserById",
    }),
    ...mapActions("headertopbar", {
      setCurrentRoute: "setRoute",
      setCurrentRouteChild: "setRouteChild",
    }),
    hasPermissions(perm) {
      return this.$store.getters["authentication/hasPermissions"](perm);
    },

    bookerNotification(user_id, template_id){
      bookersService
      .queueBookerNotification(user_id, template_id)
      .then((res) =>{
            this.$swal({
              type: "success",
              title: this.$t("lang.label.great"),
              text: this.$t("lang.label.enqueuered_success"),
              showConfirmButton: false,
              timer: 3500,
            });
      })
      .catch((error) => {
        console.log(error.result)
        if(error.result == 'Not Found: Template'){
          this.$swal({
            type: "warning",
            title: this.$t("lang.label.error"),
            text: this.$t("lang.general.template_not_found"),
            showConfirmButton: true
          });
        }else if(error.result == 'Not Found: Token'){
          this.$swal({
            type: "warning",
            title: this.$t("lang.label.error"),
            text: this.$t("lang.general.tokens_not_found"),
            showConfirmButton: true
          });
        }else{
          this.$swal({
            type: "warning",
            title: this.$t("lang.label.error"),
            html: this.$t("lang.general.error"),
            showConfirmButton: true
          });
        }
      });
    },

    optionSelected(option) {
      this.options.forEach((e) => (e.selected = false));
      this.options.find((el) => el.id === option).selected = true;
    },
    getDayByMonth(yearMonth) {
      this.loadingDayNonWorking = false;
      usersService
        .getNonWorkingDays(yearMonth, this.selectedUserId)
        .then((res) => {
          this.daysNonWorking = res;
          this.loadingDayNonWorking = true;
          this.keyCalendar++;
        })
        .catch((err) => console.log(err));
    },
    getLanguages() {
      lenguagesService.getAll().then((result) => {
        this.langs = result.filter((el, i) => i < 4);
        this.spokenLangs = result
          .filter((el, i) => i < 4)
          .map((el) => ({ id: el.id, label: el.name }));
      });
    },
    getTargetsActives(clients_bdr_ids) {
      usersService
        .getTargetActiveByClients(clients_bdr_ids)
        .then((response) => {
          this.filteredTargets = response;
        });
    },
    SetAvailability(days) {
      this.calendarAvailability = days;
    },
    udpdateHeader(route, currentChild) {
      this.setCurrentRoute({ page: route });
      this.setCurrentRouteChild({ child: currentChild });
    },
    getClients() {
      const toCreateUser = 1;
      monitorService
        .getClients(null, "2,3,4,5,9", toCreateUser)
        .then((res) => {
          this.clients = res;
          if (
            this.selected &&
            this.selected.user &&
            this.selected.user.client_bdr_ids
          ) {
            this.model_client_ids = this.selected.user.client_bdr_ids;
            this.filteredClients = this.clients.filter((client) =>
              this.model_client_ids.includes(client.id)
            );
          }
        })
        .catch((err) => console.log(err));
    },
    unBlock() {
      usersService
        .unBlock(this.selected.user.id)
        .then((result) => {
          if (result != false) {
            this.selected.user.login_attempt = 0;
          }
        })
        .catch((err) => {
          console.log(
            "Ha ocurrido un error, no se puede realizar la operacion"
          );
        });
    },
    refreshCredit() {
      this.getUser();
    },
    myGroups() {
      usersService.getUserGroupList(this.selectedUserId).then((result) => {
        this.mygroups = result;
      });
    },
    deleteMember(team_user_id) {
      usersService.deleteMember(team_user_id).then((result) => {
        this.getUser();
        this.myGroups();
      });
    },
    trialModify() {

      if(this.selected.user.role_id == 2 && this.selected.user.user_bdr_status_id == 3){ //solo para booker standby
        const today = moment().format("YYYY-MM-DD");
        if(!this.selected.user.starting_date || this.selected.user.starting_date < today) {
          this.$swal({
            type: "error",
            title: this.$t("lang.general.standby"),
            showConfirmButton: false,
            timer: 4500,
          });
          return;
        }
      }

      if (this.groupnew) {
        this.group = this.groupnew;
      }
      const yearMonth = moment(this.filterMonth).format("YYYY-MM");
      const dayNotWorking = {
        yearMonth: yearMonth,
        days: Array.isArray(this.daysNonWorking)
          ? this.daysNonWorking.filter((el) => el.substr(0, 7) === yearMonth)
          : [],
      };

      clientsService
        .modifyTrial([
          this.selectedUserId,
          this.trial_days,
          this.trial_emails,
          this.selected.client.trial_period_ended,
          this.star,
          this.group,
          this.group_role,
          this.meeting_price,
          this.warm_update,
          this.landing_link,
          this.calendar_link,
          this.calendly,
          this.selected.user.role_id,
          this.selected.user.link_temperatures_ids,          
          this.selected.user.fixed_salary,
          this.model_commission_meeting,
          this.selected.user.client_bdr_ids,
          this.calendarAvailability,
          this.selected.user.user_bdr_status_id,
          this.model_status_date,
          this.selected.user.spoken_language_ids,
          this.selected.user.saved_bank_detail,
          this.selected.user.starting_date,
          dayNotWorking,
          this.selected.user.bdr_target_ids,
          this.selected.user.booker_manager_id,  
          this.selected.user.booker_level_id,
          this.selected.user.booker_notes,
          this.selected.user.setup_call
        ])
        .then((result) => {
          this.$swal({
            type: "success",
            title: this.$t("lang.label.great"),
            text: this.$t('lang.label.datasavedsuccessfully'),
            showConfirmButton: false,
            timer: 4000,
          });
          this.getUser();
          this.filterMonth = moment().format("YYYY-MMM");
          this.myGroups();
          this.groupnew = "";
        });
    },
    modifyCredit() {
      let target_id = this.target.id;
      if (this.amount > 0) {
        this.$swal({
          type: "warning",
          title: this.$t("lang.label.areyousure"),
          text: "Modify Credit",
          showCancelButton: true,
          confirmButtonColor: "#3085d6",
          cancelButtonColor: "#d33a2c",
          confirmButtonText: this.$t("lang.button.yes"),
          cancelButtonText: this.$t("lang.button.cancel"),
        }).then((result) => {
          if (result.value) {
            clientsService
              .modifyCredit(
                this.selectedUserId,
                this.amount,
                this.creditDescription,
                target_id
              )
              .then((response) => {
                this.$swal({
                  type: "success",
                  title: this.$t("lang.label.great"),
                  text: "Credit modified successfully",
                  showConfirmButton: false,
                  timer: 3000,
                });
              })
              .then((response) => {
                this.refreshCredit();
                this.amount = 1;
                this.creditDescription = null;
              });
          }
        });
      } else {
        this.error === true;
      }
    },
    getUser() {
      this.getUserById({ id: this.selectedUserId });
    },
    changeTab(selectedTab) {
      this.changeHeaderTab({ tab: selectedTab });
    },
    goToCampaign(campaign_id, campaign_name) {
      this.changeHeaderTab({ tab: "STATS" });
      router.push({
        name: "campaigns",
        params: { id: campaign_id.toString(), name: campaign_name.toString() },
      });
    },
  },
};
</script>
<style>
#dropMenuUser.btn-light {
  border-color: transparent;
  background-color: transparent;
  outline: none !important;
}

#dropMenuUser.btn-light.menu-btn {
  width: 20px;
  height: 25px;
}

#dropMenuUser.btn-light.focus,
#dropMenuUser.btn-light:focus {
  box-shadow: none !important;
}

#dropMenuUser.btn-light.menu-btn small {
  position: absolute;
  top: 3px;
  left: 10px;
}

#dropMenuUser.btn-light.menu-btn small i {
  color: #ffffff;
  font-size: 18px;
}
</style>
