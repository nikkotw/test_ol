<template>
  <div>
    <!-- loading -->
    <div>
      <div
        class="col-md-6 my-2"
        v-if="hasPermissions('superAdmin') && userSelectedIsBdrUser"
      >
        <div class="form-group">
          <h5 class="my-2 font-weight-bold">{{$t("lang.label.clients")}} :</h5>
          <treeselect
            v-model="selected.user.client_bdr_ids"
            :options="filteredClients"
            :multiple="true"
            :searchable="true"
            :clearable="true"
            :loading="isLoading"
            :max="3"
            placeholder="Search and select clients"
            label="label"
            track-by="id"
            @input="limitSelectedClients"
            @search-change="onSearchChange"
          >
          </treeselect>
        </div>
      </div>

      <div class="col-md-6 my-2" v-if="userSelectedIsBdrUser">
        <h5 class="my-2 font-weight-bold">
          {{ $t("lang.column.targets") }} :
        </h5>
        <treeselect
          v-model="selected.user.bdr_target_ids"
          :options="filteredTargets"
          :multiple="true"
        >
        </treeselect>
      </div>

      <div class="col-md-6 my-2" v-if="userSelectedIsBdrUser">
        <h5 class="my-2 font-weight-bold">
          {{ $t("lang.label.language_spoken") }} :
        </h5>
        <treeselect v-model="selected.user.spoken_language_ids" :options="spokenLangs" :multiple="true">
        </treeselect>
      </div>

      <div class="col-md-6 mt-2" v-if="userSelectedIsBdrUser">
        <div class="form-group">
          <h5 class="my-2 font-weight-bold">
            {{ $t("lang.label.manager_temperature") }} :
          </h5>
          <treeselect
            v-model="selected.user.link_temperatures_ids"
            :options="temperatureStatuseOptions"
            :multiple="true"
          >
          </treeselect>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Treeselect from "@riophae/vue-treeselect";
export default {
    components:{
        Treeselect,
    },
    props:{
        selected:{
            type: Object,
        },
        filteredClients:{
            type: Array,
        },
        loading:{
            type: Boolean,
        },
        clients:{
            type: Array,
        },
        filteredTargets:{
            type: Array,
        },
        spokenLangs:{
            type: Array,
        },
        temperatureStatuseOptions:{
            type: Array,
        },
    },
    data(){
        return{
            isLoading: false,
        }
    },
    computed:{
        userSelectedIsBdrUser() {
        return this.selected.user.team_role_id == 2 &&
            this.selected.user.role_id == 2
            ? true
            : false;
        },
    },
    methods:{
        hasPermissions(perm) {
            return this.$store.getters["authentication/hasPermissions"](perm);
        },
        limitSelectedClients(newValue) {
            if (newValue.length > 3) {
                // Evita agregar más de 3
                newValue.splice(3);
            }
            this.select.user.client_bdr_ids = newValue;
        },
        onSearchChange(searchQuery) {
            if (searchQuery.length > 1) {
                const query = searchQuery.toLowerCase();
                this.filteredClients = this.clients.filter((client) =>
                client.label.toLowerCase().includes(query)
                );
            } else {
                this.filteredClients = [];
            }
        },
    }
};
</script>

<style></style>
