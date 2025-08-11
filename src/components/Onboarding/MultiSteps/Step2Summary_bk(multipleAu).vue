<template>
  <section v-if="completeLoadingTarget">
    <div id="accordion">
      <div class="card">
        <div class="card-header p-0 d-flex align-items-center" id="headingTwo">
          <div class="col-9 p-0">
            <h5 class="mb-0">
              <button
                class="btn btn-link text-dark collapsed"
                data-toggle="collapse"
                data-target="#collapseThree"
                aria-expanded="false"
                aria-controls="collapseThree"
              >
                {{ $t("lang.category_job_group.contact_role") }}
              </button>
            </h5>
          </div>

          <div
            class="col-3 text-right"
            v-if="
              categoryKey != '' ||
              onBoarding.target.categories_select.length > 0
            "
          >
            <span
              class="text-primary"
              :class="{ 'cursor-pointer': !(isDisabled || selectDisable) }"
              :data-toggle="!(isDisabled || selectDisable) ? 'collapse' : ''"
              data-target="#collapseThree"
              aria-expanded="false"
              aria-controls="collapseThree"
            >
              <i v-if="!(isDisabled || selectDisable)" class="icon-pencil"></i>
              <Tooltip
                v-else
                :text="$t('lang.label.target_no_editable')"
                :width="''"
              >
                <i class="icon-pencil text-gray"></i>
              </Tooltip>
            </span>
            <span
              class="text-primary mx-2"
              :class="{ 'cursor-pointer': !(isDisabled || selectDisable) }"
              @click="
                !(isDisabled || selectDisable) ? deleteFilter('role') : ''
              "
            >
              <i v-if="!(isDisabled || selectDisable)" class="icon-close"></i>
              <Tooltip
                v-else
                :text="$t('lang.label.target_no_editable')"
                :width="''"
              >
                <i class="icon-close text-gray"></i>
              </Tooltip>
            </span>
          </div>
        </div>
        <div
          id="collapseThree"
          class="collapse show"
          aria-labelledby="headingTwo"
          data-parent="#accordion"
        >
          <div class="card-body">
            <Tabs
              :tabSelected="tabSelected"
              :tabs="tabs"
              @change="changeTab($event)"
            />

            <div class="mt-3" v-if="tabSelected == 1">
              <span
                v-if="loadingCategory"
                class="loadingres mr-2 ml-2 spinner-border loading-spinner"
              ></span>
              <!-- <select
                v-model="categoryKey"
                class="d-inline form-control"
                :disabled="isDisabled || selectDisable"
                @change="setCategories()"
              >
                <option
                  v-for="item in categories_jobs_group.filter(
                    e => e.category != 'Custom_Job_Titles'
                  )"
                  :key="item.category"
                  :value="item.category"
                  class="optionSelect"
                  :class="{
                    'text-primary': item.category === 'Custom_Job_Titles',
                    'font-weight-bold': item.category === 'Custom_Job_Titles'
                  }"
                >
                  {{ $t("lang.category_job_group." + item.category) }}
                </option>
              </select> -->
              <IndustrySearch
                class="mt-2"
                v-if="!loadingCategory"
                :option_list="categories_jobs_group"
                :default_values="onBoarding.target.categories_select"
                :isDisabled="isDisabled || selectDisable"
                :fromOrder="true"
                @closed="setCategories()"
              />

              <div class="mt-3">
                <KeyWordSearch
                  :taglimit="99"
                  :multipleValuesAtOnce="true"
                  :isDisabled="isDisabled || selectDisable"
                  ref="jobtilte"
                  :default_values="onBoarding.target.categories_jobs"
                  @change="setCategories($event)"
                  v-if="!loadingCategory"
                  :anyOf="valueAnyOf"
                />
              </div>
            </div>
            <div class="mt-3" v-if="tabSelected == 2">
              <span
                v-if="loadingCategory"
                class="loadingres mr-2 ml-2 spinner-border loading-spinner"
              ></span>
              <div  v-if="!loadingCategory">
              <KeyWordSearch
                :taglimit="99"
                :multipleValuesAtOnce="true"
                :isDisabled="isDisabled || selectDisable"
                ref="jobtilte"
                :default_values="onBoarding.target.categories_jobs"
                @change="changeSomething($event)"
                :anyOf="valueAnyOf"
              />
              </div>
       
            </div>
          </div>
        </div>
      </div>
    </div>

    <div id="accordion">
      <div class="card mt-2">
        <div class="card-header p-0 d-flex align-items-center" id="headingTwo">
          <div class="col-9 p-0">
            <h5 class="mb-0">
              <button
                class="btn btn-link text-dark collapsed"
                data-toggle="collapse"
                data-target="#industry"
                aria-expanded="false"
                aria-controls="industry"
              >
                {{ $t("lang.category_job_group.industry") }}
              </button>
            </h5>
          </div>

          <div
            class="col-3 text-right"
            v-if="
              onBoarding.target.sectors_include.length > 0 ||
              onBoarding.target.sectors_exclude.length > 0
            "
          >
            <span
              class="text-primary"
              :class="{ 'cursor-pointer': !(isDisabled || selectDisable) }"
              :data-toggle="!(isDisabled || selectDisable) ? 'collapse' : ''"
              data-target="#industry"
              aria-expanded="false"
              aria-controls="industry"
            >
              <i v-if="!(isDisabled || selectDisable)" class="icon-pencil"></i>
              <Tooltip
                v-else
                :text="$t('lang.label.target_no_editable')"
                :width="''"
              >
                <i class="icon-pencil text-gray"></i>
              </Tooltip>
            </span>
            <span
              class="text-primary mx-2"
              :class="{ 'cursor-pointer': !(isDisabled || selectDisable) }"
              @click="
                !(isDisabled || selectDisable) ? deleteFilter('industry') : ''
              "
            >
              <i v-if="!(isDisabled || selectDisable)" class="icon-close"></i>
              <Tooltip
                v-else
                :text="$t('lang.label.target_no_editable')"
                :width="''"
              >
                <i class="icon-close text-gray"></i>
              </Tooltip>
            </span>
          </div>
        </div>
        <div
          id="industry"
          class="collapse"
          aria-labelledby="industry"
          data-parent="#accordion"
        >
          <div class="card-body">
            <!-- <h6 class="mt-4">{{ $t("lang.onBoarding.step2_4_question") }}</h6> -->
            <span
              v-if="loadingCategory"
              class="loadingres mr-2 ml-2 spinner-border loading-spinner"
            ></span>
            <p v-if="!loadingCategory" class="mt-2">
              {{ $t("lang.onBoarding.include") }}
            </p>
            <IndustrySearch
              v-if="!loadingCategory"
              :option_list="
                this.$store.state.optionsList.all.categories_google_all.data
              "
              :default_values="onBoarding.target.sectors_include"
              :isDisabled="isDisabled || selectDisable"
              :fromOrder="true"
              @closed="setCategories()"
            >
            </IndustrySearch>
            <p v-if="!loadingCategory" class="mt-2">
              {{ $t("lang.onBoarding.exclude") }}
            </p>
            <IndustrySearch
              v-if="!loadingCategory"
              :option_list="
                this.$store.state.optionsList.all.categories_google_all.data
              "
              :default_values="onBoarding.target.sectors_exclude"
              :isDisabled="isDisabled || selectDisable"
              :fromOrder="true"
              :openDirection="'top'"
              @closed="setCategories()"
            >
            </IndustrySearch>
          </div>
        </div>
      </div>
    </div>
    <div id="accordion">
      <div class="card mt-2">
        <div class="card-header p-0 d-flex align-items-center" id="headingTwo">
          <div class="col-9 p-0">
            <h5 class="mb-0">
              <button
                class="btn btn-link text-dark collapsed"
                data-toggle="collapse"
                data-target="#headcount"
                aria-expanded="false"
                aria-controls="headcount"
              >
                {{ $t("lang.category_job_group.companyHeadCount") }}
              </button>
            </h5>
          </div>

          <div
            class="col-3 text-right"
            v-if="onBoarding.target.sizes.length > 0"
          >
            <span
              class="text-primary"
              :class="{ 'cursor-pointer': !(isDisabled || selectDisable) }"
              :data-toggle="!(isDisabled || selectDisable) ? 'collapse' : ''"
              data-target="#headcount"
              aria-expanded="false"
              aria-controls="headcount"
            >
              <i v-if="!(isDisabled || selectDisable)" class="icon-pencil"></i>
              <Tooltip
                v-else
                :text="$t('lang.label.target_no_editable')"
                :width="''"
              >
                <i class="icon-pencil text-gray"></i>
              </Tooltip>
            </span>
            <span
              class="text-primary mx-2"
              :class="{ 'cursor-pointer': !(isDisabled || selectDisable) }"
              @click="
                !(isDisabled || selectDisable) ? deleteFilter('headcount') : ''
              "
            >
              <i v-if="!(isDisabled || selectDisable)" class="icon-close"></i>
              <Tooltip
                v-else
                :text="$t('lang.label.target_no_editable')"
                :width="''"
              >
                <i class="icon-close text-gray"></i>
              </Tooltip>
            </span>
          </div>
        </div>
        <div
          id="headcount"
          class="collapse"
          aria-labelledby="headcount"
          data-parent="#accordion"
        >
          <div class="card-body">
            <span
              v-if="loadingCategory"
              class="loadingres mr-2 ml-2 spinner-border loading-spinner"
            ></span>
            <IndustrySearch
              v-if="!loadingCategory"
              :option_list="select_list_sizes"
              :default_values="onBoarding.target.sizes"
              :isDisabled="isDisabled || selectDisable"
              :fromOrder="true"
              @closed="setCategories()"
            >
            </IndustrySearch>
          </div>
        </div>
      </div>
    </div>
    <div id="accordion">
      <div class="card mt-2">
        <div class="card-header p-0 d-flex align-items-center" id="headingTwo">
          <div class="col-9 p-0">
            <h5 class="mb-0">
              <button
                class="btn btn-link text-dark collapsed"
                data-toggle="collapse"
                data-target="#geography"
                aria-expanded="false"
                aria-controls="geography"
              >
                {{ $t("lang.category_job_group.geography") }}
              </button>
            </h5>
          </div>

          <div
            class="col-3 text-right"
            v-if="onBoarding.target.contact_country.length > 0"
          >
            <span
              class="text-primary"
              :class="{ 'cursor-pointer': !(isDisabled || selectDisable) }"
              :data-toggle="!(isDisabled || selectDisable) ? 'collapse' : ''"
              data-target="#geography"
              aria-expanded="false"
              aria-controls="geography"
            >
              <i v-if="!(isDisabled || selectDisable)" class="icon-pencil"></i>
              <Tooltip
                v-else
                :text="$t('lang.label.target_no_editable')"
                :width="''"
              >
                <i class="icon-pencil text-gray"></i>
              </Tooltip>
            </span>
            <span
              class="text-primary mx-2"
              :class="{ 'cursor-pointer': !(isDisabled || selectDisable) }"
              @click="
                !(isDisabled || selectDisable) ? deleteFilter('geography') : ''
              "
            >
              <i v-if="!(isDisabled || selectDisable)" class="icon-close"></i>
              <Tooltip
                v-else
                :text="$t('lang.label.target_no_editable')"
                :width="''"
              >
                <i class="icon-close text-gray"></i>
              </Tooltip>
            </span>
          </div>
        </div>
        <div
          id="geography"
          class="collapse"
          aria-labelledby="geography"
          data-parent="#accordion"
        >
          <div class="card-body">
            <span
              v-if="loadingCategory"
              class="loadingres mr-2 ml-2 spinner-border loading-spinner"
            ></span>
            <IndustrySearch
              v-if="!loadingCategory"
              class="mb-4"
              :option_list="this.$store.state.optionsList.all['countries'].data"
              :default_values="onBoarding.target.contact_country"
              :isDisabled="isDisabled || selectDisable"
              :openDirection="'top'"
              :fromOrder="true"
              @closed="setCategories()"
            >
            </IndustrySearch>
          </div>
        </div>
      </div>
    </div>
    <div id="accordion">
      <div class="card mt-2">
        <div class="card-header p-0 d-flex align-items-center" id="headingTwo">
          <div class="col-9 p-0">
            <h5 class="mb-0">
              <button
                class="btn btn-link text-dark collapsed"
                data-toggle="collapse"
                data-target="#location"
                aria-expanded="false"
                aria-controls="location"
              >
                {{ $t("lang.category_job_group.companyHeadQuarterLocation") }}
              </button>
            </h5>
          </div>

          <div
            class="col-3 text-right"
            v-if="onBoarding.target.company_location.length > 0"
          >
            <span
              class="text-primary"
              :class="{ 'cursor-pointer': !(isDisabled || selectDisable) }"
              :data-toggle="!(isDisabled || selectDisable) ? 'collapse' : ''"
              data-target="#location"
              aria-expanded="false"
              aria-controls="location"
            >
              <i v-if="!(isDisabled || selectDisable)" class="icon-pencil"></i>
              <Tooltip
                v-else
                :text="$t('lang.label.target_no_editable')"
                :width="''"
              >
                <i class="icon-pencil text-gray"></i>
              </Tooltip>
            </span>
            <span
              class="text-primary mx-2"
              :class="{ 'cursor-pointer': !(isDisabled || selectDisable) }"
              @click="
                !(isDisabled || selectDisable) ? deleteFilter('location') : ''
              "
            >
              <i v-if="!(isDisabled || selectDisable)" class="icon-close"></i>
              <Tooltip
                v-else
                :text="$t('lang.label.target_no_editable')"
                :width="''"
              >
                <i class="icon-close text-gray"></i>
              </Tooltip>
            </span>
          </div>
        </div>
        <div
          id="location"
          class="collapse"
          aria-labelledby="location"
          data-parent="#accordion"
        >
          <div class="card-body">
            <!-- <h6 class="mt-4">{{ $t("lang.onBoarding.step2_4_question") }}</h6> -->
            <span
              v-if="loadingCategory"
              class="loadingres mr-2 ml-2 spinner-border loading-spinner"
            ></span>
            <!-- INDUSTRY ANTIGUO DONDE SE AGREGABAN LAS REGIONS PRECARGADAS-->
            <IndustrySearch
              v-if="
                !loadingCategory &&
                onBoarding.target.company_location.length > 0
              "
              :option_list="this.$store.state.optionsList.all['regions'].data"
              :default_values="onBoarding.target.company_location"
              :isDisabled="
                isDisabled || selectDisable || selectedOptions.length > 0
              "
              :fromOrder="true"
              @closed="setCategories()"
            >
            </IndustrySearch>
            <!-- FIN INDUSTRY ANTIGUO DONDE SE AGREGABAN LAS REGIONS PRECARGADAS-->
            <div class="select-container mt-3">
              <input
                type="text"
                v-model="searchQuery"
                @input="getLocationsApollo"
                @keypress.enter="addOption(searchQuery)"
                v-bind:placeholder="
                  $t('lang.onBoarding.step2_company_location')
                "
                class="form-control"
              />
              <ul
                class="options-list list-group"
                v-if="searchQuery != ''"
                style="max-height: 200px; overflow-y: auto"
              >
                <li
                  v-if="locations.length == 0 && this.searchQuery != ''"
                  class="list-group-item"
                  :class="option === hoverOption ? 'active' : ''"
                  @mouseover="hoverOption = option"
                >
                  location not found, please press enter to add
                </li>
                <li
                  v-for="option in locations"
                  :key="option.id"
                  @click="addOption(option)"
                  class="list-group-item"
                  :class="option === hoverOption ? 'active' : ''"
                  @mouseover="hoverOption = option"
                >
                  {{ option.cleaned_name }}
                </li>
              </ul>
            </div>

            <!-- INDUSTRY DONDE SE AGREGAN la busqueda de locaciones-->
            <IndustrySearch
              class="mt-3"
              v-if="!loadingCategory"
              :option_list="placesOptions"
              :default_values="selectedOptions"
              :isDisabled="placesOptions.length == 0 ? true : false"
              :fromOrder="true"
              @deleted="removeOption($event)"
            >
            </IndustrySearch>
            <!-- FIN INDUSTRY DONDE SE AGREGAN la busqueda de locaciones -->
          </div>
        </div>
      </div>
    </div>
    <div id="accordion">
      <div class="card mt-2">
        <div class="card-header p-0 d-flex align-items-center" id="headingFive">
          <div class="col-9 p-0">
            <h5 class="mb-0">
              <button
                class="btn btn-link text-dark collapsed"
                data-toggle="collapse"
                data-target="#industry_keywords"
                aria-expanded="false"
                aria-controls="industry_keywords"
              >
                {{ $t("lang.search.keywords") }}
              </button>
            </h5>
          </div>

          <div
            class="col-3 text-right"
            v-if="
              (onBoarding.target.industry_keywords.anyof !== undefined &&
                onBoarding.target.industry_keywords.anyof.length > 0) ||
              (onBoarding.target.industry_keywords.notanyof !== undefined &&
                onBoarding.target.industry_keywords.notanyof.length > 0)
            "
          >
            <span
              class="text-primary"
              :class="{ 'cursor-pointer': !(isDisabled || selectDisable) }"
              :data-toggle="!(isDisabled || selectDisable) ? 'collapse' : ''"
              data-target="#industry_keywords"
              aria-expanded="false"
              aria-controls="industry_keywords"
            >
              <i v-if="!(isDisabled || selectDisable)" class="icon-pencil"></i>
              <Tooltip
                v-else
                :text="$t('lang.label.target_no_editable')"
                :width="''"
              >
                <i class="icon-pencil text-gray"></i>
              </Tooltip>
            </span>
            <span
              class="text-primary mx-2"
              :class="{ 'cursor-pointer': !(isDisabled || selectDisable) }"
              @click="
                !(isDisabled || selectDisable)
                  ? deleteFilter('industry_keywords')
                  : ''
              "
            >
              <i v-if="!(isDisabled || selectDisable)" class="icon-close"></i>
              <Tooltip
                v-else
                :text="$t('lang.label.target_no_editable')"
                :width="''"
              >
                <i class="icon-close text-gray"></i>
              </Tooltip>
            </span>
          </div>
        </div>
        <div
          id="industry_keywords"
          class="collapse"
          aria-labelledby="industry_keywords"
          data-parent="#accordion"
        >
          <div class="card-body">
            <span
              v-if="loadingCategory"
              class="loadingres mr-2 ml-2 spinner-border loading-spinner"
            ></span>

            <KeyWordSearch
              :isDisabled="isDisabled || selectDisable"
              v-if="!loadingCategory"
              @change="changeKeywords($event)"
              ref="industry_keywords"
              :default_values="onBoarding.target.industry_keywords"
            />
          </div>
        </div>
      </div>
    </div>
    <div class="mt-2" v-if="this.$store.state.authentication.user.role_id == 1">
      <div class="form-group">
        <label for="summary" class="font-weight-bold">Summary</label>
        <textarea
          v-model="onBoarding.target.summary"
          id="w3review"
          name="w3review"
          rows="4"
          cols="50"
          class="form-control"
          style="resize: none"
        />
      </div>
    </div>
  </section>
