<template>
    <div class="form-item">
        <label>姓名:</label><input v-model="name" class="input-field"/>
    </div>
    <div class="form-item">
        <label>薪水:</label><input type="number" v-model="salary" class="input-field"/>
    </div>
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

    defineExpose({salary})
</script>


<style scoped>
.form-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 10px;
}

.input-field {
  padding: 0.5rem;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  background-color: var(--color-background);
  color: var(--color-text);
}

label {
    min-width: 50px;
}
</style>