<template>
  <div class="invoices-view">
    <div class="animated fadeIn fast">
      <div class="viewBilling">
        <main class="contenedor">
          <div class="d-inline" v-if="currentUser.role_id == 1">
            <Tabs
              :tabs="tabs"
              @change="changeTab($event)"
              :tabSelected="tabSelected"
            />
          </div>
          <LoadingSpinner v-if="loading" />
          <div class="pt-2" v-if="!loading">
            <div class="card p-2 d-flex flex-row">
              <div class="w-50 input-group input-group-sm p-1">
                <!-- <h6 class="font-weight-bold pr-1">Payment date:</h6> -->
                <div class="input-group-prepend">
                  <span class="input-group-text" id="inputGroup-sizing-sm"
                    >{{ $t("lang.label.payment_date") }}:</span
                  >
                </div>
                <div class="input-group-prepend">
                  <span class="input-group-text" id="inputGroup-sizing-sm"
                    >From</span
                  >
                </div>
                <date-picker
                  id="startDatePicker"
                  class="form-control"
                  v-model="filterSearch.paymentRange.startDate"
                  :config="datePickerConfigPayment"
                  placeholder="Start Date"
                ></date-picker>
                <div class="input-group-prepend">
                  <span class="input-group-text" id="inputGroup-sizing-sm"
                    >to</span
                  >
                </div>
                <date-picker
                  id="endDatePicker"
                  class="form-control"
                  v-model="filterSearch.paymentRange.endDate"
                  :config="datePickerConfigEndDatePayment"
                  :disabled="isEndDateDisabled"
                  placeholder="End Date"
                ></date-picker>
              </div>

              <div class="w-50 input-group input-group-sm p-1">
                <!-- <h6 class="font-weight-bold pr-1">Billing date:</h6> -->
                <div class="input-group-prepend">
                  <span class="input-group-text" id="inputGroup-sizing-sm"
                    >{{ $t("lang.label.billing_date") }}: </span
                  >
                </div>
                <div class="input-group-prepend">
                  <span class="input-group-text" id="inputGroup-sizing-sm"
                    >From</span
                  >
                </div>
                <date-picker
                  id="startDatePicker2"
                  class="form-control"
                  v-model="filterSearch.billingRange.startDate"
                  :config="datePickerConfigBilling"
                  placeholder="Start Date"
                ></date-picker>

                <div class="input-group-prepend">
                  <span class="input-group-text" id="inputGroup-sizing-sm"
                    >to</span
                  >
                </div>
                <date-picker
                  id="endDatePicker2"
                  class="form-control"
                  v-model="filterSearch.billingRange.endDate"
                  :config="datePickerConfigEndDateBilling"
                  placeholder="End Date"
                ></date-picker>
              </div>

              <div class="w-25 p-1 ml-auto">
                <div class="col-md-12 d-flex justify-content-end my-2">
                  <button
                    class="btn btn-success"
                    :disabled="loading"
                    @click="loadRangeStats()"
                  >
                    <i class="icon-calendar-check-o mr-2"></i>
                    <small>
                      {{ $t("lang.label.letsgetstarted") }}
                    </small>
                  </button>
                </div>
              </div>
            </div>
            <div class="card mt-3 p-4">
              <div class="bd-highlight">
                {{ $t("lang.label.results") }}:
                <small v-if="!total" class="ml-1 text-primary"
                  >{{ $t("lang.search.calculating") }}...</small
                >
                <strong v-else>{{ total }}</strong>
              </div>
              <div
                class="d-flex justify-content-center align-items-center mb-2"
              >
                <Pagination
                  :total="total"
                  :totalpages="totalPageInvoices"
                  :model="pagination"
                  :limit="false"
                  :color="'primary'"
                  key="paginationkey"
                  @changePage="getData"
                />
              </div>
              <div>
                <div class="" v-if="false">
                  <button
                    class="btn cursor-pointer font-weight-bolder btn-sm btn-outline-dark mb-3"
                    @click="descargarCsv"
                  >
                    {{ $t("lang.button.downloadalldata") }}
                  </button>
                </div>

                <table class="table table-striped">
                  <thead class="thead-dark">
                    <tr>
                      <th scope="col">{{ $t("lang.column.invoicenumber") }}</th>
                      <th scope="col">{{ $t("lang.column.company") }}</th>
                      <th scope="col">{{ $t("lang.column.paymentmethod") }}</th>
                      <th scope="col">{{ $t("lang.column.idtransaction") }}</th>
                      <th scope="col">Ref Id</th>
                      <th scope="col">Tx Id (Viva)</th>
                      <th scope="col">Payment date</th>
                      <th scope="col">{{ $t("lang.column.amount") }} H.T</th>
                      <th scope="col">VAT (20%)</th>
                      <th scope="col">Total TTC</th>
                      <th scope="col" v-if="currentUser.role_id == 1">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody v-if="invoices.length > 0">
                    <tr v-for="(invoice, key) in invoices" :key="key">
                      <td scope="row">
                        {{ invoice.id | invoiceFormat }}
                        <div class="small">
                          {{ invoice.date | moment("DD/MM/YYYY") }}
                        </div>
                        <div
                          class="badge"
                          :class="statusPayment(invoice.payment_status_id)"
                        >
                          <span v-if="invoice.payment_status != 'SEPA Direct Debit'">{{ $t("lang.payment." + invoice.payment_status) }}</span>
                          <span class="mr-5 pr-5" v-else>SEPA</span>
                        </div>
                      </td>
                      <td>
                        {{ invoice.client_name }}
                        <span class="small ml-2"
                          >({{ invoice.client_id }})
                        </span>
                        <div class="small" v-if="invoice.legal_representative">
                          {{ $t("lang.column.legalrepresentative") }}
                        </div>
                        <div class="small" v-if="invoice.legal_representative">
                          {{ invoice.legal_representative }}
                        </div>
                      </td>
                      <td>
                        {{ invoice.payment_method }}
                      </td>
                      <td>
                        <div>
                          {{ invoice.payment_type }}
                          <br />
                          {{ invoice.card_number }}
                          <button
                            class="align-self-end btn btn-sm btn-theme-bg-transparent ml-2"
                            @click="downloadPDF(invoice)"
                          >
                            <i class="icon-download ml-2"></i>
                          </button>
                        </div>
                      </td>
                      <td>
                        {{ invoice.ingenico_pay_id }}
                      </td>
                      <td>
                        {{ invoice.transaction_id }}
                      </td>
                      <td>
                        <div class="small">
                          {{ invoice.payment_date | moment("DD/MM/YYYY") }}
                        </div>
                      </td>

                      <td>
                        {{
                          (
                            (invoice.amount -
                              invoice.discount_amount -
                              invoice.discount_previous_payment) *
                            1
                          ).toFixed(2)
                        }}
                        €
                      </td>
                      <td>
                        {{
                          (
                            (invoice.amount_with_vat -
                              invoice.amount -
                              ("-" + invoice.discount_amount)) *
                            1
                          ).toFixed(2)
                        }}
                        €
                      </td>
                      <td>{{ invoice.amount_with_vat }} €</td>
                      <td v-if="currentUser.role_id == 1">
                        <button
                          @click="changePaymentStatus(invoice.id, 2)"
                          class="btn btn-success"
                          title="Collect"
                          :disabled="
                            !(
                              [3].includes(invoice.payment_status_id) &&
                              invoice.has_payment_method == '1'
                            )
                          "
                        >
                          <i class="icon-dollar"></i>
                        </button>
                        <button
                          @click="changePaymentStatus(invoice.id, 6)"
                          class="btn btn-danger ml-2"
                          title="Cancel"
                          :disabled="
                            ![3, 4].includes(invoice.payment_status_id)
                          "
                        >
                          <i class="icon-remove"></i>
                        </button>
                        <button
                          @click="changePaymentStatus(invoice.id, 4)"
                          class="btn btn-secondary ml-2"
                          title="Exonerate"
                          :disabled="
                            ![3, 6].includes(invoice.payment_status_id)
                          "
                        >
                          <i class="icon-ban"></i>
                        </button>
                        <button
                          @click="changePaymentStatus(invoice.id, 5)"
                          class="btn btn-primary ml-2"
                          title="Paid manually"
                          :disabled="
                            ![3, 4, 6, 9].includes(
                              invoice.payment_status_id
                            )
                          "
                        >
                          <i class="icon-thumbs-up"></i>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                  <tbody v-else>
                    <tr class="no-results-row">
                      <td colspan="4">
                        <span class="font-weight-bold ft-1-5 text-center">{{
                          $t("lang.label.therearenoinvoicesatthemoment")
                        }}</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  </div>
