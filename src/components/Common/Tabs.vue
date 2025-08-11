<template>
  <div class="pb-1 border-bottom border-grey mt-2">
    <small
      v-for="(tab, key) in tabs"
      class="d-inline mr-3 it-tabs border-0 pb-1"
      :class="tab.id === tabSelected ? 'active' : ''"
      :key="key"
    >
      <template v-if="tab.permission">
        <a
          v-if="tab.permission == true"
          class="cursor-pointer d-inline"
          :class="(tab.disabled || disabled) ? 'disabledDiv' : ''"
          @click="changeTab(tab.id)">
          <i v-if="tab.icon" :class="tab.icon"></i>
          {{ tab.name }}
        </a>
      </template>
      <template v-else>
        <a class="cursor-pointer d-inline" :class="(tab.disabled || disabled) ? 'disabledDiv' : ''" @click="changeTab(tab.id)">
          <i v-if="tab.icon" :class="tab.icon"></i>
          {{ tab.name }} {{(tab.total) ? '('+ tab.total + ')' : ''}}
        </a>
      </template>
    </small>
  </div>
</template>
<script>
import { mapState, mapActions } from "vuex";
export default {
  props: {
    tabs: {
      default:false
    },
    tabSelected:Number,
    disabled: {
      default:false
    }
  },

  computed: {
  },
  created() {
  },

  methods: {
    ...mapActions("header", {
      changeHeaderTab: "changeTab",
    }),
    changeTab(id) {


      this.$emit("change",id)
    },
    hasPermissions(perm) {
      return this.$store.getters["authentication/hasPermissions"](perm);
    },
  },
};
</script>
<style scoped>
.disabledDiv {
    pointer-events: none;
    opacity: 0.4;
}
</style>
