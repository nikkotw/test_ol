<template>
   <section>
    <div class="">
        <div class="col-6">
            <ul>
            <li  class="" v-for="domain in domains" :class="!domain.users || domains.users > 230 ? 'badge-danger': 'badge-primary'">
                {{domain.domain}} users using this domain: {{domain.cant}}. Users in this workspace: {{domain.users}}
            </li>
            </ul>
        </div>
        <div class="col-6">
            
        </div>
    </div>
   </section>
</template>
<script>
import { mapState,mapMutations  } from "vuex";
import { workspaceService } from "@/_services";
export default {
    data() {
        return {
            domains:[]
        };
    },
    props: {
        client_id: String,
    },
    created(){
        this.getWorkspaceDomainsByClient()
    },
    methods: {
        getWorkspaceDomainsByClient(){
            workspaceService.getWorkspaceDomainsByClient(this.client_id) .then((result) => {
                this.domains = result
              });
        },
    },
    computed: {
    
    }
}
</script>
