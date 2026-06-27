<script setup lang="ts">

</script>

<template>
  <div class="services-layout">
    <h1 class="title" data-reveal>Наши услуги</h1>
    <p class="subtitle" data-reveal>Полный спектр IT-решений для бизнеса —
      <br>от разработки до поставки оборудования.</p>
    <div class="services" data-reveal-stagger>
      <div class="services__card">
        <div class="services__content">
          <div class="topbar__accent">01 / NEW</div>
          <h2><span class="ai-accent">AI</span> & Автоматизация</h2>
          <p>Внедряем искусственный интеллект в бизнес: чат-боты, интеграция с GPT, автоматизация процессов и аналитика на основе машинного обучения.</p>
          <div class="btn">Подробнее</div>
        </div>
        <div>
          <img src="@/assets/bg3.png" class="img">
        </div>
      </div>
      <div class="services__card">
        <div class="services__content">
          <div class="topbar">02 / WEB</div>
          <h2>Разработка веб-сайтов</h2>
          <p>Корпоративные сайты, интернет-магазины и landing page под ключ. Современные технологии, адаптивный дизайн и быстрая загрузка.</p>
          <div class="btn">Подробнее</div>
        </div>
        <div>
          <img src="@/assets/bg3.png" class="img">
        </div>
      </div>
      <div class="services__card">
        <div class="services__content">
          <div class="topbar">03 / MOBILE</div>
          <h2>Мобильные приложения</h2>
          <p>Разработка приложений для iOS и Android. Нативные и кроссплатформенные решения от прототипа до публикации в сторах.</p>
          <div class="btn">Подробнее</div>
        </div>
        <div>
          <img src="@/assets/bg3.png" class="img">
        </div>
      </div>
      <div class="services__card">
        <div class="services__content">
          <div class="topbar">04 / SOFTWARE</div>
          <h2>Разработка ПО</h2>
          <p>Программное обеспечение под бизнес-потребности: CRM, ERP, системы автоматизации и интеграции с внешними сервисами.</p>
          <div class="btn">Подробнее</div>
        </div>
        <div>
          <img src="@/assets/bg3.png" class="img">
        </div>
      </div>
      <div class="services__card">
        <div class="services__content">
          <div class="topbar">05 / CONSULTING</div>
          <h2>IT-консалтинг</h2>
          <p>Оптимизация бизнес-процессов через внедрение технологий. Аудит IT-инфраструктуры, выбор стека и сопровождение проектов.</p>
          <div class="btn">Подробнее</div>
        </div>
        <div>
          <img src="@/assets/bg3.png" class="img">
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use "@/styles/_tokens" as *;
.services-layout {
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

  & .services {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;

    @media (max-width: 1400px) {
      grid-template-columns: 1fr;
    }

    &__card {
      display: grid;
      grid-template-columns: 1fr 1fr;
      width: 100%;
      border: 1px solid $accent-soft;
      border-radius: $r-xl;
      overflow: hidden;

      @media (max-width: 600px) {
        grid-template-columns: 1fr;
      }

      & .topbar {
        color: $accent;

        &__accent {
          background: $accent;
          width: 90%;
          padding: 2px 10px;
          border-radius: $r-md;
        }
      }

      & .ai-accent {
        color: $accent;
      }

      & .img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;

        @media (max-width: 600px) {
          display: none;
        }
      }

      & .btn {
        padding: 5px 10px;
        border: $accent-soft 2px solid;
        border-radius: $r-md;
        width: max-content;
        box-shadow: $shadow-md;
      }
    }

    &__content {
      padding: 30px;
      display: flex;
      flex-direction: column;
      gap: 10px;

      @media (max-width: 600px) {
        padding: 20px;
      }
    }
  }
}
</style>