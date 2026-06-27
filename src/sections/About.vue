<script setup lang="ts">
import {useRouter} from "vue-router";

const router = useRouter();

const onclickPath = (path: string) => {
  router.push(path);
}
</script>

<template>
  <div class="about-layout">
    <h1 class="title" data-reveal>Мы не просто <br>IT-подрядчик. <br><span class="accent">Мы ваш партнёр.</span> </h1>
    <div class="btn" data-reveal @click="onclickPath('/about')">Познакомиться</div>
    <p class="subtitle" data-reveal> Somoni — IT-компания амбициозных молодёж. Помогаем бизнесу расти через технологии: от разработки сайтов и приложений до поставки оборудования и IT-консалтинга. <br><br>
      Мы берём на себя весь цикл — от идеи и проектирования до запуска и поддержки. Один партнёр вместо десяти подрядчиков.
    </p>
    <div class="about" data-reveal-stagger>
      <div class="about__card">
        <h1 class="about__card__title">6</h1>
        <p class="about__card__description">Направлений услуг</p>
      </div>
      <div class="about__card">
        <h1 class="about__card__title">2<span class="accent">+</span></h1>
        <p class="about__card__description">Направлений услуг</p>
      </div>
      <div class="about__card">
        <h1 class="about__card__title">100<span class="accent">%</span></h1>
        <p class="about__card__description">Направлений услуг</p>
      </div>
      <div class="about__card">
        <h1 class="about__card__title">24<span class="accent">/7</span></h1>
        <p class="about__card__description">Направлений услуг</p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use "@/styles/_tokens" as *;
.about-layout {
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

  & .btn {
    background: $text;
    color: $card;
    width: max-content;
    padding: 5px 10px;
    border-radius: $r-md;
    margin: 20px 0;
  }

  & .subtitle {
    color: $muted;
  }

  & .about {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;

    @media (max-width: 600px) {
      grid-template-columns: 1fr;
      gap: 12px;
    }

    &__card {
      background: $card;
      border-radius: $r-md;
      border: 1px solid $accent-soft;
      padding: 20px;
      box-shadow: $shadow-md;

      &__title {
        margin: 0;

        & .accent {
          color: $accent;
        }
      }

      &__description {
        color: $muted;
        margin: 0;
      }
    }
  }
}
</style>