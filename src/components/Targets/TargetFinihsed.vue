<template>
  <section>
    <LoadingSpinner v-if="loading" />

    <!-- Table Contact  -->
    <div class="mx-0 px-0 table-responsive">
      <Table
        v-if="orders.length > 0"
        class="mx-0"
        :headers="headers"
        :cols="cols"
        :data="orders"
        :checkbox="false"
        :notselect="true"
        :model="model"
        @openTarget="openTarget"
        @openClient="openClient"
      ></Table>

      <Modal name="target" :close="true">
        <div class="row">
          <div class="col-12">
            <TargetCampaigns
              v-if="target_id"
              :target_id="target_id"
              :selected="selected"
              countselected="countselected"
            ></TargetCampaigns>
          </div>
        </div>
      </Modal>
    </div>
  </section>
</template>
<script>
import { targetsService } from "@/_services";
import Table from "@/components/Common/Table.vue";
import TargetCampaigns from "@/components/Campaigns/TargetCampaigns.vue";
import LoadingSpinner from "@/components/LoadingSpinner.vue";

export default {
  components: {
    Table,
    TargetCampaigns,
    LoadingSpinner,
  },

  data() {
    return {
      loading: true,
      target_id: false,
      model: {
        imported: false,
        refreshlist: false,
        selectfirst: false,
        cantPerPage: 25,
        currentPage: 1,
      },
      orders: [],
      headers: [
        {
          label: "Time",
          percentage: "3.5%",
          class: "overflowhide",
          permission: "adminClients",
          id: 11,
        },
        {
          label: this.$t("lang.label.creationdate"),
          class: "overflowhide",
          id: 1,
        },
        {
          label: this.$t("lang.token.order_name"),
           percentage: "15%",
          class: "overflowhide",
          id: 1,
        },
        {
          label: this.$t("lang.column.duplicate_reason"),
          class: "overflowhide",
        },
        {
          label: this.$t("lang.column.status"),
          class: "overflowhide",
        },

        {
          label: this.$t("lang.column.launch_date"),
          class: "overflowhide",
        },
        {
          label: this.$t("lang.column.prospecting_days"),
          percentage: "12.5%",
          class: "overflowhide",
          permission: "AgencyBilling",
        },
        {
          label: this.$t("lang.column.client"),
         
          percentage: "15%",
        },
        {
          label: "3D AVG First Contact",
          class: "overflowhide",
        },
        {
          label: this.$t("lang.label.prospectingemails"),
          percentage: "20.5%",
          class: "",
          id: 6,
          permission: "adminClients",
        },
            {
          label: this.$t("lang.label.statistics"),
          class: "overflowhide",
          permission: "adminClients",
        },
            {
          label: 'Profitability',
          percentage: "12.5%",
          class: "text-danger",
          permission: "adminClients",
          id: 11,
        },
        {
          label: 'Cashable Margin',
          percentage: "12.5%",
          class: "overflowhide",
          permission: "adminClients",
          id: 11,
        },
        {
          label: 'Operating Margin',
          percentage: "12.5%",
          class: "overflowhide",
          permission: "adminClients",
          id: 11,
        },
        {
          label: 'Global Margin',
          percentage: "12.5%",
          class: "overflowhide",
          permission: "adminClients",
          id: 11,
        },
      ],
      cols: [
        [
          {
            value: "task_open_hours",
            type: "time",
          },
        ],
        [
          {
            value: "created",
          },
        ],
        [
          {
            value_label: "target_name",
            value_emit: "target_id",
            class: "text-primary",
            type: "emit",
            emit: "openTarget",
          },
        ],
        [
          {
            value: "duplicate_reason",
          },
        ],
        [
          {
            value_label: "target_status_id",
            class: "text-success",
            badges: [
              {
                badge_if: "target_status_id",
                badge_value: "4",
                badge_class: "badge badge-success text-white",
                badge_label: "Running",
              },
              {
                badge_if: "user_error",
                badge_value: "1",
                badge_class: "badge badge-danger text-white",
                badge_label: "User error",
              },
            ],
          },
        ],
        [
          {
            value: "launch_date",
          },
        ],
            [
          {
            value: "preparation_days",
          },
        ],
        [
          {
            value_label: "client",
            value_emit: "client_id",
            class: "text-primary",
            type: "emit",
            emit: "openClient",
          },
        ],
        [
          {
            value: "avg_sent_3day",
          },
        ],
        [
          {
            value: "prospectors_active",
          },
        ],
           [
          {
            value: "id",
            type: "statsBadge",
          },
        ],
           [
          {
            value: "profitability",
          },
        ],
           [
          {
            value: "cashable_margin",
          },
        ],
           [
          {
            value: "operating_margin",
          },
        ],
           [
          {
            value: "global_margin",
          },
        ],
        
      ],
    };
  },

  mounted() {
    this.init();
  },
  props: {
    oliver_sale_id: {
      type: String,
      required: "0",
    },
  },

  watch: {
    oliver_sale_id(newVal, oldVal) {
      if (newVal != oldVal) {
        this.init();
      }
    },
  },
  methods: {
    init() {
      this.loading = true;
      targetsService
        .getFinishedTarget(null, 25, this.oliver_sale_id)
        .then((result) => {
          this.orders = result;
          this.loading = false;
        });
    },
    taskOpenHoursClass(task_open_hours) {
      if (task_open_hours < 24) {
        return "badge-warning";
      } else if (task_open_hours < 12) {
        return "badge-warning";
      }
      return "badge-danger";
    },
    openTarget(target_id) {
      //this.$modal.show("target");
      let url = "/orders/" + target_id;
      window.open(url, "_blank");
    },
    openClient(client_id) {
      let url = "/clients/" + client_id;
      window.open(url, "_blank");
    },
  },
};
</script>
