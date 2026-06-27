<script setup lang="ts">
defineProps<{
  number: string
  label: string
  title: string
  description: string
  features: string[]
  price: string
}>()
</script>

<template>
  <div class="service-card">
    <div class="service-card__header">
      <span class="service-card__number">{{ number }}</span>
      <span class="service-card__label">{{ label }}</span>
    </div>
    <h3 class="service-card__title">{{ title }}</h3>
    <p class="service-card__desc">{{ description }}</p>
    <ul class="service-card__features">
      <li v-for="(feature, i) in features" :key="i">{{ feature }}</li>
    </ul>
    <div class="service-card__footer">
      <div class="service-card__price">
        <span class="service-card__price-label">Стоимость от</span>
        <span class="service-card__price-value">{{ price }}</span>
      </div>
      <div class="service-card__btn">Обсудить →</div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use "@/styles/_tokens" as *;

.service-card {
  padding: 32px;
  border-radius: $r-xl;
  border: 1px solid $accent-soft;
  background: $card;
  box-shadow: $shadow-card;
  display: flex;
  flex-direction: column;
  gap: 16px;
  transition: box-shadow 0.3s ease, transform 0.3s ease;

  &:hover {
    box-shadow: $shadow-hover;
    transform: translateY(-2px);
  }

  &__header {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  &__number {
    font-size: var(--fs-h3);
    font-weight: var(--fw-bold);
    color: $accent-soft;
  }

  &__label {
    font-size: var(--fs-caption);
    font-weight: var(--fw-semibold);
    color: $accent;
    letter-spacing: 1px;
    text-transform: uppercase;
  }

  &__title {
    font-size: var(--fs-h4);
    font-weight: var(--fw-bold);
    margin: 0;
    line-height: 1.3;
  }

  &__desc {
    color: $muted;
    font-size: var(--fs-body-m);
    line-height: 1.7;
    margin: 0;
  }

  &__features {
    list-style: none;
    padding: 0;
    margin: 8px 0;
    display: flex;
    flex-direction: column;
    gap: 8px;

    li {
      position: relative;
      padding-left: 20px;
      color: $text-2;
      font-size: var(--fs-body-s);
      line-height: 1.5;

      &::before {
        content: '';
        position: absolute;
        left: 0;
        top: 8px;
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: $accent;
      }
    }
  }

  &__footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: auto;
    padding-top: 16px;
    border-top: 1px solid $accent-soft;
  }

  &__price {
    display: flex;
    flex-direction: column;
  }

  &__price-label {
    font-size: var(--fs-caption);
    color: $muted;
  }

  &__price-value {
    font-size: var(--fs-body-l);
    font-weight: var(--fw-bold);
    color: $text;
  }

  &__btn {
    padding: 8px 16px;
    background: $text;
    color: $card;
    border-radius: $r-md;
    font-size: var(--fs-body-s);
    font-weight: var(--fw-medium);
    cursor: pointer;
    transition: background 0.2s ease;

    &:hover {
      background: $accent;
    }
  }
}
</style>
