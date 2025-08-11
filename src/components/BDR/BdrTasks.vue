<template>
  <main class="w-100">
    <modal name="aiscript" class="modal-preview p-4" :resizable="true" height="auto" width="80%" :scrollable="true"
      :max-width="400" style="z-index: 10">


      <div v-if="oppLoading" class="text-center">
          <span class="loadingres spinner-border loading-spinner"></span>
          <br />
          Loading opportunity...
          
      </div>
      <!--  Cabezera -->
      <div v-if="!oppLoading">
        <div class="p-4 my-4 text-center text-secondary">
           <div class="row" v-if="pushButton">
              <div class="col-md-8 text-left">
                <div class="d-flex flex-row">
                  <img :src="existAvatarEnterprice" alt="" class="mr-3 headerModalImg" />
                  <div>
                    <span>{{ $t("lang.label.represented_for") }} :</span>
                    <h4 class="font-weight-bold m-0">
                      {{ opportunity.link.c_name }}
                    </h4>
                    <small class="text-primary"><a :href="opportunity.link.website" target="_blank">{{
                      opportunity.link.website
                    }}</a></small>
                    <div></div>
                  </div>
                  <span>
                    <small class="font-weight-bold">
                      {{
                         opportunity.link.short_description
                        
                      }}
                    </small>
                    <button v-if="
                      opportunity.link.short_description != null &&
                      opportunity.link.short_description.length > limit
                    " @click="toggleExpand()" :class="showMore
                          ? 'btn btn-danger ml-2 py-0 px-2'
                          : 'btn btn-primary ml-2 py-0 px-2'
                        ">
                      <i :class="showMore ? 'icon-minus' : 'icon-plus'"></i>
                    </button>
                  </span>
                </div>
              </div>
              <!-- <div v-if="prospector" class="col-md-4 d-flex justify-content-end">
                <div class="px-5 text-left">
                  <span>{{ $t("lang.label.email_send_for") }} :</span>
                  <h5 class="font-weight-bold m-0">
                    {{ prospector.label_from }}
                  </h5>
                  <small>{{ prospector.email }}</small>
                </div>
              </div> -->
            </div>
          <hr />

          <!-- 📌 Menú de Opciones -->
          <div class="row py-3 mt-3" v-if="pushButton">
            <div class="col-3">
              <div class="my-2">
                <select :key="refreshButtonAI" v-model="selectedBusinessContact" @change="getSpeach(false)"
                  class="form-control">
                  <option v-for="status in opportunity.business_contacts" :key="status.id" :value="status">
                    {{ status.name }} ( {{ status.email }})
                  </option>
                </select>
                <div class="w-100 text-center p-2 mt-3" v-if="selectedBusinessContact">
                  <!-- <img :src="opportunity.business.avatar ? opportunity.business.avatar : '@/assets/images/emptyperson.png'" alt="contact" class="rounded-circle headerModalImg" /> -->
                  <img src="@/assets/images/emptyperson.png" width="80px" alt="contact"
                      class="rounded-circle mb-2 headerModalImg" />
                  <strong>
                    <h5 class="mb-1">{{ selectedBusinessContact.name }}</h5>
                  </strong>
                  <div class="mb-2">
                    <small>
                      <h6 class="m-0">
                        {{ selectedBusinessContact.job }}
                      </h6>
                    </small>
                    <div class="mb-1">
                      <span>
                        <h6 class="m-0">
                          {{ opportunity.business.name }}
                        </h6>
                      </span>
                    </div>
                    <div class="d-flex flex-row justify-content-center">
                      <img v-if="opportunity.business.logo" :src="opportunity.business.logo" alt="icon-logo"
                        class="mr-2 rounded bodyModalIcon" />
                      <p>{{ opportunity.business.alias }}</p>
                    </div>
                  </div>
                  <div>
                    <button v-if="selectedBusinessContact.phone" class="btn btn-success px-4 mb-3" @click="call()">
                      <small><i class="icon-phone"></i>
                        {{ selectedBusinessContact.phone }}</small>
                      <br />{{ $t("lang.task.start_call") }}
                    </button>
                    <div v-if="hasPhones">
                      <button v-for="(phone, index) in phoneList" :key="index" class="btn btn-success px-4 mb-3"
                        @click="call(phone)">
                        <small><i class="icon-phone"></i>
                          {{ phone.trim() }}</small><br />
                        {{ $t("lang.task.start_call") }}
                      </button>
                    </div>

                    <span v-if="
                      !selectedBusinessContact.event_phone &&
                      !selectedBusinessContact.phone
                    " class="text-danger">
                      <button @click="findPhoneNumber(selectedBusinessContact)" class="btn btn-sm btn-primary">
                        {{
                          loadingPhone
                            ? "Searching...Please wait"
                            : "Find phone number"
                        }}
                      </button>
                    </span>
                  </div>
                </div>
                <hr class="m-0" />
              </div>
              <div class="card">
                <div class="list-group">
                  <a href="#" class="list-group-item list-group-item-action" @click="answersIndex = 99"
                    :class="answersIndex == 99 ? 'active' : ''">
                    Main Script
                     <span v-if="this.openAiAnswers[0].loading"
                      class="loadingres spinner-border loading-spinner ml-2"></span>
                  </a>
                  <a href="#" class="list-group-item list-group-item-action" @click="answersIndex = 0"
                    :class="answersIndex == 0 ? 'active' : ''">
                    Je ne suis pas intéréssé
                    <span v-if="this.openAiAnswers[1].loading"
                      class="loadingres spinner-border loading-spinner ml-2"></span>
                  </a>
                  <a href="#" class="list-group-item list-group-item-action" @click="answersIndex = 1"
                    :class="answersIndex == 1 ? 'active' : ''">
                    Envoyez-moi un e-mail
                    <span v-if="this.openAiAnswers[2].loading"
                      class="loadingres spinner-border loading-spinner ml-2"></span>
                  </a>
                  <a href="#" class="list-group-item list-group-item-action" @click="answersIndex = 2"
                    :class="answersIndex == 2 ? 'active' : ''">
                    Numéro de téléphone ?
                    <span v-if="this.openAiAnswers[3].loading"
                      class="loadingres spinner-border loading-spinner ml-2"></span>
                  </a>
                  <a href="#" class="list-group-item list-group-item-action" @click="answersIndex = 3"
                    :class="answersIndex == 3 ? 'active' : ''">
                    Je rentre en réunion
                    <span v-if="this.openAiAnswers[4].loading"
                      class="loadingres spinner-border loading-spinner ml-2"></span>
                  </a>
                  <a href="#" class="list-group-item list-group-item-action" @click="answersIndex = 4"
                    :class="answersIndex == 4 ? 'active' : ''">
                    Nous faisons cela en interne
                    <span v-if="this.openAiAnswers[5].loading"
                      class="loadingres spinner-border loading-spinner ml-2"></span>
                  </a>
                  <a href="#" class="list-group-item list-group-item-action" @click="answersIndex = 5"
                    :class="answersIndex == 5 ? 'active' : ''">
                    Je ne suis pas la bonne personne
                    <span v-if="this.openAiAnswers[6].loading"
                      class="loadingres spinner-border loading-spinner ml-2"></span>
                  </a>
                  <!-- <a href="#" class="list-group-item list-group-item-action"
                    @click="answersIndex = 6"
                    :class="answersIndex == 6 ? 'active' : ''">
                    Calendar
                  </a> -->
                </div>
              </div>
            </div>

            <!-- 📌 Texto del Script -->
           <!-- 📌 Texto del Script -->
              <div class="col-5">
                <div class="card p-3">
                  <div v-if="answersIndex != 6 && !checkLoading() && !loadingSpeach">
                    <pre> {{ getOpenAiResult() }}</pre>
                  </div>
                  <div class="w-50 p-2 m-2" v-else>
                    <span class="loadingres spinner-border loading-spinner ml-2"></span>
                  </div>

                  <!-- <button
                    class="btn btn-sm btn-success"
                    @click="getSpeach()"
                    v-if="
                      !openprompt &&
                      pushButton &&
                      currentUser.role_id == 1 &&
                      answersIndex != 6
                    "
                  >
                    View Prompt
                  </button> -->

                  <strong
                    v-if="
                      !checkLoading &&
                      !getOpenAiPrompt() &&
                      opportunity.link.userBilling
                    "
                    class="text-danger"
                    ><i class="icon icon-warning"></i> The prompt for
                    opportunities in
                    {{  getLanguage(opportunity.link.userBilling.language_id) }}
                    language has not yet been configured. Please inform the
                    person in charge of this.</strong>

                  <div v-if="openprompt">
                    <h3>Prompt</h3>
                    <pre>{{ getOpenAiPrompt() }}</pre>
                  </div>
                </div>
              </div>

            <!-- 📌 Calendario -->
            <div class="col-4">
              <div class="card p-3">
                <div v-if="!checkCalendly()">
                  <EmbedCalendar v-if="opportunity.link.user_id" :currentBusinessContact="currentBusinessContact"
                    :businessName="opportunity.business.name" :user_id="opportunity.link.user_id"
                    :link_hash="getLinkId()" />
                </div>

                <div v-if="checkCalendly()">
                  <iframe :src="opportunity.campaignTokens.my_calendar_link.value" frameborder="0"
                    style="width: 100%; height: 1000px"></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

    </modal>
    <LoadingSpinner v-if="!completeLoading" />
    <div v-else>
      <div class="col-12 px-0" v-if="withIputRange">
        <div class="container-fluid w-100 mb-3 p-3 border  bg-white rounded stats-wrapper">
          <div class="d-flex flex-wrap">
            <!-- FILA 1 -->

            <!-- DATE FROM -->
            <div class="w-50 input-group input-group-sm p-1">
              <div class="input-group-prepend">
                <span class="input-group-text" id="inputGroup-sizing-sm">From</span>
              </div>
              <date-picker id="startDatePicker" class="form-control" v-model="filters.range.startDate"
                :config="datePickerConfig" placeholder="Start Date"></date-picker>

              <!-- DATE TO -->
              <div class="input-group-prepend">
                <span class="input-group-text" id="inputGroup-sizing-sm">to</span>
              </div>
              <date-picker id="endDatePicker" class="form-control" v-model="filters.range.endDate"
                :config="datePickerConfigEndDate" placeholder="End Date"></date-picker>
            </div>

            <!-- FILA 2 -->
            <!-- BDR -->
            <div class="w-50 input-group input-group-sm p-1 treeselect-wrapper"
              v-if="['1', '9'].includes(currentUser.role_id)">
              <div class="input-group-prepend">
                <span class="input-group-text" id="inputGroup-sizing-sm">BDR</span>
              </div>
              <treeselect v-model="filters.bdrUserFilter" :options="bdrUserOptions" :normalizer="normalizeOptions"
                :multiple="true" class="form-control inline-table">
              </treeselect>
            </div>

            <!-- FILA 3 -->

            <!-- TASK TYPE -->
            <div class="w-25 input-group input-group-sm p-1 treeselect-wrapper">
              <div class="input-group-prepend">
                <span class="input-group-text" id="inputGroup-sizing-sm">{{ $t("lang.label.filter-task_type") }}</span>
              </div>
              <treeselect v-model="filters.taskTypeFilter" :options="taskTypeOptions" :multiple="true"
                class="form-control inline-table">
              </treeselect>
            </div>

            <!-- FILTER TEMPERATURE -->
            <div class="w-25 input-group input-group-sm p-1 treeselect-wrapper">
              <div class="input-group-prepend">
                <span class="input-group-text" id="inputGroup-sizing-sm">{{ $t("lang.label.filter-temperature_status")
                }}</span>
              </div>
              <treeselect v-model="filters.temperatureStatusFilter" :options="temperatureStatuseOptions"
                :multiple="true" class="form-control inline-table">
              </treeselect>
            </div>

            <!-- OPP STATUS -->
            <div class="w-25 input-group input-group-sm p-1 treeselect-wrapper">
              <div class="input-group-prepend">
                <span class="input-group-text" id="inputGroup-sizing-sm">{{ $t("lang.label.filter-opp_status") }}</span>
              </div>
              <treeselect v-model="filters.oppStatusFilter" :options="oppStatusOptions" :multiple="true"
                class="form-control inline-table">
              </treeselect>
            </div>

            <!-- MEETING -->
            <div class="w-25 input-group input-group-sm p-1 treeselect-wrapper">
              <div class="input-group-prepend">
                <span class="input-group-text" id="inputGroup-sizing-sm">{{ $t("lang.label.filter-meet_planned")
                }}</span>
              </div>
              <treeselect v-model="filters.withMeeting" :options="withMeetingOptions" :multiple="true"
                class="form-control inline-table">
              </treeselect>
            </div>

            <!-- CLIENTS -->
            <div class="w-25 input-group input-group-sm p-1 treeselect-wrapper">
              <div class="input-group-prepend">
                <span class="input-group-text" id="inputGroup-sizing-sm">
                  Clients
                </span>
              </div>
              <treeselect v-model="filters.client" class="form-control inline-table" :options="filteredClients"
                :multiple="false" :searchable="true" :clearable="true" :loading="isLoading"
                placeholder="Search and select clients" label="label" track-by="id" @search-change="onSearchChange">
              </treeselect>
            </div>

            <!-- TASKS OUTPUT -->
            <div class="w-25 input-group input-group-sm p-1 treeselect-wrapper">
              <div class="input-group-prepend">
                <span class="input-group-text" id="inputGroup-sizing-sm">
                  Task Output
                </span>
              </div>
              <treeselect v-model="filters.taskOutputFilter" :options="taskOutputOptions" :multiple="true"
                class="form-control inline-table">
              </treeselect>
            </div>

            <div class="w-25 p-1 ml-auto">
              <div class="col-md-12 d-flex justify-content-end my-2">
                <button class="btn btn-success" :disabled="!completeLoading" @click="getBdrTaskList()">
                  <i class="icon-calendar-check-o mr-2"></i>
                  <small>
                    {{ $t("lang.label.letsgetstarted") }}
                  </small>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-12 w-100 mb-3 card p-2">
        <div v-if="completeLoading && total > 0" class="row">
          <div class="col-md-12">
            <div class="bd-highlight">
              {{ $t("lang.label.tasks") }}:
              <small v-if="!total" class="ml-1 text-primary">{{ $t("lang.search.calculating") }}...</small>
              <strong v-else>{{ total }}</strong>

              <span class="ml-2 mr-1">{{ capitalizeFirstLetter($t("lang.label.actions")) }}:</span>
              <small v-if="!total_actions" class="ml-1 text-primary">{{ $t("lang.search.calculating") }}...</small>
              <strong v-else>{{ total_actions }}</strong>
            </div>
            <div class="text-center mb-2">
              <Pagination :total="total" :totalpage="bdrTaskListQty" :model="pagination" :limit="false"
                :color="'primary'" @changePage="getBdrTaskList" key="paginationkey"></Pagination>
            </div>
          </div>
        </div>

        <div class="col-md-12 px-0 mx-0 table-responsive">
          <Table :key="3232323" :headers="simpleheader" :cols="simplecols" :data="list" :checkbox="false"
            :notselect="true" :model="[]" @goToOpportunity="goToOpportunity" @goToAgency="goToAgency"
            @showEmail="showEmail" @showCall="showCall" @showTranscriptions="showTranscriptions"
            @getOpportunityById="getOpportunity" @setTasksInFake="setTasksInFake" @setScoreInTasks="setScoreInTasks">
          </Table>
        </div>
      </div>
    </div>
    <Modal :name="'showMail'" :size="'60'" :close="true">
      <div class="bg-custon-gray rounded p-3">
        <div class="row rowborder not-Margin mt-2 mb-1">
          <div class="col-12">
            <div class="">
              <div class="input-group">
                <div class="input-group-prepend">
                  <span class="input-group-text" id="inputGroup-sizing-default">From:</span>
                </div>
                <input id="input_subject" v-model="email.from" type="text" :disabled="true" class="form-control input-b"
                  aria-label="Sizing example input" aria-describedby="inputGroup-sizing-default" />
              </div>
            </div>
          </div>
        </div>
        <div class="row rowborder not-Margin mt-2 mb-1">
          <div class="col-12">
            <div class="">
              <div class="input-group">
                <div class="input-group-prepend">
                  <span class="input-group-text" id="inputGroup-sizing-default">To:</span>
                </div>
                <input id="input_subject" v-model="email.to" type="text" :disabled="true" class="form-control input-b"
                  aria-label="Sizing example input" aria-describedby="inputGroup-sizing-default" />
              </div>
            </div>
          </div>
        </div>
        <div class="row rowborder not-Margin mt-2 mb-1">
          <div class="col-12">
            <div class="">
              <div class="input-group">
                <div class="input-group-prepend">
                  <span class="input-group-text" id="inputGroup-sizing-default">Subject:</span>
                </div>
                <input id="input_subject" v-model="email.subject" type="text" :disabled="true"
                  class="form-control input-b" aria-label="Sizing example input"
                  aria-describedby="inputGroup-sizing-default" />
              </div>
            </div>
          </div>
        </div>
        <div class="row rowborder not-Margin mt-2 mb-1">
          <div class="col-12">
            <p v-html="email.message"></p>
          </div>
        </div>
      </div>
    </Modal>

    <Modal :name="'showCalls'" :size="'60'" :close="true">
      <div class="px-3">
        <h2>CALLS</h2>
        <div class="card mt-2" v-for="(call, index) in callsToShow">
          <div class="card-body d-flex justify-content-center align-items-center">
            <span :class="call == 'ANSWERED'
              ? 'badge badge-success'
              : 'badge badge-danger'
              " class="mr-2">{{ call }}</span>
            <div v-if="callsRecords[index]" class="ml-3">
              <audio ref="audio" v-if="callsRecords[index]" :src="callsRecords[index]" controls></audio>
            </div>
          </div>
        </div>
      </div>
    </Modal>
    <Modal :name="'transcription-modal'" :size="'90'" :max-width="'650'" :close="true">
      <div class="px-3" v-for="transcription in transcriptions" :key="2231">

        <div v-html="transcription"></div>

      </div>
    </Modal>
  </main>
