<script setup lang="ts">
import { onMounted, onBeforeUnmount } from "vue";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

let el: HTMLElement | null = null;

const onWheel = (e: WheelEvent) => {
  e.preventDefault();

  el.scrollBy({
    left: e.deltaY,
    behavior: "smooth",
  });
};

onMounted(() => {
  el = document.querySelector(".projects");

  el?.addEventListener("wheel", onWheel, {
    passive: false,
  });
});

onBeforeUnmount(() => {
  el?.removeEventListener("wheel", onWheel);
});
</script>

<template>
  <div class="projects-layout">
    <h1 class="title">Наши проекты</h1>
    <p class="subtitle">Реализованные решения для бизнеса Таджикистана — от корпоративных порталов до мобильных приложений.</p>
    <div class="projects">
      <div class="projects__card">
        <div class="projects__card__content">
          <h2 class="projects__card__content__title">
            Корпоративный портал
          </h2>
          <p class="projects__card__content__subtitle">
            Разработка внутреннего корпоративного портала с системой документооборота, задачами и отчётностью для крупной компании.
          </p>
          <div class="projects__card__content__btn">Смотреть кейс</div>
        </div>
      </div>
      <div class="projects__card">
        <div class="projects__card__content">
          <h2 class="projects__card__content__title">
            Корпоративный портал
          </h2>
          <p class="projects__card__content__subtitle">
            Разработка внутреннего корпоративного портала с системой документооборота, задачами и отчётностью для крупной компании.
          </p>
          <div class="projects__card__content__btn">Смотреть кейс</div>
        </div>
      </div>
      <div class="projects__card">
        <div class="projects__card__content">
          <h2 class="projects__card__content__title">
            Корпоративный портал
          </h2>
          <p class="projects__card__content__subtitle">
            Разработка внутреннего корпоративного портала с системой документооборота, задачами и отчётностью для крупной компании.
          </p>
          <div class="projects__card__content__btn">Смотреть кейс</div>
        </div>
      </div>
      <div class="projects__card">
        <div class="projects__card__content">
          <h2 class="projects__card__content__title">
            Корпоративный портал
          </h2>
          <p class="projects__card__content__subtitle">
            Разработка внутреннего корпоративного портала с системой документооборота, задачами и отчётностью для крупной компании.
          </p>
          <div class="projects__card__content__btn">Смотреть кейс</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use "@/styles/_tokens" as *;
.projects-layout {
  display: flex;
  flex-direction: column;
  width: 100%;
  box-sizing: border-box;
  padding: 50px clamp(20px, 5vw, 100px);

  & .title {
    font-size: var(--fs-h1);
    margin: 0;
  }

  & .subtitle {
    color: $muted;
  }

  & .projects {
    display: flex;
    gap: 20px;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    padding-bottom: 10px;
    border-radius: $r-xl;

    &::-webkit-scrollbar {
      height: 8px;
    }

    &::-webkit-scrollbar-thumb {
      background: $muted;
      border-radius: 10px;
    }

    &__card{
      flex: 0 0 600px;
      scroll-snap-align: start;
      display: flex;
      flex-direction: column;
      justify-content: end;
      background: $muted-light;
      border-radius: $r-xl;
      padding: 40px;
      height: 400px;
      box-shadow: $shadow-md;

      @media (max-width: 768px) {
        flex: 0 0 calc(100vw - 60px);
        padding: 20px;
        height: 340px;
      }

      &__content{
        display: flex;
        flex-direction: column;
        background: $bg;
        border-radius: $r-md;
        padding: 30px;

        @media (max-width: 768px) {
          padding: 20px;
        }

        &__title {
          font-size: var(--fs-h3);
          color: $text;
          margin: 0;
        }

        &__subtitle {
          font-size: var(--fs-body-l);
          color: $muted;

          @media (max-width: 768px) {
            font-size: var(--fs-body-s);
          }
        }
        &__btn {
          background: $muted-light;
          width: max-content;
          padding: 5px  10px;
          border-radius: $r-md;
          box-shadow: $shadow-md;
          font-weight: bold;
        }
      }
    }
  }

}
</style>