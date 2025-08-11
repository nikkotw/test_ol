<template>
  <div>
    <!-- loading -->
    <div>
      <div
        class="row ml-1"
        v-if="hasPermissions('superAdmin') && userSelectedIsBdrUser"
      >
        <div class="row w-100">
          <div class="col-md-6 mt-3">
            <h5>{{ $t("lang.column.aboutthedecisionmakersyoutarget") }}</h5>
            <div class="row">
              <div class="col-md-9 mb-3">
                <select
                  v-model="selected.user.booker_level_id"
                  class="form-control"
                >
                  <option
                    v-for="level in booker_level"
                    :key="level.id"
                    :value="level.id"
                  >
                    {{ level.label }}
                  </option>
                </select>
              </div>
            </div>
          </div>
          <div class="col-md-6 mt-3">
            <h5 class="mr-1 text-capitalize">
              {{ $t("lang.label.starting_date") }}
            </h5>
            <div class="row">
              <div class="col-md-9 mb-3" v-if="userSelectedIsBdrUser">
                <date-picker
                  id="startDatePicker"
                  class="form-control"
                  v-model="selected.user.starting_date"
                  :config="datePickerConfig"
                  placeholder="Starting Date"
                ></date-picker>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        class="row ml-1"
        v-if="hasPermissions('superAdmin') && userSelectedIsBdrUser"
      >
        <div class="row w-100">
          <div class="col-md-6 mt-3">
            <h5>{{ $t("lang.column.status") }}</h5>
            <div class="row">
              <div class="col-md-9 mb-3">
                <select
                  v-model="selected.user.user_bdr_status_id"
                  class="form-control"
                >
                  <option
                    v-for="status of booker_statuses"
                    :key="status.id"
                    :value="status.id"
                  >
                    {{ status.name }}
                  </option>
                </select>
              </div>
            </div>
          </div>
          <div class="col-md-6 mt-3">
            <h5 class="mr-1 text-capitalize">
              {{ $t("lang.label.last_changes_booker") }}
            </h5>
            <div class="row">
              <div class="col-md-9 mb-3" v-if="userSelectedIsBdrUser">
                <date-picker
                  id="startDatePicker"
                  class="form-control"
                  v-model="selected.user.status_date"
                  :config="datePickerConfig"
                  placeholder="Date"
                  disabled
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        class="row ml-1"
        v-if="hasPermissions('superAdmin') && userSelectedIsBdrUser"
      >
        <div class="row w-100">
          <div class="col-md-6 mt-3">
            <h5 class="mr-1">Booker Manager</h5>
            <div class="row">
              <div class="col-md-9 mb-3">
                <select
                  v-model="selected.user.booker_manager_id"
                  class="form-control"
                >
                  <option
                    v-for="manager in booker_manager"
                    :key="manager.id"
                    :value="manager.id"
                  >
                    {{ manager.name }}
                  </option>
                </select>
              </div>
            </div>
          </div>
          <div class="col-md-6 mt-3">
            <h5 class="mr-1 text-capitalize">
              {{ $t("lang.label.setup_booker_calls") }}
            </h5>
            <div class="row">
              <div class="col-md-9 mb-3" v-if="userSelectedIsBdrUser">
                <select
                  v-model="selected.user.setup_call"
                  class="form-control"
                >
                  <option
                    v-for="calls in booker_calls_setup"
                    :key="calls.id"
                    :value="calls.id"
                  >
                    {{ calls.label }}
                  </option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        class="row"
        v-if="hasPermissions('superAdmin') && userSelectedIsBdrUser"
      >
        <div class="col-12 mt-3">
          <h5 class="mr-1">{{ $t("lang.label.notes") }}</h5>
          <div class="row">
            <div class="col-md-3 mb-3">
              <textarea
                v-model="selected.user.booker_notes"
                class="form-control"
                rows="10"
                placeholder="Write notes here ..."
              ></textarea>
            </div>
          </div>
        </div>
      </div>

      <div class="row mt-4">
        <div class="col-md-6">
          <h5 class="text-capitalize">
            {{ $t("lang.label.contactinfo") }}
          </h5>
          <div class="card p-4 mt-4">
            <div class="px-4">
              <ul>
                <li class="my-4">
                  <i class="icon-building-o mr-3"></i>
                  <span class="font-weight-bold">{{
                    selected.client.name
                  }}</span>
                </li>
                <li class="my-4">
                  <i class="icon-arrow-down mr-3"></i>
                  <span class="">{{
                    selected.user.creation_date | formatDate
                  }}</span>
                </li>
                <li class="my-4">
                  <i class="icon-mail_outline mr-3"></i>
                  <span class="">{{ selected.user.email }}</span>
                </li>
                <li v-if="selected.user.phone != null" class="my-4">
                  <i class="icon-phone mr-3"></i>
                  <span class="">{{ selected.user.phone }}</span>
                </li>
                <li class="my-4">
                  <i class="icon-user-circle-o mr-3"></i>
                  <span class="">{{ selected.user.role_name }}</span>
                </li>
                <li
                  v-if="selected.user.last_connection_date != null"
                  class="my-4"
                >
                  <i class="icon-clock mr-3"></i>
                  <span class="">{{ selected.user.last_connection_date }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div
        class="col-md-3 my-4"
        v-if="active || !selected.user.verificationcode"
      >
        <div class="card p-4">
          <h5 class="my-2" v-if="!hasPermissions('isAgencyManager')">
            <span class="mr-2"> Account Verified </span>
            <i class="text-success icon-checkmark"></i>
          </h5>
          <div v-if="selected.user.login_attempt < 4">
            <div>
              <h5>
                <span class="mr-2"> Account Active </span>
                <i class="text-success icon-checkmark"></i>
              </h5>
              <small
                >Remaining attempts:
                {{ 4 - selected.user.login_attempt }}
              </small>
            </div>
          </div>
          <div v-if="selected.user.login_attempt == 4">
            <div>
              <h5>
                <span class="mr-2"> Account Blocked </span>
                <i class="text-danger icon-close"></i>
              </h5>
              <small class="text-danger"
                >( Account locked for repeated attempts )</small
              >
            </div>
            <button @click="unBlock()" class="mt-3 btn btn-sm btn-success">
              unblock
            </button>
          </div>
        </div>
      </div>

      <div
        class="col-md-3 my-4"
        v-if="!active && selected.user.verificationcode"
      >
        <div class="card p-4">
          <h5 class="my-2">
            <span class="mr-2"> Account not verified yet. </span>
            <i class="text-danger icon-close"></i>
          </h5>
          <h5>
            Code verification
            <small class="ml-1">
              {{ selected.user.verificationcode }}
            </small>
          </h5>
          <button
            @click="approveVerification()"
            class="ml-1 btn btn-sm btn-primary"
          >
            Force activation
            <i class="text-white icon-checkmark"></i>
          </button>
          <small class="ml-1"> active this account without verification.</small>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { usersService, bookersService } from "@/_services";
export default {
  props: {
    selected: {
      type: Object,
    },
    bdr_status: {
      type: String,
    },
    unBlock: {
      type: Function,
      required: true,
    },
  },
  data() {
    return {
      datePickerConfig: {
        format: "YYYY-MM-DD",
        useCurrent: false,
      },
      booker_statuses: null,
      booker_manager: null,
      active: false,
      booker_calls_setup: [
        { id: "1", label: "1" },
        { id: "2", label: "2" },
        { id: "3", label: "3" },
        { id: "4", label: "4" },
        { id: "5", label: "5" },
        { id: "6", label: "6" },
        { id: "7", label: "7" },
        { id: "8", label: "8" },
        { id: "9", label: "9" },
        { id: "10", label: "10" },
        { id: "11", label: "11" },
        { id: "12", label: "12" },
        { id: "13", label: "13" },
        { id: "14", label: "14" },
        { id: "15", label: "15" },
        { id: "16", label: "16" },
        { id: "17", label: "17" },
        { id: "18", label: "18" },
        { id: "19", label: "19" },
        { id: "20", label: "20" },
      ],
      booker_level: [
        { id: 1, label: "1" },
        { id: 2, label: "2" },
        { id: 3, label: "3" },
        { id: 4, label: "4" },
        { id: 5, label: "5" },
        { id: 6, label: "6" },
        { id: 7, label: "7" },
        { id: 8, label: "8" },
        { id: 9, label: "9" },
        { id: 10, label: "10" },
      ],
    };
  },
  created() {
    this.getBookerStatuses();
    this.getBookerManager();
  },
  computed: {
    userSelectedIsBdrUser() {
      return this.selected.user.team_role_id == 2 &&
        this.selected.user.role_id == 2
        ? true
        : false;
    },
  },
  methods: {
    hasPermissions(perm) {
      return this.$store.getters["authentication/hasPermissions"](perm);
    },
    getBookerStatuses() {
      usersService
        .getBookerStatuses()
        .then((res) => {
          this.booker_statuses = res.result;
          this.booker_statuses[3].name = this.$t("lang.column.booker_essai");
        })
        .catch((err) => console.log(err));
    },
    getBookerManager() {
      bookersService
        .getBookerManager()
        .then((response) => {
          if (response.status === 200 && response.result.list) {
            this.booker_manager = response.result.list;
          } else {
            this.booker_manager = [];
          }
        })
        .catch((err) => console.log(err));
    },
    approveVerification() {
      this.active = true;
      usersService.verificationCodeAdmin(this.selected.user.id);
    },
  },
};
</script>

<style></style>