</template>

<script>
import { mapState, mapActions } from "vuex";
import { monitorService } from "@/_services";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import { notificationService, usersService, opportunitiesService,businessContactsService,openaiService } from "@/_services";
import Table from "@/components/Common/Table.vue";
import Pagination from "@/components/Common/Pagination.vue";
import moment from "moment";
import Treeselect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import emptyperson from "@/assets/images/emptyperson.png";
import { statusBadgeMixin } from "@/_mixins/";
import EmbedCalendar from "@/components/Calendar/EmbedCalendar.vue";
import Modal from "@/components/Common/Modal.vue";

export default {
  name: "BdrTasks",
  components: { Table, Pagination, LoadingSpinner, Treeselect, EmbedCalendar, Modal },
  props: {
    condition: {
      type: String,
      default: "all"
    },
    targetId: {
      type: String,
      default: "0"
    },
    withMeeting: {
      type: Array,
      default: null
    },
    withIputRange: {
      type: Boolean,
      default: true
    },
    clientId: {
      type: [Number, String],
      default: null
    },
    withTaskType: {
      type: Array,
      default: null
    }

  },
  mixins: [statusBadgeMixin],
  data() {
    return {
      currentLinkId:0,
      currentBusinessContact: false,
      loadingSpeach: false,
      openprompt: false,
      loadingPhone: false,
      opportunity: {},
      pushButton: true,
      selectedBusinessContact: null,
      isLoading: false,
      showMore: false,
      answersIndex: 99,
      clients: [],
      openAiAnswers: [
        {
          answersIndex: 99,
          prompts: false,
          result: "",
          promptResult: "",
          loading: false,
        },
        {
          answersIndex: 0,
          prompts: "callprompt_notinterest",
          result: "",
          promptResult: "",
          loading: false,
        },
        {
          answersIndex: 1,
          prompts: "callprompt_sendemail",
          result: "",
          promptResult: "",
          loading: false,
        },
        {
          answersIndex: 2,
          prompts: "callprompt_phonenumber",
          result: "",
          promptResult: "",
          loading: false,
        },
        {
          answersIndex: 3,
          prompts: "callprompt_inmeeting",
          result: "",
          promptResult: "",
          loading: false,
        },
        {
          answersIndex: 4,
          prompts: "callprompt_intern",
          result: "",
          promptResult: "",
          loading: false,
        },
        {
          answersIndex: 5,
          prompts: "callprompt_norightperson",
          result: "",
          promptResult: "",
          loading: false,
        },
      ],
      answersIndex: 99,
      filteredClients: [],
      withMeetingOptions: [
        { id: 1, label: this.$t("lang.button.yes") },
        { id: 0, label: this.$t("lang.label.no") }
      ],
      completeLoading: false,
      total: 10,
      refreshButtonAI: 2,
      total_actions: 0,
      pagination: {
        imported: false,
        refreshlist: false,
        selectfirst: false,
        cantPerPage: 25,
        currentPage: 1
      },
      list: [],
      email: {},
      bdrUserOptions: [],
      taskTypeOptions: [
        {
          id: "coldphoning",
          label: this.$t("lang.task.callcontact_title")
        },
        {
          id: "manualanswer",
          label: this.$t("lang.task.manualanswer_title")
        },
        {
          id: "reminder",
          label: "Reminder Task"
        },
        {
          id: "absent",
          label: "Absent Event"
        },
        {
          id: "calendar",
          label: "Calendar activity with no event"
        },
        {
          id: "cancelled",
          label: "Cancelled Event"
        }
      ],
      temperatureStatuseOptions: [
        {
          id: "1",
          label: "Urgent"
        },
        {
          id: "2",
          label: "Positive"
        },
        {
          id: "3",
          label: "Introduction"
        },
        {
          id: "4",
          label: "Wrong contact"
        },
        {
          id: "5",
          label: "Negative"
        },
        {
          id: "6",
          label: "Calendar inspection"
        },
        {
          id: "7",
          label: "Reschedule"
        },
        {
          id: "8",
          label: "Cold"
        },
        {
          id: "9",
          label: "Other Answer"
        }
      ],
      oppStatusOptions: [
        {
          id: "canceled",
          label: "Canceled"
        },
        {
          id: "absent",
          label: "Absent"
        },
        {
          id: "on",
          label: "On"
        },
        {
          id: "off",
          label: "Off"
        }
      ],
      taskOutputOptions: [
        {
          id: 1,
          label: "Meeting Booked",
        },
        {
          id: 2,
          label: "Call back",
        },
        {
          id: 3,
          label: "No answer",
        },
        {
          id: 4,
          label: "No phone",
        },
        {
          id: 5,
          label: "No interest",
        },
      ],
      domainhttpsindex: 32322332,
      limit: 120,
      lastFilters: [],
      callsToShow: [],
      transcriptions: [],
      oppLoading: true,
      callsRecords: [],
        temperatureBgColors: [
        {
          id: 1,
          prompt: "callprompt_urgent",
          label: "Urgent",
          bgColor: "#008000",
          textColor: "#FFFFFF",
          description:
            "The prospect appears to be looking to schedule a meeting",
        },
        {
          id: 2,
          prompt: "callprompt_positive",
          label: "Positive",
          bgColor: "#008000",
          textColor: "#FFFFFF",
          description: "The prospect seems open to a meeting",
        },
        {
          id: 3,
          prompt: "callprompt_introduction",
          label: "Introduction",
          bgColor: "#0000FF",
          textColor: "#FFFFFF",
          description: "We received a manual reply from the prospect",
        },
        {
          id: 4,
          label: "Wrong Contact",
          bgColor: "#0000FF",
          textColor: "#FFFFFF",
          description: "We received a manual reply from the prospect",
        },
        {
          id: 5,
          label: "Negative",
          bgColor: "#0000FF",
          textColor: "#FFFFFF",
          description: "We received a manual reply from the prospect",
        },
        {
          id: 6,
          prompt: "callprompt_inspection",
          label: "Calendar Inspection",
          bgColor: "#00FFFF",
          textColor: "#000000",
          description: "The prospect has been on the customer's agenda",
        },
        {
          id: 7,
          prompt: "callprompt_absent",
          label: "Reschedule",
          bgColor: "#FFFF00",
          textColor: "#000000",
          description: "Rescheduling a meeting",
        },
        {
          id: 8,
          prompt: "callprompt_cold",
          label: "Cold",
          bgColor: "#C0C0C0",
          textColor: "#FFFFFF",
          description: "No interaction has yet been detected.",
        },
        {
          id: 9,
          prompt: "callprompt_otheranswer",
          label: "Other Answer",
          bgColor: "#FF9966",
          textColor: "#000000",
          description: "We received a manual reply with other answer.",
        },
      ],
      filters: {
        client: null,
        taskOutputFilter: [],
        bdrUserFilter: [],
        taskTypeFilter: [],
        oppStatusFilter: [],
        temperatureStatusFilter: [],
        targetId: this.targetId,
        withMeeting: [],
        range: {
          startDate: moment()
            .subtract(1, "days")
            .format("YYYY-MM-DD"),
          endDate: moment().format("YYYY-MM-DD")
        }
      },
      simpleheader: [
        {
          label: this.$t("lang.column.evaluation"),
          class: "overflowhide",
          size: "148px",
          permission: ["superAdmin"],
        },
        {
          label: this.$t("lang.column.creationdate"),
          class: "overflowhide"
        },
        {
          label: "BDR",
          class: "overflowhide"
        },
        {
          label: "Type",
          class: "overflowhide"
        },
        {
          label: "Tasks Done",
          class: "overflowhide",
        },
        {
          label: "Action",
          class: "overflowhide"
        },
        {
          label: "Opportunity ID",
          class: "overflowhide"
        },
        {
          label: "Opportunity",
          class: "overflowhide"
        },
        {
          label: "Script",
          class: "overflowhide"
        },
        {
          label: "Date close",
          class: "overflowhide"
        },
        {
          label: "Client",
          class: "overflowhide"
        },
        {
          label: "Client Status",
          class: "overflowhide",
        },
        {
          label: "Opportunity Temperature",
          class: "overflowhide"
        },
        {
          label: "Task Output",
          class: "overflowhide"
        },
        {
          label: "Meeting Planned",
          class: "overflowhide"
        },
        {
          label: "Winner",
          class: "overflowhide"
        },
        {
          label: "Contact name",
          class: "overflowhide"
        },
        {
          label: "Contact phone",
          class: "overflowhide"
        }
        // {
        //   label: "Call",
        //   class: "overflowhide",
        // },
      ],
      simplecols: [
        [
          {
            value1: "task_fake",
            value2: "task_score",
            btnId: "notification_id",
            type:"evaluationTasks",
            emit1: "setTasksInFake",
            emit2: "setScoreInTasks"
          },
        ],
        [
          {
            value: "created",
            class: "text-primary"
          }
        ],
        [
          {
            value: "bdr_name",
            class: "text-primary"
          }
        ],
        [
          {
            value: "task_type",
            class: "text-primary"
          }
        ],
        [
          {
            value: "tasks_done",
            class: "text-primary",
          },
        ],
        [
          {
            value_if: "transcription_ai_result",
            value: "transcription_ai_result",
            type: "itemBadge",
            class: "badge badge-primary",
            colors: [
              {
                id: 'no pitch',
                label: "No pitch",
                bgColor: "#008000",
                textColor: "#FFFFFF"
              },
              {
                id: 'no need',
                label: "No need",
                bgColor: "#008000",
                textColor: "#FFFFFF"
              },
              {
                id: 'not the moment',
                label: "Not the moment",
                bgColor: "#0000FF",
                textColor: "#FFFFFF"
              },
              {
                id: 'not the right person',
                label: "not the right person",
                bgColor: "#0000FF",
                textColor: "#FFFFFF"
              },
              {
                id: 'already with competitor',
                label: "already with competitor",
                bgColor: "#0000FF",
                textColor: "#FFFFFF"
              },
              {
                id: 'other',
                label: "Other",
                bgColor: "#FF9966",
                textColor: "#000000"
              }
            ]
          },
          {
            type: "multiple",
            conditions: [
              // {
              //   badges: [
              //     {
              //       badge_if: "transcription_ai_result",
              //       badge_value: "no pitch",
              //       badge_class: "badge badge-danger text-white mr-2",
              //       badge_label: "No pitch"
              //     },
              //     {
              //       badge_if: "transcription_ai_result",
              //       badge_value: "no need",
              //       badge_class: "badge badge-secondary text-white",
              //       badge_label: "No need"
              //     },
              //     {
              //       badge_if: "transcription_ai_result",
              //       badge_value: "not the moment",
              //       badge_class: "badge badge-warning text-white",
              //       badge_label: "Not the moment"
              //     },
              //     {
              //       badge_if: "transcription_ai_result",
              //       badge_value: "not the right person",
              //       badge_class: "badge badge-black text-white",
              //       badge_label: "Not the right person"
              //     },
              //     {
              //       badge_if: "transcription_ai_result",
              //       badge_value: "already with competitor",
              //       badge_class: "badge badge-primary text-white",
              //       badge_label: "Already with competitor"
              //     },
              //      {
              //       badge_if: "transcription_ai_result",
              //       badge_value: "other",
              //       badge_class: "badge badge-secondary text-white",
              //       badge_label: "Other"
              //     }
              //   ]
              // },
              {
                value_if: "transcription_ai_result",
                value: "No pitch",
                class: "icon-check1 text-success mr-2",
                type: "icon",
                type2: "emit",
                emit: "showTranscriptions",
              },
              {
                value_if: "transcription_ai_result",
                value: "No need",
                class: "icon-cross text-danger mr-2",
                type: "icon",
                type2: "emit",
                emit: "showTranscriptions",
              },
              {
                value_if: "transcription_ai_result",
                value: "Not the right person",
                class: "icon-cross text-warning mr-2",
                type: "icon",
                type2: "emit",
                emit: "showTranscriptions",
              },
              {
                value_if: "record",
                value_audio: "record",
                type: "audio"
              },
              {
                value_if: "has_transcription",
                value: "1",
                class: "icon-bars text-primary mr-2",
                type: "icon",
                type2: "emit",
                emit: "showTranscriptions",
              },
              {
                value_if: "entity_type",
                value: "email_sent",
                class: "icon-envelope text-primary",
                type: "icon",
                type2: "emit",
                emit: "showEmail"
              },
              {
                value_if: "entity_type",
                value: "ringover_event",
                class: "icon-phone text-primary",
                type: "icon",
                type2: "emit",
                emit: "showCall"
              },
              {
                value_if: "call_counts",
                value: "call_counts",
                type: "bubble",
                type2: "emit",
                emit: "showCall"
              },

              {
                badges: [
                  {
                    badge_if: "last_state",
                    badge_value: "FAILED",
                    badge_class: "badge badge-danger text-white",
                    badge_label: "CALL : FAILED"
                  },
                  // {
                  //   badge_if: "last_state",
                  //   badge_value: "ANSWERED",
                  //   badge_class: "badge badge-success text-white",
                  //   badge_label: "ANSWERED",
                  // },
                  {
                    badge_if: "last_state",
                    badge_value: "CANCELLED",
                    badge_class: "badge badge-warning text-white",
                    badge_label: "CALL : CANCELLED"
                  },
                  {
                    badge_if: "last_state",
                    badge_value: "CALL_ID_FAILED",
                    badge_class: "badge badge-danger text-white",
                    badge_label: "CALL : FAILED"
                  }
                ]
              }
            ]
          }
        ],
        [
          {
            value: "link_id"
          }
        ],
        [
          {
            value_label: "business_name",
            value_emit: "link_id",
            class: "text-primary",
            type: "emit",
            emit: "goToOpportunity"
          }
        ],
        [
          {
            class: "icon-eye text-primary",
            type: "emit",
            emit: "getOpportunityById",
            value_emit: "link_id",
          }
        ],
        [
          {
            value: "date_task_done",
            class: "text-primary"
          }
        ],
        [
          {
            value_label: "client_name",
            value_emit: "client_id",
            class: "text-primary",
            type: "emit",
            emit: "goToAgency"
          }
        ],
        [
          {
            value: "client_status",
          },
        ],
        [
          {
            value: "link_status_temperature_id",
            type: "itemBadge",
            class: "badge badge-primary",
            colors: [
              {
                id: 1,
                label: "Urgent",
                bgColor: "#008000",
                textColor: "#FFFFFF"
              },
              {
                id: 2,
                label: "Positive",
                bgColor: "#008000",
                textColor: "#FFFFFF"
              },
              {
                id: 3,
                label: "Introduction",
                bgColor: "#0000FF",
                textColor: "#FFFFFF"
              },
              {
                id: 4,
                label: "Wrong Contact",
                bgColor: "#0000FF",
                textColor: "#FFFFFF"
              },
              {
                id: 5,
                label: "Negative",
                bgColor: "#0000FF",
                textColor: "#FFFFFF"
              },
              {
                id: 6,
                label: "Calendar Inspection",
                bgColor: "#00FFFF",
                textColor: "#000000"
              },
              {
                id: 7,
                label: "Reschedule",
                bgColor: "#FFFF00",
                textColor: "#000000"
              },
              {
                id: 8,
                label: "Cold",
                bgColor: "#000000",
                textColor: "#FFFFFF"
              },
              {
                id: 9,
                label: "Other Answer",
                bgColor: "#FF9966",
                textColor: "#000000"
              }
            ]
          }
        ],

        [
          {
            value: "task_output",
            type: "itemBadge",
            class: "badge badge-primary",
            colors: [
              {
                id: "Meeting Booked",
                label: "Meeting Booked",
                bgColor: "green",
                textColor: "#FFFFFF"
              },
              {
                id: "Call back",
                label: "Call back",
                bgColor: "yellow",
                textColor: "gray"
              },
              {
                id: "No answer",
                label: "No answer",
                bgColor: "gray",
                textColor: "white"
              },
              {
                id: "No phone",
                label: "No phone",
                bgColor: "orange",
                textColor: "white"
              },
              {
                id: "No interest",
                label: "No interest",
                bgColor: "red",
                textColor: "#FFFFFF"
              },
              {
                id: "empty",
                label: "Empty",
                bgColor: "#008000",
                textColor: "#FFFFFF"
              }
            ]
          }
        ],
        [
          {
            badges: [
              {
                badge_if: "meeting_planned",
                badge_value: "1",
                badge_class: "badge badge-success text-white",
                badge_icon: "icon-check-circle"
              }
            ]
          }
        ],
        [
          {
            value: "bdr_name_winner",
            class: "text-primary"
          }
        ],
        [
          {
            value: "buasiness_contact_name",
            class: "text-primary"
          }
        ],
        [
          {
            value: "contact_phone",
            class: "text-primary"
          }
        ]
        // [
        //   {
        //     value_audio: "record",
        //     type: "audio",
        //   },
        // ],

        // [
        //   {
        //     value_if: "entity_type",
        //     value: "email_sent",
        //     type: "icon",
        //     class: "icon-envelope text-primary",
        //     type2: "emit",
        //     emit: "showEmail",
        //   },
        // ],
      ],
      datePickerConfig: {
        format: "YYYY-MM-DD",
        useCurrent: false,
        // minDate: moment().startOf("day")
        maxDate: moment().endOf("day")
      },
      datePickerConfigEndDate: {
        format: "YYYY-MM-DD",
        useCurrent: false,
        maxDate: moment().endOf("day")
      }
    };
  },

  created() {
    this.getClients()
    this.getUserBdr();
    this.getBdrTaskList();
  },
  computed: {
    bdrTaskListQty() {
      return this.list.length;
    },
    ...mapState({
      currentUser: state => state.authentication.user
    })
  },
  methods: {
    setTasksInFake(task_fake, notification_id){
      this.$swal({
        type: "warning",
        title: this.$t("lang.column.evaluation"),
        text: this.$t("lang.label.text_evaluation_tasks"),
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        confirmButtonText: this.$t("lang.button.yes"),
        cancelButtonColor: "#d33a2c",
        cancelButtonText: this.$t("lang.button.cancel"),
      }).then((result) => {
        if(result.value){
          notificationService.setTaskFake(notification_id, task_fake).then((response) => {
            this.$swal({
              type: "success",
              title: this.$t("lang.label.datasavedsuccessfully"),
              text: this.$t("lang.label.emailSettingSuccessfully"),
              showConfirmButton: false,
              timer: 2500,
            });
          })
        }
      })
    },

    setScoreInTasks(task_score, notification_id){
      this.$swal({
        type: "warning",
        title: this.$t("lang.column.evaluation"),
        text: this.$t("lang.label.text_evaluation_tasks"),
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        confirmButtonText: this.$t("lang.button.yes"),
        cancelButtonColor: "#d33a2c",
        cancelButtonText: this.$t("lang.button.cancel"),
      }).then((result) => {
        if(result.value){
          notificationService.setTaskScore(notification_id, task_score).then((response) => {
            this.$swal({
              type: "success",
              title: this.$t("lang.label.datasavedsuccessfully"),
              showConfirmButton: false,
              timer: 2500,
            });
          })
        }
      })
    },

    onSearchChange(searchQuery) {
      if (searchQuery.length > 1) {
        const query = searchQuery.toLowerCase();
        this.filteredClients = this.clients.filter((client) =>
          client.label.toLowerCase().includes(query)
        );
      } else {
        this.filteredClients = []
      }
    },
    getClients() {
      const toCreateUser = 1;
      monitorService.getClients(null, "2,3,4,5,9", toCreateUser)
        .then(res => {
          this.clients = res
          if (this.filters.client) {
            this.filteredClients = this.clients.filter(client => client.id == this.filters.client)
          }
        })
        .catch(err => console.log(err));
    },
    capitalizeFirstLetter(word) {
      return word.charAt(0).toUpperCase() + word.slice(1);
    },
    checkCalendly() {
      if (
        this.opportunity.campaignTokens.my_calendar_link.value.includes(
          "calendly"
        )
      ) {
        // contiene "calendly"
        console.log("Es un enlace de Calendly");
        return true;
      } else {
        return false;
      }
    },
      getLinkId() {
      let linkid = "linkid:";
      return btoa(linkid + this.opportunity.link.id);
    },
    isBdrUser() {
      if (this.currentUser.team_role_id == 2 && this.currentUser.role_id == 2) {
        this.bdr_user_id = this.currentUser.id;
        return true;
      } else {
        return false;
      }
    },

    hasPhones() {
      return (
        this.selectedBusinessContact &&
        this.selectedBusinessContact.event_phone &&
        this.selectedBusinessContact.event_phone.length > 0
      );
    },
    checkLoading() {
      return this.openAiAnswers.some(
        (item) => item.loading && item.answersIndex == this.answersIndex
      );
    },
    phoneList() {
      if (!this.selectedBusinessContact.event_phone) return [];
      return this.selectedBusinessContact.event_phone.split(",");
    },

    showEmail(email) {
      this.email = {
        subject: email.sent_subject,
        from: email.sent_from,
        to: email.sent_to,
        message: email.sent_message
      };
      this.$modal.show("showMail");
    },
    showCall(call) {
      //console.log(call);
      this.callsToShow = call.calls_states;
      let records = call.calls;
      this.callsRecords = records;
      this.$modal.show("showCalls");
    },
    showTranscriptions(call) {
      //console.log(call);
      this.transcriptions = call.calls_transcriptions;
      this.$modal.show("transcription-modal");
    },

    getUserBdr() {
      if (this.isBdrUser()) {
        return false;
      }
      // this.selectUserBdr = false
      usersService
        .getBdrs()
        .then(res => {
          this.bdrUserOptions = res.result;
          // this.selectUserBdr = true
        })
        .catch(err => consolelog(err));
    },
    normalizeOptions(node) {
      return {
        id: node.id,
        label: node.name
      };
    },
    truncatedText() {
      return this.opportunity.link.short_description != null &&
        this.opportunity.link.short_description.length > this.limit
        ? this.opportunity.link.short_description.substring(0, this.limit) +
        "..."
        : this.opportunity.link.short_description;
    },
    getBdrTaskList() {
      if (JSON.stringify(this.filters) != JSON.stringify(this.lastFilters)) {
        this.getBdrTaskTotal();
      }

      const taskOutputList = [
        "Meeting Booked",
        "Call back",
        "No answer",
        "No phone",
        "No interest"
      ];

      this.completeLoading = false;
      let filters = this.filters;
      filters.cantPerPage = this.pagination.cantPerPage;
      filters.currentPage = this.pagination.currentPage;
      filters.getTotal = 0;

      if (this.withMeeting) {
        filters.withMeeting = this.withMeeting
      }
      if (this.withTaskType) {
        filters.taskTypeFilter = this.withTaskType
      }
      if (this.clientId != null) {
        filters.client = this.clientId;
      }
      if (!this.withIputRange) {
        delete filters.range;
      }
      notificationService.getBdrTaskList(filters).then(result => {
        if (result) {
          this.list = result;
          this.list.forEach(item => {
            item.task_fake = item.task_fake == null ? item.task_fake = 0 : item.task_fake;
            item.task_score = item.task_score == null ? item.task_score = 0 : item.task_score;
            
            item.task_type = this.getTaskTypeTitle(item.task_type);
            if (item.calls) {
              let calls = item.calls.split(",");
              //console.log(calls);
              item.call_counts = calls.length;
              item.calls_states = [];
              item.calls = [];
              calls.forEach(el => {
                let state = el.split("|");
                //console.log("state :" + state[1]);
                item.calls_states.push(state[1]);
                item.calls.push(state[0]);
              });
              //item.calls_states = calls;
            }
            if (item.calls_transcriptions) {
              item.calls_transcriptions = item.calls_transcriptions.split("|");
            } else {
              item.calls_transcriptions = [];
            }

            item.task_output =
              item.task_output != null
                ? taskOutputList[item.task_output - 1]
                : "empty";
          });

          if (this.filters.client) {
            this.filteredClients = this.clients.filter(client => client.id == this.filters.client)
          }
        } else {
          this.notifications = [];
          this.total = 0;
        }
        this.lastFilters = JSON.parse(JSON.stringify(this.filters));
        this.completeLoading = true;
        //console.log(this.list);
      });
    },
    getBdrTaskTotal() {
      this.pagination.currentPage = 1;
      this.total = 0;
      let filters = this.filters;
      filters.cantPerPage = this.pagination.cantPerPage;
      filters.currentPage = this.pagination.currentPage;
      filters.getTotal = 1;
      if (this.withMeeting) {
        filters.withMeeting = this.withMeeting
      }
      if (this.withTaskType) {
        filters.taskTypeFilter = this.withTaskType
      }
      if (this.clientId != null) {
        filters.client = this.clientId;
      }
      if (!this.withIputRange) {
        delete filters.range;
      }
      notificationService.getBdrTaskList(filters).then(result => {
        this.total = result.total;
        this.total_actions = result.total_actions;
      });
    },
    goToOpportunity(link_id) {
      window.open("/opportunities/" + link_id, "_blank");
    },
   existAvatarEnterprice() {
      if(this.opportunity.link.userBilling){
        var avatar = this.opportunity.link.userBilling.avatar;
        return avatar ? avatar : emptyperson;
      }else{
        return emptyperson;
      }
    },
    toggleExpand() {
      this.showMore = !this.showMore;
    },
        getOpenAiResult() {
      const foundItem = this.openAiAnswers.find(
        (item) => item.answersIndex == this.answersIndex
      );
      return foundItem ? foundItem.result : null; // Devuelve 'result' si existe, de lo contrario 'null'
    },
    getOpportunity(link_id) {
      if(link_id != this.currentLinkId){
        this.currentLinkId = link_id;
        this.oppLoading = true
      this.$modal.show('aiscript');
      opportunitiesService.getOpportunityById(link_id, null)
        .then((response) => {
          this.opportunity = response
          this.selectedBusinessContact = this.opportunity.business_contacts[0]
          console.log(this.opportunity)
          this.oppLoading = false
          this.getSpeach()
        })
        .catch((error) => {
          console.error("Error fetching opportunity:", error);
        });

      }else{
        this.$modal.show('aiscript');
      }
      
    },
    goToAgency(client_id) {
      let url = "/clients/" + client_id;
      window.open(url, "_blank");
    },
    getPromptType() {
      const itemFound = this.temperatureBgColors.find(
        (e) => e.id == this.opportunity.link.link_status_temperature_id
      );

      if (itemFound) {
        return itemFound.prompt;
      }

      return false;
    },

    getSpeach(prompt) {
      this.currentBusinessContact = this.selectedBusinessContact;

      this.loadingSpeach = true;
      this.pushButton = true;

      this.openAiAnswers.forEach((item) => {
        item.loading = true;
        if (!item.prompts) {
          item.prompts = this.getPromptType();
        }

        let params = {
          callprompt: item.prompts,
          business_contact_id: this.currentBusinessContact.id,
          link_id: this.opportunity.link.id,
          target_id: this.opportunity.link.target_id,
          prospectors_name:  '',
        };
  
       
          openaiService.getCallPrompt(params).then((result) => {
            if (result.data.length == 0) {
              this.callOpenaiResult = result.message;
              item.result = "EMPTY";
            } else {
              item.result = result.data[0].replaceAll("<br>", "\n");
              item.promptResult = result.prompt;
            }

            item.loading = false;

            this.loadingSpeach = false;
          });
     

      });
    },

      async findPhoneNumber(contact) {
      this.loadingPhone = true;
      let datas = {
        enrich_fields: ["contact.phones"],
      };

      if (
        contact.email &&
        contact.email.substring(contact.email.indexOf("@"))
      ) {
        datas.domain =
          "www." + contact.email.substring(contact.email.indexOf("@") + 1);
      }

      if (contact.name) {
        const parts = contact.name.split(" ");
        const firstName = parts[0];
        const lastName = parts.slice(1).join(" ");

        datas.firstname = firstName;
        datas.lastname = lastName;
      }

      if (contact.linkedinurl) {
        datas.linkedinurl = contact.linkedinurl;
      }

      const dataToFindPhone = {
        name: "get phone to oliversale on client",
        business_contacts_id: contact.id,
        datas: [
          {
            ...datas,
          },
        ],
      };

      try {
        const result = await businessContactsService.requestPhoneTofullenrich(
          dataToFindPhone
        );

        // Llamamos a la función que intenta obtener el teléfono con reintentos
        const phoneData = await this.retryGetPhone(contact.id);

        if (phoneData === "empty") {
          let contact_updated;
          this.loadingPhone = false;
          contact_updated = new Date().toISOString();
          contact.source_phone = "FullEnrich";
        } else {
          this.updateBusinessContacts(phoneData);
        }
      } catch (error) {
        console.error("Error al obtener teléfono:", error);
      }
      this.loadingPhone = false;
    },
        getLanguage(language_id) {
      if (language_id == 4) {
        return "italian";
      }
      if (language_id == 2) {
        return "english";
      }
      if (language_id == 3) {
        return "spanish";
      }
      if (language_id == 5) {
        return "portugues";
      }
    },
    getTaskTypeTitle(title) {
      if (title.indexOf("lang.") !== -1) {
        let message = JSON.parse(title);
        return this.$t(message.lang_message);
      }
      return title;
    }
  }
};
</script>
