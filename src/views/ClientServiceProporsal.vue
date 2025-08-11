<template>
  <div class="" v-if="!loading && (listOrders.length > 0 || client.signed_on)" style="height: 800px">
    <!-- Header -->
    <div class="border-bottom shadow-sm px-3 py-2">
      <img src="@/assets/images/logo-h.png" width="220px" alt="file" srcset="" />
    </div>

    <!-- <SpecialDiscountOrderNotification v-if="client.signed_on == null" :clientCreationDate="client.creation_date"
      @setSpecialOrderDiscountCountDown="setSpecialOrderDiscountCountDown" /> -->

    <!-- Content -->
    <div class="px-3 my-0 py-0 mx-2">
      <div class="row py-2 mb-3 border-button">
        <div class="col-6 d-flex justify-content-start align-items-end">
          <div v-if="client.name">
            <span class="h2 my-0 py-0"> {{ client.name }}</span>
          </div>
        </div>
        <!-- <div class="col-6 d-flex justify-content-end align-items-end">
          Offer valid until: 10/12/2023
        </div> -->
        <div class="col-md-12 px-3 my-1">
          <strong>
            {{ $t("lang.label.order_offer") }}
          </strong>
        </div>
        <div class="border-top mt-1 w-100">
          <div class="d-flex align-items-start">
            <img src="@/assets/images/icon_ai_proposal.png" width="120px" alt="file" srcset="" />
            <div class="mt-4">
              <h5 class="font-weight-bold">
                {{ $t("lang.label.unlimited_dev") }}
              </h5>
              <label class="font-italic">(
                <span class="text text-danger" style="text-decoration: line-through">2 500 €</span>
                1 500 € HT / {{ $t("lang.label.month") }} - {{ $t("lang.label.feesuccess") }})</label>
              <br />
              <span class="text-danger" v-if="client.isFirstMonthFree == 1"><i><strong>{{ $t("lang.label.1monthoffer")
                    }}</strong></i></span>
            </div>
          </div>
        </div>
      </div>

      <!-- Table-->
      <div class="row">
        <table class="table">
          <thead>
            <tr>
              <th></th>
              <th>{{ $t("lang.token.order_name") }}</th>
              <th>{{ $t("lang.label.language") }}</th>
              <th>{{ $t("lang.column.owner") }}</th>
              <th>{{ $t("lang.label.sales") }}</th>
              <th>{{ $t("lang.label.audience") }}</th>
              <th>{{ $t("lang.orders.timeline_launching") }}</th>
              <th>{{ $t("lang.column.meetingPrice") }}</th>
              <!-- <th>Launching Date</th> -->
            </tr>
          </thead>
          <tbody>
            <template v-for="(order, index) of listOrders">
              <tr :key="order.target_id">
                <td @click="showOrder(order.target_id)" class="py-2">
                  <span class="py-0 my-0 h3 text-primary shadow-ms cursor-pointer">
                    {{ isOrderSelected(order.target_id) }}
                  </span>
                </td>
                <td>
                  {{ order.target_name }}
                </td>
                <td>
                  {{ order.lang_name }}
                </td>
                <td>
                  {{ order.owner }}
                </td>
                <td>
                  {{ order.sales }}
                </td>
                <td>
                  {{ order.target_size }}
                </td>
                <td>
                  {{ launch_date_campaign(order.launch_date_campaign) }}
                </td>
                <td>
                  <span> {{ order.price }} € </span>
                  <!-- <span v-if="specialOrderDiscountCountDown == ''">
                    {{ order.price }} €
                  </span>
                  <span v-else>
                    <span class="tachar">{{ order.price }} €</span>
                    <span class="text-red ml-2">{{ getOrderPriceWithDiscount(order.price) }} €</span>
                  </span> -->
                </td>
              </tr>
              <tr :key="index" v-if="order.visible" class="tab-pane fade show active">
                <td colspan="8">
                  <ProporsalOrderDetail :client="client" :targetId="order.target_id" />
                  <!-- <ProporsalOrderDetail :client="client" :targetId="order.target_id"
                    :specialOrderDiscountCountDown="specialOrderDiscountCountDown" /> -->
                </td>
              </tr>
            </template>
          </tbody>
        </table>
      </div>
      <!-- Checkbox confirm -->
      <div class="row mx-0 mb-2">
        <span v-if="loadingBankAccount"
          class="loadingres mr-1 ml-1 my-4 spinner-border loading-spinner text-primary"></span>
        <div class="col-6" v-else-if="!client.signed_on">
          <div class="mt-2">
            <div class="form-check">
              <input class="form-check-input" :class="{ 'is-invalid': checkPolicy === false }" type="checkbox" value=""
                id="invalidCheck3" aria-describedby="invalidCheck3Feedback" v-model="checkPolicy" />
              <label class="form-check-label" for="invalidCheck3">
                {{
                  $t("lang.orders.i_agree").substr(
                    0,
                    $t("lang.orders.i_agree").indexOf("[]")
                  )
                }}
                <a class="text-primary" href="https://oliverlist.com/terms-of-services/" target="_blank">
                  {{
                    $t("lang.orders.i_agree").substr(
                      $t("lang.orders.i_agree").indexOf("[]") + 2
                    )
                  }}.
                </a>
              </label>
            </div>
            <div class="form-check mt-2">
              <input class="form-check-input" :class="{ 'is-invalid': checkAgree === false }" type="checkbox" value=""
                id="invalidCheck3" v-model="checkAgree" />
              <label class="form-check-label" for="invalidCheck3">
                {{
                  $t("lang.orders.i_understand").substr(
                    0,
                    $t("lang.orders.i_understand").indexOf("[]")
                  )
                }}
                <a class="text-primary" href="https://oliverlist.com/privacy-policy/" target="_blank">
                  {{
                    $t("lang.orders.i_understand").substr(
                      $t("lang.orders.i_understand").indexOf("[]") + 2
                    )
                  }}.
                </a>
              </label>
            </div>
          </div>
          <div class="d-flex justify-content-start my-2">
            <button id="NewAccount" :disabled="!checkAgree || !checkPolicy" class="btn btn-success"
              @click="toogleModalCreditCard('open')">
              <span>{{
                $t("lang.button.validate_proporsal")
              }}</span>
            </button>
          </div>
        </div>
        <div v-else class="col-12 my-5">
          <div class="row">
            <img src="@/assets/images/validation.png" width="80px" />
            <div class="ml-2">
              <h5 class="text-success">
                {{ $t("lang.label.congratulations") }}
              </h5>
              <h6>{{ $t("lang.label.signed_on") }}: {{ getSignedOn }}</h6>
              <h6>{{ $t("lang.label.by") }}: {{ getUserBilling }}</h6>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Tarjeta de credito -->
    <Modal :name="'confirm'" v-if="client.id" :size="'40'" :max-width="'350'">
      <div class="p-4 text-center">
        <h5 class="card-title text-left text-primary mb-2">
          {{ $t("lang.onBoarding.card_title") }}
        </h5>
        <div class="row my-3">
          <div class="col-8 text-left">
            <ul>
              <li>
                <i class="icon-check-circle cursor-pointer text-success mr-2"></i>
                <small>{{ $t("lang.onBoarding.card_list1") }}</small>
              </li>
              <li>
                <i class="icon-check-circle cursor-pointer text-success mr-2"></i>
                <small>{{ $t("lang.onBoarding.card_list2") }}</small>
              </li>
              <li>
                <i class="icon-check-circle cursor-pointer text-success mr-2"></i>
                <small>{{ $t("lang.onBoarding.card_list3") }}</small>
              </li>
              <li>
                <i class="icon-check-circle text-success cursor-pointer mr-2"></i>
                <small>{{ $t("lang.onBoarding.card_list4") }}</small>
              </li>
            </ul>
          </div>
          <div class="col-4 d-flex justify-content-end align-items-center">
            <img width="30px" class="mr-2" src="@/assets/images/visa-logo.png" />
            <img width="30px" class="mr-2" src="@/assets/images/mc-logo.png" />
            <img width="30px" class="mr-2" src="@/assets/images/cb-logo.png" />
            <img width="30px" class="mr-2" src="@/assets/images/sepa.png" />
          </div>
        </div>

        <div class="row">
          <div class="col-12 m-0 p-0">
            <CreditCardForm ref="creditCardForm" :confirmPayment="false" :showSaveButton="true" :showPrincipal="false"
              :profileData="true" @closeCreditCardModal="closeCreditCardModal" @reloadComponent="reloadComponent"
              :userId="this.userBilling.id" :email="this.userBilling.email" :phone="this.userBilling.phone" />
          </div>
        </div>
      </div>
    </Modal>
  </div>