</template>
<script>
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import { billingsService, adminService } from "@/_services";
import { pdfInvoiceMixin, statusBadgeMixin } from "@/_mixins/";
import Tabs from "@/components/Common/Tabs.vue";
import Pagination from "@/components/Common/Pagination.vue";
import { mapState } from "vuex";
import moment from "moment";
export default {
  data() {
    return {
      loading: true,
      invoices: [],
      datePickerConfigBilling: {
        format: "YYYY-MM",
        viewMode: "months",    
        useCurrent: false,
        maxDate: moment().endOf("month")
      },

      datePickerConfigEndDateBilling: {
        format: "YYYY-MM",
        viewMode: "months",     
        useCurrent: false,
        maxDate: moment().endOf("month")
      },
      datePickerConfigPayment: {
        format: "YYYY-MM-DD", 
        useCurrent: false,
        maxDate: moment().endOf("day")
      },

      datePickerConfigEndDatePayment: {
        format: "YYYY-MM-DD",    
        useCurrent: false,
        maxDate: moment().endOf("day")
      },
      filterSearch: {
        paymentRange: {
          startDate: null,
          endDate: null,
        },
        billingRange: {
          startDate: moment().subtract(1, "months").format("YYYY-MM"),
          endDate: moment().format("YYYY-MM"),
        },
      },
      unparsedResults: null,
      tabSelected: 1,
      total: 10,
      totalInvoices: 0,
      pagination: {
        imported: false,
        refreshlist: false,
        selectfirst: false,
        cantPerPage: 25,
        currentPage: 1,
      },
      filters: [],
      lastFilters: [],
      tabs: {
        1: {
          id: 1,
          name: this.$t("lang.label.all"),
          paymentStatusId: 0,
        },
        2: {
          id: 2,
          name: this.$t("lang.payment.Paid"),
          paymentStatusId: 2,
          icon: "icon-dollar",
        },
        3: {
          id: 3,
          name: this.$t("lang.payment.Declined"),
          paymentStatusId: 3,
          icon: "icon-frown-o",
        },
        4: {
          id: 4,
          name: this.$t("lang.payment.Exonerated"),
          paymentStatusId: 4,
          icon: "icon-star-o",
        },
        5: {
          id: 5,
          name: this.$t("lang.payment.Canceled"),
          paymentStatusId: 6,
          icon: "icon-remove",
        },
        6: {
          id: 6,
          name: this.$t("lang.payment.Pending"),
          paymentStatusId: 1,
          icon: "icon-watch_later",
        },
        7: {
          id: 7,
          name: "SEPA",
          paymentStatusId: 9,
          icon: "icon-bank",
        },
      },
    };
  },
  components: {
    LoadingSpinner,
    Tabs,
    Pagination,
  },
  mixins: [pdfInvoiceMixin, statusBadgeMixin],
  computed: {
    ...mapState({
      currentUser: (state) => state.authentication.user,
    }),

    totalPageInvoices() {
      return this.invoices.length;
    },
    isEndDateDisabled() {
      return !this.filterSearch.paymentRange.startDate;
    }
  },
  created() {
    this.getData();
  },
  watch: {
    unparsedResults(current) {},
    'filterSearch.paymentRange.startDate'(newVal) {
      if (newVal && !this.filterSearch.paymentRange.endDate) {
        this.filterSearch.paymentRange.endDate = newVal;
      }
    }
  },
  methods: {
    changePaymentStatus(paymentId, paymentStatusId) {
      adminService
        .changePaymentStatus(paymentId, paymentStatusId)
        .then((result) => {
          this.getData();
        })
        .then((result) => (this.loading = false));
    },
    changeTab(id) {
      if (this.tabSelected === id) return;
      this.pagination.cantPerPage = 25;
      this.pagination.currentPage = 1;
      this.filterSearch.billingRange.startDate = moment().subtract(1, "months").format("YYYY-MM");
      this.filterSearch.billingRange.endDate = moment().format("YYYY-MM");
      this.filterSearch.paymentRange.startDate = null;
      this.filterSearch.paymentRange.endDate = null;

      if (!this.loading) {
        this.tabSelected = id;
        this.getData();
        this.getTotalInvoices();
      }
    },
    descargarCsv() {
      let datosExportar = [];
      for (let i = 0; i < this.invoices.length; i++) {
        datosExportar.push({
          "Invoice N°": this.invoices[i].id,
          Date: this.invoices[i].date,
          "Client ID": this.invoices[i].client_id,
          "Profile Name": this.invoices[i].profile_name,
          "Legal representative": this.invoices[i].legal_representative,
          Type: this.invoices[i].payment_type,
          Status: this.invoices[i].payment_status,
          "Card Number": this.invoices[i].card_number,
          "Payment date": this.invoices[i].payment_date,
          "Ref Id": this.invoices[i].ingenico_pay_id,
          "Tx Id (Viva)": this.invoices[i].transaction_id,
          "Amount H.T": this.invoices[i].amount + " €",
          "VAT (20%)": (this.invoices[i].amount * 0.2).toFixed(2) + " €",
          "Total TTC": this.invoices[i].amount_with_vat + " €",
        });
      }

      this.unparsedResults = this.$papa.unparse(datosExportar, {
        delimiter: ";",
      });
      this.$papa.download(this.unparsedResults, "title");
    },
    getData() {
      this.getInvoices();
    },
    loadRangeStats(){
      this.pagination.cantPerPage = 25;
      this.pagination.currentPage = 1;
      this.getInvoices();
      this.getTotalInvoices();
    },
    getInvoices() {
      if (this.filters != this.lastFilters) {
        this.getTotalInvoices();
      }
      this.loading = true;
      this.totalInvoices = 0;
      this.filters.cantPerPage = this.pagination.cantPerPage;
      this.filters.currentPage = this.pagination.currentPage;

      let paymentStatusId = this.tabs[this.tabSelected].paymentStatusId;
      billingsService
        .getInvoices(
          this.pagination.cantPerPage,
          this.pagination.currentPage,
          paymentStatusId,
          this.totalInvoices,
          this.filterSearch
        )
        .then((result) => {
          this.invoices = result.list;
        })
        .then((result) => {
          this.lastFilters = this.filters;
          this.loading = false;
        });
    },

    getTotalInvoices() {
      this.totalInvoices = 1;
      this.filters.cantPerPage = this.pagination.cantPerPage;
      this.filters.currentPage = this.pagination.currentPage;

      let paymentStatusId = this.tabs[this.tabSelected].paymentStatusId;
      //endpoint para traer total de facturas
      billingsService
        .getInvoices(
          this.pagination.cantPerPage,
          this.pagination.currentPage,
          paymentStatusId,
          this.totalInvoices,
          this.filterSearch
        )
        .then((result) => {
          this.total = result.total;
        });
    },
  },
};
</script>
