<script setup lang="ts">

</script>

<template>
  <div class="footer-layout">
    <div class="footer">
      <div class="footer__desc">
        <h1 class="footer__desc__title">Somoni</h1>
        <p class="footer__desc__subtitle">
          Создаём цифровые продукты, которые работают. Разработка, дизайн и стратегия — под одной крышей.
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use "@/styles/_tokens" as *;
.footer-layout {
  display: flex;
  flex-direction: column;
  width: 100%;
  box-sizing: border-box;
  padding: 50px clamp(20px, 5vw, 100px);
  background: $text;
  color: $card;

  & .footer {
    display: flex;
    flex-direction: column;

    &__desc {
      display: flex;
      flex-direction: column;

      &__title {
        color: $accent;
        margin: 0;
      }

      &__subtitle {
        color: $muted;
        width: 50%;

        @media (max-width: 768px) {
          width: 100%;
        }
      }
    }
  }
}
</style>