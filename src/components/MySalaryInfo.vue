<template>
    <div class="form-item">
        <label>姓名:</label><input v-model="salaryInfo.name" class="input-field"/>
    </div>
    <div class="form-item">
        <label>薪水:</label><input type="number" v-model="salaryInfo.salary" class="input-field"/>
    </div>
    <br/>
    {{ salaryInfo }}
</template>


<script setup lang="ts">
    import { SalaryInfo } from '@/types/salaryInfo';
    // defineProps([
    //     "salaryInfo"
    // ])
    defineProps<{salaryInfo:SalaryInfo}>()
</script>

<script lang="ts">
    export default {
        name: "SalaryInfoComponent"
    }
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