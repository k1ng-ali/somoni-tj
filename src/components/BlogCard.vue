<script setup lang="ts">
defineProps<{
  title: string
  excerpt: string
  category: string
  date: string
  readTime: string
  image?: string
}>()
</script>

<template>
  <div class="blog-card">
    <div class="blog-card__img">
      <img :src="image" :alt="title" />
      <span class="blog-card__category">{{ category }}</span>
    </div>
    <div class="blog-card__content">
      <div class="blog-card__meta">
        <span>{{ date }}</span>
        <span class="blog-card__dot">·</span>
        <span>{{ readTime }}</span>
      </div>
      <h3 class="blog-card__title">{{ title }}</h3>
      <p class="blog-card__excerpt">{{ excerpt }}</p>
      <div class="blog-card__btn">Читать →</div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use "@/styles/_tokens" as *;

.blog-card {
  border-radius: $r-xl;
  border: 1px solid $accent-soft;
  background: $card;
  overflow: hidden;
  box-shadow: $shadow-card;
  transition: box-shadow 0.3s ease, transform 0.3s ease;
  display: flex;
  flex-direction: column;

  &:hover {
    box-shadow: $shadow-hover;
    transform: translateY(-3px);
  }

  &__img {
    position: relative;
    height: 200px;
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
    top: 12px;
    left: 12px;
    background: $card-light;
    backdrop-filter: $bgdrop-filter;
    padding: 4px 10px;
    border-radius: $r-xs;
    font-size: var(--fs-caption);
    font-weight: var(--fw-semibold);
    color: $accent;
    letter-spacing: 0.5px;
    border: $border-md;
  }

  &__content {
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    flex: 1;
  }

  &__meta {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: var(--fs-caption);
    color: $muted;
  }

  &__dot {
    color: $accent;
  }

  &__title {
    font-size: var(--fs-h5);
    font-weight: var(--fw-bold);
    margin: 0;
    line-height: 1.3;
  }

  &__excerpt {
    color: $muted;
    font-size: var(--fs-body-s);
    line-height: 1.6;
    margin: 0;
    flex: 1;
  }

  &__btn {
    margin-top: 8px;
    color: $text;
    font-size: var(--fs-body-s);
    font-weight: var(--fw-semibold);
    cursor: pointer;
    width: max-content;
    padding: 6px 14px;
    background: $bg;
    border-radius: $r-sm;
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
