<template>
  <div class="contenedor">
    <div class="row">
      <div class="col-12" v-if="!loading && oliverwords">

          <!-- BlackList General -->
          <Fieldset title="BlackList General" :mykey="222">
              <div>
                <IndividualWordEditor
                :words="blacklistGeneral"
                @save="saveBlacklist"
                ></IndividualWordEditor>
              </div>
        </Fieldset>

        <Fieldset title="OPEN AI - Phrases generator" :mykey="823">
          [company_description] [company_name] [target_language]
          [company_social_1] [company_social_2] [company_social_3]
          [company_solutions_1] [company_solutions_2] [company_solutions_3]
          [website_url] [want_to_offer]

          <div class="bg-light p-3" v-for="area in openaiprompts">
            <label>{{ area.label }}</label>
            <WordsEditor
              :desc="''"
              :id="area.id"
              :type="'opneaiprompts'"
              :words="area.prompt"
            ></WordsEditor>
          </div>
        </Fieldset>
        <Fieldset title="OPEN AI - Answer email" :mykey="1">
          <div class="bg-light p-3" v-for="area in allwordsopenai">
            <label>{{ area.label }}</label>
            <WordsEditor
              :desc="area.desc"
              :type="area.type"
              :words="oliverwords[area.type]"
            ></WordsEditor>
          </div>
        </Fieldset>
        <Fieldset title="OPEN AI - Call" :mykey="43">
          <div class="bg-light p-3" v-for="area in callpromptopenai">
            <label>{{ area.label }}</label>
            <WordsEditor
              :desc="area.desc"
              :type="area.type"
              :words="oliverwords[area.type]"
            ></WordsEditor>
          </div>
        </Fieldset>
        <Fieldset title="EMAIL TAGs" :mykey="2">
          <div class="bg-light p-3" v-for="area in allwords">
            <label>{{ area.label }}</label>
            <WordsEditor
              :desc="area.desc"
              :type="area.type"
              :words="oliverwords[area.type]"
            ></WordsEditor>
          </div>
        </Fieldset>
      </div>
    </div>
    <div class="dropdown-divider mt-4 mb-4"></div>
    <Fieldset title="Category Linkedin Detection" :mykey="3">
      <div class="row mt-4">
        <div class="col-12">
          <label>
            Label
            <input type="text" v-model="newtitle" />
          </label>
          <br />
          Words
          <textarea
            type="text"
            class="form-control"
            v-model="newwords"
            rows="5"
          >
          </textarea>
          <button
            :disabled="!newwords || !newtitle"
            @click="insertNew('level')"
            class="btn btn-sm btn-primary mt-2"
          >
            {{ $t("lang.button.save") }}
          </button>
        </div>
      </div>
      <div v-for="level in levels" class="row">
        <div class="col-12 bg-light p-3" v-if="level.id != 12013">
          <label
            >{{ level.label }}
            <i
              v-if="editnow != level.id"
              class="icon-pencil text-primary ml-1 cursor-pointer"
              @click="editnow = level.id"
            ></i>
            <i
              v-if="editnow == level.id"
              class="icon-close text-danger ml-1 cursor-pointer"
              @click="editnow = false"
            ></i>
          </label>
          <div v-if="editnow != level.id">
            <small
              v-for="word in levelwords[level.id].split(',')"
              class="text-lowercase  bg-secondary text-white mx-1"
            >
              |{{ word }}|
            </small>
          </div>
          <div class="bg-light p-3" v-if="editnow == level.id">
            <textarea
              type="text"
              class="form-control"
              v-model="levelwords[level.id]"
              rows="5"
            >
            </textarea>
            <button
              class="mt-2 btn btn-sm btn-primary"
              @click="saveWordsLevel(level.id)"
            >
              {{ $t("lang.button.save") }}
            </button>
          </div>
        </div>
      </div>
      <div class="dropdown-divider mt-4 mb-4"></div>
      <h4 class="mb-3">Function</h4>
      <div class="row mt-4">
        <div class="col-12">
          <label>
            Label
            <input type="text" v-model="newtitle" />
          </label>
          <br />
          Words
          <textarea
            type="text"
            class="form-control"
            v-model="newwords"
            rows="5"
          >
          </textarea>
          <button
            :disabled="!newwords || !newtitle"
            @click="insertNew('function')"
            class="btn btn-sm btn-primary mt-2"
          >
            {{ $t("lang.button.save") }}
          </button>
        </div>
      </div>

      <div v-for="level in functs" class="row">
        <div class="col-12 bg-light p-3" v-if="level.id != 12013">
          <label
            >{{ level.label }}
            <i
              v-if="editnow != level.id"
              class="icon-pencil text-primary ml-1 cursor-pointer"
              @click="editnow = level.id"
            ></i>
            <i
              v-if="editnow == level.id"
              class="icon-close text-danger ml-1 cursor-pointer"
              @click="editnow = false"
            ></i>
          </label>

          <div v-if="editnow != level.id">
            <small
              v-for="word in functionwords[level.id].split(',')"
              class="text-lowercase bg-secondary text-white mx-1"
            >
              |{{ word }}|
            </small>
          </div>
          <div class="bg-light p-3" v-if="editnow == level.id">
            <textarea
              type="text"
              class="form-control"
              v-model="functionwords[level.id]"
              rows="5"
            >
            </textarea>
            <button
              class="mt-2 btn btn-sm btn-primary"
              @click="saveWordsFunction(level.id)"
            >
              {{ $t("lang.button.save") }}
            </button>
          </div>
        </div>
      </div>
    </Fieldset>
    <Fieldset class="mt-2" title="Target - Price" :mykey="827" v-if="!loading">
      <div class="row mt-4">
        <div class="col-12">
          <label> Price <input type="text" v-model="newprice" /> </label>
          <br />

          <button
            :disabled="!newprice"
            @click="insertNewPrice(newprice)"
            class="btn btn-sm btn-primary mt-2"
          >
            {{ $t("lang.button.save") }}
          </button>
        </div>
      </div>
    </Fieldset>
    <Fieldset
      class="mt-2"
      title="Target - Keywords"
      :mykey="828"
      v-if="!loading"
    >
      <div class="row mt-4">
        <div class="col-4">
          <select v-model="categoryKey" class="d-inline form-control">
            <option
              v-for="item in categories_jobs_group.filter(
                e => e.category != 'Custom_Job_Titles'
              )"
              :key="item.category"
              :value="item"
              class="optionSelect"
              :class="{
                'text-primary': item.category === 'Custom_Job_Titles',
                'font-weight-bold': item.category === 'Custom_Job_Titles'
              }"
            >
              {{ $t("lang.category_job_group." + item.category) }}
            </option>
          </select>

          <!-- <button class="btn btn-sm btn-primary mt-2">
            {{ $t("lang.button.save") }}
          </button> -->
        </div>
        <div class="col-8">
          <WordsEditor
            :desc="categoryKey.category ? categoryKey.category : ''"
            :id="categoryKey.id"
            :type="'targetKeyword'"
            :words="categoryKey.words"
            @update="updateCategoryJobs($event)"
          ></WordsEditor>
        </div>
      </div>
    </Fieldset>
  </div>
