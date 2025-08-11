<template>
  <main class="w-100">

    <LoadingSpinner v-if="!completeLoading" />

    <div v-else class="row my-4">
      <div v-for="item of data" :key="item.id"
          class="col-12 col-sm-6 col-md-4 col-lg-4 col-xl-3 m-0 p-2" >
        <div class="card shadow px-3 py-3">
          <div class="h6 font-weight-bold">
            {{ item.label}}
            <button class="ml-2 btn  btn-sm" @click="getDataCustom(item.id)">
              <span class="icon-spinner"></span>
            </button>
          </div>

          <ul v-for="(option, index) of item.detail" :key="index">

            <li class="my-1">
              {{ option.label}} :

              <!-- EN EL CASO QE LA METRICA NO SEA UN SOLO VALOR SINO UN ARRAY DE VALORES -->
              <template v-if="option.values">
                <ul>
                  <li class=""
                    v-for="(value, index) of option.values" :key="index">
                    {{ value.name }} <span class="badge-danger rounded px-2 m-2" >{{ value.total }}</span>
                  </li>
                </ul>
              </template>

              <template v-else>

                <span :class="{'text-danger': option.task_type_id || option.totalDanger }">

                  <span v-if="option.valueTotal && option.valueTotal == 'noData'">
                    0
                  </span>

                  <span v-else>
                      <span v-if="option.variation"
                      :class="{
                          'badge-success rounded px-1 m-2': option.variation == 'up',
                          'badge-danger rounded px-1 m-2': option.variation == 'down',
                          'badge-secondary rounded px-1 m-2': option.variation == 'ok' }"
                      >
                        {{ option.valueTotal }}
                      </span>
                      <span
                         v-else
                        :class="{
                          'badge-success rounded px-1 m-2': option.valueTotal == '0',
                          'badge-danger rounded px-1 m-2': option.valueTotal != '0' }">
                          {{ option.valueTotal }}
                      </span>
                    </span>

                  <span class="ml-1" v-if="option.type == 'percentage'">
                    %
                  </span>
                  <span class="ml-1" v-if="(option.valueTotal || option.value) && option.symbol">
                    {{  option.symbol  }}
                  </span>
                </span>

                <template v-if="!option.task_type_id && option.type != 'percentage' && option.type != 'avg_total'">

                  <span v-if="option.loading">
                    <Loadingcircle :paramloading="paramloading" />
                  </span>

                  <span v-else>

                    <span  v-if="option.value && option.value != 'noData'">
                      <span :class="{'text-danger': option.value < 0, 'text-prrimary': option.value > 0 }">
                        <span v-if="option.value > 0"  class="icon-arrow-up ml-2"></span>
                        <span v-if="option.value < 0"  class="icon-arrow-down ml-2"></span>
                        <span v-if="option.type == 'date'" :class="validDate(option.value)">{{ option.value }}</span>
                        <span v-else> {{ option.value  }}  </span>
                        <span v-if="option.type != 'date'">%</span>                        
                      </span>

                    </span>

                    <span v-else-if="option.value =='noData'">0</span>
                    <span v-else></span>
                  </span>
                </template>

              </template>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </main>
</template>

<script>
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import { mapState, mapActions } from "vuex";
import moment from "moment";
import { campaignsService, monitorService, usersService } from '@/_services';
import Loadingcircle from  "@/components/Common/Loadingcircle.vue";


