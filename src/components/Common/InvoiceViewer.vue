<template>
  <section class="invoice">
    <LoadingSpinner v-if="loading" />
    <div class="table-responsive px-4" v-else>
      <h6>{{ $t("lang.label.billingsummary") }}</h6>
      <div class="float-right">
        <button class="btn btn-primary" @click="download()">Download xls</button>

      </div>
      <label v-if="Object.entries(opportunities).length == 0">{{
        $t("lang.label.nothingplannedatthemoment")
      }}</label>
      <table clsas="table table-hover card-style min-width-table card-style" width="100%">
        <template v-for="(listYear, year) in opportunities">
          <tr :key="year" v-if="$options.lastYear == undefined || $options.lastYear != year">
            <td colspan="6">
              {{ year }}
            </td>
          </tr>
          <template v-for="(listMonth, month) in listYear">
            <template class="pb-2">
              <tr :key="month" class="accordion" id="accordionlocation" v-if="
                $options.lastMonth == undefined || $options.lastMonth != month
              ">
                <td :colspan="totalColumns">
                  <div class="p-2 mt-3 bg-light w-100 align-left" type="button" data-toggle="collapse"
                    :data-target="'#collapseLocation' + year + month" aria-expanded="false"
                    :aria-controls="'collapseLocation' + year + month">
                    <span> {{ getLabelMonth(month) }} </span>

                    <span class="badge badge-warning ml-2" v-if="
                      absent[year] !== undefined &&
                      absent[year][month] !== undefined
                    ">{{ $t("lang.refuse.absentlabel") }}
                      {{ absent[year][month].total }}</span>

                    <span v-if="
                      refused[year] !== undefined &&
                      refused[year][month] !== undefined
                    " class="badge badge-danger ml-2">{{ $t("lang.refuse.refused") }}
                      {{ refused[year][month].total }}</span>

                    <span v-if="
                      active[year] !== undefined &&
                      active[year][month] !== undefined
                    " class="badge badge-success text-white ml-2">{{ $t("lang.refuse.valid") }}
                      {{ active[year][month].total }}</span>

                    <strong v-if="hasPermissions('manageBilling')" class="float-right">Total: {{ getTotal(year, month)
                    }} € TTC</strong>
                  </div>
                  <div class="dropdown-divider"></div>
                </td>
              </tr>

              <tbody wdth="100%" :key="year + month" :id="'collapseLocation' + year + month" class="collapse"
                :aria-labelledby="'collapseLocation' + year + month" data-parent="#accordionlocation">
                <tr>
                  <th class="small"><b>{{ $t("lang.label.status") }}</b></th>
                  <th class="small"><b>{{ $t("lang.column.owner") }}</b></th>
                  <th class="small"><b>{{ $t("lang.label.meeting") }} / {{ $t("lang.label.companyname") }}</b></th>
                  <th class="small"><b>{{ $t("lang.appointments.meetingdate") }}</b></th>
                  <th class="small"><b>{{ $t("lang.appointments.billingdate") }}</b></th>
                  <th class="small" v-if="hasPermissions('adminAgency') || hasPermissions('billing')"><b>{{
                    $t("lang.label.order") }}</b></th>
                  <th class="small text-right" v-if="hasPermissions('manageBilling') && vat > 1"><b>{{
                    $t("lang.appointments.meetingprice") }} (€ H.T)</b></th>
                  <th class="small text-right" v-if="hasPermissions('manageBilling')"><b>{{
                    $t("lang.appointments.meetingprice") }}</b></th>
                </tr>
                <tr v-for="(opp, index) in listMonth" :key="year + month + index">
                  <td>
                    <span :class="getClass(opp)" class="mr-3">{{
                      getText(opp)
                    }}</span>
                  </td>
                  <td>
                    <span class="badge badge-primary mr-3">
                      {{ opp.owner_name }}</span>
                  </td>
                  <td>
                    <a v-if="true" class="text-primary" target="_blank" :href="'/opportunities/' + opp.link_id">{{
                      opp.business_name }}
                    </a>
                    <span v-else>
                      {{ opp.business_name }}
                    </span>
                  </td>
                  <td>
                    <small>{{
                      opp.real_event_date != null
                        ? opp.real_event_date
                        : opp.event_date
                    }}</small>
                  </td>
                  <td>
                    <small v-if="opp.real_event_date">({{ opp.event_date }})</small>
                  </td>
                  <td v-if="hasPermissions('adminAgency') || hasPermissions('billing')">
                    <small v-if="opp.target_id">
                      <a class="text-primary" target="_blank" :href="'/orders/' + opp.target_id">{{ opp.target_name }}
                      </a>
                    </small>
                  </td>
                  <td class="text-right" v-if="hasPermissions('manageBilling') && vat > 1">
                    <strong class="mr-3">{{ getPrice(opp) }} € H.T</strong>
                  </td>
                  <td class="text-right" v-if="hasPermissions('manageBilling')">
                    <strong>{{ getPriceIva(opp) }} € TTC</strong>
                  </td>
                </tr>
                <!-- <tr
                    v-if="
                      totalexported[year] != undefined &&
                      totalexported[year][month] != undefined &&
                      totalexported[year][month].total > 0
                    "
                    :key="month + year + index"
                  >
                    <td><span class="text-primary icon-download"></span></td>
                    <td>{{ $t("lang.integrations.senttocrm") }}:</td>
                    <td>
                      <small class="ml-3">{{
                        totalexported[year][month].total
                      }}</small>
                    </td>
                    <td width="40px"></td>
                    <td class="text-right">
                      <strong class="mr-3"
                        >{{
                          getPriceContacts(totalexported[year][month].total)
                        }}
                        € H.T</strong
                      >
                    </td>
                    <td class="text-right">
                      <strong
                        >{{
                          getPriceContactsIva(totalexported[year][month].total)
                        }}
                        € TTC</strong
                      >
                    </td>
                  </tr> -->
              </tbody>
            </template>
            <template :set="($options.lastMonth = month)"></template>
          </template>
          <template :set="($options.lastYear = year)"></template>
        </template>
      </table>
    </div>
  </section>
