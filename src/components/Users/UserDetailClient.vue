<template>
  <div>
    <!-- loading -->
    <div class="col-md-6">
      <div v-if="!hasPermissions('isAgencyManager')">
        <h5 class="ml-0 mr-2 mb-1 font-weight-bold">Rol:</h5>
        <div>
          <select class="form-control" v-model="selected.user.role_id">
            <option value="2">Admin</option>
            <option value="3">Non-admin</option>
            <option value="4">Billing</option>
            <option value="5">Agency</option>
            <option value="7">Referal</option>
            <option value="1-1">Oliver Operational</option>
            <option value="1-2">Account Manager</option>
            <option value="1-3">Account Executive</option>
          </select>
        </div>
      </div>

      <div class="my-3" v-if="!hasPermissions('isAgencyManager')">
        <div class="card p-2 d-flex flex-row align-items-center flex-wrap">
          <h6 class="mb-0 ml-3 mr-2 font-weight-bold">Star:</h6>
          <div>
            <input type="checkbox" v-model="localStar" />
            <small class="ml-2" v-if="!localStar"
              ><i class="icon-star"></i> inactive</small
            >
            <small class="ml-2 text-success" v-if="localStar"
              ><i class="icon-star"></i> active</small
            >
          </div>
          <h6 class="mb-0 ml-3 mr-2 font-weight-bold">Trial period:</h6>
          <div>
            <input type="checkbox" v-model="selected.client.trial_period_ended" />
            <small class="ml-2 text-danger" v-if="trialEnd()">finished</small>
            <small class="ml-2 text-success" v-if="!trialEnd()">active</small>
          </div>
        </div>
      </div>

      <div>
        <div v-if="!hasPermissions('isAgencyManager')">
          <h5 class="my-2">
            <span class="mr-2"> Client Meeting Price €: </span>
          </h5>
          <input
            type="number"
            v-model="selected.client.meeting_price"
            class="form-control"
            min="1"
          />
          <h5 class="my-2">
            <span class="mr-2"> Free trial emails : </span>
          </h5>
          <input
            type="number"
            v-model="selected.client.trial_emails"
            min="1"
            :disabled="trialEnd()"
            class="form-control"
          />
          <h5 class="my-2">
            <span class="mr-2">
              Free trial days : ({{ getFinishDate() }})
            </span>
          </h5>
          <input
            type="number"
            v-model="selected.client.trial_days"
            min="1"
            class="form-control"
            :disabled="trialEnd()"
          />
          <h5 class="my-2">
            <span class="mr-2"> Warm Update : </span>
          </h5>
          <input type="date" v-model="selected.user.warm_update" class="form-control" />
        </div>
        <h5 class="my-2">
          <span class="mr-2"> Link Calendar : </span>
        </h5>
        <input type="text" v-model="selected.user.calendar_link" class="form-control" />
        <h5 class="my-2">
          <span class="mr-2"> Link Landing Page : </span>
        </h5>
        <input type="text" v-model="selected.user.landing_link" class="form-control" />
        <h5 class="my-2">
          <span class="mr-2"> Calendly Token : </span>
        </h5>
        <input type="text" v-model="selected.user.calendly" class="form-control" />
      </div>

      <div class="my-3">
        <div class="mx-auto p-2 card">
          <div class="mt-3">
            <div v-if="mygroups.length > 0">
              <h6 class="text-center font-weight-bold">My current groups</h6>
              <ul class="text-center">
                <li v-for="group in mygroups">
                  {{ group.name }} -
                  {{ getRole(group.team_role_id) }}
                  <i
                    class="icon-close text-danger cursor-pointer"
                    @click="deleteMember(group.id)"
                  ></i>
                </li>
              </ul>
            </div>
            <hr />
            <div v-if="!hasPermissions('isAgencyManager')">
              <h6 class="text-center">Assign Group</h6>
              <span class="mb-1">Select:</span>
              <select
                class="form-control mb-2"
                v-model="group"
                @change="selectGroup"
              >
                <option value="">-none-</option>
                <option v-for="group in groups" :value="group.id">
                  {{ group.name }} ({{ group.client_id }})
                </option>
              </select>
              <span class="mb-1" v-if="!group">Or create:</span>
              <input class="form-control mb-2" type="text" v-model="groupnew" />
            </div>
          </div>
          <div class="mb-3" v-if="group || groupnew">
            <strong class="mr-1">Rol</strong>
            <select class="form-control" v-model="group_role">
              <option value="2">
                Project manager (all opportunities access)
              </option>
              <option value="3">
                Viewer (only calendar opportunity access)
              </option>
              <option value="1">Member (own opportunities access)</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    selected:{
        type: Object,
    },
    star: {
        type: Boolean,
    },
    mygroups: {
        type: Array,
    },
    groups: {
      type: Array,
    },
    deleteMember:{
      type: Function,
      required: true
    },
  },
  data() {
    return {
      group: false,
      groupnew: "",
    };
  },
  computed: {
    localStar: {
      get() {
        return this.star;
      },
      set(value) {
        this.$emit('update:star', value);
      }
    }
  },
  methods:{
    hasPermissions(perm) {
        return this.$store.getters["authentication/hasPermissions"](perm);
    },
    trialEnd() {
      if (this.selected.client.trial_period_ended != "-1") {
        return this.selected.client.trial_period_ended === true;
      }
      return this.selected.client.trial_period_ended;
    },
    getFinishDate() {
      let dateinit = this.selected.client.creation_date;
      dateinit = dateinit.split("-");
      let result = new Date(
        dateinit[0] + "-" + dateinit[1] + "-" + dateinit[2]
      );
      let trialdays;
      if (this.selected.client.trial_days != "-1") {
        trialdays = parseInt(this.selected.client.trial_days);
      } else {
        trialdays = parseInt(this.selected.client.trial_days);
      }
      if (isNaN(trialdays)) trialdays = 0;

      return this.addDays(result, trialdays).toLocaleDateString();
    },
    addDays(date, days) {
      const copy = new Date(Number(date));
      copy.setDate(date.getDate() + days);
      return copy;
    },
    getRole(id) {
      if (id == 1) {
        return "Member";
      }
      if (id == 2) {
        return "Project manager";
      }
      if (id == 3) {
        return "Viewer";
      }
    },
    selectGroup() {
      if (this.group) {
        this.groupnew = "";
      }
    },
  }
};
</script>
