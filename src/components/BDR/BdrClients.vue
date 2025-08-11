<template>
    <section>
        <main class="main animated fadeIn faster" :class="{ 'expand-main': isMenuCollapse }">
            <div class="container-fluid w-100 mb-3 p-3   bg-white rounded">
                <div class="row ">
                    <div class="col-3 d-flex"> <small>
                            {{ $t("lang.label.results") }}:
                            <small v-if="loading" class="ml-2 text-primary">{{ $t("lang.search.calculating")
                                }}...</small>
                            <strong v-else>{{ total }}</strong>
                        </small>
                        <div class="filter ml-4">
                            <FilterSystem class="float-left" :columns="campaignsColumns" :reset="resetFilterSystem"
                                :sort="sort" :dir="dir" :filterSystem="filtersSystem" :filterOldQuery="oldQuery"
                                :key="filterkey" @callApi="filterNow($event)" />
                        </div>
                        <div class="ml-4">
                            <Pagination v-if="!loading" :total="total" :totalpage="model.cantPerPage" :model="model"
                                color="primary" :limit="false" @changePage="getClients" :key="paginationkey">
                            </Pagination>
                        </div>

                    </div>
                    <div class="col-9">
                        <h1 class="ml-5">Clients</h1>
                    </div>
                </div>
                <div class="row">
                    <div class="text-center col-12">
                        <LoadingSpinner v-if="loading" />
                    </div>

                </div>
                <div class="row" v-if="!loading">
                    <div class="col-12">
                        <Table :cols="cols" :data="clients" :headers="simpleheader" :loading="loading"
                            @goToAgency="goToAgency" @goToLinkedin = "goToLinkedin" />
                    </div>

                </div>
            </div>
        </main>
    </section>
</template>

<script>
import { mapState, mapActions } from "vuex";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import Table from "@/components/Common/Table.vue";
import Pagination from "@/components/Common/Pagination.vue";
import { clientsService } from "@/_services";
import FilterSystem from "@/components/FilterSystem.vue";

export default {
    name: 'Clients',
    components: { Table, LoadingSpinner, Pagination, FilterSystem },
    computed: {
        ...mapState({
            oldQuery: (state) => state.campaigns.oldQuery,
            filtersSystem: (state) => state.campaigns.filtersSystem,
        }),
    },
    data() {
        return {
            sort: "",
            dir: "",
            filterkey: 2233,
            isMenuCollapse: false,
            resetFilterSystem: false,
            paginationkey: 2,
            cantPerPage: 50,
            searchFilter: {},
            clients: [],
            model: {},
            total: 0,
            loading: true,
            campaignsColumns: [
                {
                    name: this.$t("lang.label.companyname"),
                    name_: "client",
                    type: "string",
                    field: "cl.name",
                },
                {
                    name: this.$t("lang.column.email"),
                    name_: "email",
                    type: "string",
                    field: "cl.email",
                },
            ],
            cols: [
                [
                    {
                        value: "avatar",
                        type: "image",
                    },
                ],
                [
                    {
                        value_label: "name",
                        value_emit: "id",
                        class: "text-primary",
                        type: "emit",
                        emit: "goToAgency",
                    },
                ],
                [
                    {
                        
                        value_label: "linkedin_url",
                        value_emit: "linkedin_url",
                        class: "text-primary",
                        type: "emit",
                        emit: "goToLinkedin",
                    },
                ],
                [
                    {
                        value: "industry",
                    },
                ]
            ],
            simpleheader: [
                {
                    label: "Logo",
                    class: "overflowhide"
                },
                {
                    label: this.$t("lang.label.companyname"),
                    class: "overflowhide"
                },
                {
                    label: "Linkedin",
                    class: "overflowhide"
                },
                {
                    label: this.$t("lang.label.industry"),
                    class: "overflowhide"
                },

            ],
            // Add your component data here
        };
    },
    created() {
        if (this.model.cantPerPage == undefined) {
            this.model.currentPage = 1;
            this.model.cantPerPage = this.cantPerPage;
        }
        this.getClients();
        this.getTotal();
    },
    methods: {
        getClients() {
            this.loading = true;

            //this.model.searchFilter = this.searchFilter;
            clientsService.getBdrClients(this.model)
                .then((response) => {

                    this.clients = response.data;
                    this.total = response.total;

                    this.loading = false;
                })
                .catch((error) => {
                    console.error("Error fetching clients:", error);
                    this.loading = false;
                });
        },
        hasPermissions(perm) {
            return this.$store.getters['authentication/hasPermissions'](perm)
        },
        goToAgency(client_id, client_name) {
            //(client_id, this.hasPermissions('isAgencyManager'), this.$store.state.authentication.user.role_id);

            if (this.hasPermissions('isBdr') || this.hasPermissions('adminAgency')) {

                let url = "/clients/" + client_id;
                window.open(url, "_blank");
            }
        },
        filterNow(filters) {
            this.loading = true;
            this.searchFilter = filters;
            this.model.searchFilter = this.searchFilter;
            this.model.currentPage = 1;
            
            this.getClients();
            this.getTotal();
           
        },

        getTotal() {
            this.model.getTotal = true
            clientsService.getBdrClients(this.model)
                .then((response) => {
                    this.total = response.total;
                    this.model.getTotal = false
                    this.loading = false;
                })
                .catch((error) => {
                    console.error("Error fetching clients:", error);
                    this.loading = false;
                });
        },
        // Add your component methods here
        goToLinkedin(linkedin_url) {
            if (linkedin_url) {
                window.open(linkedin_url, "_blank");
            }
        },
    },
};
</script>

<style scoped>
.clients {
    /* Add your component styles here */
}
</style>