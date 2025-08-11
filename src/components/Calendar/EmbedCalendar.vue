<template>
  <section>
    <h4>CALENDAR</h4>
    <strong class="text-primary" v-if="currentBusinessContact">
    Creating a meeting with: {{currentBusinessContact.name}}
    <br>
    </strong>
    The meeting will be created at the following times:   <strong>{{calendar.timezonelabel }}</strong>
    <div v-if="creatingEvent" class="card shadow p-4 mt-4 text-center" style="min-height: 601px;">
          <div class="row mt-3">
            <div class="col-12">
              <h4 class="text-secondary">{{$t('lang.calendar.waitplease')}}...</h4>
              <img src="@/assets/images/creatingevent.gif"/>
            </div>
          </div>
      </div>
    <div class="col-2" v-if="openform && !creatingEvent">
							<button @click="back()" class="btn btn-primary float-left"><i class="icon-arrow-left mr-2"></i>{{ $t('lang.button.back') }}</button>
    </div>
    <div v-if="!creatingEvent">
      <div class="text-secondary pt-2 " v-if="dayselected.length == 0">
              <i class="icon-arrow-left cursor-pointer
              rounded-circle bg-primary text-white p-2 mr-2"
              @click="nextMonth(currentmonth-1,true)"
              v-if="!loading && fixedyear < theyear || (fixedyear == theyear && fixedmonth < currentmonth )"></i>
              <span>{{$t('lang.label.' + monthlabel )}} {{theyear}}</span>
              <i v-if="!loading" class="cursor-pointer icon-arrow-right ml-2
              rounded-circle text-white bg-primary p-2"
              @click="nextMonth(currentmonth+1,true)"></i>
              <span class="loadingres spinner-border loading-spinner ml-2" v-if="loading"></span>
              </div>
    <Calendar
      @createEvent="createEvent($event)"
      :class="loading ? 'blur' : ''"
      @showday="showDay($event)"
      @open="openForm"
      @timezone="selectTimeZone($event)"
      :timezones="timezones"
      @eventcreated="eventCreated($event)"
      @nextMonth="nextMonth(currentmonth + 1, false)"
      :key="calkey"
      :calendar="calendar"
      :businessName="businessName"
      :currentBusinessContact="newcurrentBusinessContact"
      :monthlabel="monthlabel"
      :bc_hash = "bcHash"
      :isUserBdr="isUserBdr()"
    />
    </div>
   
  </section>
</template>
    
    <script>
import { mapState, mapActions } from "vuex";
import { adminService, usersService,regionsService,myCalendarService,countriesService,lenguagesService  } from "@/_services";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import Calendar from "@/components/Calendar/NewCalendar.vue";
import Pagination from "@/components/Common/Pagination.vue";
import i18n from '@/_helpers/i18n';
import moment from "moment";