</template>

<script>
import { proporsalService } from "@/_services";
import ProporsalOrderDetail from "./ProporsalOrderDetail.vue";
import CreditCardForm from "@/components/Billing/CreditCardForm.vue";
import Modal from "@/components/Common/Modal.vue";
import SpecialDiscountOrderNotification from "@/components/SpecialDiscountOrderNotification.vue";
import Loadingcircle from "@/components/Common/Loadingcircle.vue";
import { formattersMixin } from "@/_mixins/";
import i18n from "@/_helpers/i18n";
import moment from "moment";
import { mapState } from "vuex/dist/vuex.common.js";

export default {
  name: "ClientServiceProporsal",
  components: {
    ProporsalOrderDetail,
    CreditCardForm,
    Modal,
    SpecialDiscountOrderNotification,
    Loadingcircle
  },
  computed: {
    ...mapState("billings", {
      loadingBankAccount: "loading",
    }),
    launch_date_campaign() {
      return (date) => {
        return moment(date).format("MM-DD-YYYY");
      };
    },
    isOrderSelected() {
      return (orderId) => {
        const isVisible = this.listOrders.find(
          (order) => order.target_id === orderId
        ).visible;
        return isVisible ? "-" : "+";
      };
    },
    getSignedOn() {
      return moment(this.client.signed_on).format("MM-DD-YYYY");
    },
    getUserBilling() {
      return this.userBilling.name + " " + this.userBilling.lastname;
    },
  },
  data() {
    return {
      loading: true,
      paramloading: {
        width: '18px',
        height: '18px',
        color: '#5054EB'
      },
      listOrders: [],
      client: {},
      userBilling: {},
      orderToShow: null,
      orderSelect: {},
      checkAgree: null,
      checkPolicy: null,
      specialOrderDiscountCountDown: "",
      clientId: 0,
    };
  },

  created() {
    if (typeof this.$route.params.clientId !== "undefined") {
      this.clientId = this.$route.params.clientId;
      this.getOrders(this.clientId);
    }
  },

  mixins: [formattersMixin],

  methods: {
    closeCreditCardModal() {
      this.$modal.hide("confirm");
    },
    reloadComponent() {
      this.getOrders(this.clientId);
    },
    toogleModalCreditCard(action) {
      if (action === "open") {
        this.$modal.show("confirm");
      } else {
        this.$modal.hide("confirm");
      }
    },
    getOrders(clientId) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "Redirection-Parcours Commercial",
      });
      proporsalService
        .getOrders(clientId)
        .then((res) => {
          this.loading = false;
          this.client = res.client;
          this.userBilling = res.userBilling;

          //Configuro idiona de acuerdo al idioma del user billing
          if (this.userBilling.language_id) {
            switch (this.userBilling.language_id) {
              case "1":
                i18n.locale = "fr";
                break;
              case "3":
                i18n.locale = "es";
                break;
              case "4":
                i18n.locale = "it";
                break;
              case "5":
                i18n.locale = "pt";
                break;
              default:
                i18n.locale = "en";
                break;
            }
          }

          this.listOrders = res.orders.map((el) => ({ ...el, visible: false }));
        })
        .catch((err) => console.log(err));
    },

    showOrder(targetId = null) {
      const isVisible = this.listOrders.find(
        (el) => el.target_id === targetId
      ).visible;

      if (isVisible) {
        this.listOrders.find((el) => el.target_id === targetId).visible = false;
      } else {
        if (targetId) {
          this.listOrders = this.listOrders.map((el) => ({
            ...el,
            visible: false,
          }));
          this.listOrders.find(
            (el) => el.target_id === targetId
          ).visible = true;
        } else {
          this.orderToShow = null;
        }
      }
    },

    setSpecialOrderDiscountCountDown(specialOrderDiscountCountDown) {
      this.specialOrderDiscountCountDown = specialOrderDiscountCountDown;
    },
  },
};
</script>

<style scoped></style>
