<template>
  <div class="tab-pane fade" id="pill-event" role="tabpanel" aria-labelledby="pills-tab-notes">
    <div class="wrapperCard">
      <div class="p-3">
        <div class="mt-3" >

        <Info :message="$t('lang.calendar.rescheduleform')" :color="'primary'"></Info>
          <button
            class="btnActivity"
            :class="isPhoneCallSelected ? 'active' : ''"
            @click="changeEventId('1')"
            v-if="false"
          >
            <span class="icon-phone_in_talk"></span>
          </button>
          <button
            class="btnActivity"
            :class="isAppointmentSelected ? 'active' : ''"
            @click="changeEventId('2')"
            v-if="false"
          >
            <span class="icon-clock"></span>
          </button>
        </div>

        <Info  v-if="esFechaPasada()>1" :message="$t('lang.appointments.expired')" :color="'danger'"></Info>

        <form action class="formActivity mt-3"  v-if="esFechaPasada() <= 1">
          <div class="form-row">
            <div class="form-group col-md-6">
              <label for="inputEmail4">{{ $t('lang.label.day') }}</label>
              <date-picker v-model="day" :config="configs.day" v-bind:placeholder="$t('lang.label.clickheretosetday')"></date-picker>
            </div>
            <div class="form-group col-md-6">
              <label for="inputPassword4">{{ $t('lang.label.hour') }}</label>
              <date-picker
                v-model="hour"
                :config="configs.hour"
                v-bind:placeholder="$t('lang.label.clickheretosethour')"
              ></date-picker>
            </div>
          </div>
          <div class="form-group">
            <textarea
              class="form-control mt-3"
              v-bind:placeholder="$t('lang.label.comment')"
              id="exampleFormControlTextarea1"
              rows="3"
              v-model="remark"
            ></textarea>
          </div>
        </form>

        <div class="float-right pb-3" v-if="esFechaPasada() <= 1">
          <button
            class="btn btn-primary themed-button ml-1"
            :disabled="!canSave"
            @click.once="copyEvent"
          >{{ $t('lang.button.save') }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { linksService } from "@/_services";
import { mapActions } from "vuex";
import moment from "moment";
import Info from "@/components/Common/Info.vue";

export default {
  components:{ Info },
  data() {
    return {
      eventId: "1",
      day:  moment().add(1, 'day').format('DD-MM-YYYY'),
      hour: "9:00 AM",
      remark: "",
      configs: {
        day: {
          format: "DD-MM-YYYY",
          useCurrent: false,
          minDate: moment().endOf("day")
        },
        hour: {
          format: "LT",
          useCurrent: false
        }
      }
    };
  },

  props: {
    linkId: String,
    event: Object
  },

  computed: {
    isPhoneCallSelected() {
      return this.eventId === "1";
    },

    isAppointmentSelected() {
      return this.eventId === "2";
    },

    canSave() {
      return this.remark != "" && this.day != null && this.hour != null;
    }
  },

  created(){
     this.eventId = 2;
  },

  methods: {
    ...mapActions("opportunities", {
      reloadOpportunity: "reloadOpportunity",
      getPriorityopportunity: "getPriority",
      resetPriorityopportunity: "resetPriority"
    }),

    ...mapActions("header", {
      changeHeaderTab: "changeTab"
    }),

    changeEventId(activity) {
      this.eventId = activity;
    },
    esFechaPasada() {
        let fecha = this.event.event_date

        // Obtenemos la fecha actual
        var fechaActual = new Date();
        // Convertimos la fecha proporcionada a un objeto Date
        var fechaProporcionada = new Date(fecha);

        // Obtenemos la diferencia en milisegundos entre la fecha actual y la proporcionada
        var diferencia = fechaActual - fechaProporcionada;

        // Convertimos la diferencia a horas
        var horasDiferencia = diferencia / (1000 * 60 * 60);

        // Retornamos true si la diferencia es negativa o menor a 24 horas, de lo contrario retornamos false
        return horasDiferencia/24
       //return 0

    },

    copyEvent() {
      const eventDate = this.createEventDate(
        this.day,
        this.formatTime(this.hour)
      );

      let params = {
       'remark' : this.remark,
       'event_date' : eventDate
      }
      linksService
        .copyEvent(this.linkId, params)
        .then(event => {
          this.reloadOpportunity({ headerTab: "NOTHING" })
        });
    },

    createEventDate(day, hour) {
      var dayArray = day.split(/-|\s|:/);
      return `${dayArray[2]}-${dayArray[1]}-${dayArray[0]} ${hour}`;
    },

    formatTime(time) {
      var hours = Number(time.match(/^(\d+)/)[1]);
      var minutes = Number(time.match(/:(\d+)/)[1]);
      var AMPM = time.match(/\s(.*)$/)[1];
      if (AMPM == "PM" && hours < 12) hours = hours + 12;
      if (AMPM == "AM" && hours == 12) hours = hours - 12;
      var sHours = hours.toString();
      var sMinutes = minutes.toString();
      if (hours < 10) sHours = "0" + sHours;
      if (minutes < 10) sMinutes = "0" + sMinutes;
      return `${sHours}:${sMinutes}:00`;
    }
  }
};
</script>