export default {
  props: {
    user_id:null,
    link_hash:null,
    currentBusinessContact: null,
    businessName: null
  },
  watch: {
    currentBusinessContact() {
      this.newcurrentBusinessContact = { ...this.currentBusinessContact }
    }
  },
  data() {
    return {
      newcurrentBusinessContact: false,
      business_contact_hash: false,
      campaign_hash: false,
      urlInvalid: false,
      timezone: 160,
      creatingEvent: false,
      newevent: false,
      account_id:'',
      dayselected: [],
      timezones: [],
      bcHash:"",
      daylabel: false,
      openform: false,
      loadingfirst: true,
      name: String,
      avatar: String,
      calendar: Object,
      currentmonth: 1,
      fixedmonth: 1,
      languages:[],
      monthlabel: "",
      calkey: 12232,
      hashash: false,
      loading: false,
      theyear: 2025,
      fixedyear: 2025,
      calendar: {
        title: "30 Minute Meeting",
        duration: "30 min",
        currentmonth: "",
        labelmonth: "",
        labeldays: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
        days: [],
        hours: [],
        name: "",
        accountId: false,
        currentmonth: false,
        currentyear: false,
        defaultTimezone: 160,
        timezonelabel: "Europe/Paris",
      },
      calendarDefault: {
        availability: [
          0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
          1, 1, 1, 1, 1, 2, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        ],
        avatar: null,
        name: "",
        calendar_description: "",
        duration_minutes: "",
        interval_minutes: 0,
      },
    };
  },
  components: {
    LoadingSpinner,
    Calendar,
  },

  created() {
    
    this.newcurrentBusinessContact = this.currentBusinessContact
    this.loading = true
    this.geCountries();
    let d = new Date();
    this.currentmonth = d.getMonth()+1
    let month = ["january","frebruary","march","april","may","june","july","august","september","october","november","december"];
    this.monthlabel = month[this.currentmonth-1]
    
    this.bcHash = this.link_hash

    this.account_id = btoa(this.user_id)

    this.calendar.accountId = this.account_id
    lenguagesService.getAll().then((response) => {
                  this.languages = response
            });
    let tz;
    regionsService.getTimezones().then((response) => {
      this.timezones = response;
      tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz !== undefined && !this.isUserBdr()) {
        this.selectTimeZoneLabel(tz);
      }
      console.log("timeZone"+tz)

      tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      console.log("timeZone"+tz)
      
      if(!this.isUserBdr()){    
        if (tz !== undefined && this.calendar.timezone === undefined) {
          let dataZone = tz.split("/");
          setTimeout(() => {
            if (this.completeLoadingCalendar) {
              this.timezones.forEach((item) => {
                if (item.label.includes(dataZone[1])) {
                  this.timezone = item.id;
                  this.calendar.timezone = item.id
                  this.selectTimeZone(this.timezone);
                }
              });
              return;
            }
          }, 4000);
        }
      } else {
        this.selectTimeZone(this.timezone);
      }
    });
  },
	computed: {
		...mapState({
			headerTab: state => state.header.tab,
			isMenuCollapse: state => state.sidebar.isNavOpen,
	    completeLoadingCalendar: (state) => state.optionsList.completeLoadingCalendar,
      currentUser: (state) => state.authentication.user
		}),    
	},
  methods: {
    ...mapActions("header", {
		changeHeaderTab: "changeTab"
		}),
		...mapActions("headertopbar", {
			setCurrentRoute:"setRoute",
			setCurrentRouteChild:"setRouteChild",
		}),
	    ...mapActions("optionsList", {
			getCalendarParam: "getCalendarParam",
	    }),
	    createEvent(data){
	    	this.creatingEvent = true
		    myCalendarService.createEventInCalendar(data).then((res) => {
          console.log("created-event"+res)
          if(res !=''){
            this.$swal({
              type: "success",
              title: this.$t("lang.label.great"),
              text: "The event was created successfully",
              showConfirmButton: false,
              timer: 1500,
            });
          }
     
          this.creatingEvent = false
        });
		    
	    },
    showDay(day) {
      this.daylabel = day;
    },
    isUserBdr() {
      return (this.currentUser.team_role_id == 2 && this.currentUser.role_id == 2)
    },
    selectTimeZone(timezone) {
      this.timezone = timezone;
      this.timezones.forEach((item, key) => {
        if (item.id == this.timezone) {
          this.calendar.timezonelabel = item.label;
          this.calendar.defaultTimezone = item.id;
          this.calendar.timezone = item.id;
          this.timezone = item.id;
          return false;
        }
      });
      this.nextMonth(this.currentmonth, false);
    },
    selectTimeZoneLabel(label) {
      this.calendar.timezonelabel = label;
      this.timezones.forEach((item, key) => {
        if (item.label.indexOf(this.calendar.timezonelabel) !== -1) {
          this.calendar.timezonelabel = item.label;
          this.calendar.defaultTimezone = item.id;
          this.timezone = item.id;
          return;
        }
      });
      this.nextMonth(this.currentmonth, false);
      return;
    },
    eventCreated(model) {
      this.newevent = model;
    },
    openForm(dayselected) {
      
      this.dayselected = dayselected;
      this.openform = true;
    },

    loadCalendar(res){
      
			this.calendar.days=[]
			this.avatar = res.avatar
			this.name = res.name
			this.calendar.name = res.name
			this.calendar.calendar_description = res.calendar_description
			this.calendar.duration = res.duration_minutes+' min'
			this.calendar.title = res.duration_minutes+' Minute Meeting'
			res.availability.forEach((item, key)=>{
				this.calendar.days.push(item)
			})

			if(this.calendar.days.length == res.availability.length){
				this.calkey++
				this.loading = false
			}

			if(res.language_id){
              this.languages.forEach(item=>{
			
              if(item.id == res.language_id){
                i18n.locale = item.lang_code;
              }
            })
      
			}
		},
    getAvailabilityByMonth(month,theyear,account_id){
   
      //console.log("GET MONTH "+month)
			this.loading = true
			this.calendar.currentmonth = month
      this.calendar.account_id = account_id
			this.calendar.currentyear = theyear
			myCalendarService.getAvailabilityByMonth(month,theyear,this.account_id,this.timezone).then((res) => {
				if(res){
					
					this.loadCalendar(res)
					this.loading = false
					this.loadingfirst = false
				}else{
				}
			})
		},
    back(){
			this.dayselected=[]
			this.openform=false
			this.calkey++
		},
    geCountries() {
      countriesService.getAll()
        .then((result) => {
        this.countryNames = result.map(el => el.name);

        // const countryField = this.schemaStatus.fields.find(
        //   (field) => field.model === "country"
        // );
        // if (countryField) {
        //   countryField.values = [...this.countryNames]; // Asigna el Array actualizado
        // }
        this.countries = result
    });
  },
    nextMonth(currentmonth, saveactivity) {
      if (currentmonth == 13) {
        currentmonth = 1;
        this.theyear++;
      }
      if (currentmonth == 0) {
        currentmonth = 12;
        this.theyear--;
      }
      this.currentmonth = currentmonth;
      let month = [
        "january",
        "frebruary",
        "march",
        "april",
        "may",
        "june",
        "july",
        "august",
        "september",
        "october",
        "november",
        "december",
      ];
      this.monthlabel = month[currentmonth - 1];
      this.getAvailabilityByMonth(currentmonth, this.theyear, this.account_id);

      if (
        saveactivity &&
        typeof this.business_contact_hash !== "undefined" &&
        typeof this.campaign_hash !== "undefined"
      ) {
        myCalendarService.insertActivity(
          this.campaign_hash,
          this.business_contact_hash,
          true,
          "Next Month: " + this.theyear + "/" + currentmonth
        );
      }
    },
  },
};
</script>

    