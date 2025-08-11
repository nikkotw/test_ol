<template>
  <div class="row">
    <div class="col-12">
        <div class="card">
        <div class="card-body">
            <h5 class="card-title font-weight-bold"> {{itemLabel}} </h5>
            <p class="card-text"> {{ itemDescription }}</p>
        </div>
        </div>
        <LoadingSpinner v-if="gettingData"/>

        <div v-else>
            <Table            
            class="mx-2 w-100"
            :headers="getHeaders"
            :cols="getCols"
            :data="data"
            :model="[]"
            :checkbox="false"
            :notselect="true"
            @openClient="openClient"
            @openOrder="openOrder"
            >
        </Table>
        </div>        
    </div>
  </div>
</template>

<script>
import { usersService} from "@/_services";
import Table from "@/components/Common/Table.vue";
import LoadingSpinner from "@/components/LoadingSpinner.vue";


export default {
    name: 'ListDataSaleMetrics',
    components: {
        Table,
        LoadingSpinner
    },
    data() {
        return {    
        gettingData: true,
        colsOrders: [
            [
                {
                value: "last_update",
                }
            ],           
            [
                {
                    value_label: "order_name",
                    value_emit: "order_id",
                    class: "text-primary",
                    type: "emit",
                    emit: "openOrder",
                },
            ],
            [
                {
                    value: "duplicate_reason",
                },                
            ],        
            [
                {
                    value: "status",
                },                
            ],
            [
                {
                    value_label: "client_name",
                    value_emit: "id",
                    class: "text-primary",
                    type: "emit",
                    emit: "openClient",
                },
            ],
        ],
        colsClients: [
            [
                {
                value: "last_update",
                }
            ],           
            [
                {
                    value_label: "client_name",
                    value_emit: "id",
                    class: "text-primary",
                    type: "emit",
                    emit: "openClient",
                },
            ],
            [
                {
                    value: "status",
                },                
            ]
        
        ],
        colsSales: [
            [
                {
                value: "last_update",
                }
            ],           
            [
                {
                    value_label: "client_name",
                    value_emit: "id",
                    class: "text-primary",
                    type: "emit",
                    emit: "openClient",
                },
            ],
    
        ],
        headersClients: [
            {
            label: "Last Update",
            percentage: "10.5%",
            class: "overflowhide",
            permission: "AgencyBilling",
            id: 1,
            },
            {
            label: this.$t("lang.column.name"),
            percentage: "10.5%",
            class: "overflowhide",
            permission: "AgencyBilling",
            id: 1,
            },
            {
            label: this.$t("lang.column.status"),
            percentage: "10.5%",
            class: "overflowhide",
            permission: "AgencyBilling",
            id: 1,
            },            
        ],
        headersOrders: [
            {
            label: "Last Update",
            percentage: "10.5%",
            class: "overflowhide",
            permission: "AgencyBilling",
            id: 1,
            },
            {
            label: this.$t("lang.column.name"),
            percentage: "10.5%",
            class: "overflowhide",
            permission: "AgencyBilling",
            id: 1,
            },
            {
            label: 'Order type',
            percentage: "10.5%",
            class: "overflowhide",
            permission: "AgencyBilling",
            id: 1,
            },
            {
            label: this.$t("lang.column.status"),
            percentage: "10.5%",
            class: "overflowhide",
            permission: "AgencyBilling",
            id: 1,
            }, 
            {
            label: this.$t("lang.column.client"),
            percentage: "10.5%",
            class: "overflowhide",
            permission: "AgencyBilling",
            id: 1,
            },           
        ],
         headersSales: [
            {
            label: "Last Update",
            percentage: "10.5%",
            class: "overflowhide",
            permission: "AgencyBilling",
            id: 1,
            },
            {
            label: this.$t("lang.column.name"),
            percentage: "10.5%",
            class: "overflowhide",
            permission: "AgencyBilling",
            id: 1,
            },
        ],
        data: [],
        }
    },
    props: {
        item: {
            type: String,
            default: null
        },
        itemLabel: {
            type: String,
            default: null
        },
        itemDescription: {
            type: String,
            default: null
        },
        userOliverSale: String,
        month: String,
    },
    computed:{
        getHeaders(){
            const itemsClients = ['active_clients', 'paused_clients', 'recovery_clients', 'deleted_clients']
            if(itemsClients.includes(this.item)){
                if(this.item == 'paused_clients'){
                    this.headersClients.find( el => el.label == "Last Update").label="Standby date"
                    return this.headersClients
                }

                if(this.item == 'recovery_clients'){
                    this.headersClients.find( el => el.label == "Last Update").label="Recovery date"
                    return this.headersClients
                }    

                if(this.item == 'recovery_clients'){
                    this.headersClients.find( el => el.label == "Last Update").label="Recovery date"
                    return this.headersClients
                }    
                                
                return (this.item == 'active_clients') ? this.headersClients.filter( (el, i) => i > 0) : this.headersClients
            }

            const ItemsSales = ['new_clients', 'total_orders', 'avg_meeting_price']
            if(ItemsSales.includes(this.item)){

                if(this.item == 'new_clients'){
                    this.headersSales.find( el => el.label == "Last Update").label="Sign on date"
                    return this.headersSales
                }
                
                               
                return this.headersSales
            }

            const ItemsOrders = ['new_orders', 'new_orders_old_client']

            if(ItemsOrders.includes(this.item)){
                
                if(this.item == 'new_orders'){
                    this.headersOrders.find( el => el.label == "Last Update").label="Preparing date"
                    return this.headersOrders
                }

                if(this.item == 'new_orders_old_client'){
                    this.headersOrders.find( el => el.label == "Last Update").label="Preparing date"
                    return this.headersOrders
                }
                return this.headersOrders
            }
        },
        getCols(){
            const itemsClients = ['active_clients', 'paused_clients', 'recovery_clients', 'deleted_clients']
            if(itemsClients.includes(this.item)){
                return (this.item == 'active_clients') ? this.colsClients.filter( (el, i) => i > 0) : this.colsClients
            }

            const ItemsSales = ['new_clients', 'total_orders', 'avg_meeting_price']
            if(ItemsSales.includes(this.item)){
                return this.colsSales
            }

            const ItemsOrders = ['new_orders', 'new_orders_old_client']
            if(ItemsOrders.includes(this.item)){
                return this.colsOrders
            }
        }
    },
    mounted(){
        this.getData()
    },
    methods: {
        openClient(client_id) {
        let url = "/clients/" + client_id;
        window.open(url, "_blank");
        },

        openOrder(order_id) {
        let url = "/orders/" + order_id;
        window.open(url, "_blank");
        },

        getData(){
            if(this.item) {
                const validOptions = ['active_clients', 'paused_clients', 'recovery_clients', 'deleted_clients', 'new_clients', 'new_orders', 'new_orders_old_client']
                
                if (validOptions.includes(this.item)  ) {                
                     this.gettingData = true
                    usersService.getOliverSalesDashboardDetail(this.item, this.userOliverSale, this.month)
                    .then( res => {
                        if (res.result){
                            this.data = res.result
                        }
                        this.gettingData = false
                    })
                    .catch( err => console.err(err))
                }
            }
            
        }
    }
}
</script>