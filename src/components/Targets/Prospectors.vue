<template>
  <div class="content-container">
    <div class="d-flex justify-content-center">
      <div class="cards col-10">
        <div class="card inbox-card rounded-4 d-flex justify-content-center">
          <div class="d-flex align-items-center justify-content-left">
            <i
              class="fa fa-inbox fa-5x ml-3 text-success"
              aria-hidden="true"
            ></i>
            <div
              class="ml-5 d-flex flex-column justify-content-center align-items-center"
            >
              <h2 class="font-weight-bold">Inbox</h2>

              <h1 class="font-weight-bold text-success" v-if="!loading_stats">
                {{ stats.deliver_prc }}%
              </h1>

              <div
                v-if="loading_stats"
                class="d-flex loadingres mr-2 ml-2 spinner-border loading-spinner mx-auto"
                role="status"
              ></div>
            </div>
          </div>
        </div>
        <div
          class="card py-5 inbox-card rounded-4 d-flex justify-content-center"
        >
          <div class="d-flex align-items-center justify-content-left">
            <i
              class="fa fa-exclamation-circle fa-5x ml-3 text-danger"
              aria-hidden="true"
            ></i>
            <div
              class="ml-5 d-flex flex-column justify-content-center align-items-center"
            >
              <h2 class="font-weight-bold">Spam</h2>
              <h1 class="font-weight-bold text-danger" v-if="!loading_stats">
                {{ stats.spam_prc }}%
              </h1>
              <div
                v-if="loading_stats"
                class="d-flex loadingres mr-2 ml-2 spinner-border loading-spinner mx-auto"
                role="status"
              ></div>
            </div>
          </div>
        </div>
        <div class="card inbox-card rounded-4 d-flex justify-content-center">
          <div class="d-flex align-items-center justify-content-left">
            <i
              class="fa fa-times-circle fa-5x ml-3 text-warning"
              aria-hidden="true"
            ></i>
            <div
              class="ml-5 d-flex flex-column justify-content-center align-items-center"
            >
              <h2 class="font-weight-bold">Unreceived</h2>
              <h1 class="font-weight-bold text-warning" v-if="!loading_stats">
                {{ stats.bounced_prc }}%
              </h1>
              <div
                v-if="loading_stats"
                class="d-flex loadingres mr-2 ml-2 spinner-border loading-spinner mx-auto"
                role="status"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="table-container d-flex flex-wrap justify-content-center">
      <div class="col-12">
        <h2 class="col-3 ml-5 font-weight-bold">Deliverability test</h2>
      </div>
      <div
        v-if="loading_users"
        class="d-flex loadingres mr-2 ml-2 spinner-border loading-spinner mx-auto"
        role="status"
      ></div>
      <div class="col-11 mt-4" v-if="!loading_users">
        <table class="table">
          <thead>
            <tr>
              <th></th>
              <th>Sales</th>
              <th>Email</th>
              <th>Status</th>
              <th>Provider</th>
              <th>Age</th>
              <th>Gsuite last test</th>
              <th>Outlook last test</th>
              <th>Last test date</th>
            </tr>
          </thead>
          <tbody v-for="(user, index) in users" :key="user.id">
            <tr>
              <td
                @click="toggleDetails(index, user.owarm_id)"
                class="cursor-pointer"
              >
                {{ detailsVisible === index ? "-" : "+" }}
              </td>
              <td>{{ user.name }} {{ user.last_name }}</td>
              <td>{{ user.email }}</td>
              <td><span class="badge " :class="getCLassStatus(user.owarm_status_id)" >{{ user.owarm_status }}</span></td>
              <td>
                <img
                  src="@/assets/images/outlook.png"
                  width="20"
                  height="15"
                  alt="Provider"
                  v-if="user.provider == 'ews'"
                /><img
                  src="@/assets/images/gmail.png"
                  width="20"
                  height="15"
                  alt="Provider"
                  v-else
                />
              </td>
              <td>{{ user.start_on }}</td>
              <td>{{ user.spam_check_gmail }}</td>
              <td>{{ user.spam_check_ews }}</td>
              <td>{{ user.spam_check_date }}</td>
            </tr>
            <tr v-if="detailsVisible === index">
              <div
                v-if="loading_history"
                class="d-flex justify-content-center loadingres mr-2 ml-2 spinner-border loading-spinner mx-auto"
                role="status"
              ></div>
              <td v-if="!loading_history" colspan="6" class="details p-0">
                <div class="scrollable-card card-history">
                  <table class="inner-table ml-5 w-100">
                    <thead>
                      <tr>
                        <th>Test date</th>
                        <th>Email</th>
                        <th>Protocol</th>
                        <th>Sender IP</th>
                        <th>Delivered to</th>
                      </tr>
                    </thead>
                    <tbody v-for="userH in userHistory" :key="userH.id">
                      <tr>
                        <td>{{ userH.sent_date }}</td>
                        <td>
                          <img
                            src="@/assets/images/outlook.png"
                            width="20"
                            height="15"
                            alt="Provider"
                            v-if="userH.provider == 'ews'"
                          /><img
                            src="@/assets/images/gmail.png"
                            width="20"
                            height="15"
                            alt="Provider"
                            v-else
                          />
                          <span class="ml-3"> {{ userH.email }}</span>
                        </td>
                          <td>
                          <small class=""
                            ><i>
                              <span v-if="userH.send_method == 2">SMTP</span>
                              <span v-if="userH.send_method == 3">API</span>
                              <span v-if="userH.send_method == 4">BROWSER</span>
                            </i>
                          </small>
                        </td>
                        <td>{{ userH.sender_ip }}</td>
                        <td v-if="userH.delivered_to == 'INBOX'">
                          <span class="badge badge-ligth-green p-2"
                            ><span class="text-success">Inbox</span></span
                          >
                        </td>
                        <td v-if="userH.delivered_to == 'SPAM'">
                          <span class="badge badge-pink p-2"
                            ><span class="text-danger">Spam</span></span
                          >
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </td>
            </tr>
            <!-- Más filas según sea necesario -->
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
<script>
import { adminService } from "@/_services";
import loadingSpinnerBar from "@/components/LoadingSpinnerBar.vue";
export default {
  props: {
    targetId: {
      type: String,
      default: 0,
    },
  },
  data() {
    return {
      loading_stats: true,
      loading_users: true,
      loading_history: true,
      detailsVisible: [false], // Ajustar según la cantidad de filas principales
      stats: [],
      users: [],
      userHistory: [],
    };
  },
  created() {
    this.getSpamCheckStatsByTarget();
    this.getSpamCheckUsersByTarget();
  },
  components: {
    loadingSpinnerBar,
  },
  methods: {
    toggleDetails(index, owarm_id) {
      if (this.detailsVisible === index) {
        this.detailsVisible = null;
      } else {
        this.detailsVisible = index;
        this.loading_history = true;
        adminService.spamCheckHistoryByUser(owarm_id).then((res) => {
          this.userHistory = res;
          this.loading_history = false;
        });
      }
    },
    getSpamCheckStatsByTarget() {
      adminService.getSpamCheckStatsByTarget(this.targetId).then((res) => {
        this.stats = res;
        this.loading_stats = false;
      });
    },
    getSpamCheckUsersByTarget() {
      adminService.getSpamCheckUsersByTarget(this.targetId).then((res) => {
        console.log(res);
        this.users = res;
        this.loading_users = false;
      });
    },
    getCLassStatus(owarm_status_id) {
      switch (owarm_status_id) {
        case "1":
          return "badge-warning";
        case "2":
          return "badge-success";
        case "4":
          return "badge-danger";
      }
    },
  },
};
</script>
<style scoped>
.content-container {
  padding: 20px;
}

