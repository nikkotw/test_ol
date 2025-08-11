<template>
  <section class="tasks">
      <div v-if="pendingtasks.length > 0" class="card mt-2 p-3">
        <h6>{{ $t('lang.opportunities.tasks') }} <label
        :class="cantpending > 0 ? 'badge-danger': 'badge-success'"
        class="ease-in-out badge badge-danger">{{ cantpending }}</label>
        </h6>
        <div style="max-height: 300px;overflow-y: scroll;">
          <div v-for="(task, key) in pendingtasks">
            <label >
            <input
            @change="checkDone(key)"
            :disabled="$store.state.authentication.user.role_id !=1 ? true : false"
            class="mr-2"
             v-model="donetasks[key]"
            type="checkbox" :checked="isDone(key) ? 'checkbox':''">
            <small :class="donetasks[key] ? 'done':''">
              {{ getTranslation(task.title) }} 
              <strong 
                v-if="getParsedMessage(task.message)"
              >
                {{ getParsedMessage(task.message).params.bc_name }}
              </strong>
            </small>

            <small> - {{ task.updated }} - {{ task.task_owner_name }}</small>
          </label>
          </div>
        </div>
      </div>
  </section>
</template>
<script>
import { notificationService } from "@/_services";
import { formattersMixin } from "@/_mixins/";

export default {

  props: {
    link: Object,
    fromAdminTasks: {
      type: Boolean,
      default: false
    },
    opportunity_id: {
      type: Number,
      default: false
    }

  },
  data () {
    return {
      pendingtasks: [],
      donetasks: [],
      cantpending: 0,
    }
  },
  mixins: [formattersMixin],
  created() {
    const currentLinkId = (this.fromAdminTasks) ? this.opportunity_id : this.link.link.id
    notificationService.getTasks(currentLinkId).then( result => {
       this.pendingtasks = result
       for(let i=0;i < result.length;i++){
          if(this.pendingtasks[i].notification_status_id == "2"){
            this.donetasks[i] = true
          }else{
            this.cantpending++
          }
       }

      this.$emit("pendingTasks",this.cantpending)

      // Busco la tarea que tiene estado '1' => (no realizada) y la envio al componente padre.

      const currentTask = this.pendingtasks.find( (el) => el.notification_status_id === '1')

      const listPendingTasks = this.pendingtasks.filter( el => el.notification_status_id === '1' && el.id != currentTask.id);

      const taskFound = {
        currentTask: currentTask, listPendingTasks: listPendingTasks
      }

      this.$emit('taskSelected', taskFound)

    });
  },
  methods:{
    checkDone(taskid){
      if(!this.fromAdminTasks){
        if(this.donetasks[taskid] == true){
        this.pendingtasks[taskid].notification_status_id = "2"
        this.cantpending--
        notificationService.closeTask(this.pendingtasks[taskid].id,this.cantpending,this.pendingtasks[taskid].ref_id);

        }else{
          this.pendingtasks[taskid].notification_status_id = "1"
          this.cantpending++
          notificationService.openTask(this.pendingtasks[taskid].id,this.cantpending,this.pendingtasks[taskid].ref_id);
        }

        this.$emit("pendingTasks",this.cantpending)
      }
    },
    isDone(taskid){
        return this.pendingtasks[taskid].notification_status_id == "2"
      },
    getParsedMessage(message) {
      try {
        const parsed = JSON.parse(message);
        // Verificamos que sea un objeto y tenga la estructura esperada
        if (parsed && typeof parsed === 'object' && parsed.params) {
          return parsed;
        }
        return null;
      } catch (e) {
        return null; // No es JSON válido
      }
    }
  },

};
</script>
<style>
.done{
  text-decoration: line-through;
}
</style>