</template>

<script>
import IndustrySearch from "@/components/AccountCreation/Steps/Campaign/search/IndustrySearch.vue";
import { targetsService } from "@/_services";
import Tabs from "@/components/Common/Tabs.vue";
import Fieldset from "@/components/Common/Fieldset.vue";
import { mapState, mapActions } from "vuex";
import KeyWordSearch from "@/components/AccountCreation/Steps/Campaign/search/KeyWordSearch.vue";
import Tooltip from "@/components/Common/Tooltip.vue";
import axios from "axios";

export default {
  props: {
    selectDisable: {
      type: Boolean,
      required: false,
      default: () => true,
    },
    poupView: {
      type: Boolean,
      required: false,
      default: () => false,
    },
  },

  data() {
    return {
      tabSelected: 1,
      size: {
        greater: 0,
        less: 0,
      },
      tabs: {
        1: {
          id: 1,
          name: this.$t("lang.orders.predefined_audience"),
          disabled: this.isDisabled || this.selectDisable,
        },
        2: {
          id: 2,
          name: this.$t("lang.orders.title_job_custom"),
          disabled: this.isDisabled || this.selectDisable,
        },
      },
      keywordscant: 0,
      addSelect: false,
      categoryKey: "General_Management_Owners",
      loadingCategory: true,
      locations: [],
      multipleJobs: [],
      hoverOption: null,
      searchQuery: [],
      apollo: {
        total_result: 0,
        people: [],
      },
      valueAnyOf: false,
      valNotAnyOf: true,
      fieldsetHtml: "",
      hoverOption: null,
      filteredOptions: [],
      selectedOptions: [],
      placesOptions: [],
      data: {
        categories_industry: [],
        categories_not_industry: [],
        employees: {
          keywords: {
            greater: 0,
            less: 0,
          },
        },
        categories_level: [],
        categories_function: [],
        categories_jobs: {},
        industry_keywords: {},
        region: [],
        countries: [],
      },
      select_list_sizes: [
        { id: 0, label: "1-10" },
        { id: 1, label: "11-20" },
        { id: 2, label: "21-50" },
        { id: 3, label: "51-100" },
        { id: 4, label: "101-200" },
        { id: 5, label: "201-500" },
        { id: 6, label: "501-1000" },
        { id: 7, label: "1001-2000" },
        { id: 8, label: "2001-5000" },
        { id: 9, label: "5001-10000" },
        { id: 10, label: "10001+" },
      ],
      selected_sizes: [],
    };
  },

  components: {
    IndustrySearch,
    KeyWordSearch,
    Fieldset,
    Tabs,
    Tooltip,
  },
  computed: {
    ...mapState({
      completeLoadingTarget: (state) => state.optionsList.completeLoadingTarget,
      onBoarding: (state) => state.onboarding,
      isDisabled: (state) => state.onboarding.isDisable,
      categories_jobs_group: (state) =>
        state.optionsList.all["category_jobs_group"].data,
    }),
  },

  created() {
    
    this.loadingCategory = true;
    if (!this.onBoarding.completeLoadingTarget) {
      this.$store.dispatch("optionsList/getAllTargetParams");
    }

    this.selected_sizes = this.onBoarding.target.sizes;
    this.addSelect = true;

    if (this.poupView) {
      //this.getApollo();
    }
        this.categories_jobs_group.map(async (element) => {
      //console.log(this.onBoarding.target.category_select, element.category);
      if (
        this.onBoarding.target.category_select == element.category &&
        this.onBoarding.target.categories_select.length == 0
        && this.onBoarding.target.category_select!='Custom_Job_Titles'
      ) {
        this.onBoarding.target.categories_select.push(element.id);
      }
      element.label = await this.$t(
        "lang.category_job_group." + element.category
      );
    });
  },
  mounted() {


    this.loadingCategory = true;
    if (this.onBoarding.target.category_select == "Custom_Job_Titles" &&
     this.onBoarding.target.categories_select !== undefined &&
      this.onBoarding.target.categories_select.length  == 0
    ) {
      this.valueAnyOf = true;
      this.tabSelected = 2;
    }else{
      if(this.onBoarding.target.category_select == "Custom_Job_Titles" ){
        this.onBoarding.target.category_select == "" 
        this.categoryKey = "";
      }
    }

    if (
      this.onBoarding.target.places &&
      this.onBoarding.target.places.length > 0
    ) {
      this.onBoarding.target.places.forEach((item) => {
        let element = {
          id: item,
          label: item,
        };
        this.placesOptions.push(element);
        this.selectedOptions.push(element.id);
      });
    }
    if (
      this.onBoarding.target.categories_select !== undefined &&
      this.onBoarding.target.categories_select.length > 0
    ) {
      this.setCategories();
    } else {
      this.changeSomething();
        this.loadingCategory = false;
        
    }

  },

  methods: {
    ...mapActions("onboarding", {
      getApollo: "getApollo",
      calculateSize: "calculateSize",
      updateCategorySelect: "updateCategorySelect",
      setTotalContact: "setTotalContact",
    }),
    hasPermissions(perm) {
      return this.$store.getters["authentication/hasPermissions"](perm);
    },

    changeTab(id) {
      this.tabSelected = id;
      this.loadingCategory=true
      if (id === 2) {
         this.valueAnyOf = true;
        this.categoryKey = "Custom_Job_Titles";
       
        if(this.onBoarding.target.categories_select.length>0){
           this.onBoarding.target.categories_select = [];
            this.onBoarding.target.categories_jobs = []
        }
        this.changeSomething();
      } else {
        this.categoryKey = "";
        this.onBoarding.target.category_select = '';
        this.setCategories();
      }
    },

    // setCategories() {
    //   this.loadingCategory = true;
    //   this.valueAnyOf = false;
    //   let targetJobs = this.onBoarding.target.categories_jobs;
    //   this.updateCategorySelect(this.categoryKey);
    //   //console.log(targetJobs);
    //   targetJobs.anyof = [];
    //   if (this.categoryKey != "Custom_Job_Titles") {
    //     this.categories_jobs_group.map(element => {
    //       if (element.category == this.categoryKey) {
    //         let values = element.words.split(",");
    //         values.forEach(element => {
    //           targetJobs.anyof.push({ word: element });
    //         });
    //       }
    //     });
    //   }
    //   this.changeKeywords(targetJobs);
    // },

    setCategories() {
      // console.log("llega?");
      this.loadingCategory = true;
      this.valueAnyOf = false;
      let targetJobs = this.onBoarding.target.categories_jobs;


      if (
        this.onBoarding.target.categories_select !== undefined &&
        this.onBoarding.target.categories_select.length > 0 &&
         this.onBoarding.target.category_select != "Custom_Job_Titles"
      ) {
        this.setTotalContact(0);
        this.onBoarding.target.categories_select.forEach((el) => {
          targetJobs.anyof = [];
          let values = this.categories_jobs_group[el - 1].words.split(",");
          values.forEach((element) => {
            targetJobs.anyof.push({ word: element.replace(/[\r\n]+/g, "") });
          });
          this.changeKeywords(targetJobs);
         // this.getApollo()
        });
        
      } else {
        //targetJobs.anyof = [];
        this.changeKeywords(targetJobs);
      }
      setTimeout(()=>{
        this.loadingCategory = false
      },1000)
      //this.loadingCategory = false;
    },
    changeKeywords(e) {

      this.changeSomething();

      setTimeout(() => {
        // if (this.categoryKey == "Custom_Job_Titles") {
        //   this.valueAnyOf = true;
        // }

        //this.loadingCategory = false;
      }, 1000);
    },

    deleteFilter(filter) {
      this.loadingCategory = true;

      let targetJobs = this.onBoarding.target;
      //console.log(targetJobs);
      if (filter == "location") {
        targetJobs.company_location = [];
      }

      if (filter == "industry") {
        targetJobs.sectors_include = [];
        targetJobs.sectors_exclude = [];
      }

      if (filter == "industry_keywords") {
        targetJobs.industry_keywords = {};
        targetJobs.industry_keywords.anyof = [];
        targetJobs.industry_keywords.notanyof = [];
      }

      if (filter == "geography") {
        targetJobs.contact_country = [];
      }

      if (filter == "headcount") {
        targetJobs.sizes = [];
      }

      if (filter == "role") {
        targetJobs.categories_jobs.anyof = [];
        targetJobs.categories_jobs.notanyof = [];
        this.categoryKey = "";
        this.updateCategorySelect(this.categoryKey);
        targetJobs.categories_select = [];
      }
      //console.log(targetJobs);

      this.changeKeywords(targetJobs);
    },

    changeSomething() {
      if (this.poupView) {
        //console.log(this.onBoarding.target.sectors_include.length);
        this.getApollo();
           this.loadingCategory = false
      } else {
        this.calculateSize();
        this.getApollo();
        this.loadingCategory = false
      }
    },

    getLocationsApollo() {
      targetsService.getLocationsApollo(this.searchQuery).then((res) => {
        this.locations = res.tags;
        this.locations = this.locations.filter((location) => {
          if (this.selectedOptions.indexOf(location.cleaned_name) === -1) {
            return location;
          }
        });
      });
      // const apiKey = "hYW9sPLbDewdwZ-R5wB61g";
      // const headers = {
      //   "Cache-Control": "no-cache",
      //   "Content-Type": "application/json"
      // };
      // //app.apollo.io/api/v1/tags/search?q_tag_fuzzy_name=argen&exclude_categories%5B%5D=US%20State&kind=location&display_mode=fuzzy_select_mode&api_key=hYW9sPLbDewdwZ-R5wB61g
      // https: axios
      //   .get(
      //     `https://app.apollo.io/api/v1/tags/search?q_tag_fuzzy_name=${this.searchQuery}&exclude_categories%5B%5D=US%20State&kind=location&api_key=${apiKey}`,
      //     {
      //       headers
      //     }
      //   )
      //   .then(response => {
      //     this.locations = response.data.tags;
      //     this.locations = this.locations.filter(location => {
      //       if (this.selectedOptions.indexOf(location.cleaned_name) === -1) {
      //         return location;
      //       }
      //     });
      //   })
      //   .catch(error => {
      //     console.error(error);
      //   });
    },
    getLocations() {
      let url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${this.searchQuery}.json?limit=10&proximity=-57.97274700000003%2C-34.95856661694713&language=es-419&access_token=pk.eyJ1Ijoic3ZjLW9rdGEtbWFwYm94LXN0YWZmLWFjY2VzcyIsImEiOiJjbG5sMnExa3kxNTJtMmtsODJld24yNGJlIn0.RQ4CHchAYPJQZSiUJ0O3VQ`;
      axios
        .get(url, {})
        .then((response) => {
          this.locations = response.data.features;

          this.filterLocations();
        })
        .catch((error) => {
          console.log(error);
        });
    },
    filterLocations() {
      this.locations = this.locations.filter((item) => {
        return (
          item.id.includes("place") ||
          item.id.includes("country") ||
          item.id.includes("region")
        );
      });
    },
    addOption(option) {
      this.loadingCategory = true;
      if (option.cleaned_name) {
        let element = {
          id: option.cleaned_name,
          label: option.cleaned_name,
        };

        this.placesOptions.push(element);
        this.selectedOptions.push(option.cleaned_name);
      } else {
        let element = {
          id: option,
          label: option,
        };
        this.placesOptions.push(element);
        this.selectedOptions.push(option);
      }

      this.$store.state.onboarding.target.places = this.selectedOptions;

      this.searchQuery = "";
      this.filteredOptions = [];
      this.locations = [];
      setTimeout(() => {
        this.loadingCategory = false;
      }, 1);
      if (this.selectedOptions.length > 0) {
        this.changeSomething();
      }
    },
    // Función para eliminar una opción de la lista de seleccionados
    removeOption(option) {
      this.loadingCategory = true;

      this.selectedOptions.filter((el) => {
        return el != option.id;
      });

      this.placesOptions.filter((eleme) => {
        return eleme.id != option.id;
      });
      //this.placesOptions.splice(index, 1);
      this.$store.state.onboarding.target.places = this.selectedOptions;
      setTimeout(() => {
        this.loadingCategory = false;
      }, 1);
      this.changeSomething();
    },
    //     hoverOptionActive(option) {
    //   this.hoverOption = option;
    // },
  },
};
</script>
<style scoped>
.text-gray {
  color: darkgray;
}
</style>
