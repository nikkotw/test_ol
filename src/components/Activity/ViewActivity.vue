<template>
  <div class="row my-4 mx-0 p-0">
    <div class="col-12 px-2">

      <div class="row">

        <div class="col-md-3">
          <date-picker
            id="startDatePicker"
            class=""
            v-model="form.startDate"
            :config="datePickerConfig"
            placeholder="Start Date"
          ></date-picker>
        </div>

        <div class="col-md-3">
            <date-picker
              id="endDatePicker"
              class=""
              v-model="form.endDate"
              :config="datePickerConfigEndDate"
              placeholder="End Date"
            ></date-picker>
        </div>

        <div class="col-md-3">
          <treeselect
            v-model="form.ordersSelected"
            :options="listOrders"
            :multiple="true">
          </treeselect>
        </div>

        <div class="col-md-3">
          <button
            class="btn-sm p-2 px-3 btn btn-success"
            @click="getActivitiesForOrder()"
            style="width: 100%"
          >
            <i class="icon-calendar-check-o mr-2"></i>
            <small>
              {{ $t("lang.button.LetsGo") }}
            </small>
          </button>
        </div>
      </div>
    </div>

    <div class="col-12 my-3" style="background-color: #D7D9F3;">
      
        <div class="row no-gutters px-1 py-4" >
          <div class="col-6 col-md d-flex">
            <div class="card flex-fill text-center m-3 p-4 rounded">
              <h5 class="font-weight-bold">Leads</h5>
              <p class="h3 text-primary font-weight-bold">
                <Loadingcircle :paramloading="paramloading" v-if="loadingData" />
                <span v-else>{{ this.totals.new_contact_addressed }}</span>
              </p>
              <p>{{ $t("lang.label.contact_add") }}
              </p>
            </div>
          </div>

          <div class="col-6 col-md d-flex">
            <div class="card flex-fill text-center m-3 p-4 rounded">
              <h5 class="font-weight-bold">Emails</h5>
              <p class="h3 text-primary font-weight-bold">
                <Loadingcircle :paramloading="paramloading" v-if="loadingData" />
                <span v-else>{{ this.totals.follow_ups }}</span>  
              </p>
              <p>{{ $t("lang.label.tasksoliver") }}</p>
              <p>
                <span  v-if="loadingData"> - </span>
                <span v-else>{{ this.totals.manual_answer_rate }}</span>  
                {{ $t("lang.label.de_response") }}</p>              
            </div>
          </div>

          <div class="col-6 col-md d-flex">
            <div class="card flex-fill text-center m-3 p-4 rounded">
              <h5 class="font-weight-bold">Appels</h5>
              <p class="h3 text-primary font-weight-bold">
                <Loadingcircle :paramloading="paramloading" v-if="loadingData" />
                <span v-else>{{ this.totals.appels_total }}</span>  
              </p>
              <p>{{ $t("lang.label.calls_made") }}</p>
              <p>
                <span  v-if="loadingData"> - </span>
                <span v-else>{{ this.totals.conversations }}</span>                  
                % {{ $t("lang.label.answered") }}</p>               
            </div>
          </div>

          <div class="col-6 col-md d-flex">
            <div class="card flex-fill text-center m-3 p-4 rounded">
              <h5 class="font-weight-bold">Manual Answer</h5>
              <p class="h3 text-primary font-weight-bold">
                <Loadingcircle :paramloading="paramloading" v-if="loadingData" />
                <span v-else>{{ this.totals.manual_answer_total }}</span>  
              </p>            
            </div>
          </div>

          <div class="col-6 col-md d-flex">
            <div class="card flex-fill text-center m-3 p-4 rounded">
              <h5 class="font-weight-bold">Leads Positifs</h5>
              <p class="h3 text-primary font-weight-bold">
                <Loadingcircle :paramloading="paramloading" v-if="loadingData" />
                <span v-else>{{ this.totals.meeting_booked }}</span>              
              </p>
              <p>
                <span  v-if="loadingData"> - </span>
                <span v-else>{{ this.totals.potential_clients  }}</span> 
                <span class="ml-1">{{ $t("lang.label.des_leads") }}</span>
              </p>                 
            </div>
          </div>          
        </div>    
      </div>

      <!-- Statistiques emails -->
      <div class="col-12 mt-3 ml-4 px-2 h5 font-weight-bold">        
        {{ $t("lang.label.email_statistics") }}
      </div>

      <div class="col-12 my-0">    

      <div class="row no-gutters px-1 py-0" >
        <div class="col-6 col-md d-flex">
          <div class="card flex-fill text-center m-3 p-4 rounded border-dark-gray">
            <h5 class="font-weight-bold">Emails envoyés</h5>
            <p class="h3 text-primary font-weight-bold">
              <Loadingcircle :paramloading="paramloading" v-if="loadingData" />
              <span v-else>{{ this.totals.follow_ups }}</span>
            </p>
            <p>{{ $t("lang.label.total_number_emails_sent") }}
            </p>
          </div>
        </div>

        <div class="col-6 col-md d-flex">
          <div class="card flex-fill text-center m-3 p-4 rounded border-dark-gray">
            <h5 class="font-weight-bold">Réponses reçues</h5>
            <p class="h3 text-primary font-weight-bold">
              <Loadingcircle :paramloading="paramloading" v-if="loadingData" />
              <span v-else>{{ this.totals.manual_answer_total }}</span>  
            </p>
            <p>{{ $t("lang.label.total_number_responses") }}</p>
              <p>
                <span  v-if="loadingData"> - </span>
                <span v-else>{{ this.totals.manual_answer_rate }}</span>  
                {{ $t("lang.label.de_response") }}</p>              
          </div>
        </div>

        <div class="col-6 col-md d-flex">
          <div class="card flex-fill text-center m-3 p-4 rounded border-dark-gray">
            <h5 class="font-weight-bold">Réponses positives</h5>
            <p class="h3 text-primary font-weight-bold">
              <Loadingcircle :paramloading="paramloading" v-if="loadingDataEmails" />
              <span v-else>{{ this.totals.manual_answer_total_positive }}</span>  
            </p>
            <p>{{ $t("lang.label.response_positive") }}</p>
            <p>
              <span  v-if="loadingDataEmails"> - </span>
              <span v-else>{{ this.totals.positive_percentage }}</span>                  
              % {{ $t("lang.label.answered") }}
            </p>               
          </div>
        </div>

        <div class="col-6 col-md d-flex">
          <div class="card flex-fill text-center m-3 p-4 rounded border-dark-gray">
            <h5 class="font-weight-bold">Bounced</h5>
            <p class="h3 text-primary font-weight-bold">
              <Loadingcircle :paramloading="paramloading" v-if="loadingDataEmails" />
              <span v-else>{{ this.totals.bounced }}</span>  
            </p>            
            <p>
              {{ $t("lang.label.total_bounced") }}
            </p>               
          </div>
        </div>         
      </div>    
    </div>
    

    <!-- Tabla de datos de targets -->
    <div class="col-12 my-4">
      <div class="card flex-fill text-center m-3 p-2 rounded border-dark-gray">

        <div v-if="loadingDataTargets" class="my-4 text-center">
          <Loadingcircle  :paramloading="paramloadingTable" />
        </div>         

        <Table 
          v-else
          class="mx-2 w-100" 
          :headers="headers" 
          :cols="cols" 
          :data="targets" 
          :notselect="true"
          :key="100" 
        />

      </div>
    </div>

    <!-- Graphic Email -->
    <div class="col-12 my-3 text-center">
         <p class="h5 font-weight-bold my-2">
          {{ $t("lang.label.emails_conversion") }}
         </p>

         <div v-if="loadingDataGraficoEmails" class="my-4 text-center">
          <Loadingcircle  :paramloading="paramloadingTable" />
        </div>   
        <line-chart v-else :chart-data="chartData" :options="chartOptions" />
     </div>  

      <!-- Data Calls -->
      <div class="col-12 mt-3 ml-4 px-2 h5 font-weight-bold">        
        {{ $t("lang.label.appels_statistics") }}
      </div>

      <div class="col-12 my-0">    

      <div class="row no-gutters px-1 py-0" >
        <div class="col-6 col-md d-flex">
          <div class="card flex-fill text-center m-3 p-4 rounded border-dark-gray">
            <h5 class="font-weight-bold"> {{ $t("lang.label.calls_made") }}</h5>
            <p class="h3 text-primary font-weight-bold">
              <Loadingcircle :paramloading="paramloading" v-if="loadingDataCalls" />
              <span v-else>{{ this.totals.total_call_verified }}</span>
            </p>
            <p>{{ $t("lang.label.total_number_calls_made") }}
            </p>
          </div>
        </div>

        <div class="col-6 col-md d-flex">
          <div class="card flex-fill text-center m-3 p-4 rounded border-dark-gray">
            <h5 class="font-weight-bold">{{ $t("lang.label.answered_calls") }}</h5>
            <p class="h3 text-primary font-weight-bold">
              <Loadingcircle :paramloading="paramloading" v-if="loadingDataCalls" />
              <span v-else>{{ this.totals.call_conversation_total }}</span>  
            </p>
            <p>{{ $t("lang.label.number_answered_calls") }}</p>
              <p>
                <span  v-if="loadingDataCalls"> - </span>
                <span v-else>{{ this.totals.conversation_meeting_rate }}</span>  
                {{ $t("lang.label.de_response") }}</p>              
          </div>
        </div>

        <div class="col-6 col-md d-flex">
          <div class="card flex-fill text-center m-3 p-4 rounded border-dark-gray">
            <h5 class="font-weight-bold">{{ $t("lang.label.positive_contacts_per_call") }}</h5>
            <p class="h3 text-primary font-weight-bold">
              <Loadingcircle :paramloading="paramloading" v-if="loadingDataCalls" />
              <span v-else>{{ this.totals.call_meetings_total }}</span>  
            </p>
            <p>{{ $t("lang.label.interested_contacts_per_call") }}</p>
            <p>
              <span  v-if="loadingDataCalls"> - </span>
              <span v-else>{{ this.totals.call_meeting_rate }}</span>                  
              % {{ $t("lang.label.of_calls") }}
            </p>               
          </div>
        </div>            
      </div>    
    </div>

     <!-- tasks -> hours details -->
     <div class="col-12 my-3 text-center">
         <div v-if="loadingDataHoursDetail" class="my-4 text-center">
          <Loadingcircle  :paramloading="paramloadingTable" />
        </div>   
        <CallsPerDays v-else :data="dataDays" />
        
     </div>  

     <!-- Graphic Calls -->
    <div class="col-12 my-3 text-center">         

         <div v-if="loadingDataNegativeCalls" class="my-4 text-center">
          <Loadingcircle  :paramloading="paramloadingTable" />
        </div>   
        <doughnut-chart
            v-else
            class="py-2"
            :chart-data="multiaxisOwarm"
            :options="multiaxisOwarm.options"
          />
     </div>  

    </div>  
