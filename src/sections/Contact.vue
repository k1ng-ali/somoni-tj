<script setup lang="ts">
import { FeMail, BsTelephone, LuMapPin} from '@kalimahapps/vue-icons';
import Form from "@/components/Form.vue";
</script>

<template>
  <div class="contact-layout">
    <div class="contact">
      <div class="contact__info">
        <h1 class="title" data-reveal>Запускаем ваш <br><span class="accent"> IT-проект</span></h1>
        <p class="subtitle" data-reveal>
          Расскажите о задаче — подберём решение, рассчитаем стоимость и ответим в течение одного рабочего дня.
        </p>
        <p class="contact__info__item"><FeMail class="ico"/> info@somoni.tj</p>
        <p class="contact__info__item"><BsTelephone class="ico"/> +992 000 00 00 00</p>
        <p class="contact__info__item"><LuMapPin class="ico"/> г. Москва, ул Юности 19</p>
      </div>
      <Form></Form>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use "@/styles/_tokens" as *;
.contact-layout {
  display: flex;
  flex-direction: column;
  width: 100%;
  box-sizing: border-box;
  padding: 50px clamp(20px, 5vw, 100px);

  & .title {
    font-size: var(--fs-h1);
    margin: 0;
    line-height: 1.05;

    & .accent {
      color: $accent;
    }
  }

  & .subtitle {
    color: $muted;
    width: 50%;

    @media (max-width: 768px) {
      width: 100%;
    }
  }

  & .contact {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
    gap: 20px;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }

    &__info {
      display: flex;
      flex-direction: column;
      margin: 20px 0;
      gap: 10px;
      justify-content: center;

      &__item {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 10px;
        color: $muted;
        margin: 0;

        & .ico {
          background: $card;
          padding: 5px;
          width: var(--fs-h4);
          height: var(--fs-h4);
          border-radius: $r-sm;
          border: 1px solid $accent-soft;
          box-shadow: $shadow-md;
        }
      }
    }

    &__card {
      display: flex;
      flex-direction: column;
      padding: var(--fs-h2);
      background-color: $card;
      border-radius: $r-xl;
      border: 1px solid $accent-soft;
      box-shadow: $shadow-md;
      width: 100%;
      box-sizing: border-box;

      &__title {
        font-size: var(--fs-h3);
        margin: 0;
      }

      &__subtitle {
        font-size: var(--fs-body-s);
        color: $muted;
        margin: 0;
      }

      &__inputs {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        margin-top: 20px;
        gap: 20px;

        &__item{
          display: flex;
          flex-direction: column;
          box-sizing: border-box;
          width: 100%;

          &__title {
            font-size: var(--fs-body-l);
            color: $muted;
            margin: 0;
          }

          &__input {
            background: $bg-subtle;
            border: $accent-soft 1px solid;
            padding: 10px;
            border-radius: $r-md;
            box-shadow: $shadow-md;
            color: $text;
            box-sizing: border-box;

            &:focus {
              outline: none;
              border-color: $accent;
              box-shadow: 0 0 0 3px rgba($accent, 0.1);
            }

          }
          &.full {
            grid-column: 1 / -1;
          }

          & .text {
            height: calc(2*var(--fs-h1));
            width: 100%;
            box-sizing: border-box;
          }
        }
      }

      &__btn {
        display: flex;
        width: 100%;
        align-self: center;
        justify-content: center;
        padding: 10px;
        background-color: $accent;
        border-radius: $r-xxl;
        box-sizing: border-box;
        margin-top: 20px;
      }
    }
  }
}
</style>