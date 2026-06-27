<script setup lang="ts">

</script>

<template>
  <div class="blog-layout">
    <div class="blog__header">
      <h1 class="blog__header__title">
        Делимся опытом
      </h1>
      <div class="blog__header__btn">Вся статья</div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use "@/styles/_tokens" as *;
.blog-layout {
  display: flex;
  flex-direction: column;
  width: 100%;
  box-sizing: border-box;
  padding: 50px clamp(20px, 5vw, 100px);

  & .blog__header {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px $accent-soft solid;
    padding-bottom: 10px;

    &__title {
      font-size: var(--fs-h2);
      margin: 0;
    }

    &__btn {
      padding: 10px;
      background: $card;
      border-radius: $r-md;
      border: $accent-soft 1px solid;
      box-shadow: $shadow-md;
    }
  }
}
</style>