</template>

<script>
import moment from "moment";
import Treeselect from "@riophae/vue-treeselect";
import { targetsService } from "@/_services";
import Loadingcircle from  "@/components/Common/Loadingcircle.vue";
import Tooltip from "@/components/Common/Tooltip.vue";
import Table from "@/components/Common/Table.vue";
import LineChart from '@/components/Chart.vue'
import DoughnutChart from "@/components/DoughnutChart.vue";
import CallsPerDays from "@/components/Activity/CallsPerDays.vue";


export default {
  name: 'Activity',
  components: {
    Treeselect, Loadingcircle, Tooltip, Table, LineChart, CallsPerDays, DoughnutChart
  },
  created(){
    this.getOrders();
  },
  data() {
    return {
        dataDays: [],
        chartOptions: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            yAxes: [
              {
                id: 'y-axis-1',
                type: 'linear',
                position: 'left',
                ticks: { beginAtZero: true },
                scaleLabel: {
                  display: true,
                  labelString: 'Nombre de courriels'
                }
              },
              {
                id: 'y-axis-2',
                type: 'linear',
                position: 'right',
                ticks: {
                  beginAtZero: true,
                  max: 100
                },
                scaleLabel: {
                  display: true,
                  labelString: 'Taux de conversion (%)'
                },
                gridLines: {
                  drawOnChartArea: false
                }
              }
            ],
            xAxes: [{
              type: 'time',
              time: {
                unit: 'day',
                tooltipFormat: 'YYYY-MM-DD'
              },
              distribution: 'series'
            }]
          },
          legend: {
            position: 'top'
          }
        },      
        chartOptionsCalls: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            yAxes: [
              {
                id: 'y-axis-1',
                type: 'linear',
                position: 'left',
                ticks: { beginAtZero: true },
                scaleLabel: {
                  display: true,
                  labelString: 'Nombre de courriels'
                }
              },
              {
                id: 'y-axis-2',
                type: 'linear',
                position: 'right',
                ticks: {
                  beginAtZero: true,
                  max: 100
                },
                scaleLabel: {
                  display: true,
                  labelString: 'Taux de conversion (%)'
                },
                gridLines: {
                  drawOnChartArea: false
                }
              }
            ],
            xAxes: [{
              type: 'time',
              time: {
                unit: 'day',
                tooltipFormat: 'YYYY-MM-DD'
              },
              distribution: 'series'
            }]
          },
          legend: {
            position: 'top'
          }
      },  
      chartData: {
        "labels": [],
        "datasets": [
          {
            "label": "Emails envoyés",
            "type": "bar",
            "backgroundColor": "rgba(173, 216, 230, 0.5)",  // celeste claro
            "data": []
          },
          {
            "label": "Réponses reçues",
            "type": "bar",
            "backgroundColor": "rgba(255, 182, 193, 0.5)",  // rosa claro
            "data": []
          },
          {
            "label": "Taux de conversion (%)",
            "type": "line",
            "borderColor": "#007bff",
            "fill": false,
            "yAxisID": "y-axis-2",
            "data": []
          }
        ]
      },    
      chartDataCalls: {
        "labels": [],
        "datasets": [
          {
            "label": "Appels passés",
            "type": "bar",
            "backgroundColor": "rgba(173, 216, 230, 0.5)",  // celeste claro
            "data": []
          },
          {
            "label": "Appels décrochés",
            "type": "bar",
            "backgroundColor": "rgba(255, 182, 193, 0.5)",  // rosa claro
            "data": []
          },
          {
            "label": "Taux de conversion (%)",
            "type": "line",
            "borderColor": "#007bff",
            "fill": false,
            "yAxisID": "y-axis-2",
            "data": []
          }
        ]
      },    
      multiaxisOwarm: {
        labels: [
          "No need",
          "Empty",
          "Not the right person",
          "Already with competitor",
          "No pitch",
          "Other",
          "Not the moment"
        ],
        datasets: [
          {
            backgroundColor: [
              "#9FF0FF",
              "#60E7FF",
              "#E1FAE9",
              "#85EDA8",
              "#0BDA51",
              "#EAEAEA",
              "#CDCDCD",
            ],
            data: []
          },
        ],
        options: {
          cutoutPercentage: 30,
          responsive: true,
          aspectRatio: 1,
          maintainAspectRatio: false,
          devicePixelRatio: 2,
          title: {
            display: true,
            text: "NEGATIVE CALLS",
            innerText: "calls",
          },
          legend: {
            position: 'right',
            display: true,            
            fontSize: 16,
            // fontColor: '#000',           
          },
        },
      },
      paramloading: {
        width: '28px',
        height: '28px',
        color: '#5054EB'
      },
      paramloadingTable: {
        width: '58px',
        height: '58px',
        color: '#5054EB'
      },
      form:{
        startDate: moment().startOf('month').format("YYYY-MM-DD"),
        endDate: moment().format("YYYY-MM-DD"),
        ordersSelected: [],
      },
      listOrders: null,
      totals:{},
      loadingData: false,
      loadingDataTargets: false,
      loadingDataGraficoEmails: false,
      loadingDataHoursDetail: false,
      loadingDataGraphicCalls: false,
      loadingDataNegativeCalls: false,
      loadingDataEmails: false,
      loadingDataCalls: false,
      datePickerConfig: {
        format: "YYYY-MM-DD",
        useCurrent: false,
        // minDate: moment().startOf("day")
        maxDate: moment().endOf("day"),
      },
      datePickerConfigEndDate: {
        format: "YYYY-MM-DD",
        useCurrent: false,
        maxDate: moment().endOf("day"),
      },
      targets: [],
      headers: [
        {
          label: 'Target',
          percentage: "0.1%",
          class: "overflowhide",          
          id: 1,
        },
        {
          label: this.$t("lang.label.leads"),
          percentage: "0.1%",
          class: "overflowhide",          
          id: 2,
        },
        {
          label: this.$t("lang.label.tasksoliver"),
          percentage: "0.1%",
          class: "overflowhide",          
          id: 3,
        },
        {
          label: this.$t("lang.column.replies"),
          percentage: "0.1%",
          class: "overflowhide",          
          id: 4,
        },
        {
          label: this.$t("lang.column.positive"),
          percentage: "0.1%",
          class: "overflowhide",          
          id: 5,
        },
        {
          label: this.$t("lang.column.introduction"),
          percentage: "0.1%",
          class: "overflowhide",          
          id: 6,
        },
        {
          label: this.$t("lang.column.not_interested"),
          percentage: "0.1%",
          class: "overflowhide",          
          id: 7,
        },
        {
          label: this.$t("lang.column.out_of_target"),
          percentage: "0.1%",
          class: "overflowhide",          
          id: 8,
        },
        {
          label: this.$t("lang.column.wrong_person"),
          percentage: "0.1%",
          class: "overflowhide",          
          id: 9,
        },
        {
          label: this.$t("lang.column.do_not_contact_anymore"),
          percentage: "0.1%",
          class: "overflowhide",          
          id: 10,
        },
        {
          label: this.$t("lang.column.not_followed_up"),
          percentage: "0.1%",
          class: "overflowhide",          
          id: 11,
        },
      ],
      cols: [
        [
          {
            value: "target_id",            
          }
        ],
        [
          {
            value: "new_contact_addressed_total",         
          }
        ],
        [
          {
            value: "follow_ups_total",
          }
        ],
        [
          {
            value: "total_sent",
          }        
        ],
        [
          {
            value: "er_positive",
          }
        ],
        [
          {
            value: "er_introduction",
          }
        ],
        [
         {
            value: "er_negative",
          }
        ],
        [  
          {
            value: "er_notscope",
          },
        ],
        [
          {
            value: "er_wrong",
          }
        ],
        [
          {
            value: "er_donotcontact",
          }
        ],
        [
          {
            value: "er_unknown",
          },
        ],
      ],
    };
  },
  mounted() {
    this.getTotals();
  },
  methods: {
    getDataDays(){
      const data = [];

        for (let dayIndex = 0; dayIndex < 7; dayIndex++) {
          for (let hour = 0; hour < 24; hour++) {
            data.push({
              dayIndex,
              hour,
              value: Math.floor(Math.random() * 101), // valores de 0 a 100
              category: "Positif",
            });
          }
        }

        return data;

    },
    getActivitiesForOrder(){
      this.loadingData = true;
      const data = {
        startDate: this.form.startDate,
        endDate: this.form.endDate,
        target_ids: ( this.form.ordersSelected.length > 0 ) ? this.form.ordersSelected.map( target => target ).join() : 0
      }

      this.totals.conversations = 0;
      this.totals.potential_clients = 0;
      this.totals.manual_answer_rate = 0;
      this.totals.positive_percentage = 0;

      targetsService.getActivitiesForOrder(data)
      .then(res => {
        this.totals.new_contact_addressed = res.new_contact_addressed_total;
        this.totals.follow_ups = res.follow_ups_total;        
        this.totals.meeting_booked = res.meeting_booked_total;
        this.totals.appels_total = res.appels_total;
        this.totals.manual_answer_total = res.manual_answer_total;
        this.totals.conversations = ((res.call_conversation_total / res.appels_total) * 100).toFixed(2);
        this.totals.potential_clients = ((res.meeting_booked_total / res.new_contact_addressed_total ) * 100 ).toFixed(2);
        this.totals.manual_answer_rate = res.manual_answer_rate;     


        // this.totals.bounced = res.bounced;        
        // this.totals.manual_answer_total_positive = res.manual_answer_total_positive;        
        // const percentagePositive = (res.manual_answer_total_positive / res.manual_answer_total) * 100

        // if(percentagePositive > 0){
        //   this.totals.positive_percentage = percentagePositive.toFixed(2);
        // } else {
        //   this.totals.positive_percentage = 0;
        // }      
                
        this.loadingData = false
      })

      let dataItem = 2 // pido dataos para tabla de ordenes
      this.loadingDataEmails = true
      targetsService.getActivitiesForOrder(data, dataItem)
      .then(res => {      

        this.totals.bounced = res.bounced;        
        this.totals.manual_answer_total_positive = res.manual_answer_total_positive;        
        const percentagePositive = (res.manual_answer_total_positive / res.manual_answer_total) * 100

        if(percentagePositive > 0){
          this.totals.positive_percentage = percentagePositive.toFixed(2);
        } else {
          this.totals.positive_percentage = 0;
        }      
                
        this.loadingDataEmails = false
      })


      this.loadingDataTargets = true;

      dataItem = 3
      targetsService.getActivitiesForOrder(data, dataItem)
      .then(res => {
        this.targets = res.data;
        this.loadingDataTargets = false;
      })


      this.loadingDataGraficoEmails = true;
      dataItem = 4 // grafico emails
      targetsService.getActivitiesForOrder(data, dataItem)
      .then(res => {
        this.chartData.labels = res.data.labels;
        this.chartData.datasets[0].data = res.data.emailsSent;
        this.chartData.datasets[1].data = res.data.responsesReceived;
        this.chartData.datasets[2].data = res.data.conversionRate;

        this.loadingDataGraficoEmails = false;
      })


      //Get data de llamadas 
      this.loadingDataCalls = true;
      dataItem = 5 // calls
      targetsService.getActivitiesForOrder(data, dataItem)
      .then(res => {
        this.totals.total_call_verified = res.total_call_verified;
        this.totals.call_conversation_total = res.call_conversation_total
        this.totals.call_meetings_total = res.call_meetings_total
        this.totals.conversation_meeting_rate = (res.call_conversation_total / res.total_call_verified * 100).toFixed(2)
        this.totals.call_meeting_rate = (res.call_meetings_total / res.call_conversation_total * 100).toFixed(2)
        this.loadingDataCalls = false;
      })


       //Get data de llamadas por hora 
      this.loadingDataHoursDetail = true;
      dataItem = 6 // calls por hora
      targetsService.getActivitiesForOrder(data, dataItem)
        .then(res => {
          this.dataDays = res.data.map(item => ({
              dayIndex: parseInt(item.dayIndex),
              hour: parseInt(item.hour),
              value: parseInt(item.value),
              category: item.category
            }));

          this.loadingDataHoursDetail = false;
      })

      this.loadingDataGraphicCalls = true;
      dataItem = 7 // grafico calls
      targetsService.getActivitiesForOrder(data, dataItem)
      .then(res => {
        this.chartDataCalls.labels = res.data.labels;
        this.chartDataCalls.datasets[0].data = res.data.callData;
        this.chartDataCalls.datasets[1].data = res.data.callConversations;
        this.chartDataCalls.datasets[2].data = res.data.conversionRate;

        this.loadingDataGraphicCalls = false;
      })


      this.loadingDataNegativeCalls = true
      dataItem = 8 // negative calls
      targetsService.getActivitiesForOrder(data, dataItem)
      .then(res => {

        this.multiaxisOwarm.datasets[0].data = res.data.negativeCalls.map(item => parseInt(item.total));

        if(this.multiaxisOwarm.datasets[0].data.length > 0){
          const total = this.multiaxisOwarm.datasets[0].data.reduce((a, b) => a + b, 0);
          this.multiaxisOwarm.options.title.text = this.multiaxisOwarm.options.title.text + ' -  TOTAL: ' + total    
        }
        
        this.loadingDataNegativeCalls = false;
      })


    },
    getOrders () {
      targetsService.getAll().then(response => {
        if (response.length > 0) {
          this.listOrders = response.map( el => ({id: el.id, label: el.name}));
        }
      });
    },
    loadOrders(){
      const load = (this.listOrders.length === 0) ? false : true;
      return load;
    },
    getTotals(){
      this.totals = {
        meeting_booked: 0,
        new_contact_addressed: 0,
        follow_ups: 0,
        clic_on_agenda: 0,
        ongoing_conversations: 0,
        ongoing_meeting_reschduling: 0,
        appels_total: 0,
        manual_answer_total: 0,
        manual_answer_total_positive: 0,
        bounced: 0,
        total_call_verified: 0,
        call_conversation_total: 0,
        call_meetings_total: 0,
      }
    },
    getsentrate() {
      //this.stats.activity.emails_sent - this.stats.activity.bounce_total,
      //this.stats.activity.emails_sent
      return this.getPercentage(22,11 );
    },
  },
};
</script>

<style scoped>
.circle {
  width: 15px;
  height: 15px;
  border-radius: 50%;
  font-size: 11px;
  margin: 0px;
}

.border-dark-gray {
  border: 1px solid #CDC9C9; /* un gris más oscuro */
}
</style>