</template>
<script>
import { billingsService, clientsService, crmService } from "@/_services";
import { mapState, mapActions } from "vuex";
import LoadingSpinner from "@/components/LoadingSpinner.vue";

export default {
  data() {
    return {
      totalList: [],
      loading: true,
      opportunities: {},
      total: {},
      active: {},
      refused: {},
      totalexported: {},
      absent: {},
      totalexp: 0,
      billingProfile: {}
    };
  },
  props: {
    userId: {
      type: String,
      default: null,
    },
    targetId: {
      type: String,
      default: '0'
    }
  },
  components: {
    LoadingSpinner,
  },
  lastYear: undefined,
  lastMonth: undefined,
  created() {
    // crmService.getContactSent().then((result) => {
    //   result.forEach((item) => {
    //     if (this.totalexported[item.event_year] == undefined) {
    //       this.totalexported[item.event_year] = {};
    //     }
    //     if (
    //       this.totalexported[item.event_year][item.event_month] == undefined
    //     ) {
    //       this.totalexported[item.event_year][item.event_month] = {
    //         total: item.quantity,
    //       };
    //     } else {
    //       let total =
    //         this.totalexported[item.event_year][item.event_month] +
    //         item.quantity;
    //       this.totalexported[item.event_year][item.event_month] = {
    //         total: total,
    //       };
    //     }
    //   });
    // });

    this.getBillingProfile();
    this.getData();
  },

  computed: {
    user() {
      return this.$store.state.authentication.user;
    },
    vat() {
      return this.billingProfile.country_id == 73 ? 1.2 : 1;
    },
    totalColumns() {
      if (this.hasPermissions('manageBilling') && this.vat > 1) {
        return 8;
      }
      return 7;
    }

  },

  methods: {
    hasPermissions(perm) {
      return this.$store.getters["authentication/hasPermissions"](perm);
    },
    hasData(year, month) {
      return (
        (this.refused !== undefined &&
          this.refused[year] !== undefined &&
          this.refused[year][month] !== undefined) ||
        (this.active !== undefined &&
          this.active[year] !== undefined &&
          this.active[year][month] !== undefined) ||
        (this.absent !== undefined &&
          this.absent[year] !== undefined &&
          this.absent[year][month] !== undefined) ||
        (this.totalexported !== undefined &&
          this.totalexported[year] !== undefined &&
          this.totalexported[year][month] !== undefined)
      );
    },
    getBillingProfile() {
      billingsService.getBillingProfile(this.userId).then((result) => {
        if (result) {
          this.billingProfile = result;
        } else {
          this.billingProfile = {
            name: "",
            legal_representative: "",
            address: "",
            country_id: 73,
            contact_name: "",
            contact_email: "",
          };
          this.loading = false;
        }
      });
    },
    getData() {
      this.loading = true;
      billingsService
        .getDashboard(this.userId, this.targetId)
        .then((result) => {
          if (this.targetId != '0') {
            result.list = result.list.filter(el => el.target_id == this.targetId);
          }
          this.totalList = result.list;
          result.list.forEach((item) => {
            if (this.opportunities[item.event_year] == undefined) {
              this.opportunities[item.event_year] = {};
            }
            if (
              this.opportunities[item.event_year][item.event_month] == undefined
            ) {
              this.opportunities[item.event_year][item.event_month] = [];
            }
            this.opportunities[item.event_year][item.event_month].push(item);

            if (item.link_status_reason_id == 35) {
              if (this.absent[item.event_year] == undefined) {
                this.absent[item.event_year] = {};
              }
              if (this.absent[item.event_year][item.event_month] == undefined) {
                this.absent[item.event_year][item.event_month] = { total: 0 };
              }
              this.absent[item.event_year][item.event_month].total++;
            } else if (item.link_status_reason_id == 34) {
              if (this.refused[item.event_year] == undefined) {
                this.refused[item.event_year] = {};
              }
              if (this.refused[item.event_year][item.event_month] == undefined) {
                this.refused[item.event_year][item.event_month] = { total: 0 };
              }
              this.refused[item.event_year][item.event_month].total++;
            } else {
              if (this.active[item.event_year] == undefined) {
                this.active[item.event_year] = {};
              }
              if (this.active[item.event_year][item.event_month] == undefined) {
                this.active[item.event_year][item.event_month] = {
                  total: 0,
                  totalAmount: 0,
                };
              }

              this.active[item.event_year][item.event_month].total++;
              this.active[item.event_year][item.event_month].totalAmount =
                this.active[item.event_year][item.event_month].totalAmount +
                parseFloat(item.amount);
            }
          });
        })
        .then((result) => {
          this.loading = false;
          this.$forceUpdate();
        });
    },
    getTotal(year, month) {
      let total = 0;
      if (
        this.active[year] !== undefined &&
        this.active[year][month] !== undefined
      ) {
        total = this.active[year][month].totalAmount;
      }
      let totalexp = 0;
      // if (
      //   this.totalexported[year] !== undefined &&
      //   this.totalexported[year][month] !== undefined
      // ) {
      //   totalexp = totalexp + this.totalexported[year][month].total * 0.05;
      // }

      // Calcular el valor total con impuesto
      const vat = this.billingProfile.country_vat

      total = (total + totalexp)

      const totalWithVat = total + (total * vat) / 100

      return parseFloat(totalWithVat).toFixed(2);
    },
    getCurrentMonth() {
      var d = new Date();
      var weekday = new Array(7);
      weekday[0] = this.$t("lang.label.january");
      weekday[1] = this.$t("lang.label.frebruary");
      weekday[2] = this.$t("lang.label.march");
      weekday[3] = this.$t("lang.label.april");
      weekday[4] = this.$t("lang.label.may");
      weekday[5] = this.$t("lang.label.june");
      weekday[6] = this.$t("lang.label.july");
      weekday[7] = this.$t("lang.label.august");
      weekday[8] = this.$t("lang.label.september");
      weekday[9] = this.$t("lang.label.october");
      weekday[10] = this.$t("lang.label.november");
      weekday[11] = this.$t("lang.label.december");
      return weekday[d.getMonth()];
    },
    getYear() {
      var d = new Date();
      return d.getFullYear();
    },
    getLabelMonth(month) {
      var weekday = new Array(7);
      weekday[1] = this.$t("lang.label.january");
      weekday[2] = this.$t("lang.label.frebruary");
      weekday[3] = this.$t("lang.label.march");
      weekday[4] = this.$t("lang.label.april");
      weekday[5] = this.$t("lang.label.may");
      weekday[6] = this.$t("lang.label.june");
      weekday[7] = this.$t("lang.label.july");
      weekday[8] = this.$t("lang.label.august");
      weekday[9] = this.$t("lang.label.september");
      weekday[10] = this.$t("lang.label.october");
      weekday[11] = this.$t("lang.label.november");
      weekday[12] = this.$t("lang.label.december");
      return weekday[month];
    },
    getClass(opportunity) {
      if (opportunity.link_status_reason_id == 35) {
        return "badge badge-warning";
      }
      if (opportunity.link_status_reason_id == 34) {
        return "badge badge-danger";
      }
      if (opportunity.real_event_date != null) {
        return "icon-dollar text-success";
      }
      return "icon-checkmark text-success";
    },
    getText(opportunity) {
      if (opportunity.link_status_reason_id == 35) {
        return this.$t("lang.refuse.absentlabel");
      }
      if (opportunity.link_status_reason_id == 34) {
        return this.$t("lang.refuse.refused");
      }
      return "";
    },
    getPrice(opportunity) {
      return parseFloat(opportunity.amount).toFixed(2);
    },

  download() {
  const headers = [
    "Statut",
    "Responsable",
    "Rendez-vous / Nom de l'entreprise",
    "Prospect ",
    "Email du prospect ",
    "Date de la réunion",
    "Date de la facturation",
    "Commande",
    "Prix par rendez-vous (€ HT)",
    "Prix par rendez-vous (€ TTC)"
  ];

  const rows = this.totalList.map((item) => {
    return [
      this.getText(item),
      item.owner_name,
      item.business_name,
      item.prospect_name,
      item.prospect_email,
      item.real_event_date,
      item.event_date,
      item.target_name,
      item.amount,
      (parseFloat(item.amount) * 1.2).toFixed(2)
    ].map(v => `"${String(v !== undefined && v !== null ? v : '').replace(/"/g, '""')}"`).join(",");
  });

  const csv = `${headers.join(",")}\n${rows.join("\n")}`;

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", "billing-report.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
},

    getPriceIva(opportunity) {
      return parseFloat(opportunity.amount * this.vat).toFixed(2);
    },
    getPriceContacts(amount) {
      return parseFloat(amount * 0.0).toFixed(2);
    },
    getPriceContactsIva(amount) {
      return parseFloat(amount * 0.0 * this.vat).toFixed(2);
    },
  },
};
</script>
