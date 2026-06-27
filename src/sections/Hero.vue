<script setup lang="ts">
import { BxSolidMap } from '@kalimahapps/vue-icons';
import {useRouter} from 'vue-router';
const router = useRouter();

const onclickPath = (path: string) => {
  router.push(path);
}
</script>

<template>
  <div class="hero">
    <div class="content">
      <p class="content__1"><span class="accent">●</span> ЦИФРОВОЕ АГЕНТСТВО * SOMON</p>
      <h1 class="title">
        <span>Строим</span>
        <span class="accent">цифровые</span>
        <span>продукты</span>
      </h1>
      <p class="content__1">
        Превращаем идеи в работающие цифровые решения — <br>от стратегии до запуска
      </p>
      <div class="btn">
        <div class="btn__accent" @click="onclickPath('/contact')">Начать проект</div>
        <div class="btn__def" @click="onclickPath('/services')">Наши услуги</div>
      </div>
      <p class="address"><BxSolidMap class="logo"/>Душанбе, Таджикистан · 38.5598° С.Ш. 68.7870° В.Д.</p>
    </div>
    <div class="infogrphs">
      <div class="infogrphs__item left">
        <h2>8<span class="accent">+</span></h2>
        <p>НАПРАВЛЕНИЙ</p>
      </div>
      <div class="infogrphs__item">
        <h2>3<span class="accent">+</span></h2>
        <p>ЛЕТ НА РЫНКЕ</p>
      </div>
      <div class="infogrphs__item right">
        <h2>100<span class="accent">%</span></h2>
        <p>ПОД КЛЮЧ</p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use "@/styles/_tokens" as *;
.hero {
  width: 100%;
  background: url("@/assets/bg3.png");
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  box-sizing: border-box;
  height: 100vh;
  position: relative;

  & .content{
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 50px clamp(20px, 5vw, 100px);
    width: max-content;
    max-width: 100%;
    height: 100%;
    box-sizing: border-box;
    background: linear-gradient(
            to right,
            rgba(255, 255, 255, 0.9) 1%,
            rgba(255, 255, 255, 0.7) 70%,
            rgba(255, 255, 255, 0) 100%
    );

    @media (max-width: 768px) {
      width: 100%;
      background: linear-gradient(
              to top,
              rgba(255, 255, 255, 0.9) 1%,
              rgba(255, 255, 255, 0.7) 50%,
              rgba(255, 255, 255, 0) 100%
      );
      justify-content: flex-end;
      padding-bottom: 120px;
    }

    .title {
      font-size: var(--fs-h1);
      font-weight: bold;
      margin: 0;
      line-height: 1.05;
    }

    .title span {
      display: block;
    }

    & .accent {
      color: $accent;
    }

    &__1 {
      color: $muted;
      font-size: small;
    }

    & .btn {
      display: flex;
      flex-direction: row;
      gap: 12px;
      align-items: center;
      flex-wrap: wrap;

      &__accent {
        background: $accent;
        border-radius: $r-xl;
        padding: 8px 16px;
        box-shadow: $shadow-md;
      }

      &__def {
        background: $card-light;
        border-radius: $r-xl;
        padding: 8px 16px;
        backdrop-filter: $bgdrop-filter;
        border: $border-dark;
        box-shadow: $shadow-md;
      }
    }
    & .address {
      position: absolute;
      display: flex;
      align-items: center;
      color: $muted;
      bottom: 20px;
      font-size: var(--fs-body-s);

      @media (max-width: 768px) {
        position: relative;
        bottom: auto;
        margin-top: 20px;
        font-size: var(--fs-caption);
      }

      & .logo {
        color: $accent;
      }
    }
  }

  & .infogrphs{
    position: absolute;
    right: 20px;
    bottom: 20px;
    display: flex;
    flex-direction: row;
    gap: 2px;

    @media (max-width: 768px) {
      left: 16px;
      right: 16px;
      bottom: 16px;
      justify-content: stretch;
    }

    &__item {
      padding: 10px 16px;
      background: $card-light;
      backdrop-filter: $bgdrop-filter;
      border: $border-dark;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      line-height: 0;
      box-shadow: $shadow-md;

      @media (max-width: 768px) {
        flex: 1;
        padding: 10px 8px;
      }

      & .accent {
        color: $accent;
      }
      & p{
        color: $muted;
        font-size: var(--fs-body-s);

        @media (max-width: 768px) {
          font-size: var(--fs-caption);
        }
      }

      & h2 {
        @media (max-width: 768px) {
          font-size: var(--fs-h4);
        }
      }
    }

    & .left {
      border-bottom-left-radius: $r-md;
      border-top-left-radius: $r-md;
    }

    & .right {
      border-bottom-right-radius: $r-md;
      border-top-right-radius: $r-md;
    }
  }
}
</style>