.cards {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
}

.card {
  background-color: #ffffff;
  border-radius: 28px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  width: 30%;
  text-align: center;
  padding: 20px;
}

.card-history {
  background-color: #ffffff;
  border-radius: 10px;
  padding: 20px;
  width: 100%;
}
.card-header {
  font-size: 1.2em;
  margin-bottom: 10px;
}

.card-body {
  font-size: 4em;
  font-weight: bold;
}
.details {
  background-color: #f9f9f9;
  padding: 10px;
}

.inbox-card {
  border-color: rgba(255, 166, 0, 0.507);
}

.spam-card {
  background-color: #ffebee;
}

.unreceived-card {
  background-color: #f3e5f5;
}

.table-container {
  overflow-x: auto;
}

.deliverability-tests {
  width: 100%;
  border-collapse: collapse;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.deliverability-tests th,
.deliverability-tests td {
  padding: 15px;
  text-align: left;
  border-bottom: 1px solid #ddd;
}

.deliverability-tests th {
  background-color: #f9f9f9;
}

.deliverability-tests img {
  height: 20px;
}

.deliverability-tests tbody tr:hover {
  background-color: #f1f1f1;
}
.scrollable-card {
  max-height: 250px;
  overflow-y: auto;
  overflow-x: hidden !important;
}
.badge-ligth-green {
  background-color: #edf7ec;
}
.badge-pink {
  background-color: #ffd0cf;
}
</style>