</template>
<script>
import {
  adminService,
  openaiService,
  targetSequencesService,
  clientsService
} from "@/_services";
import Fieldset from "@/components/Common/Fieldset.vue";
import WordsEditor from "@/components/Common/WordsEditor.vue";
import IndividualWordEditor from "@/components/Common/IndividualWordEditor.vue";

import { mapState } from "vuex";

export default {
  components: {
    Fieldset,
    WordsEditor,
    IndividualWordEditor
  },

  data() {
    return {
      openaiprompts: [],
      allwordsopenai: [
        {
          desc:
            "Shortcode: [prospector’s name], [landing page url], [calendar url], [email]",
          label: "Answer email automatically (FR)",
          type: "answeremailprompt_fr"
        },
        {
          desc:
            "Shortcode: [prospector’s name], [landing page url], [calendar url], [email]",
          label: "Answer email automatically (US)",
          type: "answeremailprompt_us"
        },
        {
          desc:
            "Shortcode: [prospector’s name], [landing page url], [calendar url], [email]",
          label: "Answer email automatically (ES)",
          type: "answeremailprompt_es"
        },
        {
          desc:
            "Shortcode: [prospector’s name], [landing page url], [calendar url], [email]",
          label: "Answer email automatically (IT)",
          type: "answeremailprompt_it"
        },
        { label: "On Boarding", type: "onboardingprompt" },
        { label: "Email phrases generator", type: "emailgeneratorprompt" }
      ],
      callpromptopenai: [
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Cold Call Urgent (FR)",
          type: "callprompt_urgent_fr"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Cold Call Urgent (US)",
          type: "callprompt_urgent_us"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Cold Call Urgent (ES)",
          type: "callprompt_urgent_es"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Cold Call Urgent (IT)",
          type: "callprompt_urgent_it"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Cold Call Positive (FR)",
          type: "callprompt_positive_fr"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Cold Call Positive (US)",
          type: "callprompt_positive_us"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Cold Call Positive (ES)",
          type: "callprompt_positive_es"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Cold Call Positive (IT)",
          type: "callprompt_positive_it"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Cold Call Inspection (FR)",
          type: "callprompt_inspection_fr"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Cold Call Inspection (US)",
          type: "callprompt_inspection_us"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Cold Call Inspection (ES)",
          type: "callprompt_inspection_es"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Cold Call Inspection (IT)",
          type: "callprompt_inspection_it"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Cold Call Introduction (FR)",
          type: "callprompt_introduction_fr"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Cold Call Introduction (US)",
          type: "callprompt_introduction_us"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Cold Call Introduction (ES)",
          type: "callprompt_introduction_es"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Cold Call Introduction (IT)",
          type: "callprompt_introduction_it"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Cold Call Cold (FR)",
          type: "callprompt_cold_fr"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Cold Call Cold (US)",
          type: "callprompt_cold_us"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Cold Call Cold (ES)",
          type: "callprompt_cold_es"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Cold Call Cold (IT)",
          type: "callprompt_cold_it"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Cold Call Absent (FR)",
          type: "callprompt_absent_fr"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Cold Call Absent (US)",
          type: "callprompt_absent_us"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Cold Call Absent (ES)",
          type: "callprompt_absent_es"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Cold Call Absent (IT)",
          type: "callprompt_absent_it"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "NOT Interest Answer (FR)",
          type: "callprompt_notinterest_fr"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "NOT Interest Answer (US)",
          type: "callprompt_notinterest_us"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "NOT Interest Answer (ES)",
          type: "callprompt_notinterest_es"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "NOT Interest Answer (IT)",
          type: "callprompt_notinterest_it"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Answer send email (FR)",
          type: "callprompt_sendemail_fr"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Answer send email (US)",
          type: "callprompt_sendemail_us"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Answer send email (ES)",
          type: "callprompt_sendemail_es"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Answer send email IT)",
          type: "callprompt_sendemail_it"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Answer Je rentre en réunion (FR)",
          type: "callprompt_inmeeting_fr"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Answer Je rentre en réunion (US)",
          type: "callprompt_inmeeting_us"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Answer Je rentre en réunion (ES)",
          type: "callprompt_inmeeting_es"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Answer Je rentre en réunion (IT)",
          type: "callprompt_inmeeting_it"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Answer not right person (FR)",
          type: "callprompt_norightperson_fr"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Answer not right person (US)",
          type: "callprompt_norightperson_us"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Answer not right person (ES)",
          type: "callprompt_norightperson_es"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Answer not right person (IT)",
          type: "callprompt_norightperson_it"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Answer my phone number (FR)",
          type: "callprompt_phonenumber_fr"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Answer my phone number (US)",
          type: "callprompt_phonenumber_us"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Answer my phone number (ES)",
          type: "callprompt_phonenumber_es"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Answer my phone number (IT)",
          type: "callprompt_phonenumber_it"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Answer already internal (FR)",
          type: "callprompt_intern_fr"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Answer already internal (US)",
          type: "callprompt_intern_us"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Answer already internal (ES)",
          type: "callprompt_intern_es"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "Answer already internal (IT)",
          type: "callprompt_intern_it"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "other Answer (FR)",
          type: "callprompt_otheranswer_fr"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "other Answer (US)",
          type: "callprompt_otheranswer_us"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "other Answer (ES)",
          type: "callprompt_otheranswer_it"
        },
        {
          desc:
            "Shortcode: [prospectors name], [e-mail step 1], [owner meeting], [Participant event], [Date event], [Hour event], [landing page url], [email],[prospect name],[prospect jobtitle],[company],[vos services 1],[vos services 2],[vos services 3],[vos services 4],[vos services 5],[vos services 6],[vos services 7],[vos services 8],[vos services 9],[vos services 10]",
          label: "other Answer (IT)",
          type: "callprompt_otheranswer_it"
        },
        {
          desc:
            "Shortcode: [website scrap]",
          label: "Formation Prompot",
          type: "get_formation_prompt"
        },
        {
          desc:
            "Shortcode: [transcript],[Prospect name],[Prospector name],[prospector ringover][Prospect phone_ringover][product formation]",
          label: "transcript call",
          type: "get_transcript_call_prompt"
        },
        {
          desc:
            "Shortcode: [transcript],[Prospect name],[Prospector name],[prospector ringover][Prospect phone_ringover][product formation]",
          label: "Notacion transript call Prompt",
          type: "notacion_transript_callprompt"
        },
        {
          desc:
            "Shortcode: [client booker],[client formation],[verified calls],[transcriptions calls]",
          label: "Daily sintesis",
          type: "daily_sintesis_prompt"
        }
      ],
      allwords: [
        {
          desc: "Oliver OFF + (Auto Reply + Auto Follow Up)",
          label: this.$t("lang.refuse.negativewords"),
          type: "negativewords"
        },
        {
          desc: "Tag",
          label: this.$t("lang.refuse.positivewords"),
          type: "positivewords"
        },
        { 
          desc: "Tag",
          label: "Urgent",
          type: "manualpositivewords"
        },
        { desc: "Tag", label: "Introduction Words", type: "introductionwords" },
        {
          desc: "Oliver OFF + Tag",
          label: this.$t("lang.refuse.automaticwords"),
          type: "automaticwords"
        },
        {
          desc: "Oliver ON + Do not contact + Tag",
          label: this.$t("lang.refuse.stopwords"),
          type: "stopwords"
        },
        {
          desc: "Oliver ON + Tag",
          label: this.$t("lang.refuse.spamwords"),
          type: "spamwords"
        },
        {
          desc: "Oliver ON + Delete contact (ATTENTION)",
          label: this.$t("lang.refuse.notworkingwords"),
          type: "notworkingwords"
        },
        { desc: "Oliver OFF + Tag", label: "Scope Words", type: "scopewords" },
        {
          desc: "Oliver ON + OFF contact in this opp + Future Recalls",
          label: this.$t("lang.refuse.wrongwords"),
          type: "wrongwords"
        },
        {
          desc: "Mark as Bounce",
          label: "Rejected words",
          type: "rejectedwords"
        },
        {
          desc:
            "Email ignored (The system check only FROM, for example: unsubcribe@gmail.com)",
          label: "Not valid words",
          type: "novalidwords"
        },
        {
          desc:
            "Prompt to OpenAi recognize the TAG Email. SHORTCODES->(the email was from:[email from] the name name was : [name from] the email sent :[email to]the name sent : [name to]the companyName : [company])",
          label: "OPEN AI TAG",
          type: "get_tag_email_prompt"
        }
      ],
      functs: [],
      levels: [],
      editnow: "",
      functionwords: [],
      levelwords: [],
      blacklistGeneral: [],
      newwords: "",
      newtitle: "",
      loading: false,
      categoryKey: "",
      categoriesJobs: []
    };
  },
  computed: {
    ...mapState({
      categories_jobs_group: state =>
        state.optionsList.all["category_jobs_group"].data
    }),
  },
  created() {
    this.getOliverSettings();
    this.getTargetSequencesType();
    adminService.getOliverVariables("price").then(result => {
      this.newprice = result[0].data;
    });
    this.categoriesJobs = this.categories_jobs_group;
  },

  methods: {
    getOliverSettings() {
      this.loading = true;
      adminService.getOliverSettings({wordListComplete: true}).then(response => {
        this.oliverwords = response;
        if(response.blacklist_general != null)  this.blacklistGeneral = response.blacklist_general.words.map( e => ({ ...e, markForDeletion: false}));
        this.functs = response.functions;
        this.levels = response.levels;
        this.levels.forEach(l => {
          this.levelwords[l.id] = l.words;
        });
        this.functs.forEach(f => {
          this.functionwords[f.id] = f.words;
        });
        this.loading = false;
      });
    },
    getTargetSequencesType() {
      this.loading = true;
      targetSequencesService.getTargetSequencesType().then(response => {
        this.openaiprompts = response;
        this.loading = false;
      });
    },
    saveBlacklist(){
        //('saveing blacklist...');
        const domains = {
          client_id: 1,
          listWords: true,
          words: this.blacklistGeneral
        }
        clientsService.importWord(domains)
        .then((result) => {
          if(result){
            this.getOliverSettings();
            //console.log('data blacklist... saved.');
          }
        });
    },
    saveWordsLevel(id) {
      adminService.updateWords(this.levelwords[id], id);
    },
    saveWordsFunction(id) {
      adminService.updateWords(this.functionwords[id], id);
    },
    insertNewPrice(newprice) {
      let type = "price";
      adminService.updateOliverVariables(this.newprice, type).then(res => {
       // console.log(this.newprice);
      });
    },

    insertNew(type) {
      adminService.insertNew(this.newwords, this.newtitle, type).then(res => {
        this.newwords = "";
        this.newtitle = "";
        this.getOliverSettings();
      });
    },

    updateCategoryJobs(event) {
      this.categories_jobs_group.map(element => {
        if ((element.id = event.id)) {
          element.words = event.words;
        }
      });
    }
  }
};
</script>
