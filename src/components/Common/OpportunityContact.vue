<template>
  <div class="row">
    <div class="col-md-12">   <div class="card mt-3 p-3">
             <h6>{{ $t('lang.label.phone') }}(s)</h6>

             <Phone v-for="phone in getPhone()" v-bind:key="'phone'+phone"
             :phone="phone"
             :link_id="link.id"
             icon="icon-building""></Phone>

             <Phone 
              v-for="(contact, i) in businessContacts" :key="i"
              :phone="contact.phone" 
              :name="contact.name"
              :link_id="link.id"
              :source_phone="(contact.source_phone) ? contact.source_phone : 'Apollo' " 
              :phone_updated="contact.phone_updated ? contact.phone_updated.substring(0,10) : null"
              icon="icon-user"
              @removePhoneContact="removePhoneContact(contact)"
              v-if="contact.phone">
            </Phone>

             <Phone v-for="contact in businessContacts" v-bind:key="'contact'+contact.id" 
             :phone="contact.event_phone" 
             :name="contact.name"  
             :link_id="link.id"
             icon="icon-calendar"
             v-if="contact.event_phone"></Phone>

         
      </div>
    
      <div class="card mt-3 p-3" v-if="businessContacts.length > 0">
        <div class="row">
          <div class="col-md-12">
              <h6>{{ $t('lang.label.contacts') }}</h6>

          </div>
          </div>

        <div class="row" >
          
            <div v-for="(contact, key) in businessContacts" :key="key" class="col-12">
              <div class="opp card bg-light p-2 mt-2">
              <img  v-if="contact.photo" v-bind:class="{'imageblur':(contact.valid === 1)}" class="bg-dark float-left rounded-circle" :src="contact.photo" width=40 height=40>
              <div class="d-flex mt-2">

                <strong>
                  <div>{{ contact.name | formatContactName( contact.email ) }} 
                  <a v-if="contact.linkedinurl" class="mx-2 d-inline"
                    :href="contact.linkedinurl" target="_blank" rel="noopener noreferrer">
                      <i class="icon-linkedin color-ln"></i>
                  </a>
                    <span v-if="contact.active == 1" class="float-right badge badge-pill badge-success text-white px-3 pt-0">
                      <small>{{ $t('lang.label.active') }}</small>
                    </span>
                    <span v-else class="float-right  badge badge-pill badge-secondary px-3  ml-2">
                      <small>{{ $t('lang.label.inactive') }}</small>
                    </span>
                </div>
                </strong>
               
             

                <div
                  class="badge badge-danger d-inline ml-2"
                  v-if="contact.business_contact_status_id == 7"
                >{{ $t('lang.button.donotcontact') }}</div>
              </div>

              <div v-if="isContactManager(contact)">
                <small>{{replaceChain(contact.job)}}</small>
              </div>

               <div>
                <small class="font-weight-bold text-primary">{{ contact.email }}</small><i class="icon-copy ml-2 cursor-pointer" @click="copyClipboard(contact.email)"></i>
              </div>



             <Phone v-if="contact.phone"
             :phone="contact.phone" 
             :link_id="link.id"
             :source_phone="(contact.source_phone) ? contact.source_phone : 'Apollo' " 
             :phone_updated="contact.phone_updated ? contact.phone_updated.substring(0,10) : null"
             icon="icon-user"></Phone>

             <Phone v-if="contact.event_phone"
             :phone="contact.event_phone"  
             icon="icon-calendar"></Phone>

              <div class="my-0" v-else-if="permissionFront()">
                  <div class="my-1">
                    <InputPhoneWithCode
                      :contact="contact"
                      @savePhoneContact="savePhoneContact"
                    />
                  </div>
                  <div class="my-2">
                    <!-- <small v-if="contact.loadingPhone" class="text-primary">Searching...</small> -->
                    <button 
                      v-bind:disabled="contact.loadingPhone"
                      @click="findPhoneNumber(contact)"
                      class="btn btn-sm btn-primary">
                      {{(contact.loadingPhone) ? 'Searching...Please wait' : 'Find phone number'}}
                    </button>
                  </div>
              </div>

              <div v-if="permissionFront()" class="float-left mt-2">
                    <ApolloContactInfo v-if="false" :business_contact_id="contact.id"></ApolloContactInfo>
                  <div v-if="contact.active == 1 || contact.business_contact_status_id != 7"  class="dropdown dropMenu">


                      <button class="float-right btn btn-outline-dark rounded-pill ml-2 py-1" type="button" id="dropMenuContact" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                        <small><i class="icon-ellipsis-h"></i></small>
                      </button>

                 

                    <div class="dropdown-menu" aria-labelledby="dropMenuContact">
                        <button  v-if="contact.active == 1" @click="unsubscribeContactAction(contact.id, contact.business_contact_status_id)" class="dropdown-item" type="button">{{ $t('lang.button.unsubscribeall') }}</button>
                        <button v-if="contact.business_contact_status_id != 7" @click="changeBusinessContactStatusByLinkIdAction(contact.id, contact.business_contact_status_id)" class="dropdown-item" type="button">{{ statusButtonName('donotcontact') }}</button>
                    </div>
              </div>
            </div>

        </div>

              </div>
            </div>
        </div>

    </div>
  </div>
