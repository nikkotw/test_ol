<template>
  <div>
  
    <div
      id="actionsSearch"
      class="pt-2 pl-4 d-flex justify-content-between bd-highlight mb-3"
    >
      <div class="col-3 p-0 bd-highlight">
        {{ $t("lang.label.results") }}:
        <small v-if="total === false" class="ml-1 text-primary"
          >{{ $t("lang.search.calculating") }}...</small
        >
        <strong v-else>{{ total }}</strong>

        <Tooltip
          :text="$t('lang.label.valid_contacts')"
          :width="''"
          class="px-0 mx-0"
        >
          <div
            class="ml-3 mt-0 circle bg-secondary d-flex align-items-center justify-content-center"
          >
            <div class="question-mark text-white">?</div>
          </div>
        </Tooltip>

        <span
          :class="'badge-' + getColor()"
          class="badge-primary badge ml-2 p-2"
        >
          <span v-if="!list.allselected">{{ list.selectedIds.length }}</span>
          <span v-else>{{ totalSelectAll() }}</span>
          {{ $t("lang.search.selected") }}
        </span>
      </div>
      <div class="form" v-if="false">
        Max
        <select
          class="form-select form-select-sm"
          v-model="maxpercompany"
          @change="selectPerCompany"
        >
          <option value="1">One</option>
          <option value="2">Two</option>
          <option value="3" selected>Three</option>
          <option value="0">Unlimited</option>
        </select>
        people per company
          <h2>ES ACA¡</h2>
      </div>
      <div class="col-3 p-0">
        <Pagination
          disabled="true"
          v-if="!loading && list.contacts.list !== undefined"
          :total="getTotalByUser()"
          :totalpage="list.contacts.list.length"
          :model="model"
          :color="getColor()"
          :limit="limitPagination"
          @changePage="changePage"
          key="paginationkey"
        ></Pagination>
      </div>
      <div class="col-6 px-2">
        <button
          :disabled="list.selectedIds.length == 0 || deleting"
          :class="
            list.selectedIds.length == 0 ? 'btn-secondary' : 'btn-primary'
          "
          v-if="!campaignedit && model.imported"
          type="button"
          @click="deleteImport"
          class="rounded ml-2 btn btn-sm btn-danger"
          data-toggle="dropdown"
          aria-haspopup="true"
          aria-expanded="false"
        >
          {{ $t("lang.label.remove") }}
          <span v-if="!list.allselected">{{ list.selectedIds.length }}</span>
          <span v-else>{{ totalSelectAll() }}</span>
          {{ $t("lang.search.selected") }}
        </button>

        <button
          :disabled="list.selectedIds.length == 0"
          :class="
            list.selectedIds.length == 0 ? 'btn-secondary' : 'btn-primary'
          "
          v-if="
            campaignedit && model.status !== undefined && model.status.notbuy
          "
          type="button"
          @click="deleteSelected"
          class="rounded ml-2 btn btn-sm btn-primary"
          data-toggle="dropdown"
          aria-haspopup="true"
          aria-expanded="false"
        >
          {{ $t("lang.search.deleteselectionfromcampaign") }}
        </button>

        <button
          :disabled="list.selectedIds.length == 0"
          :class="
            list.selectedIds.length == 0 ? 'btn-secondary' : 'btn-primary'
          "
          v-if="
            campaignedit && model.status !== undefined && model.status.engaged
          "
          type="button"
          @click="dactivateSelected"
          class="rounded ml-2 btn btn-sm btn-primary"
          data-toggle="dropdown"
          aria-haspopup="true"
          aria-expanded="false"
        >
          {{ $t("lang.search.removefromallcampaigns") }}
        </button>

        <button
          :disabled="list.selectedIds.length == 0"
          v-if="currentUser.role_id == 1"
          type="button"
          @click="deleteContacts"
          class="rounded ml-2 btn btn-sm btn-primary"
        >
          {{ $t("lang.button.deletecontact") }}
        </button>

        <div class="btn-group dropleft" v-if="!campaignedit">
          <button
            v-if="!model.imported && false"
            @click="saveSelected()"
            :disabled="list.selectedIds.length == 0"
            :class="
              list.selectedIds.length > 0
                ? 'btn-' + getColor() + '  effect-btn'
                : ''
            "
            class="ml-2 rounded btn btn-sm btn-primary themed-button"
          >
            <i class="icon icon-save"></i> {{ $t("lang.button.save") }}
          </button>
          <div v-if="permissionFront()">
            <CampaignList
              v-if="list.selectedIds.length > 0"
              @addSelected="addSelected($event)"
              @deleteSelected="deleteSelected($event)"
              @refresh="refreshList()"
              :key="campaignListKey"
              :model="model"
            />
          </div>
          <button
            v-if="minify"
            class="btn-outline-primary ml-2 rounded btn btn-sm"
            @click="showAll()"
          >
            <i class="icon-eye"></i>
            {{ $t("lang.button.advancedview") }}
          </button>
          <button
            v-if="
              (isCrmConfigSetted &&
                !['1', '2', '4'].includes(currentUser.role_id)) ||
              list.selectedIds.length == 0
            "
            :disabled="list.selectedIds.length == 0"
            :class="
              sending
                ? 'btn-secondary btn-loading'
                : list.selectedIds.length == 0
                ? 'btn-outline-secondary'
                : 'btn-outline-primary'
            "
            class="ml-2 rounded btn btn-sm"
            @click="sendToCrm()"
          >
            <i class="icon icon-rocket"></i>
            {{ $t("lang.integrations.sendtomycrm") }}
          </button>

          <CrmList
            v-else-if="
              ['1', '2', '4'].includes(currentUser.role_id) && !lockEmails
            "
            @sendToCrm="sendToCrm"
            :sending="sending"
            :model="model"
          />

          <button
            v-if="
              (lockEmails &&
                isCrmConfigSetted &&
                !['1', '2', '4'].includes(currentUser.role_id)) ||
              list.selectedIds.length > 0
            "
            :class="
              sending
                ? 'btn-secondary btn-loading'
                : list.selectedIds.length == 0
                ? 'btn-outline-secondary'
                : 'btn-outline-primary'
            "
            class="ml-2 rounded btn btn-sm"
            @click="sendToCrm()"
          >
            <i class="icon icon-rocket"></i>
            {{ $t("lang.integrations.sendtomycrm") }}
          </button>

          <button
            v-if="!this.model.imported"
            :disabled="downloading || list.selectedIds.length == 0"
            :class="
              downloading
                ? 'btn-secondary btn-loading'
                : list.selectedIds.length == 0
                ? 'btn-outline-secondary'
                : 'btn-outline-primary'
            "
            class="rounded ml-2 btn btn-sm"
            @click="downloadConfirmation()"
          >
            <i class="icon-download"></i>
            <span v-if="!downloading">{{
              $t("lang.button.downloadselecteddata")
            }}</span>

            <span
              v-else
              class="loadingres mr-1 ml-1 spinner-border loading-spinner text-primary"
            ></span>
          </button>
          <!-- <br> -->
        </div>
      </div>
    </div>
    <div class="row" v-if="downloading">
      <div class="col-12">
        <span class="blink text-primary float-right">
          {{ $t("lang.label.downloadingdata") }}</span
        >
      </div>
    </div>

    <div class="px-4 table-sticky">
      <Table
        v-if="!loading"
        :key="tablekey"
        :headers="headers"
        :cols="cols"
        :data="list.contacts.list"
        :customColumns="customColumns"
        :contactsColumns="contactsColumns"
        @toggleItem="toggleItem"
        :allselected="list.allselected"
        :allpageselected="list.allpageselected"
        :checkbox="true"
        :model="list"
        :campaignid="campaignId"
        @openView="getViewBusiness($event)"
        @openOrder="openOrder"
        
      >
      </Table>
    </div>

    <modal
      name="downloadmodal"
      :clickToClose="true"
      :resizable="false"
      height="auto"
      width="400px"
    >
      <div class="text-center p-4">
        <h3 class="text-primary">
          <i class="icon-download"></i>
          {{ $t("lang.planfeatures.downloadcsv") }}
        </h3>
        <a
          class="btn btn-success"
          @click="closeModal()"
          :href="vueAppRootApi + '/redirect/download?token=' + token"
          target="_blank"
          >{{ $t("lang.label.download") }}</a
        >​
      </div>
    </modal>

    <div
      v-if="loading"
      class="d-flex p-2 spinner-border loading-spinner mx-auto"
      role="status"
    >
      <span class="sr-only">{{ $t("lang.search.loading") }}...</span>
    </div>
  </div>