export default {
  name: "Metrics",
  components: {
    LoadingSpinner,
    Loadingcircle
  },
  props: {
    startDate: {
      type: String,
      default: "0",
    },
    endDate: {
      type: String,
      default: "0",
    },
    clientId: {
      type: String,
      default: null,
    },
    getDataMetrics: {
      type: Boolean,
      default: false,
    },
  },
  watch: {
    getDataMetrics() {
      this.completeLoading = true
      this.data.forEach( el => {
        el.detail.forEach( e => {
          e.value = null
          e.valueTotal = null
          e.loading = false
        })
      })
      //this.startProcessing();
    },
    loadingStats: function () {
      this.loadData();
    },
  },
  computed: {
    ...mapState({
      loading: (state) => state.campaigns.loading,
      campaigns: (state) => state.campaigns.alldashboard.data,
      currentUser: (state) => state.authentication.user,
      loadingStats: (state) => state.campaigns.loadingStats,
      stats: (state) => state.campaigns.stats.data,
    }),
    valueTotal () {
      return (valueTotal) => {
        return (valueTotal && valueTotal != 'noData') ? valueTotal : ''
      }
    },

    validDate () {
      return (value) => {
        const date = moment(value).startOf('day');
        const yesterday = moment().subtract(1, 'days').startOf('day');
        
        return (date.isBefore(yesterday)) ? 'text-danger' : 'text-primary'          
      }
    },

     
  },
  data() {
    return {
      shortInterval: 40000,    // 40 segundos
      longInterval: 55 * 60 * 1000, // 55 minutos

      destroyProcess: false,
      paramloading: {
        width: '18px',
        height: '18px',
        color: '#5054EB'
      },
      completeLoading: false,
      data: [

        //Financial
        {
          id: 'financial',
          label: 'Financial',
          detail: [
            {
              label: 'Cancel Rate (current month)',
              filter: 'cancel_rate',
              type: 'average',
              loading: false,
              valueTotal: null,
              value: null,
              symbol: '%',
              currentMonth: true,
              useStatmetrics: true,
              variation: 'ok'
            },
            {
              label: 'CA (Hors-Taxe)',
              filter: 'money_without_tax',
              type: 'average',
              loading: false,
              valueTotal: null,
              value: null,
              symbol: '€',
              currentMonth: true,
              useStatmetrics: true,
              decimals: 2,
              variation: 'ok'
            },
            {
              label: 'Absent Rate',
              filter: 'absent_rate',
              type: 'average',
              loading: false,
              valueTotal: null,
              value: null,
              symbol: '%',
              currentMonth: true,
              useStatmetrics: true,
              variation: 'ok'
            },           
            {
              label: 'AVG meeting price',
              filter: 'money_meetings_without_tax',
              type: 'average',
              loading: false,
              valueTotal: null,
              value: null,
              symbol: '€',
              currentMonth: true,
              useStatmetrics: true,
              decimals: 2,
              variation: 'ok'            
            },
          ]
        },

        //Sendings
        {
          id: 'sendings',
          label: 'Sendings',
          detail: [
            {
              label: 'Total email sent',
              filter: 'sent',
              type: 'average',
              loading: false,
              valueTotal: null,
              value: null,
              currentMonth: true,
              useStatmetrics: true,
              decimals: false,
              variation:'ok'
            },
            {
              label: 'New prospects first time (yesterday)',
              filter: 'newprospects_first_prctg',
              type: 'average',
              loading: false,
              valueTotal: null,
              value: null,
              currentMonth: true,
              useStatmetrics: true,
              decimals: false,
              variation:'ok'
            },
            {
              label: 'Bounce rate',
              filter: 'bounce_prc',
              type: 'average',
              loading: false,
              valueTotal: null,
              value: null,
              currentMonth: true,
              useStatmetrics: true,
              decimals: 2,
              symbol: '%',
              variation:'ok'
            },
            {
              label: 'PEAs',
              filter: 'accounts_sent',
              type: 'average',
              loading: false,
              valueTotal: null,
              value: null,
              variation:'ok'
            },
            {
              label: 'Email sent / PEA',
              filter: 'email_sent_acc',
              type: 'average',
              loading: false,
              valueTotal: null,
              value: null,
              variation:'ok'
            },
           {
              label: 'Contact supply issues',
              filter: 'critical_contact_issues',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              task_type_id: 14
            },
          
            {
              label: 'Avg waiting to be enriched contact',
              filter: 'avg_waiting_to_be_enriched_contact',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              totalDanger: true
            },
          ]
        },     

        //Result
        {
          id: 'result',
          label: 'Result',
          detail: [
            {
              label: 'Meetings',
              filter: 'meetings',
              type: 'average',
              loading: false,
              valueTotal: null,
              value: null,
              currentMonth: true,
              useStatmetrics: true,
              decimals: false,
              variation: 'ok'
            },
            {
              label: 'Conversion rate',
              filter: 'conversion_rate',
              type: 'average',
              loading: false,
              valueTotal: null,
              value: null,
              decimals: 3,
              variation: 'ok'
            },
            {
              label: 'Automatic Answers Rate',
              filter: 'er_automatic',
              type: 'average',
              loading: false,
              valueTotal: null,
              value: null,
              variation: 'ok'
            },
            {
              label: "MAR (Manual Answer Rate)",
              filter: 'response_rate',
              type: 'average',
              loading: false,
              valueTotal: null,
              value: null,
              variation: 'ok'
            },           
          ]
        },

   
        //Operations
        {
          id: 'operations',
          label: 'Operations',
          detail: [
          {
              label: 'Mailinblack Done Rate',
              filter: 'mailinblack_done',
              type: 'average',
              loading: false,
              valueTotal: null,
              value: null,
              useStats: true,
              symbol: '%',
              variation: 'ok'
            },
            {
              label: 'Emails not tagged > 24h',
              filter: 'emails_not_tagged',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              task_type_id: 0,
              decimal: false    
            },
            {
              label: 'Copywriting open L1 ',
              filter: 'copywriting_open_l1',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              task_type_id: 18,
              decimal: false
            },
            {
              label: 'Copywriting open L2 ',
              filter: 'copywriting_open_l2',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              task_type_id: 18,
              decimal: false
            },
            {
              label: 'Spark first sync > 48',
              filter: 'spark_first_sync',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              task_type_id: 1,
              decimal: false
            },
            {
              label: 'Spark re-sync > 48',
              filter: 'spark_re_sync',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              task_type_id: 2,
              decimal: false
            },
            {
              label: 'Emails awaiting creation > 48',
              filter: 'emails_awaiting_creation',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              task_type_id: 5,
              decimal: false
            },
            {
              label: 'SMTP Auth failure > 48',
              filter: 'smtp_auth_failure',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              task_type_id: 6,
              decimal: false
            },
            {
              label: 'Domain config > 48',
              filter: 'domain_config',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              task_type_id: 8,
              decimal: false,
            },
            {
              label: 'Domain Buy > 48',
              filter: 'domain_buy',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              task_type_id: 12,
              decimal: false,
            },
            {
              label: 'Blocked Outlook emails > 48',
              filter: 'blocked_outlook_emails',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              task_type_id: 3,
              decimal: false,
            },
            {
              label: 'Target Missing Data > 48',
              filter: 'target_missing_data',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              task_type_id: 13,
              decimal: false,
            },
             {
              label: 'Warmy > 48',
              filter: 'warmy',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              task_type_id: 16,
              decimal: false,
            },
             {
              label: 'Commercial without email > 48',
              filter: 'commercial_without_email',
              type: 'average',
              loading: false,
              valueTotal: null,
              value: null,
              task_type_id: 17,
              decimal: false
            },
            {
              label: 'Non prospecting emails > 48',
              filter: 'non_prospecting_emails',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              task_type_id: 24,
              decimal: false,
            },
            {
              label: 'Client attribution > 48',
              filter: 'client_attribution',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              task_type_id: 26,
              decimal: false,
            },
            {
              label: 'Phone lookup > 48',
              filter: 'phone_lookup',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              task_type_id: 28,
              decimal: false,
            },
            {
              label: 'Orders missing email > 48',
              filter: 'orders_missing_email',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              task_type_id: 29,
              decimal: false,
            },
            {
              label: 'Reported orders > 48',
              filter: 'reported_orders',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              task_type_id: 31,
              decimal: false,
            },
            {
              label: 'Unverified orders > 48',
              filter: 'unverified_orders',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              task_type_id: 30,
              decimal: false,
            },
            {
              label: 'COM > 72',
              filter: 'com',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              task_type_id: 21,
              decimal: false,
            },
            {
              label: 'HOM > 72',
              filter: 'hom',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              task_type_id: 32,
              decimal: false,
            },

          ]
        },

        //Contact search
        {
          id: 'contactSearch',
          label: 'Contacts & Tasks',
          detail: [          
          {
              label: 'Campaigns Supplied',
              filter: 'campaignsSupplied',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              symbol: '%'
            },
            {
              label: 'Contacts success found last 24hs',
              filter: 'contactSuccessFoundLast24hs',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              symbol: '%'
            },           
            {
              label: 'Full Enrich Credits',
              filter: 'fullEnrichCredits',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null
            },    
            {
              label: 'Orders without tasks',
              filter: 'orders_without_tasks',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              decimals: false
            },   
          ]
        },        

        //Crons
        {
          id: 'crons',
          label: 'Crons',
          detail: [          
            {
              label: 'Get bookers call audios',
              filter: 'ringover-get-call-info',
              type: 'date',
              loading: false,
              valueTotal: null,
              value: null,
              useStatmetrics: true,
            },
            {
              label: 'Get bookers call transcript',
              filter: 'ringover-get-transcription',
              type: 'date',
              loading: false,
              valueTotal: null,
              value: null,
              useStatmetrics: true,
            },
            {
              label: 'Get bookers quizz scores',
              filter: 'get-booker-score',
              type: 'date',
              loading: false,
              valueTotal: null,
              value: null,
              useStatmetrics: true,
            },
            {
              label: 'Get bookers interviews',
              filter: 'get-booker-Interactions',
              type: 'date',
              loading: false,
              valueTotal: null,
              value: null,
              useStatmetrics: true,
            },
            {
              label: 'Activation AI prompt transcripts analisis',
              filter: 'check-transcription',
              type: 'date',
              loading: false,
              valueTotal: null,
              value: null,
              useStatmetrics: true,
            },            
            {
              label: 'Activacion AI prompt script generation',
              filter: 'bdr-generate-script-v2',
              type: 'date',
              loading: false,
              valueTotal: null,
              value: null,
              useStatmetrics: true,
            },            
          ]
        },


        // Booker recruitment
        {
          id: 'bookerRecruitment',
          label: 'Booker Recruitment ',
          detail: [          
            {
              label: 'Bookers screening',
              filter: 'bookers_screening',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              decimals: false
            },
            {
              label: 'Bookers onboarding',
              filter: 'bookers_onboarding',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              decimals: false
            },
            {
              label: 'Bookers Essai 0 tasks > 3d',
              filter: 'bookers_essai_0_tasks',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              decimals: false
            },
            {
              label: 'Bookers Standby no starting date',
              filter: 'bookers_standby_no_starting_date',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              decimals: false
            },    
            {
              label: 'Bookers Standby late',
              filter: 'bookers_standby_late',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              decimals: false
            }    
          ]
        },

        //BDR
        {
          id: 'bdr',
          label: 'Bookers',
          detail: [          
            {
              label: 'Active bookers',
              filter: 'active_bookers',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null
            },
            {
              label: 'Pick Up',
              filter: 'pick_ups',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              variation: 'ok'
            },
            {
              label: 'Accomplishment rate',
              filter: 'completion',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              variation: 'ok'
            },
            {
              label: 'Meeting rate',
              filter: 'meeting_rate',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              variation: 'ok'
            },
            {
              label: 'Cold Meeting rate',
              filter: 'cold_meeting_rate',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              variation: 'ok'
            },
            {
              label: 'Level 2 Cold Meeting rate',
              filter: 'level_2_cold_meeting_rate',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              variation: 'ok'
            },
            {
              label: 'Level 1 Cold Meeting rate',
              filter: 'level_1_cold_meeting_rate',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              variation: 'ok'
            },
            {
              label: 'Consistency',
              filter: 'consistency',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              variation: 'ok'
            },            
            {
              label: 'Lost meetings',
              filter: 'lost_meetings_prc',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              variation: 'ok'
            },           
            {
              label: 'Performance warnings',
              filter: 'performace_warnings',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              variation: 'ok'
            },    
            {
              label: 'Consistency warnings',
              filter: 'consistency_warnings',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              variation: 'ok'
            },           
            {
              label: 'Meetings Booked',
              filter: 'meetings_booked',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              variation: 'ok'
            },          
            {
              label: 'Booker impact',
              filter: 'booker_impact',
              type: 'total',
              loading: false,
              valueTotal: null,
              value: null,
              decimals: false,
              variation: 'ok'
            },          

          ]
        },      
      ],
    };
  },
  mounted(){
    this.startProcessing(); // Llamar automáticamente al montar el componente (opcional)
  },
  beforeDestroy() {
    this.destroyProcess = true
  },
  created() {
    //this.getData();
  },
  methods: {
    ...mapActions("campaigns", {
      getCampaignStatsByIdAndRange: "getStatsByIdAndRange",
    }),
    processItems(items) {
      if (this.destroyProcess) {
        return;
      }

      if (items.length === 0) {
        this.startProcessing();
        return
      }

      const [currentItem, ...remainingItems] = items; // Extraer el primer elemento y el resto
      this.getDataCustom(currentItem); // Procesar el elemento actual

      // Determinar si se usa el intervalo corto o largo
      const nextInterval = (currentItem == 'bdr') ? this.longInterval : this.shortInterval;

      // Llamar al siguiente elemento después de 40 segundos
      setTimeout(() => {

        this.processItems(remainingItems);
      }, nextInterval);
    },
    startProcessing() {
      const mainOptions = this.data.map(item => item.id);      
      
      //const mainOptions = this.data.filter( e => e.id == 'crons').map(item => item.id);            
      this.processItems(mainOptions); // Iniciar el procesamiento
    },
    getDataCustom(value){
      //Inicializo todos los valores de este tipo (por ej. Financial) a null
      this.data.find( el => el.id == value)
          .detail.forEach( e => {
            e.valueTotal = null
            e.loading = false

            if(e.values){
              e.values = []
            }

            if(e.value){
              e.value = null
            }
        })
      const filter = this.data
                      .find( item => item.id == value).detail
                        .filter( e => e.filter)
                          .map( el => el.filter)

      this.getData(filter, value);
    },

    isUseMetrics(option, id) {

      const item = this.data.find( el => el.id == option).detail.find( e => e.filter == id)

      const useStatmetrics = item.useStatmetrics ? item.useStatmetrics : false
      
      return useStatmetrics
    },
    getData(dataFilter, id) {

      this.completeLoading = true

      if (dataFilter.length > 0) {

        // El primer filtro lo ejecuta al instannte.
        if(id === 'bdr'){
          this.getDataBdr(dataFilter[0], id);
        } else if (id === 'contactSearch') {
          this.getDataContactSearch(dataFilter[0], id);   
        } else if (id === 'bookerRecruitment') {
          this.getDataBookerRecruitment(dataFilter[0], id);            
        } else {
          if(   id == 'result'|| id == 'sendings'|| id == 'financial'|| (id == 'operations' && dataFilter[0] ) || id == 'crons') {
            const isUseMetrics = this.isUseMetrics(id, dataFilter[0]);

            if(isUseMetrics){
              this.getUseMetrics(dataFilter[0], id );
            } else {

              if( (id == 'financial' && dataFilter[0] == 'cancel_rate')
                || (id == 'sendings'&& dataFilter[0] == 'sent')
                || (id == 'operations'&& dataFilter[0] == 'manual_tagged_er')
              ){

                this.getOnlyTotals(dataFilter[0], id, true)

              } else {
                this.getStats(dataFilter[0], id);
              }

            }
          }
        }


        let index = (id != 'operations' || id != 'financial') ? 1 : 0;


        //Para los siguientes filtros, espera por cada uno 2 segundos.
        const intervalId = setInterval(() => {
          const el = dataFilter[index];

          if (el) {
             //Si el tipo de data a traer es para BDR
            if(id === 'bdr'){
              this.getDataBdr(el, id);
            } else if (id === 'contactSearch') {
              this.getDataContactSearch(el, id);
            } else if (id === 'bookerRecruitment') {
              this.getDataBookerRecruitment(el, id);            
            } else {

              const isUseMetrics = this.isUseMetrics(id, el);

              if(isUseMetrics){

                this.getUseMetrics(el, id );
              
              } else {

              //para un grupo de opciones de operatinos llame a otro endpoint para traer los datos
              const options = [
                  'blocked_outlook_emails',
                  'smtp_auth_failure',
                  'emails_awaiting_creation',
                  'emails_not_tagged',
                  'copywriting_open_l1',
                  'copywriting_open_l2',
                  'spark_first_sync',
                  'spark_re_sync',
                  'non_prospecting_emails',
                  'domain_config',
                  'domain_buy',
                  'target_missing_data',
                  'warmy',
                  'commercial_without_email',
                  'client_attribution',
                  'burned_domains',
                  'phone_lookup',
                  'orders_missing_email',
                  'reported_orders',
                  'unverified_orders',
                  'pay_declined_prctg',
                  'money_meetings',
                  //'money_meetings_without_tax',
                  //'money_without_tax',
                  'absent_rate',
                  'critical_contact_issues',
                  'new_prospects_objective',
                  'bounce_prc',
                  'avg_waiting_to_be_enriched_contact',
                  'acc_avg',
                  'avg_contact_age',
                  'avg_contact_age_s1',
                  //'meetings',
                  'lcm',
                  'com',
                  'wac',
                  'hom',
                  'deliverability_tests',
                  'mailinblack_done',
                  'manual_tagged_er',
                  ]

              if( (id == "deliverability" && options.includes(el)) ||
                  (id == "result" && options.includes(el)) ||
                  (id == "operations" && options.includes(el)) ||
                  (id == 'sendings' && options.includes(el)) ||
                   id == 'account_management' || (id == "financial" && options.includes(el) )) {

                const item = this.data.find( el => el.id == id).detail.find( e => e.filter == el)

                const fromStats = (
                      (id == 'financial' && !item.useStatmetrics) ||
                      (id == 'sendings' && item.useStatmetrics) ||
                      (id == 'result' && item.useStatmetrics)  ||
                      (id == 'operations' && item.useStats)  ||
                      (id == 'deliverability' && item.useStatmetrics)
                    ) ? true : false


                this.getOnlyTotals(el, id, fromStats);

              } else {
                this.getStats(el, id);
              }

              //this.getStats(el, id);

            }
          }
          
            index++;
          } else {
            clearInterval(intervalId)
          }
        }, 2000);
      }
    },

    getOnlyTotals(item, option, fromStats = false){

      if(fromStats){
        
        const currentMonth = this.data.find( el => el.id == option).detail.find( e => e.filter == item).currentMonth

        let startDate = this.startDate
        let endDate = this.endDate
        
        if(currentMonth){
          // con moment.js configuro primer y utlimo dia del mes para startdate y enddate
          // obtengo la fecha del primer dia del mes actdual y lo guardo en startDate
          startDate = moment().startOf('month').format('YYYY-MM-DD');
          endDate = moment().format('YYYY-MM-DD');
                    
        } 

        const args = {
            id: 0,
            startDate: startDate, //this.startDate,
            endDate: endDate,
            client: this.clientId, //2797, // false,
            filters: [item],
            last_days: false,
            non_admin: false,
            targetId: false
        }

        // this.data.find(e => e.id == option).detail
        //           .find( el => el.filter == item).loading=true

        campaignsService
          .getStatsRange(args.id,args.startDate,args.endDate,args.client,args.filters,args.last_days, args.non_admin, args.targetId)
            .then( res => {
              const resultItem = (res.activity_by_date && res.activity_by_date[item] ) ? res.activity_by_date[item][0] : false

              if(resultItem && (Number(resultItem) > 0 ) ){
                const formattedResult = parseFloat(Number(resultItem).toFixed(2));

                this.data.find( el => el.id == option).detail.find( e => e.filter == item).valueTotal = formattedResult

              } else {
                this.data.find( el => el.id == option).detail.find( e => e.filter == item).valueTotal = 'noData'
              }

        })
      } else {

        const itemFound = this.data.find( el => el.id == option).detail.find( e => e.filter == item)
        let task_type_id = 0

        if(itemFound.task_type_id){
          task_type_id = itemFound.task_type_id
        }

        let start_date, end_date = 0


        if(itemFound.useDates){
          start_date =  this.startDate
          end_date =  this.endDate
        }

        let status = 0
        if(item == 'copywriting_open_l1') {
          status = 1
        }
        if(item == 'copywriting_open_l2') {
          status = 2
        }

        usersService
          .getStatsMetrics(item, task_type_id, start_date, end_date, status)
            .then( data => {

              let metricItem = this.data.find( el => el.id == option).detail.find( e => e.filter == item)

              if(metricItem.values){
                let result = data.result

                if(item == 'deliverability_tests'){
                  result = this.formatdeliverabilityTests(result)
                }
                metricItem.values = result
              } else {
                metricItem.valueTotal = (data.result.total && metricItem.decimal != false) ? Number(data.result.total).toFixed(2) : Number(data.result.total)
              }

            })
          .catch(err => console.log(err))
      }

    },

    formatdeliverabilityTests(data){
      return data.map( el => {

        let nameFormated = ""

        switch (el.name) {
          case 'ews_ews':
            nameFormated = "Outlook > Outlook"
            break;
          case 'ews_gmail':
            nameFormated = "Outlook > Google"
            break;
          case 'gmail_ews':
            nameFormated = "Google > Outlook"
            break;
          case 'gmail_gmail':
            nameFormated = "Google > Google"
            break;
          default:
            break;
        }

        return {
          name: nameFormated,
          total: el.total
        }
      })
    },

    getDataContactSearch(dataFilter, id) {
      if( dataFilter === 'campaignsSupplied'){
          campaignsService.getContactsFound(3, 3)
          .then((res) => {            
            this.updateItemValue(res.contacts_found, 'empty', 'contactSearch', 'campaignsSupplied', true);
          });

          campaignsService.getCampaignActiveSearching()
          .then((res) => {              
            this.updateItemValue(res.import_rate.import_rate, 'empty', 'contactSearch', 'contactSuccessFoundLast24hs', true);
            this.updateItemValue(res.enrich_credits.balance, 'empty', 'contactSearch', 'fullEnrichCredits', true);
          });


      }

      if( dataFilter === 'orders_without_tasks'){
        usersService
          .getStatsMetrics(dataFilter, 0, this.startDate, this.endDate)
            .then( data => {
              
              this.updateItemValue(data.result.total, 'empty', 'contactSearch', 'orders_without_tasks', true);
              
            })
          .catch(err => console.log(err))    
      }

      
    },

    getUseMetrics(dataFilter, id) {
      if( dataFilter === 'cancel_rate'){
        usersService
          .getStatsMetrics(dataFilter, 0, this.startDate, this.endDate)
            .then( data => {              
              this.updateItemValue(data.result.total, data.result.variation, 'financial', 'cancel_rate', true);              
            })
          .catch(err => console.log(err))    
      }

      if( dataFilter === 'sent'){
        usersService
          .getStatsMetrics(dataFilter, 0, this.startDate, this.endDate)
            .then( data => {             
              this.updateItemValue(data.result.variation, data.result.total, 'sendings', 'sent', true);              
            })
          .catch(err => console.log(err))    
      }

      if( dataFilter === 'meetings'){
        usersService
          .getStatsMetrics(dataFilter, 0, this.startDate, this.endDate)
            .then( data => {             
              this.updateItemValue(data.result.variation, data.result.total, 'result', 'meetings', true);              
            })
          .catch(err => console.log(err))    
      }

      if( dataFilter === 'newprospects_first_prctg'){
        usersService
          .getStatsMetrics(dataFilter, 0, this.startDate, this.endDate)
            .then( data => {             
              this.updateItemValue(data.result.variation, data.result.total, 'sendings', 'newprospects_first_prctg', true);              
            })
          .catch(err => console.log(err))    
      }

      if( dataFilter === 'bounce_prc'){
        usersService
          .getStatsMetrics(dataFilter, 0, this.startDate, this.endDate)
            .then( data => {             
              this.updateItemValue(data.result.variation, data.result.total, 'sendings', 'bounce_prc', true);              
            })
          .catch(err => console.log(err))    
      }

      

      if( dataFilter === 'absent_rate'){
        usersService
          .getStatsMetrics(dataFilter, 0, this.startDate, this.endDate)
            .then( data => {             
              this.updateItemValue(data.result.total, data.result.variation, 'financial', 'absent_rate', true);              
            })
          .catch(err => console.log(err))    
      }

      if( dataFilter === 'money_without_tax'){
        usersService
          .getStatsMetrics(dataFilter, 0, this.startDate, this.endDate)
            .then( data => {    
              this.updateItemValue(data.result.variation, data.result.total, 'financial', 'money_without_tax', true);              
            })
          .catch(err => console.log(err))    
      }

      if( dataFilter === 'money_meetings_without_tax'){
        usersService
          .getStatsMetrics(dataFilter, 0, this.startDate, this.endDate)
            .then( data => {    
              this.updateItemValue(data.result.variation, data.result.total, 'financial', 'money_meetings_without_tax', true);              
            })
          .catch(err => console.log(err))    
      }

      
      if( dataFilter === 'ringover-get-call-info') {
        usersService
          .getStatsMetrics(dataFilter, 0, this.startDate, this.endDate)
            .then( data => {    
              const dateRingoverGetCallInfo = data.result.totals.find(el => el.cron_name == 'ringover-get-call-info').last_date
              const dateRingoverGetTranscription = data.result.totals.find(el => el.cron_name == 'ringover-get-transcription').last_date
              const dateGetBookerScore = data.result.totals.find(el => el.cron_name == 'get-booker-score').last_date
              const dateGetBookerInteractions = data.result.totals.find(el => el.cron_name == 'get-booker-Interactions').last_date
              const dateCheckTranscription = data.result.totals.find(el => el.cron_name == 'check-transcription').last_date
              const dateBdrGenerateScriptV2 = data.result.totals.find(el => el.cron_name == 'bdr-generate-script-v2').last_date

              this.updateItemValue(dateRingoverGetCallInfo, 'empty', 'crons', 'ringover-get-call-info', null, true);              
              this.updateItemValue(dateRingoverGetTranscription, 'empty', 'crons', 'ringover-get-transcription', null, true);              
              this.updateItemValue(dateGetBookerScore, 'empty', 'crons', 'get-booker-score', null, true);              
              this.updateItemValue(dateGetBookerInteractions, 'empty', 'crons', 'get-booker-Interactions', null, true);              
              this.updateItemValue(dateCheckTranscription, 'empty', 'crons', 'check-transcription', null, true);              
              this.updateItemValue(dateBdrGenerateScriptV2, 'empty', 'crons', 'bdr-generate-script-v2', null, true);              
            })
          .catch(err => console.log(err))    
      }

      
    },

    getDataBookerRecruitment(dataFilter, id) {
      if( dataFilter === 'bookers_screening'){
        usersService
          .getStatsMetrics(dataFilter, 0, this.startDate, this.endDate)
            .then( data => {
              const bookers_screening = data.result.totals.find(el => el.user_bdr_status_id == '1').total
              const bookers_onboarding = data.result.totals.find(el => el.user_bdr_status_id == '2').total
              this.updateItemValue(bookers_screening, 'empty', 'bookerRecruitment', 'bookers_screening', true);
              this.updateItemValue(bookers_onboarding, 'empty', 'bookerRecruitment', 'bookers_onboarding', true);
            })
          .catch(err => console.log(err))    
      }

      if( dataFilter === 'bookers_essai_0_tasks'){
        usersService
          .getStatsMetrics(dataFilter, 0, this.startDate, this.endDate)
            .then( data => {
              this.updateItemValue(data.result.total, 'empty', 'bookerRecruitment', 'bookers_essai_0_tasks', true);
            })
          .catch(err => console.log(err))    
      }

      if( dataFilter === 'bookers_standby_no_starting_date'){
        usersService
          .getStatsMetrics(dataFilter, 0, this.startDate, this.endDate)
            .then( data => {
              this.updateItemValue(data.result.total, 'empty', 'bookerRecruitment', 'bookers_standby_no_starting_date', true);
            })
          .catch(err => console.log(err))    
      }

      if( dataFilter === 'bookers_standby_late'){
        usersService
          .getStatsMetrics(dataFilter, 0, this.startDate, this.endDate)
            .then( data => {
              this.updateItemValue(data.result.total, 'empty', 'bookerRecruitment', 'bookers_standby_late', true);
            })
          .catch(err => console.log(err))    
      }

      

      
      
    },

    calculateDataToBookers(data){
      let totalPerformaceWarnings = 0
      let totalConsistencyWarnings = 0

      if (data.result.length > 0) {
      const result = data.result;

      result.forEach((element) => {
          element.min_r1 = 5;
          element.max_r1 = 50;

          if (element.consistency < 60) {
            element.salary_degrasivity = this.$t(
              "lang.bdr.salarydegrasivity50prc"
            );
          } else if (element.consistency < 80) {
            element.salary_degrasivity = this.$t(
              "lang.bdr.salarydegrasivity70prc"
            );
          }

          if (element.adapted_fixed_salary) {
            element.fixed_salary_tooltip = this.$t("lang.bdr.fixed_salary");
          } else {
            element.fixed_salary_tooltip = "";
          }

          if (["4", "5"].includes(element.user_bdr_status_id)) {
            if (
              element.verified_tasks >= 300 &&
              element.verified_tasks < 600 &&
              element.cold_meeting_rate == 0
            ) {
              element.warning_icon = 1;
            } else if (
              element.verified_tasks >= 600 &&
              element.cold_meeting_rate == 0
            ) {
              totalPerformaceWarnings++
            }
            const today = new Date();
            const todayDay = today.getDate();
            if (
              element.consistency < 15 &&
              element.cold_meeting_rate == 0
            ) {
              if (
                (element.user_bdr_status_id == 4 &&
                  element.days_since_status_change >= 5 &&
                  element.days_since_status_change < 15) ||
                ((element.days_since_status_change >= 30 || element.user_bdr_status_id == 5)
                  && todayDay >= 5 && 
                  todayDay < 15)
              ) {
                element.warning_icon = 3;
              } else if (
                (element.user_bdr_status_id == 4 &&
                  element.days_since_status_change >= 15 && 
                  element.days_since_status_change < 30) ||
                ((element.days_since_status_change >= 30 || element.user_bdr_status_id == 5)
                  && todayDay >= 15)
              ) {
                totalConsistencyWarnings++
              }
            }
          }
        });

        const meetings_booked_total = result.reduce(
          (sum, item) => sum + Number(item.meetings_booked),
          0
        );

        const simple_pick_ups_rate =
        result
            .filter((el) => el.pick_ups)
            .reduce((sum, item) => sum + Number(item.pick_ups), 0) /
          result.filter((el) => el.pick_ups).length;

        const simple_meeting_rate =
          result
            .filter((el) => el.meetings_rate)
            .reduce((sum, item) => sum + Number(item.meetings_rate), 0) /
          result.filter((el) => el.meetings_rate).length;
      
          
        const simple_completion_rate =
          result
            .filter((el) => el.completion)
            .reduce(
              (sum, item) => sum + Number(item.completion),
              0
            ) / result.filter((el) => el.completion).length;
        
            const simple_cold_meeting_rate =
          result
            .filter((el) => el.cold_meeting_rate)
            .reduce(
              (sum, item) => sum + Number(item.cold_meeting_rate),
              0
            ) / result.filter((el) => el.cold_meeting_rate).length;

          const simple_cold_meeting_rate_level1 =
          result
            .filter((el) => el.cold_meeting_rate  && el.user_bdr_status_id == '4')
            .reduce(
              (sum, item) => sum + Number(item.cold_meeting_rate),
              0
            ) / result.filter((el) => el.cold_meeting_rate).length;

          const simple_cold_meeting_rate_level2 =
          result
            .filter((el) => el.cold_meeting_rate  && el.user_bdr_status_id == '5')
            .reduce(
              (sum, item) => sum + Number(item.cold_meeting_rate),
              0
            ) / result.filter((el) => el.cold_meeting_rate).length;

        const simple_meetings_per_day =
          result
            .filter((el) => el.meetings_per_day)
            .reduce((sum, item) => sum + Number(item.meetings_per_day), 0) /
          result.filter((el) => el.meetings_per_day).length;

        const booker_salary_total = result.reduce(
          (sum, item) => sum + Number(item.booker_salary),
          0
        );
        const booker_revenue_generated_total = result.reduce(
          (sum, item) => sum + Number(item.booker_revenue_generated),
          0
        );
        const simple_booker_gross_margin =
          ((booker_revenue_generated_total - booker_salary_total) /
            booker_revenue_generated_total) *
          100;
        const simple_consistency =
          result
            .filter((el) => el.consistency)
            .reduce((sum, item) => sum + Number(item.consistency), 0) /
          result.filter((el) => el.consistency).length;
        const fixed_salary_total = result.reduce(
          (sum, item) => sum + Number(item.adapted_fixed_salary),
          0
        );

        const filtered = result.map(el => ({
              ...el,
              lost_meetings_prc: el.lost_meetings_prc != null ? Number(el.lost_meetings_prc) : 0
            }));

        const count = filtered.length;

        const total_meetings_lost_rate = count > 0
          ? filtered.reduce((sum, item) => sum + item.lost_meetings_prc, 0) / count
          : 0;    

        return {
          totalPerformaceWarnings,
          totalConsistencyWarnings,
          simple_meeting_rate,
          simple_consistency,
          simple_cold_meeting_rate,
          simple_cold_meeting_rate_level1,
          simple_cold_meeting_rate_level2,
          meetings_booked_total,
          simple_pick_ups_rate,
          total_meetings_lost_rate,
          simple_completion_rate,
        }  
      } 

          
    },

    getDataBdr(dataFilter, id) {     
      // Crea dos objetos de fecha usando Moment.js
      const startDate = moment(this.startDate, 'YYYY-MM-DD');
      const endDate = moment(this.endDate, 'YYYY-MM-DD')

      const differenceInDays = endDate.diff(startDate, 'days');

      const startDate2 = moment(this.startDate).subtract(differenceInDays + 1, "days").format("YYYY-MM-DD");
      const endtDate2 = moment(this.endDate).subtract(differenceInDays + 1, "days").format("YYYY-MM-DD");

      if( dataFilter === 'meeting_rate'){
          //const filters = {start_date:this.startDate, end_date:this.endDate, to_stats: 1, metric_type: 'meeting_rate'}
          const filters = {start_date:this.startDate, end_date:this.endDate}
          usersService
          .getBookerRanking(filters)
          .then((response) => {
         
            const data =this.calculateDataToBookers(response)       

            const filters = {
              start_date: moment(this.startDate).subtract(1, 'day').format('YYYY-MM-DD'),
              end_date: moment(this.endDate).subtract(1, 'day').format('YYYY-MM-DD')
            };
            usersService
              .getBookerRanking(filters)
              .then((response) => {
            
                const variation =this.calculateDataToBookers(response)                      
          
                this.updateItemValue(variation.simple_meeting_rate, data.simple_meeting_rate,'bdr', 'meeting_rate', true);
                this.updateItemValue(variation.simple_consistency , data.simple_consistency, 'bdr', 'consistency', true);
                this.updateItemValue(variation.simple_cold_meeting_rate , data.simple_cold_meeting_rate, 'bdr', 'cold_meeting_rate', true);
                this.updateItemValue(variation.simple_cold_meeting_rate_level1 , data.simple_cold_meeting_rate_level1, 'bdr', 'level_1_cold_meeting_rate', true);
                this.updateItemValue(variation.simple_cold_meeting_rate_level2 , data.simple_cold_meeting_rate_level2, 'bdr', 'level_2_cold_meeting_rate', true);
                this.updateItemValue(variation.meetings_booked_total , data.meetings_booked_total, 'bdr', 'meetings_booked', true);
                this.updateItemValue(variation.simple_pick_ups_rate , data.simple_pick_ups_rate, 'bdr', 'pick_ups', true);           
                this.updateItemValue(variation.total_meetings_lost_rate , data.total_meetings_lost_rate, 'bdr', 'lost_meetings_prc', true);           
                this.updateItemValue(variation.simple_completion_rate , data.simple_completion_rate, 'bdr', 'completion', true);                  
                this.updateItemValue(variation.totalPerformaceWarnings , data.totalPerformaceWarnings, 'bdr', 'performace_warnings', true);
                this.updateItemValue(variation.totalConsistencyWarnings , data.totalConsistencyWarnings, 'bdr', 'consistency_warnings', true);                        
                        
                
              })                     
            
          })
       }

       if( dataFilter === 'active_bookers'){
          usersService
          .getStatsMetrics(dataFilter, 0, this.startDate, this.endDate)
            .then( data => {
              this.updateItemValue(data.result.total, 'empty', 'bdr', 'active_bookers', true);
            })
          .catch(err => console.log(err))       
        }

       if( dataFilter === 'booker_impact'){
        const filters = {start_date:this.startDate, end_date:this.endDate, to_stats: 1, metric_type: 'booker_impact'}
          usersService
          .getBookerRanking(filters)
          .then((data) => {

            const filters = {
              start_date: moment(this.startDate).subtract(1, 'day').format('YYYY-MM-DD'),
              end_date: moment(this.endDate).subtract(1, 'day').format('YYYY-MM-DD'),
              to_stats: 1, metric_type: 'booker_impact'
            } 

            usersService
            .getBookerRanking(filters)
            .then((variation) => {
              this.updateItemValue(variation.result, data.result, 'bdr', 'booker_impact', true);
            })              
          })       
      }
    },

    updateItemValue(firstValue, secondValue, id, idItem, isSingleValue = true, isValueDate = false){
        
        if(isValueDate){

        this.data.find(e => e.id == id).detail
              .find( el => el.filter == idItem).value=firstValue          

        return false
        }
      
        if(!isSingleValue){

          this.data.find(e => e.id == id).detail
                .find( el => el.filter == idItem).values=firstValue          
          
          return false
        }

        if( ( firstValue != 'empty' && secondValue != 'empty')){
          
          
          let percentageChange = 0
          let isLess =  false

          if ( !(firstValue == 0.00 && secondValue == 0.00)){            
              if (firstValue == 0.00) {                
                  // Define el comportamiento cuando firstValue es 0
                  percentageChange = secondValue > 0 ? 100 : 0; // 100% si secondValue es positivo, 0% si es 0 o negativo
                  isLess = (secondValue > 0) ? false  : true
              } else {
                  percentageChange = ((firstValue - secondValue) / firstValue) * 100;

                  if (secondValue < firstValue  ) {
                    percentageChange = -percentageChange
                  } else {
                    percentageChange = Math.abs(percentageChange);
                  }
              }

              this.data.find(e => e.id == id).detail
                .find( el => el.filter == idItem).value=percentageChange.toFixed(2)


              const decimals = this.data.find(e => e.id == id).detail
                        .find( el => el.filter == idItem).decimals
          
              let configDecimals = 2

              if (decimals === false) {
                configDecimals = 0
              } else {
                configDecimals = (decimals) ? decimals : 2
              }                                 

              secondValue = Number(secondValue).toFixed(configDecimals)

              this.data.find(e => e.id == id).detail
                .find( el => el.filter == idItem).valueTotal=secondValue


              const item = this.data.find(e => e.id == id).detail.find( el => el.filter == idItem)

              if(item.variation) {

                let variation = 'ok'

                if(percentageChange < -10) {
                  variation = 'down'
                }

                if(percentageChange > 10) {
                  variation = 'up'
                }
                
                this.data.find(e => e.id == id).detail
                .find( el => el.filter == idItem).variation=variation 
              }

          } else {
            
            this.data.find(e => e.id == id).detail
                .find( el => el.filter == idItem).value='0'

              this.data.find(e => e.id == id).detail
                .find( el => el.filter == idItem).valueTotal='0'
          }

        } else {



          const decimals = this.data.find(e => e.id == id).detail
                        .find( el => el.filter == idItem).decimals
          
          let configDecimals = 2

          if (decimals === false) {
            configDecimals = 0
          } else {
            configDecimals = (decimals) ? decimals : 2
          }                                 

          firstValue = Number(firstValue).toFixed(configDecimals)

          this.data.find(e => e.id == id).detail
          .find( el => el.filter == idItem).valueTotal=firstValue

          const item = this.data.find(e => e.id == id).detail.find( el => el.filter == idItem)

          if(item.variation) {
            this.data.find(e => e.id == id).detail
            .find( el => el.filter == idItem).variation='up'  
          }
        }
        // this.data.find(e => e.id == id).detail
        //           .find( el => el.filter == idItem).loading=false
    },

    getStats(dataFilter, id){
      let firstValue, secondValue = null

      // Crea dos objetos de fecha usando Moment.js
      const startDate = moment(this.startDate, 'YYYY-MM-DD');
      const endDate = moment(this.endDate, 'YYYY-MM-DD');

      const differenceInDays = endDate.diff(startDate, 'days');

      const startDate2 = moment(this.startDate).subtract(differenceInDays + 1, "days").format("YYYY-MM-DD");
      const endtDate2 = moment(this.endDate).subtract(differenceInDays + 1, "days").format("YYYY-MM-DD");
      const args = {
          id: 0,
          startDate: this.startDate,
          endDate: this.endDate,
          client: this.clientId, //2797, // false,
          filters: [dataFilter],
          last_days: false,
          non_admin: false,
          targetId: false
      }

      this.data.find(e => e.id == id).detail
                .find( el => el.filter == dataFilter).loading=true

      campaignsService
        .getStatsRange(args.id,args.startDate,args.endDate,args.client,args.filters,args.last_days, args.non_admin, args.targetId)
          .then( res => {
            secondValue = 0
            let qtyValues = 0
            const resultItem = res.activity_by_date[dataFilter]

            if((resultItem && resultItem.length > 0) || (resultItem && resultItem[0] != '0.0000' )) {
                qtyValues = resultItem.length
                resultItem.forEach( el => {
                  const num = parseFloat(el);
                  if (typeof num === 'number' && !isNaN(num)) {
                    secondValue = secondValue + num
                  }
                })
            } else {
              secondValue = "empty"
            }

            // obtengo el dato si el tipo de datos que estoy trabajando es para total o average
            const typeTotal = this.data.find(e => e.id == id).detail
                .find( el => el.filter == dataFilter).type

            //sino es total entonces calculo el promedio de todos los valores encontrados.
            if(typeTotal != 'total' && secondValue != 'empty'){
              secondValue = secondValue / qtyValues
            }


            campaignsService
              .getStatsRange(args.id,startDate2,endtDate2,args.client,args.filters,args.last_days, args.non_admin, args.targetId)
                .then( result => {
                  firstValue = 0
                  let qtyValues = 0
                  const resultItem = result.activity_by_date[dataFilter]
                  // firstValue = resultItem.reduce((acc, val) => acc + (+val), 0);
                  if((resultItem && resultItem.length > 0) || (resultItem && resultItem[0] != '0.0000' )) {
                    qtyValues = resultItem.length
                    resultItem.forEach( el => {
                      const num = parseFloat(el);
                      if (typeof num === 'number' && !isNaN(num)) {
                        firstValue = firstValue + num
                      }
                    })

                  } else {
                    firstValue = 'empty';
                  }

                  // obtengo el dato si el tipo de datos que estoy trabajando es para total o average
                  const typeTotal = this.data.find(e => e.id == id).detail
                      .find( el => el.filter == dataFilter).type

                  //sino es total entocnes calculo el promedio de todos los valores encontrados.
                  if(typeTotal != 'total' && firstValue != 'empty'){
                    firstValue = firstValue / qtyValues
                  }

                  if( (firstValue != 'empty' && secondValue != 'empty')){
                    let percentageChange = 0
                    let valueTotal = 0


                    if ( !(firstValue == 0 && secondValue == 0)){
                        if(firstValue === 0){
                          percentageChange = secondValue * 100
                        } else {
                          percentageChange =  (secondValue / firstValue) * 100

                          if(secondValue < firstValue){
                            percentageChange = 100 - percentageChange
                            percentageChange = percentageChange * -1
                          } else {
                            percentageChange = percentageChange - 100
                          }
                        }
                        valueTotal = secondValue //firstValue + secondValue;

                        // // obtengo el dato si el tipo de datos que estoy trabajando es para total o average
                        // const typeTotal = this.data.find(e => e.id == id).detail
                        //     .find( el => el.filter == dataFilter).type

                        // //sino es total entonces calculo el promedio de todos los valores encontrados.
                        // // if(typeTotal != 'total'){
                        // //   valueTotal = valueTotal / 2
                        // // }

                        const item = this.data.find(e => e.id == id).detail.find( el => el.filter == dataFilter)


                        if(item.variation) {

                          let variation = 'ok'

                          if(percentageChange < -10) {
                            variation = 'down'
                          }

                          if(percentageChange > 10) {
                            variation = 'up'
                          }

                          this.data.find(e => e.id == id).detail
                          .find( el => el.filter == dataFilter).variation=variation 
                        }

                    }

                     if(!isNaN(percentageChange)){
                      const decimals = this.data.find(e => e.id == id).detail
                        .find( el => el.filter == dataFilter).decimals

                      const totalDecimals = (decimals) ? decimals : 2

                        this.data.find(e => e.id == id).detail
                        .find( el => el.filter == dataFilter).value=percentageChange.toFixed(totalDecimals)
                     }

                    if(!isNaN(valueTotal)){

                      const decimals = this.data.find(e => e.id == id).detail
                        .find( el => el.filter == dataFilter).decimals

                      const totalDecimals = (decimals) ? decimals : 2

                      this.data.find(e => e.id == id).detail
                        .find( el => el.filter == dataFilter).valueTotal=valueTotal.toFixed(totalDecimals)
                    }
                  } else {

                    const item = this.data.find(e => e.id == id).detail.find( el => el.filter == dataFilter)

                    if(item.type == 'average'){
                      this.data.find(e => e.id == id).detail
                        .find( el => el.filter == dataFilter).value='noData' // percentageChange.toFixed(2)

                    } else {
                      this.data.find(e => e.id == id).detail
                      .find( el => el.filter == dataFilter).valueTotal='noData' // percentageChange.toFixed(2)
                    }
                  }
                  this.data.find(e => e.id == id).detail
                            .find( el => el.filter == dataFilter).loading=false

            })
        })
    }
  },
};
</script>
