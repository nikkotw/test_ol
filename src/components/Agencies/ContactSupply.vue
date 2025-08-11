<template>
  <section>
    <LoadingSpinner v-if="loading" />

    <!-- Table Contact  -->
    <div class="mx-0 px-0 table-responsive">
      <Table v-if="orders.length > 0" class="mx-2" :headers="headers" :cols="cols" :data="orders" :checkbox="false"
        :notselect="true" :model="model" @openTarget="openTarget" @openClient="openClient"></Table>


      <Modal name="target" :close="true">
        <div class="row">
          <div class="col-12">
            <TargetCampaigns v-if="target_id" :target_id="target_id" :selected="selected" countselected="countselected">
            </TargetCampaigns>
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

export default ({

  components: {
    Table,
    TargetCampaigns,
    LoadingSpinner
  },

  data() {
    return {
      tabs: {
        // ids from task_history, check use unique values (EmailSyncList.vue and Performances.vue)
        1: {
          id: 1,
          name: "Critical Supply",
          total: null,
        },
        2: {
          id: 2,
          name: "Low Supply",
          total: null,
        },
      },
      contactSupplyStatus: 1,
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
          class: "overflowhide",
          id: 1,
        },
        {
          label: this.$t("lang.column.duplicate_reason"),
          class: "overflowhide",
          id: 1,
        },
        {
          label: this.$t("lang.token.order_name"),
          class: "overflowhide",
          id: 1,
        },
        // {
        //   label: 'Re-imp 24h',
        //   class: "overflowhide",
        //   id: 1,
        //   tooltip: "Lorsqu'une personne modifie un filtre cible, les contacts importés jusqu'à ce point doivent être supprimés car on ne sait plus s'ils répondent aux conditions des filtres précédents. Cela entraîne la relance du processus de recherche des contacts. Le problème avec cela est que si les filtres sont similaires et que la cible avait déjà importé, par exemple, 90 % des contacts, alors lorsqu'elle démarre la recherche à partir de zéro, elle passera beaucoup de temps à rechercher des contacts qu'elle possède déjà et qui ils ont même déjà pris contact. Cela rendra tous les processus de recherche de contacts et de consommation de clés API Apollo beaucoup moins efficaces car ils passeront beaucoup de temps à trouver des contacts qui ont déjà été contactés dans cette cible."
        // },
        {
          label: 'Contct / Imprt',
          class: "overflowhide",
          id: 1,
        },
        {
          label: "3D AVG First Contact",
          class: "overflowhide",
        },
        {
          label: "Tomorrow emails",
          class: "overflowhide",
        },
        {
          label: this.$t("lang.column.client"),
          class: "overflowhide",
        },
        {
          label: this.$t("lang.column.owner"),
          class: "overflowhide",
        },
      ],
      cols: [
        [
          {
            value: "task_open_hours",
            type: "time"
          },
        ],
        [
          {
            value: "duplicate_reason",
            type: "html",
            class: "small"
          },
        ],
        [
          {
            value_label: "target_name",
            value_emit: "id",
            class: "text-primary",
            type: "emit",
            emit: "openTarget",
            badges: [
              {
                badge_if: "target_status_id",
                badge_value: "4",
                badge_class: "badge badge-success text-white",
                badge_label: "Running"
              },
              {
                badge_if: "user_error",
                badge_value: "1",
                badge_class: "badge badge-danger text-white",
                badge_label: "User error"
              }
            ],
          },
        ],
        // [
        //   {
        //     value: "already_import_24h",
        //     format: "percentage"
        //   },
        // ],
        [
          {
            value: "percentage_used"
          },
        ],

        [
          {
            value: "avg_sent_3day_prc",
            badges: [
              {
                badge_if: "goingup",
                badge_value: true,
                badge_class: "badge badge-success text-white",
                badge_label: "UP"
              },
              {
                badge_if: "goingup",
                badge_value: false,
                badge_class: "badge badge-danger text-white",
                badge_label: "DOWN"
              }
            ],
          },
        ],
        [
          {
            value: "tomorrow_emails_prc",
            badges: [
              {
                badge_if: "tomorrow_goingup",
                badge_value: true,
                badge_class: "badge badge-success text-white",
                badge_label: "UP"
              },
              {
                badge_if: "tomorrow_goingup",
                badge_value: false,
                badge_class: "badge badge-danger text-white",
                badge_label: "DOWN"
              }
            ],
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
            value: "responsable",
          },
        ],
      ]
    }
  },

  mounted() {
    this.init()
  },

  props: {
    oliver_sale_id: {
      type: String,
      required: '0',
    }
  },

  watch: {
    oliver_sale_id(newVal, oldVal) {
      if (newVal != oldVal) {
        this.init()
      }
    }
  },
  methods: {

    init() {
      if (typeof this.$route.params.item !== "undefined" && typeof this.$route.params.status !== "undefined") {
        this.contactSupplyStatus = this.$route.params.status
      }
      this.loading = true
      targetsService.getTargetContactSupply(14, 0, this.oliver_sale_id, this.contactSupplyStatus)
        .then((result) => {
          const aux = result

          const updatedOrders = aux.map(order => ({
            ...order, // Mantenemos todos los campos originales
            goingup: order.avg_sent_3day > 0 && parseFloat(order.avg_sent_3day) >= parseFloat(order.avg_sent_2day), // Agregamos el campo `goingup`
            avg_sent_3day_prc: order.new_emails_target == null || order.new_emails_target == 0 ? "0%" : parseFloat(order.avg_sent_3day / order.new_emails_target * 100).toFixed(2) + "%",
            tomorrow_goingup: order.tomorrow_emails > 0 && parseFloat(order.tomorrow_emails) > parseFloat(order.avg_sent_3day), // Agregamos el campo `goingup`
            tomorrow_emails_prc: order.new_emails_target_tm == null || order.new_emails_target_tm == 0 ? "0%" : parseFloat(order.tomorrow_emails / order.new_emails_target_tm * 100).toFixed(2) + "%",
          }));

          updatedOrders.forEach((order) => {
            order.avg_sent_3day_prc = order.avg_sent_3day + " / " + order.new_emails_target + " (" + order.avg_sent_3day_prc + ") "
            order.tomorrow_emails_prc = order.tomorrow_emails + " / " + order.new_emails_target_tm + " (" + order.tomorrow_emails_prc + ") "
            order.duplicate_reason = order.duplicate_reason + "<div class='small'>craeted: " + order.created + "</div><div class='small'>launched: " + order.launch_date + "</div>"
            order.percentage_used = order.percentage_used + "% / " + order.percentage_imported + "%"
          });

          this.orders = updatedOrders;
          this.loading = false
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
      this.target_id = target_id
      this.$modal.show('target');
    },
    openClient(client_id) {
      let url = "/clients/" + client_id;
      window.open(url, "_blank");
    },
  }

})
</script>