</template>

<script>
import { businessesService, businessContactsService, apolloService} from "@/_services";
import { statusButtonMixin, urlMixin, logoMixin } from "@/_mixins";
import { mapActions, mapState} from "vuex";
import ApolloContactInfo from "@/components/Contacts/ApolloContactInfo.vue";

import Phone from "@/components/Common/Phone.vue";
import InputPhoneWithCode from "@/components/Common/InputPhoneWithCode.vue";
import Modal from "@/components/Common/Modal.vue";

export default {
  mixins: [statusButtonMixin, urlMixin, logoMixin],
  created() {
  this.isAdmin = false
    if(this.user.role_id == 1){
      this.isAdmin = true
    }
  },
  components:{
    ApolloContactInfo,
    Phone,
    InputPhoneWithCode,
    Modal
  },
  props: {
    business: Object,
    status: Object,
    businessContacts: Array,
    link: Object,
    unlocked: String,
    status: Object,
  },

  mounted() {
    if(this.businessContacts.length > 0){
      const ids = this.businessContacts.filter(el => el.phone == null ).map(contact => contact.id);
      if(this.getPhones.length > 0) {
        this.getPhones(ids);      
      }      
    }
    
  },
  computed: {
    user() {
      return this.$store.state.authentication.user;
    },
    ...mapState({
      currentUser: (state) => state.authentication.user,
    })
  },
  methods: {

    openModal(modalkey) {
      this.$modal.show(modalkey);
    },
    copyClipboard(text){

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
    replaceChain(chain){
      if(chain!=null){
        var search = '&amp;';
        var str=chain;
        str=str.replace(new RegExp(search,"g") ,"&");
        return str
      }
    },
    getPhone(){
      if(this.business.phone !== null){
        return this.business.phone.split(",")
      }else {
        return []
      }
    },
    unlockContactsAction(linkId) {
      this.$emit("unlockContacts",{
      linkId: this.link.id,
      statusReason: "24"
      });
    },

    changeBusinessContactStatusByLinkIdAction(id, statusId) {
      this.$emit("changeBusinessContactStatusByLinkId",{
        businessContactId: id,
        linkId: this.link.id,
        statusId: 7
      });
    },

    executeAction(action) {
      this.$emit(action);
    },

    isContactManager(contact) {
      return contact.role != "Generic";
    },

    permissionFront(){
      return (this.currentUser.team_role_id == undefined || this.currentUser.team_role_id != 3)
    },

    removePhoneContact(contact){
      this.$swal({
          type: "warning",
          title: this.$t('lang.label.areyousure'),
          showCancelButton: true,
          confirmButtonColor: "#3085d6",
          cancelButtonColor: "#d33a2c",
          confirmButtonText: this.$t('lang.button.yes'),
          cancelButtonText: this.$t('lang.button.cancel')
      }).then(result => {
          if (result.value) {
            businessContactsService
            .removePhone(contact.id)
            .then(data => {
              contact.phone = ''; //contact.newPhone;
              //contact.newPhone = '';
          });
        }
      });
    },

    savePhoneContact(value){
      const contact = this.businessContacts.find(el => el.id == value.id)
      this.$swal({
          type: "warning",
          title: this.$t('lang.label.areyousure'),
          showCancelButton: true,
          confirmButtonColor: "#3085d6",
          cancelButtonColor: "#d33a2c",
          confirmButtonText: this.$t('lang.button.yes'),
          cancelButtonText: this.$t('lang.button.cancel')
      }).then(result => {
          if (result.value) {            
            businessContactsService
            .setPhone(value.id, value.newPhone, 'Manual')
            .then(data => {
              contact.phone = value.newPhone;
              contact.phone_updated = new Date().toISOString();
              contact.source_phone = "Manual";
              //contact.newPhone = '';
          });
        }
      });
    },

    getPhones(ids){
         businessContactsService.getPhones(ids)
        .then(result => {
          if(result.length > 0){
            this.businessContacts.forEach( el => {
              const phone =  result.find(item => item.business_contact_id == el.id)            
              if(phone && phone.phone){
                el.phone = phone.phone
              }              
            })
          }
        })
        .catch(error => {
          console.log(error)
        })      
    },

    async findPhoneNumber(contact) {

      contact.loadingPhone = true
      let datas = {
        enrich_fields: ["contact.phones"],
      }
      
      if (contact.email && contact.email.substring(contact.email.indexOf('@'))) {
        datas.domain = 'www.' + contact.email.substring(contact.email.indexOf('@') + 1);
      }
      
      if(contact.name){
        const parts = contact.name.split(' ')
        const firstName = parts[0]
        const lastName = parts.slice(1).join(' ')

        datas.firstname = firstName
        datas.lastname = lastName
      }

      if(contact.linkedinurl){
        datas.linkedinurl = contact.linkedinurl
      }

      const dataToFindPhone = {
        name: 'get phone to oliversale on client',
        business_contacts_id: contact.id,
        datas: [{
          ...datas
          }          
        ]
      }

      try {
        const result = await businessContactsService.requestPhoneTofullenrich(dataToFindPhone);

        // Llamamos a la función que intenta obtener el teléfono con reintentos
        const phoneData = await this.retryGetPhone(contact.id);

        if(phoneData === 'empty'){
          contact.loadingPhone = false
          conctact_updated = new Date().toISOString();
          contact.source_phone = "FullEnrich";
        } else {
          this.updateBusinessContacts(phoneData);
        }

        
      } catch (error) {
        console.error('Error al obtener teléfono:', error);
      }
    },

    async retryGetPhone(contactId, retries = 4, delay = 10000) {
      for (let i = 0; i < retries; i++) {

        const result = await businessContactsService.getcheckPhone(contactId);

        if (result.length > 0) {
          const item = result[0]
          if(item.phone && item.phone != null){
            return result
          }          
        }

        if (i < retries - 1) {
          await this.delay(delay)
        } else {
          return 'empty'
        }
      }
      throw new Error(`No se encontró teléfono para el contacto ${contactId}`);
    },
    updateBusinessContacts(phoneData) {
      this.businessContacts.forEach(el => {
        const phone = phoneData.find(item => item.business_contact_id === el.id);
        if (phone && phone.phone) {
          el.phone = phone.phone;
          el.phone_updated = new Date().toISOString();
          el.source_phone = "FullEnrich";
          el.loadingPhone = false
        }
      });
    },

    delay(ms) {
      return new Promise(resolve => setTimeout(resolve, ms));
    },

    
    unsubscribeContactAction(id, statusId){
      this.$emit("unsubscribeContact",{
        businessContactId: id,
        linkId: this.link.id,
        statusId: statusId
      });
    }
  }
};
</script>
<style>
.icon-linkedin-square{font-size: 16px;}
.color-ln{color:#0077B5;}
.menu-btn{
    height: 30px;
    width: 30px;
    position: relative;
}
.menu-btn small{
  position: absolute;
  top: 6px;
  left: 9px;
}
.menu-btn.dropdown-toggle::after{
  display: none;
}
.opp.card:hover,.opp.card{
  transform: none!important;
  box-shadow: 0px !important;
  transition: none !important;
}
.dropMenu .dropdown-menu.show{
  z-index: 99;
  left: -40px !important;
}
.btn.btn-succ,.btn.btn-succ:hover{
  background-color: #96D35F;
  border-color: #96D35F;
  color: #ffffff;
}
.badge-success.budge-succ{
  background-color: #96D35F;
  border-color: #96D35F;
  color: #ffffff;
}
</style>
