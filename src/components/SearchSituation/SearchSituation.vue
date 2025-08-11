<template>
  <section>
   <div class="row px-4">

        <button @click="refresh()" class="btn btn-sm btn-primary float-right"><i class="icon-refresh"></i></button>
    </div>
    <div class="row">
      <div class="col-md-3 text-center card m-2">
        <h5>Campaigns supplied</h5>
        <LoadingOliver v-if="loading" />
        <h2
          v-else
          :class="{ 'alert-danger': isLowCampaignsSupplied(speedoMeterValue) }"
        >
          {{ speedoMeterValue }}%

          <i
            v-if="isLowCampaignsSupplied(speedoMeterValue)"
            class="fas fa-exclamation-circle"
          ></i>
        </h2>
      </div>
      <div class="col-md-3 text-center card m-2">
        <h5>Contacts success found last 24hs</h5>
        <LoadingOliver v-if="loading2" />
        <h2
          v-else
          :class="{ 'alert-danger': isLowSearchingRate(searching_rate) }"
        >
          {{ searching_rate }}%
          <i
            v-if="isLowSearchingRate(searching_rate)"
            class="fas fa-exclamation-circle"
          ></i>
          <i v-else class="fas fa-check-circle"></i>
        </h2>
      </div>
      <div class="col-md-3 text-center card m-2">
        <h5>Pending Call Cold Tasks</h5>
        <LoadingOliver v-if="loading2" />
        <h3 
        v-else
        :class="{ 'alert-danger': isLowPendingColdTask(status[0].cant) }"
        >
          {{status[0].cant}}
          <i
            v-if="isLowPendingColdTask(status[0].cant)"
            class="fas fa-exclamation-circle"
          ></i>
      </h3>
      </div>
      <div class="col-md-3 text-center card m-2">
        <h5>Gmail account creation pending</h5>
        <LoadingOliver v-if="loading2" />
        <h3 v-else>{{result.gmail_pending[0].cant}}</h3>
      </div>
      <div class="col-md-3 text-center card m-2">
        <h5>Outlook account creation pending</h5>
        <LoadingOliver v-if="loading2" />
        <h3 v-else>{{result.outlook_pending}}</h3>
      </div>
      <div class="col-md-3 text-center card m-2">
        <h5>Domain creation pending</h5>
        <LoadingOliver v-if="loading2" />
        <h3 v-else>{{result.domain_buy}}</h3>
      </div>

      <div class="col-md-3 text-center card m-2">
        <h5>Full Enrich Credits</h5>
        <LoadingOliver v-if="loading2" />
        <h2
        v-else
        :class="{ 'alert-danger': isLowEnrichCredits(balanceEnrich) }"
        >
          {{ balanceEnrich.toLocaleString() }}
          <i
            v-if="isLowEnrichCredits(balanceEnrich)"
            class="fas fa-exclamation-circle"
          ></i>
        </h2>
      </div>

    </div>
  </section>
</template>

<script>
import { campaignsService } from "@/_services";

import { mapState, mapActions } from "vuex";
import { statusBadgeMixin, urlMixin, logoMixin } from "@/_mixins/";
import { billingsService, clientsService } from "@/_services";
import LoadingOliver from "@/components/LoadingOliver.vue";

export default {
  data() {
    return {
      campaigns: false,
      loading: true,
      result: false,
      loading2: true,
      hour: 1,
      searching_rate: false,
      speedoMeterValue: false,
      status: false,
      active_targets: false,
      balanceEnrich: 0,
    };
  },
  created() {
    this.refresh();
  },
  props: {},
  methods: {
    refresh(){
    this.loading = true;
    this.loading2 = true;
      campaignsService.getContactsFound(3, 3).then((res) => {
        this.loading = false;
        this.speedoMeterValue = res.contacts_found;
      });
      campaignsService.getCampaignActiveSearching().then((res) => {
        this.loading2 = false;
        this.result = res
        this.searching_rate = res.import_rate.import_rate;
        this.status = res.status;
        this.active_targets = res.active_targets;
        this.balanceEnrich = res.enrich_credits.balance;
      });
    },
    openTarget(order_id) {
      let url = "/orders/" + order_id;
      window.open(url, "_blank");
    },
    isHighStatus(statusItem) {
      return (
        Number(statusItem.business_contact_status_id) === 9 &&
        statusItem.cant > 4000
      );
    },
    isLowSearchingRate(rate) {
      return Number(rate) < 20;
    },
    isLowCampaignsSupplied(campaigns) {
      return Number(campaigns) < 20;
    },
    isLowPendingColdTask(cant){
      return Number(cant) < 1000;
    },
    isLowEnrichCredits(credits){
      return Number(credits) < 40000;
    },
  },
  components: {
    LoadingOliver,
  },
};
</script>

<style>
.alert-danger {
  color: white;
  background-color: red;
}
.alert-success {
  color: white;
  background-color: green;
}
</style>
