<template>
  <div class="contenedor py-0">
    <div
      class="d-flex align-items-center justify-content-center w-100"
      v-if="loading"
    >
      <LoadingSpinner></LoadingSpinner>
    </div>
    <div v-else class="mx-2">
      <div class="px-3 pb-3 d-inline">
        <Tabs :tabs="tabs" @change="changeTab($event)"
          :tabSelected="tabSelected" />
      </div>

      <div v-if="orders.length > 0">
        <span class="ml-2">Order by:</span>
          <span class="mx-2">
            <select v-model="orderBy" @change="updateOrder" class="form-control">
              <option value="total_cold_tasks">Total cold tasks</option>
              <option value="cold_meeting_rate">Cold meeting rate</option>
              <option value="cold_meetings">Cold meetings</option>            
              <option value="days_seniority">Seniority</option>            
            </select>
          </span>

          <span class="mx-2">
          <select v-model="orderDirection" @change="updateOrder" class="form-control">
            <option value="asc">Asc</option>
            <option value="desc">Desc</option>
          </select>
          </span>

        <div class="col-md-12 w-100 my-3 card p-2">
          <div class="mx-0 px-0 table-responsive">
            <div class="row">
              <Table
                class="mx-2"
                :key="keyTable"
                :headers="headers"
                :cols="cols"
                :data="getOrdersFiltered()"
                :checkbox="false"
                :notselect="true"
                :model="model"
                @goToUser="goToUser"
                @goToTarget="goToTarget"
                @removeOrder="removeOrder"
                @addOrder="addOrder"
              ></Table>
            </div>
          </div>
        </div>
      </div>
      <div class="row" v-else>
        <div class="col-12 col-md-10 offset-md-1 text-center " >
          <div class="alert alert-primary mx-5 my-2 px-2 py-4 ">
            <h6>
              <i class="fas fa-exclamation-triangle mr-2"></i>
              No orders bookers to show
            </h6>
          </div>
        </div>
      </div>
    </div>
    <modal
          name="addOrderToBooker"
          class="modal-preview p-1"
          :resizable="true"
          height="auto"
          width="40%"
          :max-width="500"
          style="z-index: 10"
          :click-to-close="false"
          :esc-to-close="false"
        >
        <LoadingSpinner v-if="loadingModal"></LoadingSpinner>
        <div v-else>
          <div class="p-4 my-1 text-center text-secondary" v-if="bookerSelected">

        <div class="row">
          <div class="col-12">
            <h5>Add order to Booker: {{ this.bookerSelected.name }}</h5>
          </div>
          <div class="col-12 mt-2" v-if="!loadingTargets">
            <treeselect
              v-model="targetsSelected"
              class="mb-2"
              :multiple="true"
              :required="false"
              :maxHeight="200"
              :show-count="true"
              :searchable="true"
              :append-to-body="true"
              :options="targets"
              :loading="loadingTargets"
            >
            </treeselect>
          </div> 
          <div v-else class="col-12 text-center"> 
            <span class="my-2 spinner-border spinner-border-sm" ></span>    
          </div>               
          <div class="col-12 mt-3">
            <button 
              @click="saveNewOrderToBooker" 
              class="btn btn-primary mr-4"
              :disabled="!targetsSelected">
              Add Target
            </button>
            <button @click="closeModal('addOrderToBooker')" class="btn btn-secondary">
              {{ $t("lang.button.close") }}
            </button>
          </div>
        </div>
          </div>
      </div>
  </modal>
  </div>
  

</template>

<script>
import Table from "@/components/Common/Table.vue";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import { bookersService } from "@/_services";
import Treeselect from "@riophae/vue-treeselect";
import Tabs from "@/components/Common/Tabs.vue";

