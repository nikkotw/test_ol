<template>
   <small v-if="phone" class="nameClient mb-2 d-inline" >
    
    <i v-if="name" @click="removePhoneContact" class="mr-2 icon-trash text-danger cursor-pointer"></i>
      <Tooltip
        :text="'Created ' + phone_updated + ' (' + source_phone +')'"
        :width="'auto'"
      >
        <span  @click="copyClipboard(phone)" class=" align-left text-left p-0 bg-light px-1 text-secondary cursor-pointer ">
      
        <i :class="icon" class="mr-2"></i>
          {{phone}} 
        <span v-if="name"> ({{ name }}) </span> 
        <i class="icon-copy ml-1"></i></span>
      </Tooltip>
     
     <!-- <a :href="'tel:'+phone" class=""> -->
     <span class="cursor-pointer" @click="callToRingOver(phone)">{{phone}} <img src="@/assets/images/phone.png" class="ml-1" style="width:20px;" /></span>
     
     <!-- </a> -->
    </small>
</template>

<script>
import Tooltip from "@/components/Common/Tooltip.vue";
import {adminService} from "@/_services"



export default {
  created() {
    
  },
  props: {
    phone:false,
    name:false,
    source_phone:null,
    phone_updated:null,
    icon:false,
    link_id:String
  },
  components: {
    Tooltip,
  },
  methods: {
    callToRingOver(ring_to){
      //let link=this.$route.params.id;
      if(this.link_id){
        adminService.callRingOver(ring_to,this.link_id,this.name).then((res)=>{
        if(res.error){
          this.$swal.fire("", res.error, "error");
        }
      })
      }


    },

    removePhoneContact(){
      this.$emit('removePhoneContact')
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

  }
};
</script>
