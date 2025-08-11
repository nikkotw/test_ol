<template>
  <div class="contact-info">
    <div class="card not-effect px-3 py-0 shadow pt-3">
      <div class="row">
        <div class="col-md-12 col-sm-12">
          <!-- <div>
            <div
              v-if="link.bdr_name"
              class="btn-primary p-0 btn-sm btn-block text-center"
            >
            <img
              v-if="link.bdr_avatar"
              class="mx-3 my-1 rounded-circle shadow  d-inline"
              :src="link.bdr_avatar ? link.bdr_avatar : ''"
              height="25px"
              />
              <span  >
                 {{ link.bdr_name }}
              </span>
            </div>
            <button
              class="btn-success btn-sm  float-right btn-block"
              v-else-if="user.team_role_id == 2 && (!isEventMeeting || link.link_status_reason_id == 35)"
              type="button"
              @click="setUserBDR()"
            >
              {{ $t("lang.button.takeopportunity") }}
            </button>
          </div> -->

          <span class="float-right" v-if="Math.floor(link.score) > 1"
            ><span
              v-bind:class="getColorClass(link.score)"
              class="px-2 py-1 ml-2 rounded text-white"
              >{{ Math.floor(link.score) }}</span
            ></span
          >

          <div class="mt-2 mb-2  mt-1">
            <span class="ml-2"
              ><h6 class="font-weight-bold">
                {{ business.name }}
              </h6></span
            >
            <span class="ml-2">
                <i
                  class="icon icon-clipboard cursor-pointer mr-2 ml-2"
                  :title="$t('lang.general.copytoclipboard') + ': Link'"
                   @click="
                    copyUrl(getAdminTaskLink())"
                ></i>
            </span>
            <small
              class="badge rounded-25  ml-2"
              :class="statusBadgeOliver(status.name)"
              >{{ link.campaign_name }}</small
            >
          </div>

          <div>
            <div>
              <div>
                <multiselect
                  v-model="value"
                  tag-placeholder="Add this as new tag"
                  v-bind:placeholder="$t('lang.label.searchoraddatag')"
                  label="name"
                  track-by="id"
                  :options="options"
                  :multiple="true"
                  :taggable="true"
                  :searchable="true"
                  :showLabels="false"
                  openDirection="below"
                  class="small"
                  @tag="addTag($event)"
                  @input="onChange($event)"
                  @select="selectLinkTag($event)"
                  @remove="removeLinkTag($event)"
                >
                  <template slot="option" slot-scope="props">
                    <span class="option__title customOptions">
                      <div style="font-size: 1rem">
                        {{ props.option.name }}
                      </div>
                      <div>
                        <a
                          v-if="props.option.client_id != undefined"
                          @mouseover="hover = true"
                          @mouseleave="hover = false"
                          @click="removeTag(props.option)"
                        >
                          <span class="icon-remove ft-2" />
                        </a>
                      </div>
                    </span>
                  </template>

                  <template slot="tag" slot-scope="props">
                    <span
                      class="multiselect__tag"
                      v-bind:style="'background: #' + props.option.color"
                    >
                      <span v-text="props.option.name" class="mr-1"></span>
                      <i
                        aria-hidden="true"
                        tabindex="1"
                        @keydown.enter.prevent="removeLinkTag(props.option)"
                        @mousedown.prevent="removeLinkTag(props.option)"
                        class="multiselect__tag-icon"
                        v-bind:style="'background: #' + props.option.color"
                      >
                      </i>
                    </span>
                  </template>
                </multiselect>
              </div>
            </div>
          </div>
        </div>

        <div class="col-md-12 col-sm-12 mt-3 pb-3">
          <div>
            <button
              v-if="status.name !== 'Positive'"
              type="button"
              :class="statusButton('positive')"
              class="border-0 btn btn-sm w-100"
              @click="executeAction('positiveBusiness')"
            >
              <span class="">{{ statusButtonName("positive") }}</span>
            </button>
          </div>
          <!-- <div class="bg-light p-2" v-if="user.team_role_id == 2">
            <select
              v-model="keywordselected"
              class="form-control mt-2 d-inline"
            >
              <option
                v-for="group in keywordgroups"
                :value="group.name"
                v-if="
                  group.name != 'outdatedwords' &&
                  group.name != 'positivewords' &&
                  group.name != 'notworkingwords'
                "
              >
                {{ $t("lang.refuse." + group.name) }}
              </option>
            </select>
            <select
              v-model="contactselected"
              class="form-control mt-2 d-inline"
            >
              <option v-for="contact in businessContacts" :value="contact.id">
                {{ contact.name }}
              </option>
            </select>
            <button
              type="button"
              :disabled="!(keywordselected && contactselected)"
              class="btn btn-sm btn-primary w-100 mt-1"
              @click="selectKeyword"
            >
              {{ $t("lang.button.continue") }}
            </button>
          </div> -->

          <ActionButtonsDisqualified
            class="top-area-opp d-none d-sm-block"
            v-if="status.name === 'Positive'"
            :link="{ id: this.link.id }"
            :status="'define status'"
          />
          <ActionButtonsDisqualified
            class="top-area-opp border-0 mt-4 w-100 d-block d-sm-none"
            v-if="status.name === 'Positive'"
            :link="{ id: this.link.id }"
            :status="'define status'"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { businessesService } from "@/_services";
