<template>
  <div class="contenedor py-0">
    <div
      class="d-flex align-items-center justify-content-center w-100"
      v-if="loading"
    >
      <LoadingSpinner></LoadingSpinner>
    </div>
    <div v-else class="mx-2">
      <div class="row">
        <div class="col-sm-12 mt-5">
          <div class="table-responsive">
            <div>
              <div class="pb-4 max-content table-sticky-1col">
                <h3 class="ml-3">Pipe Stats</h3>
                <div class="table-sticky-1col">
                  <StatsTable
                    :statsClient="statsClient"
                    :statsType="statsType"
                    :statsDate="statsDate"
                    :showTotal="false"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import { bookersService } from "@/_services";
import StatsTable from "@/components/Usages/StatsTable.vue";
export default {
  components: {
    LoadingSpinner,
    StatsTable,
  },
  data() {
    return {
      loading: true,
      step_previous: null,
      statsClient: {},
      statsType: [
        {
          id: "account_created",
          label: "Account Created",
          format: "qty",
          showQty: false,
          showTotal: false,
        },
        {
          id: "interviewed",
          label: "Interviewed",
          format: "qty",
          showQty: true,
          showTotal: false,
        },
        {
          id: "trial",
          label: "Trial",
          format: "qty",
          showQty: true,
          showTotal: false,
        },
        {
          id: "booker",
          label: "Booker",
          format: "qty",
          showQty: true,
          showTotal: false,
        },
        {
          id: "stopped",
          label: "Stopped",
          format: "qty",
          showQty: true,
          showTotal: false,
        },
      ],
      statsDate: [],
    };
  },
  created() {
    this.getData();
  },
  methods: {
    getData() {
      this.loading = true;
      bookersService.getBookerPipeStats().then((response) => {
        if (response.status == 200) {
          const totalsstatus = response.result.totals_by_status;

          this.statsType.forEach((type) => {
            totalsstatus[type.id].forEach((item) => {
              const client_id = 0;
              const client_name = "";
              const fdate = item.fdate.replace(/-/g, "/");

              if (!this.statsDate.find((field) => field.date == fdate)) {
                this.statsDate.push({ date: fdate });
              }

              if (this.statsClient[client_id] == undefined) {
                this.statsClient[client_id] = {};
                this.statsClient[client_id]["name"] = client_name;
              }
              if (this.statsClient[client_id][fdate] == undefined) {
                this.statsClient[client_id][fdate] = {};
              }
              let y = this.statsClient[client_id][fdate];
              y[type.id + "_qty"] = parseFloat(item["total"]);
              if (type.id != "account_created") {
		            if(type.id == "interviewed"){
                  y[type.id] =
                  ((parseFloat(item["total"]) / y.account_created_qty) * 100).toFixed(0)  + ' %';
                  this.step_previous = "interviewed"; //PRIMERA VUELTA PASO ANTERIOR PRIMERO
                }else{
                  console.log(y[this.step_previous + "_qty"])
                  y[type.id] =
                  ((parseFloat(item["total"]) / y[this.step_previous + "_qty"]) * 100).toFixed(0)  + ' %'; // LA DIVISION ES SOBRE LA SUMA DEL PASO ANTERIOR
                }
              }
              this.statsClient[client_id][fdate] = y;
            });
            this.step_previous = type.id; //RESTO DE VUELTAS INTERCALO LOS PASOS
          });
        }
        this.loading = false;
      });
    },
  },
};
</script>
