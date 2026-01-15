<template>
    姓名:<input v-model="name"/>
    薪水:<input type="number" v-model="salary"/>
</template>


<script lang="ts">
    export default {
        name: "SalaryInfoComponent"
    }
</script>

<script setup lang="ts">    
    import {ref} from 'vue'

    let name = ref("yangkai")
    let salary = ref(1000)
</script>


<style></style>