</template>
<script>
import Vue from "vue";
import {
  crmService,
  campaignsService,
  categoriesService,
  businessContactsService,
  billingsService,
} from "@/_services";

import Pagination from "@/components/Common/Pagination.vue";
import Table from "@/components/Common/Table.vue";
import { formattersMixin } from "@/_mixins/";
import { mapState, mapActions } from "vuex";
import Tooltip from "@/components/Common/Tooltip.vue";
import CampaignList from "@/components/AccountCreation/Steps/CampaignList.vue";
import CrmList from "@/components/AccountCreation/Steps/CrmList.vue";

export default {
  components: {
    Pagination,
    Table,
    Tooltip,
    CampaignList,
    CrmList,
  },
  mixins: [formattersMixin],
  props: {
    list: Object,
    total: Number,
    loading: Boolean,
    model: Object,
  },
  data() {
    return {
      minify: true,
      token: false,
      ai: [],
      deleting: false,
      campaignListKey: 1,
      newcampaign: false,
      maxpercompany: 3,
      paginationkey: 9900,
      contactsColumns: [],
      customColumns: [],
      headers: [],
      cols: [],
      campaignedit: false,
      tablekey: 1,
      downloading: false,
      sending: false,
      limitPagination: false,
      campaignId: "",
      crmConfig: {},
    };
  },
  computed: {
    ...mapState({
      currentUser: (state) => state.authentication.user,
    }),
    toastNotificationData() {
      return this.$store.state.authentication.toastNotificationData;
    },
    isCrmConfigSetted() {
      return Object.keys(this.crmConfig).length > 0;
    },
    vueAppRootApi() {
      return process.env.VUE_APP_ROOT_API;
    },
  },
  created() {
    this.minify = this.model.minify;
    this.getCrmSettings();
    this.list.noselectall = true;

    // if (!this.model.imported && this.trialPeriod()) {
    //   this.limitPagination = true;
    // }

    if (this.model.imported) {
      this.list.noselectall = false;

      businessContactsService.getCustomFields().then((response) => {
        if (response) {
          response.forEach((item, key) => {
            this.contactsColumns.push({
              name: item.label,
              name_: item.label,
              type: item.type,
              field: "custom_field_" + item.id,
            });
            this.customColumns.push({ id: item.id, label: item.label });
            this.tablekey++;
          });
        }
      });
    }

    if (
      this.model.campaign !== undefined &&
      this.model.campaign.id !== undefined
    ) {
      this.list.noselectall = false;
      this.campaignedit = true;
      this.campaignId = this.model.campaign.id;
    }
    this.list.allpageselected = false;
    if (this.list.selectedIds == undefined) {
      this.list.excludedIds = [];
      this.list.selectedIds = [];
      this.list.allselected = false;
      this.list.allpageselected = false;
      if (this.list.contacts === undefined) {
        this.list.contacts = [];
        this.list.contacts.list = [];
      }
    }
    if (this.list.allselected == true) {
      this.activeAll();
    }

    /*if(this.toastNotificationData.dontChargePayments == 1 || this.model.buy){*/
    // if(this.model.buy){
    //   this.list.noselectall = false
    // }

    this.list.noselectall = false;

    this.headers = [
      {
        label: "",
        size: "5px",
        id: 1,
      },
      {
        label: this.$t("lang.column.name"),
        size: "180px",
        class: "overflowhide",
        value: "contact_name",
        id: 2,
      },
      {
        label: this.$t("lang.column.jobtitle"),
        size: "250px",
        class: "overflowhide",
        value: "job",
        id: 3,
      },
      {
        label: this.$t("lang.column.email"),
        size: "200px",
        class: "overflowhide",
        value: "email",
        id: 4,
      },
      {
        label: this.$t("lang.column.company"),
        size: "150px",
        class: "overflowhide",
        value: "business_name",
        id: 5,
      },
      {
        label: this.$t("lang.column.orders"),
        size: "150px",
        class: "overflowhide",
        value: "ordername",
        id: 23,
      },
      {
        label: this.$t("lang.column.last_email_sent"),
        size: "150px",
        class: "overflowhide",
        value: "last_email_sent",
        id: 24,
      },
      {
        label: this.$t("lang.label.opportunities"),
        size: "130px",
        value: "opportunities",
        id: 6,
      },
      {
        label: this.$t("lang.column.phone"),
        size: "160px",
        class: "overflowhide",
        value: "business_phone",
        id: 7,
      },
      {
        label: this.$t("lang.column.category"),
        size: "160px",
        class: "overflowhide",
        value: "category_name",
        id: 8,
      },
      {
        label: "Opt-out",
        size: "160px",
        class: "overflowhide",
        value: "optout",
        id: 25,
      },
      {
        label: this.$t("lang.column.companysize"),
        size: "50px",
        value: "salaries",
        id: 9,
      },
      {
        label: this.$t("lang.column.contactcountry"),
        size: "90px",
        value: "language",
        id: 10,
      },
      {
        label: this.$t("lang.column.country"),
        size: "90px",
        value: "country",
        id: 11,
      },
      {
        label: this.$t("lang.label.postalcode"),
        size: "100px",
        value: "postal_code",
        id: 12,
      },
      {
        label: this.$t("lang.column.address"),
        size: "150px",
        class: "overflowhide",
        value: "address",
        id: 13,
      },
      {
        label: this.$t("lang.column.location"),
        size: "150px",
        class: "overflowhide",
        value: "city",
        id: 14,
      },/*
      {
        value: "linkedinurl",
        label: "Linkedin URL",
        visible: false,
        id: 15,
      },
      {
        value: "domain",
        label: "Domain",
        visible: false,
        id: 16,
      },*/
      {
        label: this.$t("lang.column.last_interaction"),
        size: "150px",
        class: "overflowhide",
        value: "last_activity",
        id: 17,
      },
      {
        label: this.$t("lang.column.email_opens"),
        size: "150px",
        class: "overflowhide",
        value: "email_opened",
        id: 18,
      },
      {
        label: this.$t("lang.column.email_clics"),
        size: "150px",
        class: "overflowhide",
        value: "email_clicks",
        id: 19,
      },
      {
        label: this.$t("lang.column.email_replies"),
        size: "150px",
        class: "overflowhide",
        value: "email_replies",
        id: 20,
      },
      {
        label: this.$t("lang.column.meeting"),
        size: "150px",
        class: "overflowhide",
        value: "meeting",
        id: 21,
      },
      {
        label: this.$t("lang.column.last_meeting_date"),
        size: "150px",
        class: "overflowhide",
        value: "last_meeting",
        id: 22,
      },
      // {
      //   label: this.$t("lang.column.orders"),
      //   size: "150px",
      //   class: "overflowhide",
      //   value: "orders",
      //   id: 23,
      // },
      {
        label: this.$t("lang.column.first_contact_column"),
        size: "150px",
        class: "overflowhide",
        value: "first_contact",
        id: 24,
      },
      // {
      //   label: this.$t("lang.column.last_email_sent"),
      //   size: "150px",
      //   class: "overflowhide",
      //   value: "last_email_sent",
      //   id: 24,
      // },
      {label: this.$t("lang.column.creation_date"), class: "overflowhide", value: "creation_date", id: 35},
      {label: this.$t("lang.column.last_update"), class: "overflowhide", value: "last_update", id: 36},
      {label: this.$t("lang.column.first_email_date"), class: "overflowhide", value: "first_email_date", id: 37},
      {label: this.$t("lang.column.last_email_date"), class: "overflowhide", value: "last_email_date", id: 38},
      {label: this.$t("lang.column.last_email_client"), class: "overflowhide", value: "last_email_client", id: 39},
      {label: this.$t("lang.column.total_emails_sent"), class: "overflowhide", value: "total_emails_sent", id: 40},
      {label: this.$t("lang.column.total_manual_answers"), class: "overflowhide", value: "total_manual_answers", id: 41},
      {label: this.$t("lang.column.total_calendar_clics"), class: "overflowhide", value: "total_calendar_clics", id: 42},
      {label: this.$t("lang.column.last_calendar_clic_date"), class: "overflowhide", value: "last_calendar_clic_date", id: 43},
      {label: this.$t("lang.column.last_meeting_booked"), class: "overflowhide", value: "last_meeting_booked", id: 44},
      {label: this.$t("lang.column.total_meetings_booked"), class: "overflowhide", value: "total_meetings_booked", id: 45}
    ];

    this.cols = [
      [
        {
          icon_if: "imported",
          icon_true: "icon-upload text-primary",
        },
      ],
      [
        {
          value: "contact_name",
          value_if: "Contact Email",
          value_true: "business_name",
          link: "linkedinurl",
          type: "link",
          icon_class: "icon-linkedin text-primary cursor-pointer",
          icons: [
            {
              icon_if: "linkedinurl",
              icon_true: "icon-linkedin text-primary",
            },
          ],
          badges: [
            {
              badge_if: "engaged",
              badge_class: "badge badge-success text-white",
              badge_label: this.$t("lang.label.active"),
            },
            {
              badge_if: "bounced",
              badge_class: "text-secondary small",
              badge_label: "Bounced",
              badge_icon: "icon-undo2",
            },
            {
              badge_if: "donotcontact",
              badge_class: "text-secondary small",
              badge_label: this.$t("lang.campaigns_dashboard.donotcontactinfo"),
              badge_tooltip: this.$t(
                "lang.campaigns_dashboard.donotcontactinfo"
              ),
              badge_icon: "icon-user-times",
            },
          ],
        },
        {
          value_emit: "id",
          class: "text-primary",        
          emit:"openView",
          type:"icon",
          icon_class:"icon-eye text-primary",
          type2:"emit",       
        }
      ],
      [
        {
          value: "job",
          tooltip: "job",
        },
      ],
      [
        {
          type: "email",
          value: "email",
          tooltip: "email",
        },
      ],
      [
        {
          value: "business_name",
          tooltip: "business_name",
          link: "domain",
          type: "link",
          class: "cursor-pointer",
          icons: [
            {
              icon_if: "domain",
              icon_true: "icon-globe text-primary",
            },
          ],
        },
      ],/*
      [
        {
          value_label: "ordername",
          value_emit: "orders",
          class: "text-primary",
          type: "emit",
          emit: "openOrder",
        },
        // {
        //   value: "orders",
        // },
      ],*/
      [
        {
          value: "first_email_sent",
          class: "cursor-pointer",
        },
      ],
      [
        {
          value: "last_email_sent",
          class: "cursor-pointer",
        },
      ],
      [
        {
          value: "opportunities",
          class: "cursor-pointer",
        },
      ],
      [
        {
          value: "business_phone",
          tooltip: "business_phone",
        },
      ],
      [
        {
          value: "category_name",
          tooltip: "category_name",
        },
      ],
      // Tipo Status: soporte dos posibles valores '0' y '1'
      // '0' -> false, '1'-> true
      // Si envias null en icon_to_false o icon_to_true, entonces no se mostrara ningun icono.
      [
        {
          value: "optout",
          type: "status",
          icon_to_true: "icon-user-times text-danger",
          icon_to_false: null
        },
      ],
      [
        {
          value: "salaries",
        },
      ],
      [
        {
          value: "language",
        },
      ],
      [
        {
          value: "country",
        },
      ],
      [
        {
          value: "postal_code",
        },
      ],
      [
        {
          value: "address",
          tooltip: "address",
        },
      ],
      [
        {
          value: "city",
        },
      ],
      [
        {
          value: "last_activity",
        },
      ],
      [
        {
          value: "email_opened",
        },
      ],
      [
        {
          value: "email_clicks",
        },
      ],
      [
        {
          value: "email_replies",
        },
      ],
      [
        {
          value: "meeting",
        },
      ],
      [
        {
          value: "last_meeting",
        },
      ],
      // [
      //   {
      //     value_label: "ordername",
      //     value_emit: "orders",
      //     class: "text-primary",
      //     type: "emit",
      //     emit: "openOrder",
      //   },
      //   // {
      //   //   value: "orders",
      //   // },
      // ],
      [
        {
          value: "first_contact",
        },
      ],
      // [
      //   {
      //     value: "last_email_sent",
      //   },
      // ],
      [{ value: "creation_date" }],
      [{ value: "last_update" }],
      [{ value: "first_email_date" }],
      [{ value: "last_email_date" }],
      [{ value: "last_email_client" }],
      [{ value: "total_emails_sent" }],
      [{ value: "total_manual_answers" }],
      [{ value: "total_calendar_clics" }],
      [{ value: "last_calendar_clic_date" }],
      [{ value: "last_meeting_booked" }],
      [{ value: "total_meetings_booked" }]
    ];

    //Hide colums for user not Billing
    if (!this.hasPermissions("billing")) {
      const hideHeaders = [17, 18, 19, 20, 21, 22, 23, 24];
      this.headers = this.headers.filter(
        (header) => !hideHeaders.includes(header.id)
      );

      const hideColumns = [
        "last_activity",
        "email_opened",
        "email_clicks",
        "email_replies",
        "meeting",
        "last_meeting",
        //"ordername",
        "first_contact",
        // "last_email_sent",
      ];
      this.cols = this.cols.filter(
        (col) =>
          !hideColumns.includes(col[0].value) ||
          !hideColumns.includes(col[0].value_label)
      );
    }

    if (this.model.minify) {
      const hideHeaders = [17, 18, 19, 20, 21, 22];
      this.headers = this.headers.filter(
        (header) => !hideHeaders.includes(header.id)
      );

      const hideColumns = [
        "last_activity",
        "email_opened",
        "email_clicks",
        "email_replies",
        "meeting",
        "last_meeting",
        //"ordername",
        "first_contact",
        //"last_email_sent",
      ];
      this.cols = this.cols.filter(
        (col) =>
          !hideColumns.includes(col[0].value) ||
          !hideColumns.includes(col[0].value_label)
      );
    }
    /*
    const unexistingHeaders = [
      'email_clicks',
      'email_opened',
      'email_replies',
      'first_contact',
      'last_activity',
      'last_email_sent',
      'last_meeting',
      'meeting',
    ]
    this.cols = this.cols.filter((col) =>!unexistingHeaders.includes(col[0].value));
    */

    // Si hay una inconsistencia entre las columnas y los headers, dejamos solo los que estan en ambos
    const hs = this.headers.map(e=>e.value);
    const cs = this.cols.map(e=>e[0].value);
    this.cols = this.cols.filter((col) => hs.includes(col[0].value));
    this.headers = this.headers.filter((h) => cs.includes(h.value));
  },
  watch: {
    total: function (newVal, oldVal) {
      // watch it
      this.total = newVal;
    },
  },
  methods: {
    hasPermissions(perm) {
      return this.$store.getters["authentication/hasPermissions"](perm);
    },
    showAll() {
      if (this.lockEmails()) {
        this.$router.push("/upgrade");
        return;
      }
      this.minify = false;
      this.model.minify = false;
      this.$emit("reload");
    },
    lockEmails() {
      return (
        !this.permissionFront() &&
        !["4", "5"].includes(this.currentUser.plan_id)
      );
    },
    refreshList() {
      this.model.refreshlist = true;
      this.$swal({
        type: "success",
        title: this.$t("lang.campaigns_dashboard.campaignecreated"),
        text: this.$t("lang.campaigns_dashboard.addcontactsnow"),
        showCancelButton: false,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33a2c",
        confirmButtonText: this.$t("lang.button.ok"),
      }).then((result) => {
        this.campaignListKey++;
      });
    },
    permissionFront() {
      return (
        (this.currentUser.team_role_id == undefined ||
          this.currentUser.team_role_id != 3) &&
        this.currentUser.role_id != 4
      );
    },
    selectPerCompany() {
      this.model.maxpercompany = this.maxpercompany;
    },
    openModal() {
      this.$modal.show("downloadmodal");
    },
    closeModal() {
      this.$modal.hide("downloadmodal");
      this.token = false;
    },
    getTotalByUser() {
      if (
        this.list.contacts.list !== undefined &&
        this.list.contacts.list.length > 100 &&
        this.currentUser.role_id == "2" &&
        this.currentUser.subscription_status_id == 0
      ) {
        return 100;
      }
      if (this.total == false) return 0;

      return this.total;
    },
    trialPeriod() {
      if (this.toastNotificationData.dontChargePayments == 1) {
        return false;
      }

      if (
        this.currentUser.role_id == "2" &&
        this.currentUser.subscription_status_id == 0 &&
        this.toastNotificationData.trialPeriodData.trial_period_ended == 0
      ) {
        return true;
      }
    },

    downloadConfirmation() {
      if (this.lockEmails()) {
        this.$router.push("/upgrade");
        return;
      }

      if (this.model.imported) {
        this.downloadDataCSV();
        return;
      }

      let newExportData = true;  // true  para el nuevo proceso
      if (!newExportData) {
        this.$swal({
          type: "warning",
          title: this.$t("lang.mycontacts.exportwhytitle"),
          text: this.$t("lang.mycontacts.exportwhy"),
          showCancelButton: true,
          confirmButtonColor: "#3085d6",
          cancelButtonColor: "#d33a2c",
          confirmButtonText: this.$t("lang.button.yes"),
        }).then((result) => {
          if (result.value) {
            this.downloadDataCSV();
          }
        });
      } else {

        this.$swal({
          type: "warning",
          title: this.$t("lang.mycontacts.shippingNoticeToEmail"),
          text: this.$t("lang.mycontacts.exportwhy"),
          showCancelButton: true,
          confirmButtonColor: "#3085d6",
          cancelButtonColor: "#d33a2c",
          confirmButtonText: this.$t("lang.button.yes"),
        }).then((result) => {
          if (result.value) {
            this.model.selectedIds = this.list.selectedIds;
            this.model.selectAll = this.list.allselected;
            const response = businessContactsService.exportData(this.model, true);
          }
        });
      }
    },

    async downloadDataCSV() {
      if (this.token) {
        this.downloading = false;
        this.openModal();
        return;
      }

      this.downloading = true;
      let datosExportar = [];
      this.model.selectedIds = this.list.selectedIds;
      this.model.selectAll = this.list.allselected;
      const response = await businessContactsService
        .exportData(this.model, true)
        .then((result) => {
          if (result.length == 0) {
            this.$swal({
              type: "warning",
              title: this.$t("lang.mycontacts.nocontactunlock"),
              showCancelButton: false,
              confirmButtonColor: "#d33a2c",
              confirmButtonText: this.$t("lang.button.ok"),
            }).then((result) => {});
            this.downloading = false;
            return false;
          } else {
            this.token = result.token;
            this.downloading = false;
            this.openModal();
          }
        });
    },

    getRowValues(indexColumn, indexBusinessContact) {
      let custom_val =
        this.list.contacts.list[indexBusinessContact].custom_values;
      let custom_cols =
        this.list.contacts.list[indexBusinessContact].custom_columns;

      if (custom_val !== null) {
        custom_val = custom_val.split(",");
        custom_cols = custom_cols.split(",");
        for (let i = 0; i < custom_cols.length; i++) {
          if (custom_cols[i] == indexColumn) return custom_val[i];
        }
      }
      return " ";
    },
    getColor() {
      if (this.model.imported) {
        return "primary";
      }

      if (this.model.status !== undefined && this.model.status.notbuy) {
        return "primary";
      }
      if (this.model.status !== undefined && this.model.status.buy) {
        return "primary";
      }
      return "primary";
    },
    deleteImport() {
      this.deleting = true;
      this.loading = true;
      this.$swal({
        type: "warning",
        title: this.$t("lang.label.areyousure"),
        text: "",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33a2c",
        confirmButtonText: this.$t("lang.button.yes"),
      }).then((result) => {
        if (result.value) {
          this.model.selectedIds = this.list.selectedIds;
          this.model.excludedIds = this.list.excludedIds;
          this.model.selectAll = this.list.allselected;
          businessContactsService.deleteImport(this.model).then((result) => {
            this.deleting = false;
            this.loading = false;
            this.$emit("reload");
          });
        } else {
          this.deleting = false;
          this.loading = false;
        }
      });
    },
    isActive(id) {
      return (
        this.list.selectedIds.indexOf(id) > -1 &&
        this.list.excludedIds.indexOf(id) == -1
      );
    },
    isAllActive() {
      if (this.list.allselected == true || this.list.allpageselected == true) {
        return "checked";
      }
    },
    activeAll() {
      this.list.contacts.list.forEach((element) => {
        if (this.list.selectedIds.indexOf(element.id) == -1) {
          this.list.selectedIds.push(element.id);
        }
      });
    },
    totalSelectAll() {
      return this.total - this.list.excludedIds.length;
    },
    dactivateSelected() {
      this.$swal({
        type: "warning",
        title: this.$t("lang.label.areyousure"),
        text: this.$t("lang.search.removefromallcampaigns"),
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33a2c",
        confirmButtonText: this.$t("lang.button.yes"),
        cancelButtonText: this.$t("lang.button.cancel"),
      }).then((result) => {
        if (result.value) {
          this.model.selectedIds = this.list.selectedIds;
          this.model.excludedIds = this.list.excludedIds;
          this.model.selectAll = this.list.allselected;

          businessContactsService
            .deactivateSelected(this.model)
            .then((response) => {
              this.$swal({
                type: "success",
                title: this.$t("lang.label.great"),
                showConfirmButton: false,
                timer: 1500,
              });
              this.list.selectedIds = [];
              this.list.excludedIds = [];
              this.list.allselected = false;
              this.$emit("reload");
            });
        } else {
        }
      });
    },
    deleteContacts() {
      this.$swal({
        type: "warning",
        title: this.$t("lang.label.areyousure"),
        text: this.$t("lang.button.deletecontact"),
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33a2c",
        confirmButtonText: this.$t("lang.button.yes"),
        cancelButtonText: this.$t("lang.button.cancel"),
      }).then((result) => {
        if (result.value) {
          this.model.selectedIds = this.list.selectedIds;
          businessContactsService
            .deleteContacts(this.model.selectedIds)
            .then((response) => {
              this.$swal({
                type: "success",
                title: this.$t("lang.label.great"),
                showConfirmButton: false,
                timer: 1500,
              });
              this.list.selectedIds = [];
              this.list.excludedIds = [];
              this.list.allselected = false;
              this.$emit("reload");
            });
        } else {
        }
      });
    },
    deleteSelected(item) {
      this.$swal({
        type: "warning",
        title: this.$t("lang.label.areyousure"),
        text: this.$t("lang.label.removecontactsfromcampaign"),
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33a2c",
        confirmButtonText: this.$t("lang.button.yes"),
        cancelButtonText: this.$t("lang.button.cancel"),
      }).then((result) => {
        if (result.value) {
          this.model.selectedIds = this.list.selectedIds;
          this.model.excludedIds = this.list.excludedIds;
          this.model.selectAll = this.list.allselected;
          if (item != undefined) {
            this.model.deleteFromCampaign = item.id;
          }
          businessContactsService
            .deleteSelected(this.model)
            .then((response) => {
              this.$swal({
                type: "success",
                title: this.$t("lang.label.great"),
                showConfirmButton: false,
                timer: 1500,
              });
              this.list.selectedIds = [];
              this.list.excludedIds = [];
              this.list.allselected = false;
              this.$emit("reload");
            });
        } else {
        }
      });
    },
    saveSelected() {
      this.$swal({
        type: "warning",
        title: this.$t("lang.label.areyousure"),
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33a2c",
        confirmButtonText: this.$t("lang.button.yes"),
      }).then((result) => {
        if (result.value) {
          this.$swal({
            type: "success",
            title: this.$t("lang.search.waitplease"),

            showConfirmButton: false,
            allowOutsideClick: false,
            timer: 150000,
          });

          this.model.selectedIds = this.list.selectedIds;
          this.model.excludedIds = this.list.excludedIds;
          this.model.selectAll = this.list.allselected;
          businessContactsService.saveSelected(this.model).then((response) => {
            if (response == "limitmax") {
              this.$swal({
                type: "warning",
                text: this.$t("lang.planfeatures.limitcontact"),
                showCancelButton: true,
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                confirmButtonText: this.$t("lang.button.upgrade"),
                cancelButtonText: this.$t("lang.button.ok"),
              }).then((result) => {
                if (result.value == true) {
                  this.$router.push("/upgrade");
                }
              });
            } else {
              this.$swal({
                type: "success",
                title: this.$t("lang.label.great"),
                showConfirmButton: false,
                timer: 1500,
              });
            }
            this.tablekey++;
          });
        } else {
        }
      });
    },

    sendToCrm(user_id) {
      if (this.lockEmails()) {
        this.$router.push("/upgrade");
        return;
      }

      this.sending = true;
      this.model.selectedIds = this.list.selectedIds;
      this.model.selectAll = this.list.allselected;
      if (user_id != undefined) {
        this.model.crmUserId = user_id;
      }

      billingsService.getPendingPayments().then((response) => {
        if (response) {
          this.sending = false;
          this.$swal({
            type: "error",
            title: this.$t("lang.label.error"),
            text: this.$t("lang.label.youhavependingpayments"),
            showConfirmButton: true,
          });
          return;
        } else {
          console.log("model...", this.model);
          businessContactsService.sendToCrm(this.model).then((response) => {
            this.$swal({
              type: "success",
              title: this.$t("lang.label.great"),
              html:
                this.$t("lang.search.contactssent") +
                ": <b>" +
                response.list +
                "</b>",
              showConfirmButton: false,
              timer: 2500,
            });
            this.sending = false;
          });
        }
      });
    },

    getTitleAlertCampaignList() {
      if (this.totalSelectAll() > 25000 && this.currentUser.role_id > 1) {
        return this.$t("lang.search.25mille", { max: "25.000" });
      } else if (this.totalSelectAll() > 300000 && currentUser.role_id == 1) {
        return this.$t("lang.search.25mille", { max: "300.000" });
      }
      return "";
    },
    newCampaign() {
      this.newcampaign = true;
    },
    addSelected(item) {
      let id = item.id;
      let name = item.name;
      this.$swal({
        type: "warning",
        title: this.$t("lang.label.areyousure"),
        html:
          this.$t("lang.campaign_parameters.addcontacttocampaign") +
          " " +
          name +
          " <br> <small><strong>" +
          this.getTitleAlertCampaignList() +
          "</strong></small>",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33a2c",
        confirmButtonText: this.$t("lang.button.yes"),
      }).then((result) => {
        if (result.value) {
          this.$swal({
            type: "success",
            title: this.$t("lang.search.waitplease"),
            text: this.$t("lang.search.weareadding"),
            showConfirmButton: false,
            allowOutsideClick: false,
            timer: 150000,
          });

          this.model.selectedIds = this.list.selectedIds;
          this.model.excludedIds = this.list.excludedIds;
          this.model.selectAll = this.list.allselected;
          this.model.selectedCampaign = id;
          businessContactsService
            .insertIntoCampaign(this.model)
            .then((response) => {
              if (response == "limitmax") {
                this.$swal({
                  type: "warning",
                  text: this.$t("lang.planfeatures.limitcontact"),
                  showCancelButton: true,
                  showCancelButton: true,
                  confirmButtonColor: "#3085d6",
                  confirmButtonText: this.$t("lang.button.upgrade"),
                  cancelButtonText: this.$t("lang.button.ok"),
                }).then((result) => {
                  if (result.value == true) {
                    this.$router.push("/upgrade");
                  }
                });
              } else {
                this.$swal({
                  type: "success",
                  title: this.$t("lang.label.great"),
                  showConfirmButton: false,
                  timer: 1500,
                });
              }
            });
        } else {
        }
      });
    },
    toggleItem() {
      this.$forceUpdate();
    },
    getText(type) {
      if (type == 7) {
        return "Le système n'a pas encore lié la personne qui utilise cet e-mail à un contact précis. Cet e-mail est néanmoins utilisé par un membre de l'équipe de direction.";
      }
      if (type == 5) {
        return "info@...,contact@...,support@...,etc...";
      }
      if (type == 12) {
        return "buyed";
      }
      return false;
    },
    mouseover(key, bo) {
      this.ai[key] = bo;
      this.$forceUpdate();
    },
    changePage() {
      this.$emit("changePage");
      this.paginationkey++;
    },

    getSalaries(salaries) {
      if (salaries > 200) {
        return "+200";
      }
      if (salaries <= 200 && salaries > 10) {
        return "10-200";
      }
      return "1-10";
    },
    getViewBusiness(bussines_id){
      console.log(bussines_id)
      console.log("viewDash")
      let url = "/businesscontact/" + bussines_id;
      window.open(url, "_blank")
    },

    getCrmSettings() {
      crmService
        .getConfig()
        .then((result) => {
          if (result) {
            this.crmConfig = result;
          }
        })
        .catch((error) => {
          this.crmConfig = {};
        });
    },
    openOrder(order_id) {
      let url = "/orders/" + order_id;
      window.open(url, "_blank");
    },
  },
};
</script>
<style>
.blink {
  font-size: 12px;
  font-weight: 700;
  animation: blink-animation 1s steps(5, start) infinite;
  -webkit-animation: blink-animation 1s steps(5, start) infinite;
}
@keyframes blink-animation {
  to {
    visibility: hidden;
  }
}
@-webkit-keyframes blink-animation {
  to {
    visibility: hidden;
  }
}
.loadingres {
  width: 17px !important;
  height: 17px !important;
}
.btn-loading {
  position: relative;
}
.btn-loading:after {
  position: absolute;
  width: 100%;
  background: blue;
  display: block;
  content: " ";
  height: 100%;
  top: 0;
  left: 0;
  background: linear-gradient(
    110deg,
    rgba(236, 236, 236, 0.3) 8%,
    rgba(245, 245, 245, 0.5) 18%,
    rgba(236, 236, 236, 0.3) 33%
  );
  border-radius: 5px;
  background-size: 200% 100%;
  animation: 1.8s shine linear infinite;
}

@keyframes shine {
  to {
    background-position-x: -200%;
  }
}
.circle {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  font-size: 10px;
}
</style>
