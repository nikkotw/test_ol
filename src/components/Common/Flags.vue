<template>
    <main>
        <span v-for="flag in flags" v-if="flag != selectedFlag" @click="changeFlag(flag)"
            class="flag cursor-pointer rounded-circle mx-1" :class="flag"></span>
    </main>
</template>
<script>

export default {
    props: {
        defaultFlag: String,
    },
    data() {
        return {
            flags: ["es", "en", "fr"],
            selectedFlag: this.defaultFlag,
        };
    },
    methods: {
        changeFlag(flag) {
            this.selectedFlag = flag
            this.$emit("flagChoose", flag)
        },
    }
}

</script>
<style>
.flag {
    background-image: url('~@/assets/images/flags.png');
    width: 23px;
    height: 23px;
    background-repeat: no-repeat;
    background-size: 580px;
}

.flag.es {
    background-position: -475px -291px;
}

.flag.en {
    background-position: -224px -339px;
}

.flag.fr {
    background-position: -333px -97px;
}
</style>