export default {
  components: {
    Table,
    LoadingSpinner,
    Treeselect,
    Tabs,
  },
  data() {
    return {
      tabs: {
        1: {
          id: 1,
          name: 'Less than 150 tasks',
        },
        2: {
          id: 2,
          name: "More than 150 tasks",
        },        
      },
      tabSelected: 1,
      orderDirection: 'desc',
      orderBy: 'total_cold_tasks',
      loadingModal: false,
      keyTable: 1,
      loadingTargets: false,
      targetsSelected: null,
      targets: [],
      bookerSelected: null,
      loading: false,
      orders: [],
      model: {
        imported: false,
        refreshlist: false,
        selectfirst: false,
        cantPerPage: 25,
        currentPage: 1,
      },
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
            value_label: "name",
            value_emit: "id",
            class: "text-primary",
            type: "emit",
            emit: "goToUser",
          },
        ],
        [
          {
            value: "user_bdr_status_id",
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
                label: "Rejected",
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
            value: "cold_meeting_rate",
            format: "percentage",
          },
        ],
        [
          {
            value: "cold_meetings",
          },
        ],        
        [
          {
            value: "days_seniority",
          },
        ],
        [
          {
            value: "targets_booker",
            type: "targetsList",
          },
        ],
        [
          {
            value: "total_cold_tasks",
            type:"qty",
            min: "100",
            class_danger: 'text-danger',
          },
        ],
      ],
      headers: [
        {
          label: "Photo",
          percentage: "1%",
          class: "overflowhide",
          permission: ["AgencyBilling", "isBookerManager", "isBdr"],
          id: 1,
        },
        {
          label: "Booker",
          percentage: "10%",
          class: "overflowhide",
          permission: ["AgencyBilling", "isBookerManager", "isBdr"],
          id: 1,
        },
        {
          label: "Level",
          percentage: "5%",
          class: "overflowhide",
          permission: ["AgencyBilling", "isBookerManager", "isBdr"],
          id: 1,
        },
        {
          label: "Cold meeting rate",
          percentage: "5%",
          class: "overflowhide",
          permission: ["AgencyBilling", "isBookerManager", "isBdr"],
          id: 1,
        },
        {
          label: "Cold meetings",
          percentage: "5%",
          class: "overflowhide",
          permission: ["AgencyBilling", "isBookerManager", "isBdr"],
          id: 1,
        },
        {
          label: "Seniority",
          percentage: "5%",
          class: "overflowhide",
          permission: ["AgencyBilling", "isBookerManager", "isBdr"],
          id: 1,
        },
        {
          label: "Orders",
          percentage: "10.5%",
          class: "overflowhide",
          permission: ["AgencyBilling", "isBookerManager", "isBdr"],
          id: 1,
        },
        {
          label: "Total cold tasks",
          percentage: "5%",
          class: "overflowhide",
          permission: ["AgencyBilling", "isBookerManager", "isBdr"],
          id: 1,
        },
      ],
    };
  },
  created() {
    this.getData();
  },
  methods: {
    getOrdersFiltered(){  
      if(this.orders.length == 0) return []

      if(this.tabSelected == 1){
        return this.orders.filter(el => el.total_cold_tasks <= 150)
      } else {
        return this.orders.filter(el => el.total_cold_tasks > 150)
      }
    },
    changeTab(id) {
      this.tabSelected = id;
    },
    updateOrder(){       

      //Si es numerico
      if(this.orderDirection === 'asc'){
        this.orders.sort((a, b) => a[this.orderBy] - b[this.orderBy]);
      }
      else{
        this.orders.sort((a, b) => b[this.orderBy] - a[this.orderBy]);
      }    

    },
    closeModal(name) {
      this.$modal.hide(name);
      this.bookerSelected = null
      this.targets = []
      this.targetsSelected = null
    },
    saveNewOrderToBooker(){
      this.loadingModal = true
      bookersService.assignTargetOfBooker(this.bookerSelected.id, this.targetsSelected)
      .then((response) => {
        if (response.status == 200) {
          this.closeModal('addOrderToBooker')          
          this.getData();
        }
      });
    },
    addOrder(row){
      this.$modal.show("addOrderToBooker")
      this.loadingModal = false

      this.bookerSelected = row

      this.loadingTargets = true
      bookersService.getTargetsToAssing(row.id)
      .then((response) => {
        if (response.status == 200) {
          this.targets = response.result.map( el => {
            return {
              ...el,
              id: el.target_id,
              label: el.client_id + " - " + el.client_name + " - " + el.target_id + " - " + el.name + " - " + el.conversion_rate,
            }
          })

          this.loadingTargets = false
        }
      });      
    },
    removeOrder(item){  
      this.orders.find(el => el.id == item.bookerId).targets_booker.find( e => e.target_id == item.targetId ).hide = true 
      this.orders.find(el => el.id == item.bookerId).targets_booker.find( e => e.target_id == item.targetId ).loading = true 
      this.keyTable++
      
      bookersService.unassignTargetOfBooker(item.bookerId, item.targetId)
      .then((response) => {
        if (response.status == 200) {
          this.orders.find(el => el.id == item.bookerId).targets_booker.find( e => e.target_id == item.targetId ).loading = false
          this.keyTable++
        }
      });
    },
    getData() {
      this.loading = true;
      bookersService.getOrderDistribution().then((response) => {
        if (response.status == 200) {
          const bookers = response.result.bookers;
          bookers.forEach((element) =>{
            if(element.has_avatar == 1){
              let base64 = '';
              base64 = btoa(`usr-${element.id}`);
              element.avatar = process.env.VUE_APP_ROOT_API + '/redirect/image/' + base64;
            }else{
              element.avatar = require('@/assets/images/emptyperson.png');
            }
          })
          const targets = response.result.targets;
          this.orders = this.parseBookerTargets(bookers, targets);
          this.updateOrder()
        }
        this.loading = false;
      });
    },

    parseBookerTargets(bookers, allTargets) {
      return bookers.map((booker) => {
        const rawTargets = booker.targets;
        const targets_booker = []; //obtengo la variable con (CLIENT_NAME - TARGET_ID - pending cold tasks)
        const booker_target_id = []; // Obtengo los target_id por separado para evaluarlos en el table.vue
        let total_cold_tasks = 0; // suma de las tareas pendiente que hay sobre todas las orders sobre que esta el booker

        if (rawTargets) {
          const targetsArray = rawTargets.split(",");

          targetsArray.forEach((targetStr) => {
            const [id, ...nameParts] = targetStr.split("-");
            const target_id = id ? id.trim() : "";
            const client_name = nameParts.join("-").trim();

            const matched = allTargets.find((t) => t.target_id === target_id);

            if (matched) {
              const tasks = parseFloat(matched.total_tasks || 0);
              const bookers = parseFloat(matched.total_bookers || 1); // evitar división por cero
              const tasks_per_booker = tasks / (bookers || 1); // fallback defensivo
              total_cold_tasks += tasks_per_booker;

              targets_booker.push({ //convierto a objeto para evaluar en table.vue relacionando target_id con cada target que tenga asignado el booker
                label: `${client_name} - ${target_id} - ${matched.total_tasks}`,
                target_id,
                total_tasks: matched.total_tasks,
                finished: matched.finished
              });
            } else {
              targets_booker.push({
                label: `${client_name} - ${target_id} - 0`,
                target_id,
                total_tasks: 0,
                finished: 1
              });
            }

            if (booker_target_id)
              booker_target_id.push({ target_id, client_name });
          });
        }

        return { //adjunto al array que tiene info de la api, la columna order (targets_booker), columna total cold task (total_cold_tasks), y los ids de los targets que tenga cada booker
          ...booker,
          targets_booker,
          total_cold_tasks: Math.round(total_cold_tasks),
          booker_target_id,
        };
      });
    },

    goToUser(user_id) {
      window.open("/users/" + user_id, "_blank");
    },

    goToTarget(target_id) {
      let url = "/orders/" + target_id;
      window.open(url, "_blank");
    },
  },
};
</script>
