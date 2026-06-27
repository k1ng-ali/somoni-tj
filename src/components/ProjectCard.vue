<script setup lang="ts">
defineProps<{
  title: string
  category: string
  description: string
  tags: string[]
  image?: string
}>()
</script>

<template>
  <div class="project-card">
    <div class="project-card__img">
      <img :src="image" :alt="title" />
      <span class="project-card__category">{{ category }}</span>
    </div>
    <div class="project-card__content">
      <h3 class="project-card__title">{{ title }}</h3>
      <p class="project-card__desc">{{ description }}</p>
      <div class="project-card__tags">
        <span v-for="tag in tags" :key="tag" class="project-card__tag">{{ tag }}</span>
      </div>
      <div class="project-card__btn">Смотреть кейс →</div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use "@/styles/_tokens" as *;

.project-card {
  border-radius: $r-xl;
  border: 1px solid $accent-soft;
  background: $card;
  overflow: hidden;
  box-shadow: $shadow-card;
  transition: box-shadow 0.3s ease, transform 0.3s ease;

  &:hover {
    box-shadow: $shadow-hover;
    transform: translateY(-3px);
  }

  &__img {
    position: relative;
    height: 240px;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.4s ease;
    }

    &:hover img {
      transform: scale(1.03);
    }
  }

  &__category {
    position: absolute;
    top: 16px;
    left: 16px;
    background: $card-light;
    backdrop-filter: $bgdrop-filter;
    padding: 4px 12px;
    border-radius: $r-sm;
    font-size: var(--fs-caption);
    font-weight: var(--fw-semibold);
    color: $text;
    letter-spacing: 0.5px;
    border: $border-md;
  }

  &__content {
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__title {
    font-size: var(--fs-h5);
    font-weight: var(--fw-bold);
    margin: 0;
    line-height: 1.3;
  }

  &__desc {
    color: $muted;
    font-size: var(--fs-body-m);
    line-height: 1.6;
    margin: 0;
  }

  &__tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  &__tag {
    padding: 4px 10px;
    background: $accent-soft;
    border-radius: $r-xs;
    font-size: var(--fs-caption);
    color: $accent;
    font-weight: var(--fw-medium);
  }

  &__btn {
    margin-top: 8px;
    color: $text;
    font-size: var(--fs-body-s);
    font-weight: var(--fw-semibold);
    cursor: pointer;
    width: max-content;
    padding: 8px 16px;
    background: $bg;
    border-radius: $r-md;
    border: 1px solid $accent-soft;
    transition: background 0.2s ease, color 0.2s ease;

    &:hover {
      background: $accent;
      color: $card;
      border-color: $accent;
    }
  }
}
</style>
