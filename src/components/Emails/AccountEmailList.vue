<template>
  <div class="contenedor">
     <div class="row">
     <LoadingSpinner v-if="loading"/>
     </div>
     <div class="row"  v-if="!loading">
     <Modal :name="'addEmail'" :close="true">
       <AddEmailWorkspace :user_id="addEmailUserId" @done="done()"></AddEmailWorkspace>
     </Modal>
     <Modal :name="'addDomain'" :close="true">
       <AddDomainWorkspace :workspaces="workspace" :sales_representative_id="sales_rep_id" @done="doneDomain()"></AddDomainWorkspace>
     </Modal>
     <Modal :name="'seeEmails'" :close="true">
       <LastEmails :user_id="user_id"></LastEmails>
     </Modal>
      <div class="col-md-12 mb-2" v-if="!loading">
              <vue-form-generator
                  :schema="schemaStatus"
                  :model="paginationmodel"
                  :options="formOptions"
              ></vue-form-generator>
              <div class="col-md-2">
              <button class="btn btn-sm btn-primary mr-2" @click="getAccountEmails()">Filtrer</button>
              <button class="btn btn-sm btn-primary" @click="resetFilter()">Reset</button>
              </div>
      </div>
      <div class="col-md-12">
      Total: {{total}}
        <div class="card scrollable">
          <Table
            v-if="accountemails.length > 0"
            :headers="headers"
            :cols="cols"
            :data="accountemails"
            :checkbox="selectcheckbox"
            :notselect="false"
            :model="model"
            :allselected="false"
            @createEmail="createEmail"
            @createDomain="createDomain"
            @seeEmails="seeEmails"
            @deleteUser="deleteUser"
            @updateModel="updateModel($event)"
          >
          </Table>
        </div>

      <button class="btn btn-sm btn-danger" @click="deleteUser" v-if="selectcheckbox" :disabled="deleting">Delete</button>
       <span
                v-if="deleting"
                class="loadingres mr-1 ml-1 spinner-border loading-spinner text-primary"
              ></span>

      </div>
    </div>
      <div class="row mt-4" v-if="accountemails.length > 0">
        <div class="col">
            <Pagination
              v-if="!loading"
              :total="5000"
              :totalpage="accountemails.length"
              :model="paginationmodel"
              :limit="false"
              :color="'primary'"
              @changePage="changePage"
              key="323323"
            ></Pagination>
          </div>
       </div> 

       <DeleteDomains v-if="false && !loading && workspace_domain.length > 0" @refresh="getAccountEmails()" :workspace_domain="workspace_domain" :key="keydomains"></DeleteDomains>
  </div>
</template>
<script>
import Table from "@/components/Common/Table.vue";
import Modal from "@/components/Common/Modal.vue";
import AddEmailWorkspace from "@/components/Workspace/AddEmailWorkspace.vue";
import AddDomainWorkspace from "@/components/Workspace/AddDomainWorkspace.vue";
import DeleteDomains from "@/components/Workspace/DeleteDomains.vue";
import LastEmails from "@/components/Emails/LastEmails.vue";

import {
  adminService,
  monitorService,
  campaignsService,
  workspaceService,
  usersService,
  opportunitiesService
} from "@/_services";
import VueFormGenerator from "vue-form-generator";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import Pagination from "@/components/Common/Pagination.vue";

