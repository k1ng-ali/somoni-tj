<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
  question: string
  answer: string
}>()

const isOpen = ref(false)

const toggle = () => {
  isOpen.value = !isOpen.value
}
</script>

<template>
  <div class="faq-item" :class="{ 'faq-item--open': isOpen }" @click="toggle">
    <div class="faq-item__header">
      <h4 class="faq-item__question">{{ question }}</h4>
      <span class="faq-item__icon">{{ isOpen ? '−' : '+' }}</span>
    </div>
    <div class="faq-item__body" v-show="isOpen">
      <p class="faq-item__answer">{{ answer }}</p>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use "@/styles/_tokens" as *;

.faq-item {
  padding: 20px 24px;
  border-radius: $r-md;
  border: 1px solid $accent-soft;
  background: $card;
  cursor: pointer;
  transition: box-shadow 0.2s ease;

  &:hover {
    box-shadow: $shadow-card;
  }

  &--open {
    box-shadow: $shadow-md;
  }

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }

  &__question {
    font-size: var(--fs-body-l);
    font-weight: var(--fw-semibold);
    margin: 0;
    line-height: 1.4;
  }

  &__icon {
    font-size: var(--fs-h4);
    color: $accent;
    font-weight: var(--fw-bold);
    flex-shrink: 0;
    width: 24px;
    text-align: center;
  }

  &__body {
    padding-top: 12px;
  }

  &__answer {
    color: $muted;
    font-size: var(--fs-body-m);
    line-height: 1.7;
    margin: 0;
  }
}
</style>