import {
  statusButtonMixin,
  statusBadgeMixin,
  urlMixin,
  logoMixin,
} from "@/_mixins";
import { mapActions, mapState } from "vuex";
import Header from "@/components/Header.vue";
import ActionButtonsDisqualified from "@/components/Emails/ActionButtonsDisqualified.vue";
import Multiselect from "vue-multiselect";
import { tagsService, notificationService } from "@/_services";
import { opportunitiesService } from "@/_services";
export default {
  data() {
    return {
      tooltip: Boolean,
      value: [],
      options: [],
      styleObject: {
        color: "red",
        fontSize: "13px",
      },
      keywordselected: false,
      contactselected: false,
      keywordgroups: [],
      deleted: "",
      hover: false,
      isEventMeeting: false,
    };
  },

  mixins: [statusButtonMixin, statusBadgeMixin, urlMixin, logoMixin],
  components: {
    Multiselect,
    ActionButtonsDisqualified,
  },
  props: {
    business: Object,
    status: Object,
    businessContacts: Array,
    link: Object,
    unlocked: Number,
    events: Array
  },
  computed: {
    ...mapState({
      loadingOptionsList: (state) => state.optionsList.loading,
      currentUser: (state) => state.authentication.user,
    }),
    user() {
      return this.$store.state.authentication.user;
    },
  },
  created() {

    document.title = this.business.name
    this.getAllTags();
    this.getKeyWordGroups();
    this.events.forEach(element => {
      if(element.event_id == 3){
        this.isEventMeeting = true;
      }
    });
  },
  mounted() {
    this.getAllByLinkId();
  },
  methods: {
    ...mapActions("header", {
      changeHeaderTab: "changeTab",
    }),
    ...mapActions("opportunities", {
      addOpportunityTag: "addOpportunityTag",
      removeOpportunityTag: "removeOpportunityTag",
    }),

    copyUrl(link) {
      if (this.copyToClipboard(link)) {
        this.$swal({
          type: "success",
          title: this.$t("lang.label.great"),
          text: this.$t("lang.general.copiedtoclipboard"),
          showConfirmButton: false,
          timer: 1500,
        });
      }
    },

     copyToClipboard(text) {
      if (window.clipboardData && window.clipboardData.setData) {
        // Internet Explorer-specific code path to prevent textarea being shown while dialog is visible.
        return window.clipboardData.setData("Text", text);
      } else if (
        document.queryCommandSupported &&
        document.queryCommandSupported("copy")
      ) {
        var textarea = document.createElement("textarea");
        textarea.textContent = text;
        textarea.style.position = "fixed"; // Prevent scrolling to bottom of page in Microsoft Edge.
        document.body.appendChild(textarea);
        textarea.select();
        try {
          return document.execCommand("copy"); // Security exception may be thrown by some browsers.
        } catch (ex) {
          console.warn("Copy to clipboard failed.", ex);
          return prompt("Copy to clipboard: Ctrl+C, Enter", text);
        } finally {
          document.body.removeChild(textarea);
        }
      }
    },

     getAdminTaskLink(){
      // Obtener la ubicación actual del navegador
      const location = window.location;

      const baseUrl = `${location.protocol}//${location.host}`;

      return `${baseUrl}/admin-tasks`;
    },

    changeTab() {
      this.changeHeaderTab({ tab: "ALL" });
    },
    selectKeyword() {
      tagsService
        .tagOpportunity(
          this.keywordselected,
          this.link.id,
          this.link.campaign_id,
          this.business.id,
          this.contactselected
        )
        .then((result) => {
          this.$emit("reloadOp");
        });
    },
    getColorClass(score) {
      if (score <= 10) {
        return "bg-primary";
      }
      if (score > 50) {
        return " bg-success ";
      }
      if (score > 10 && score < 49) {
        return "bg-warning";
      }
    },
    opentooltip() {
      this.tooltip = true;
    },
    closetooltip() {
      this.tooltip = false;
    },

    addTag(newTag) {
      const tag = {
        name: newTag,
        description: newTag,
        color: this.getRandomColor(),
        tag_type_id: 1
      };
      tagsService
        .createTag(tag)
        .then((tag) => {
          tagsService.createLinkTag(this.link.id, tag.id).then((response) => {
            this.getAllTags();
            this.value.push(tag);
            this.addOpportunityTag({ link_id: this.link.id, tag: tag });
          });
        });
    },
    onChange(value, opportunity) {
      if (this.hover == true) {
        if (value != undefined && value.length > 0) {
          this.value = value.filter((t) => t.id != this.deleted.id);
        }
      }
    },
    selectLinkTag(tag) {
      if (this.hover == false) {
        tagsService.createLinkTag(this.link.id, tag.id);
        this.addOpportunityTag({ link_id: this.link.id, tag: tag });
      }
    },
    removeLinkTag(tag) {
      let tag_id = 0;
      if (tag.tag_id !== undefined) {
        tag_id = tag.tag_id;
      } else {
        tag_id = tag.id;
      }

      tagsService.removeLinkTag(this.link.id, tag_id).then(() => {
        if (this.value != undefined && this.value.length > 0) {
          this.value = this.value.filter((t) => t.id != tag.id);
        }
        this.removeOpportunityTag({ link_id: this.link.id, tag: tag });
        // this.getAllTags();
      });
    },
    removeTag(tag) {
      this.deleted = tag;
      tagsService.removeTag(tag.id).then(() => {
        this.options = this.options.filter((t) => t.id != this.deleted.id);
      });
    },
    newTag(newTag) {
      const tag = {
        name: newTag,
        description: newTag,
        color: this.getRandomColor(),
        tag_type_id: 1
      };
      tagsService
        .createTag(tag)
        .then((tag) => {
          tagsService
            .createLinkTag(this.link.id, tag.id)
            .then((response) => {});
        });
    },
    setUserBDR() {
      opportunitiesService.setUserBDR(this.link.id).then((response) => {
        if (response > 0) {
          this.link.bdr_user_id = this.user.id;
          this.link.bdr_name = this.user.name;
          this.$emit("reloadTasks");
        } else {
          this.$swal({
            type: "error",
            html: this.$t("lang.general.error"),
            showCancelButton: false,
          });
        }
      });
    },
    getRandomColor() {
      var r, g, b, rg, gb, rb;
      var range = 180; // controls the range of r,g,b you would like
      //reduce the range if you want more darker colors
      var sep = range / 4; // controls the minimum separation for saturation
      //note- keep sep < range/3 otherwise may crash browser due to performance
      //reduce the sep if you do not mind pastel colors
      //generate r,g,b, values as long as any difference is < separation
      do {
        r = Math.floor(Math.random() * range);
        g = Math.floor(Math.random() * range);
        b = Math.floor(Math.random() * range);

        rg = Math.abs(r - g);
        gb = Math.abs(g - b);
        rb = Math.abs(r - b);
      } while (rg < sep || gb < sep || rb < sep);

      //convert the rgb to hex

      function rgbtohex(rgb) {
        var first, second; // makes the two hex code for each rgb value

        first = Math.floor(rgb / 16); //get first unit of hex
        second = rgb % 16; //get second unit of hex
        // convert to string with hex base 16
        first = first.toString(16);
        second = second.toString(16);
        //concatenate the two units of the hex
        var rgbtohex = first + second;
        //return the two unit hex code for the r,g,b value
        return rgbtohex;
      }

      //convert the r,g,b numbers to hex code by calling the rgbto hex function
      var r_str = rgbtohex(r),
        g_str = rgbtohex(g),
        b_str = rgbtohex(b);
      //concatenate the final string for the output
      var final = r_str + g_str + b_str;

      //output random color
      return final;
    },

    executeAction(action) {
      this.$emit(action, {
        linkId: this.link.id,
        statusReason: "24",
      });
    },
    getAllByLinkId() {
      tagsService.getAllByLinkId(this.link.id).then((tags) => {
        if (tags.length > 0) {
          for (let i = 0; i < tags.length; i++) {
            this.value.push({
              id: tags[i].id,
              name: tags[i].tag_name,
              description: tags[i].description,
              client_id: null,
              color: tags[i].color,
              tag_id: tags[i].tag_id,
            });
          }
        }
      });
    },
    getAllTags() {
      tagsService.getAllByClientId().then((tags) => {
        this.options = tags;
      });
    },
    getKeyWordGroups() {
      tagsService.getKeyWordGroups().then((result) => {
        this.keywordgroups = result;
      });
    },

    updateTag(tag, id) {},
    isContactManager(contact) {
      return contact.role != null && contact.role.length !== 0;
    },
  },
};
</script>
<style>
.bootstrap-datetimepicker-widget.dropdown-menu.usetwentyfour.bottom.pull-right {
  top: auto !important;
  bottom: auto !important;
  left: -250px !important;
  right: 0px !important;
}
.dropMenuTop .dropdown-menu.show {
  left: -70px !important;
}
</style>