export default {
  data() {
    return {
      deleting:false,
      user_id: false,
      selectcheckbox:false,
      keybuttondelete:323432,
      keydomains:23,
      sales_rep_id:false,
      addEmailUserId:false,
      filters:[],
      workspace_domain: [],
      workspace_domain_aux: [],
      workspace_domain_id: false,
      total:false,
      accountemails:[],
      loading:true,
      model: {},
      paginationmodel: {
	        currentPage: 1,
	        cantPerPage: 50
      },
      cols:[],
      headers:[],
      clients:[],
      client_aux:[],
      client_status:[],
      client_status_aux:[],
      workspace_aux:[],
      workspace:[],
      provider:[],
      provider_aux:[],
      user_status:[],
      user_status_aux:[],
		  schemaStatus: {
    	   fields: [
	          {
	            type: "select",
	            inputType: "text",
	            label: "Client",
	            model: "client_id",
	            readonly: false,
	            required: true,
	            disabled: false,
	            selectOptions: {},
	            values: () => {
	              return this.clients;
	            },
	            styleClasses: "col-sm-6 col-md-3",
	          },
	          {
	            type: "select",
	            inputType: "text",
	            label: "Client Status",
	            model: "client_status_id",
	            readonly: false,
	            required: true,
	            disabled: false,
	            selectOptions: {},
	            values: () => {
	              return this.client_status;
	            },
	            styleClasses: "col-sm-6 col-md-3",
	          },
	          {
	            type: "select",
	            inputType: "text",
	            label: "User Status",
	            model: "user_status_id",
	            readonly: false,
	            required: true,
	            disabled: false,
	            selectOptions: {},
	            values: () => {
	              return this.user_status;
	            },
	            styleClasses: "col-sm-6 col-md-3",
	          },
	          {
	            type: "select",
	            inputType: "text",
	            label: "Provider",
	            model: "provider",
	            readonly: false,
	            required: true,
	            disabled: false,
	            selectOptions: {},
	            values: () => {
	              return this.provider;
	            },
	            styleClasses: "col-sm-6 col-md-3",
	          },
	          {
	            type: "select",
	            inputType: "text",
	            label: "Workspace",
	            model: "workspace_id",
	            readonly: false,
	            required: true,
	            disabled: false,
	            selectOptions: {},
	            values: () => {
	              return this.workspace;
	            },
	            styleClasses: "col-sm-6 col-md-3",
	          },
	           {
	            type: "input",
	            inputType: "text",
	            model: "email",
                placeholder: "ex : alice.lac@ateliersouchamp.com",
	            featured: true,
	            required: true,
                label: this.$t("lang.label.email"),
                styleClasses: "col-md-3"
	           },
	          {
	            type: "checkbox",
	            label: 'Not registered in nylas',
	            model: "nylas_notsync",
	            featured: false,
                styleClasses: "col-md-3"
	          },
	          {
	            type: "checkbox",
	            label: 'Disconnected from nylas',
	            model: "nylas_disconnected",
	            featured: false,
                styleClasses: "col-md-3"
	          },
	          {
	            type: "checkbox",
	            label: 'No Dkim',
	            model: "dkim",
	            featured: false,
                styleClasses: "col-md-3"
	          },
            {
              type: "select",
              inputType: "text",
              label: "Has active target",
              model: "hastarget",
              readonly: false,
              required: true,
              disabled: false,
              selectOptions: {},
              values: () => {        
                  return [
                    { id: 1, name: 'Preparation' },
                    { id: 2, name: 'Stop' },
                    { id: 3, name: 'Draft' },
                    { id: 4, name: 'Running' },
                    { id: 5, name: 'Deleted' },
                    { id: 6, name: 'Paused' },
                    { id: 'yes', name: 'Yes' },
                    { id: 'no', name: 'No' },
                  ];
              },
              styleClasses: "col-sm-6 col-md-3",
            },
	          {
	            type: "checkbox",
	            label: 'No Https',
	            model: "https",
	            featured: false,
                styleClasses: "col-md-3"
	          },
	          {
	            type: "checkbox",
	            label: 'No Workspace',
	            model: "workspace",
	            featured: false,
                styleClasses: "col-md-3"
	          },
            {
              type: "checkbox",
              label: 'With domain',
              model: "domain",
              featured: false,
                styleClasses: "col-md-3"
            },
	        ],
	    },
	    formOptions: {
	        validateAfterLoad: false,
	        validateAfterChanged: true,
	    }
    }
  },
  components: {
    Table,
    "vue-form-generator": VueFormGenerator.component,
    LoadingSpinner,
    Pagination,
    Modal,
    LastEmails,
    AddEmailWorkspace,
    AddDomainWorkspace,
    DeleteDomains
  },


  computed: {
    user() {
      return this.$store.state.authentication.user;
    },
  },

  created() {


    this.cols = [
      [
        {
          value: "id",
        },
      ],
      [
        {
          value: "client_name",
        },
      ],
      [{
      	'value' : 'client_status',
	      'icons' : [
	            {
	            'icon_if_value':'Active',
	            'icon_true':'icon-checkmark text-success',
	            },
	            {
	            'icon_if_value':'Standby',
	            'icon_true':'icon-stop text-secondary',
	            },
	            {
	            'icon_if_value':'Deleted',
	            'icon_true':'icon-trash text-danger',
	            },
	            {
	            'icon_if_value':'Preparing',
	            'icon_true':'icon-clock text-primary',
	            }
	        ],
      }], 
      [{
      'value' : 'user_status',
      'icons' : [
            {
            'icon_if_value':'active',
            'icon_true':'icon-checkmark text-success',
            },
            {
            'icon_if_value':'inactive',
            'icon_true':'icon-stop text-secondary',
            },
            {
            'icon_if_value':'delete',
            'icon_true':'icon-trash text-danger',
            },
            {
            'icon_if_value':'pending-workspace',
            'icon_true':'icon-clock text-warning',
            },
            {
            'icon_if_value':'waiting-replace',
            'icon_true':'icon-download text-primary',
            },
        ],
      }], 
      [
        {
            value_multiple_if: [
                    {
                      value: "domain",
                      condition: "null"
                    },
                    {
                      value: "user_status_id",
                      condition: ["1","4"]
                    }
              ],
            value: "domain",
            label: "Add Domain",
            value_emit: "sr_id",
            class: "btn btn-sm btn-primary",
            type: "emit",
            emit: "createDomain",
        },
        {
            value_multiple_if: [
                    {
                      value: "user_status_id",
                      condition: ["1"]
                    }
              ],
            value: "domain",
            label: "See emails",
            value_emit: "user_id",
            class: "btn btn-sm btn-success",
            type: "emit",
            emit: "seeEmails",
        },
      ],
      [
        {
            value_multiple_if: [
                    {
                      value: "user_is_created",
                      condition: "0"
                    },
                    {
                      value: "user_status_id",
                      condition: ["1","4"]
                    }
              ],
            value: "user_name",
            label: "Add Email",
            value_emit: "user_id",
            class: "btn btn-sm btn-primary",
            type: "emit",
            emit: "createEmail",
        },
      ],
      [
        {
          value: "provider",
        },
      ],
      [
        {
          value: "email_owner",
        },
      ],
      [
        {
          if_value: "https",
	      'icons' : [
	            {
	            'icon_if_value':'1',
	            'icon_true':'icon-checkmark text-success',
	            }
	        ],
        },
      ],
      [
        {
          if_value: "dkim",
	      'icons' : [
	            {
	            'icon_if_value':'1',
	            'icon_true':'icon-checkmark text-success',
	            }
	        ],
        },
      ],
      [
        {
          value: "sr_name",
        },
      ],
      [
        {
          value: "user_created",
        },
      ],
      [
        {
          value: "cn_name",
        },
      ],
      [
        {
          value: "cn_created",
        },
      ],
      [
        {
          value: "target_ids",
        },
      ]
    ];
    this.headers = [
      {
        label: "User id",
        size: "130",
        class: "overflowhide",
      },
      {
        label: "Client",
        size: "130",
        class: "overflowhide",
      },
      {
        label: "Client status",
        size: "130",
        class: "overflowhide",
      },
      {
        label: "User Status",
        size: "130",
        class: "overflowhide",
      },
      {
        label: "Domain",
        size: "130",
        class: "overflowhide",
      },
      {
        label: "Email created",
        size: "30",
        class: "overflowhide",
      },
      {
        label: "Provider",
        size: "130",
        class: "overflowhide",
      },
      {
        label: "Workspace",
        size: "100",
        class: "overflowhide",
      },
      {
        label: "Https",
        size: "30",
        class: "overflowhide",
      },
      {
        label: "Dkim",
        size: "30",
        class: "overflowhide",
      },
      {
        label: "Sales representative",
        size: "530px",
        class: "overflowhide",
      },
      {
        label: "Created",
        size: "140px",
        class: "overflowhide",
      },
      {
        label: "Client Nylas user",
        size: "530px",
        class: "overflowhide",
      },
      {
        label: "Created Nylas",
        size: "140px",
        class: "overflowhide",
      },
      {
        label: "Targets",
        size: "140px",
        class: "overflowhide",
      },
    ];
    this.getAccountEmails()

    this.getFilter()
  },
  methods: {
    deleteUser(user_id){

      if(this.model.selectedIds.length > 0){
        let data = {
          users : this.model.selectedIds,
          fullDeleteDB:true
        }
        this.deleting = true
        usersService.deleteUsers(data).then((r) => {
          this.getAccountEmails()
          this.model.selectedIds = []
          this.deleting = false
        });
      }
    },
    updateModel(mod){
      this.model = mod
    },
    getAccountEmails(){

      this.loading = true

            this.selectcheckbox = false

      monitorService.getAccountEmails(this.paginationmodel).then((result) => {
        this.accountemails = result;
        this.loading=false

         if(this.paginationmodel.client_status_id == 6){
            this.workspace_domain = []
            this.workspace_domain_aux = []
            result.forEach(r => {
              if(r.workspace_domain_id !== null && !this.workspace_domain_aux.includes(r.workspace_domain_id)){
                  this.workspace_domain_aux.push(r.workspace_domain_id)
                  
                  this.workspace_domain.push({
                    id: r.workspace_domain_id,
                    domain: r.domain
                  })
              }
            });

          } else{

            if(this.paginationmodel.user_status_id == 3 || this.paginationmodel.user_status_id == 5){
              this.selectcheckbox = true
            }

            this.workspace_domain = []
            if(this.paginationmodel.client_id){
               workspaceService.getFreeDomainsByClient(this.client_id).then((result) => {
                this.workspace_domain = result
                this.loading = false
               });
            }else{
               workspaceService.getFreeDomainsByClient(false).then((result) => {
                this.workspace_domain = result
                this.loading = false
               });
            }
          }

      });

     this.getAccountEmailsTotal()
    },
    getAccountEmailsTotal(){
      this.loading = true

      monitorService.getAccountEmailsTotal(this.paginationmodel).then((result) => {
        this.total = result;
      });
    },
    changePage(){
    	this.getAccountEmails()
    },
    createEmail(user_id){
      this.addEmailUserId = user_id
      this.$modal.show('addEmail');
    },
    createDomain(sales_representative_id){
      this.sales_rep_id = sales_representative_id
      this.$modal.show('addDomain');
    },
    seeEmails(user_id){ 
      this.user_id = user_id
      this.$modal.show('seeEmails');
    },
    done(){
      this.addEmailUserId = false
      this.$modal.hide('addEmail');
      this.getAccountEmails();
    },
    doneDomain(){
      this.sales_rep_id = false
      this.$modal.hide('addDomain');
      this.getAccountEmails();
    },
    resetFilter(){
    	this.paginationmodel = {
	        currentPage: 1,
	        cantPerPage: 100
      	}
      	this.getAccountEmails()
      	this.getAccountEmailsTotal()
    },
    getFilter(){
    	monitorService.getAccountEmailsFilters().then((result) =>{
   		    result.forEach(r => {
          	if(!this.client_aux.includes(r.client_id)){
	        	    this.client_aux.push(r.client_id)
    		   			this.clients.push({
    						  id: r.client_id,
    						  name: r.client_name
    					  })
	        	}
	        	if(!this.client_status_aux.includes(r.client_status_id)){
	        	    this.client_status_aux.push(r.client_status_id)
      		   			this.client_status.push({
      						id: r.client_status_id,
      						name: r.client_status
      					})
	        	}
	        	if(!this.user_status_aux.includes(r.user_status_id)){
	        	    this.user_status_aux.push(r.user_status_id)
      		   			this.user_status.push({
      						id: r.user_status_id,
      						name: r.user_status
      					})
	        	}
	        	if(r.provider !== null && r.provider.length > 0 && !this.provider_aux.includes(r.provider)){
	        	    this.provider_aux.push(r.provider)
      		   			this.provider.push({
      						id: r.provider,
      						name: r.provider
      					})
	        	}
	        	if(r.workspace_id !== null && r.workspace_id.length > 0 && !this.workspace_aux.includes(r.workspace_id)){
	        	    this.workspace_aux.push(r.workspace_id)
      		   			this.workspace.push({
      						id: r.workspace_id,
      						name: r.email_owner
      					})
	        	}
	        })
    	})
    }

  }
};
</script>

<style scoped>
.scrollable {
    min-height: 120vh;
}
</style>

