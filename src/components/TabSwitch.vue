<template>
  <div class="tab-wrap">
    <span
      v-for="t in tabs"
      :key="t.value"
      class="tab-item"
      :class="{ active: modelValue === t.value }"
      @click="$emit('update:modelValue', t.value)"
    >
      {{ t.label }}
    </span>
  </div>
</template>
<script setup>
const props = defineProps(['modelValue','tabs'])
const emit = defineEmits(['update:modelValue'])
</script>
<style scoped>
.tab-wrap {
  display: flex;
  gap: 8px;
  margin-bottom:16px;
}
.tab-item {
  padding: 8px 16px;
  background:#f1f5f9;
  border-radius: 8px;
  cursor: pointer;
}
.tab-item.active {
  background:#f59e0b;
  color:#fff;
}
</style>