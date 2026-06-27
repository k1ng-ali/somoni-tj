<script setup lang="ts">
import { BxSolidMap } from '@kalimahapps/vue-icons';
import Footer from "@/sections/Footer.vue";
import {useRouter} from "vue-router";
import { useReveal } from "@/app/useReveal";

const router = useRouter();
useReveal('.about-page');

const onclickPath = (path: string) => {
  router.push(path);
}
</script>

<template>
  <div class="about-page">
    <!-- Hero Section -->
    <section class="about-hero">
      <div class="about-hero__content">
        <p class="about-hero__tag" data-reveal><span class="accent">●</span> О КОМПАНИИ · SOMONI</p>
        <h1 class="about-hero__title" data-reveal>
          <span>Создаём цифровые</span>
          <span>решения <span class="accent">для роста</span></span>
          <span>вашего бизнеса</span>
        </h1>
        <p class="about-hero__desc" data-reveal>
          Somoni — ваш технологический партнёр в мире цифровых решений.
          От разработки и дизайна до автоматизации и IT-консалтинга.
        </p>
        <div class="about-hero__location" data-reveal>
          <BxSolidMap class="about-hero__location-icon"/>
          Душанбе, Таджикистан
        </div>
      </div>
      <div class="about-hero__stats" data-reveal-stagger>
        <div class="about-hero__stat">
          <h2>2023</h2>
          <p>Год основания</p>
        </div>
        <div class="about-hero__stat">
          <h2>50<span class="accent">+</span></h2>
          <p>Проектов запущено</p>
        </div>
        <div class="about-hero__stat">
          <h2>8<span class="accent">+</span></h2>
          <p>Направлений</p>
        </div>
        <div class="about-hero__stat">
          <h2>95<span class="accent">%</span></h2>
          <p>Клиентов возвращаются</p>
        </div>
      </div>
    </section>

    <!-- Story Section -->
    <section class="story">
      <div class="story__header">
        <p class="story__tag" data-reveal>НАША ИСТОРИЯ</p>
        <h2 class="story__title" data-reveal>От маленькой студии —<br>к технологической компании</h2>
      </div>
      <div class="story__body">
        <div class="story__text" data-reveal-left>
          <p>
            Somoni начинался как команда амбициозных специалистов, объединённых одной целью —
            создавать современные цифровые продукты для бизнеса Таджикистана и региона.
          </p>
          <p>
            Сегодня мы разрабатываем масштабируемые IT-решения, автоматизируем бизнес-процессы
            и внедряем современные технологии, включая искусственный интеллект и цифровой маркетинг.
          </p>
          <p>
            Мы верим, что технологии должны работать на бизнес, а не наоборот. Каждый проект —
            это партнёрство, где мы погружаемся в задачу клиента и предлагаем решение,
            которое приносит реальные результаты.
          </p>
        </div>
        <div class="story__highlight" data-reveal-right>
          <div class="story__highlight-icon">💡</div>
          <p>
            Наш подход — полный цикл разработки: от исследования и стратегии до запуска
            и поддержки. Один партнёр вместо десяти подрядчиков. Это экономит время,
            деньги и нервы наших клиентов.
          </p>
        </div>
      </div>
    </section>

    <!-- Why Us Section -->
    <section class="why">
      <div class="why__header">
        <p class="why__tag" data-reveal>ПОЧЕМУ МЫ</p>
        <h2 class="why__title" data-reveal>Не просто подрядчик —<br><span class="accent">партнёр по росту</span></h2>
        <p class="why__subtitle" data-reveal>Мы думаем о вашем бизнесе как о своём. Поэтому не исчезаем после сдачи проекта.</p>
      </div>
      <div class="why__grid" data-reveal-stagger>
        <div class="why__card">
          <div class="why__card-number">01</div>
          <h3 class="why__card-title">Фокус на результат</h3>
          <p class="why__card-desc">
            Мы не просто делаем красивые сайты — мы строим системы, которые приносят деньги.
            KPI зашиты в каждый этап работы.
          </p>
        </div>
        <div class="why__card">
          <div class="why__card-number">02</div>
          <h3 class="why__card-title">Скорость без ущерба качеству</h3>
          <p class="why__card-desc">
            Первый MVP — за 4 недели. Без багов, без компромиссов в архитектуре.
            Наш процесс отточен на десятках проектов.
          </p>
        </div>
        <div class="why__card">
          <div class="why__card-number">03</div>
          <h3 class="why__card-title">Экспертиза, а не хайп</h3>
          <p class="why__card-desc">
            Мы говорим «нет» модным технологиям, когда они не нужны. Выбираем то,
            что работает для вашей задачи.
          </p>
        </div>
        <div class="why__card">
          <div class="why__card-number">04</div>
          <h3 class="why__card-title">Долгосрочные отношения</h3>
          <p class="why__card-desc">
            Большинство наших клиентов работают с нами больше года. Мы — расширение
            вашей команды, а не разовый подрядчик.
          </p>
        </div>
      </div>
    </section>

    <!-- Process Section -->
    <section class="process">
      <div class="process__header">
        <p class="process__tag" data-reveal>КАК МЫ РАБОТАЕМ</p>
        <h2 class="process__title" data-reveal>От идеи до запуска —<br>прозрачный процесс</h2>
      </div>
      <div class="process__steps" data-reveal-stagger>
        <div class="process__step">
          <div class="process__step-num">01</div>
          <div class="process__step-label">ПОГРУЖЕНИЕ</div>
          <h3 class="process__step-title">Погружение<br>в задачу</h3>
          <p class="process__step-desc">
            Изучаем бизнес, аудиторию и конкурентов. Составляем детальный бриф
            и согласовываем цели. Только конкретные метрики успеха.
          </p>
        </div>
        <div class="process__step">
          <div class="process__step-num">02</div>
          <div class="process__step-label">ПРОЕКТИРОВАНИЕ</div>
          <h3 class="process__step-title">Архитектура<br>и дизайн</h3>
          <p class="process__step-desc">
            Строим архитектуру решения, рисуем прототипы и согласовываем визуальный язык.
            Вы видите результат до первой строки кода.
          </p>
        </div>
        <div class="process__step">
          <div class="process__step-num">03</div>
          <div class="process__step-label">РАЗРАБОТКА</div>
          <h3 class="process__step-title">Итеративная<br>разработка</h3>
          <p class="process__step-desc">
            Пишем код итерациями, демонстрируем прогресс каждые 2 недели.
            Вы всегда знаете, на каком этапе проект.
          </p>
        </div>
        <div class="process__step">
          <div class="process__step-num">04</div>
          <div class="process__step-label">ЗАПУСК</div>
          <h3 class="process__step-title">Запуск<br>и поддержка</h3>
          <p class="process__step-desc">
            Тестируем, деплоим на продакшн и передаём документацию.
            После запуска — 3 месяца бесплатной поддержки.
          </p>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta">
      <div class="cta__content" data-reveal-scale>
        <p class="cta__tag">НАЧНЁМ?</p>
        <h2 class="cta__title">Есть задача —<br>давайте решим <span class="accent">вместе</span></h2>
        <p class="cta__desc">
          Расскажите о проекте — мы ответим в течение одного рабочего дня
          и предложим первый шаг.
        </p>
        <div class="cta__buttons">
          <div class="cta__btn cta__btn--primary" @click="onclickPath('/contact')">Обсудить проект</div>
          <div class="cta__btn cta__btn--secondary" @click="onclickPath('/portfolio')">Смотреть работы</div>
        </div>
      </div>
    </section>

    <Footer />
  </div>
</template>

<style scoped lang="scss">
@use "@/styles/_tokens" as *;

.about-page {
  width: 100%;
}

.accent {
  color: $accent;
}

// ─── Hero ────────────────────────────────────────────────────────────────────
.about-hero {
  width: 100%;
  min-height: 90vh;
  box-sizing: border-box;
  padding: 120px clamp(20px, 5vw, 100px) 60px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: linear-gradient(
    135deg,
    rgba(251, 100, 14, 0.03) 0%,
    rgba(255, 255, 255, 0) 50%,
    rgba(251, 100, 14, 0.02) 100%
  );

  @media (max-width: 768px) {
    min-height: auto;
    padding-top: 100px;
    padding-bottom: 40px;
  }

  &__content {
    max-width: 800px;
  }

  &__tag {
    color: $muted;
    font-size: var(--fs-body-s);
    letter-spacing: 1px;
    margin: 0 0 20px;
  }

  &__title {
    font-size: var(--fs-h1);
    font-weight: var(--fw-bold);
    margin: 0 0 24px;
    line-height: 1.05;

    span {
      display: block;
    }
  }

  &__desc {
    color: $muted;
    font-size: var(--fs-body-l);
    max-width: 600px;
    line-height: 1.7;
    margin: 0 0 24px;
  }

  &__location {
    display: flex;
    align-items: center;
    gap: 6px;
    color: $muted;
    font-size: var(--fs-body-s);
  }

  &__location-icon {
    color: $accent;
    font-size: 16px;
  }

  &__stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 2px;
    margin-top: 60px;
    max-width: 700px;

    @media (max-width: 768px) {
      grid-template-columns: repeat(2, 1fr);
      gap: 8px;
      margin-top: 32px;
    }
  }

  &__stat {
    padding: 20px 24px;
    background: $card-light;
    backdrop-filter: $bgdrop-filter;
    border: $border-dark;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    box-shadow: $shadow-md;

    &:first-child {
      border-radius: $r-md 0 0 $r-md;
    }

    &:last-child {
      border-radius: 0 $r-md $r-md 0;
    }

    @media (max-width: 768px) {
      border-radius: $r-md;
    }

    h2 {
      margin: 0;
      font-size: var(--fs-h3);
      font-weight: var(--fw-bold);
    }

    p {
      margin: 4px 0 0;
      color: $muted;
      font-size: var(--fs-body-s);
    }
  }
}

// ─── Story ───────────────────────────────────────────────────────────────────
.story {
  width: 100%;
  box-sizing: border-box;
  padding: 80px clamp(20px, 5vw, 100px);

  &__tag {
    color: $accent;
    font-size: var(--fs-body-s);
    letter-spacing: 1px;
    font-weight: var(--fw-semibold);
    margin: 0 0 12px;
  }

  &__title {
    font-size: var(--fs-h2);
    font-weight: var(--fw-bold);
    margin: 0 0 40px;
    line-height: 1.2;
  }

  &__body {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 40px;
    align-items: start;

    @media (max-width: 900px) {
      grid-template-columns: 1fr;
    }
  }

  &__text {
    p {
      color: $text-2;
      font-size: var(--fs-body-l);
      line-height: 1.8;
      margin: 0 0 16px;
    }
  }

  &__highlight {
    background: $card;
    border: 1px solid $accent-soft;
    border-radius: $r-xl;
    padding: 32px;
    box-shadow: $shadow-card;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__highlight-icon {
    font-size: 32px;
  }

  &__highlight p {
    color: $text-2;
    font-size: var(--fs-body-m);
    line-height: 1.7;
    margin: 0;
  }
}

// ─── Why Us ──────────────────────────────────────────────────────────────────
.why {
  width: 100%;
  box-sizing: border-box;
  padding: 80px clamp(20px, 5vw, 100px);
  background: $card;

  &__tag {
    color: $accent;
    font-size: var(--fs-body-s);
    letter-spacing: 1px;
    font-weight: var(--fw-semibold);
    margin: 0 0 12px;
  }

  &__title {
    font-size: var(--fs-h2);
    font-weight: var(--fw-bold);
    margin: 0 0 12px;
    line-height: 1.2;
  }

  &__subtitle {
    color: $muted;
    font-size: var(--fs-body-l);
    margin: 0 0 48px;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;

    @media (max-width: 900px) {
      grid-template-columns: 1fr;
    }
  }

  &__card {
    padding: 32px;
    border-radius: $r-xl;
    border: 1px solid $accent-soft;
    background: $bg;
    box-shadow: $shadow-card;
    transition: box-shadow 0.3s ease, transform 0.3s ease;

    &:hover {
      box-shadow: $shadow-hover;
      transform: translateY(-2px);
    }
  }

  &__card-number {
    color: $accent;
    font-size: var(--fs-body-s);
    font-weight: var(--fw-bold);
    margin-bottom: 12px;
  }

  &__card-title {
    font-size: var(--fs-h4);
    font-weight: var(--fw-bold);
    margin: 0 0 12px;
  }

  &__card-desc {
    color: $muted;
    font-size: var(--fs-body-m);
    line-height: 1.7;
    margin: 0;
  }
}

// ─── Process ─────────────────────────────────────────────────────────────────
.process {
  width: 100%;
  box-sizing: border-box;
  padding: 80px clamp(20px, 5vw, 100px);

  &__tag {
    color: $accent;
    font-size: var(--fs-body-s);
    letter-spacing: 1px;
    font-weight: var(--fw-semibold);
    margin: 0 0 12px;
  }

  &__title {
    font-size: var(--fs-h2);
    font-weight: var(--fw-bold);
    margin: 0 0 48px;
    line-height: 1.2;
  }

  &__steps {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;

    @media (max-width: 1200px) {
      grid-template-columns: repeat(2, 1fr);
    }

    @media (max-width: 600px) {
      grid-template-columns: 1fr;
    }
  }

  &__step {
    padding: 32px 24px;
    border-radius: $r-xl;
    border: 1px solid $accent-soft;
    background: $card;
    box-shadow: $shadow-card;
    position: relative;
    overflow: hidden;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 3px;
      background: linear-gradient(90deg, $accent, transparent);
    }
  }

  &__step-num {
    font-size: var(--fs-h2);
    font-weight: var(--fw-bold);
    color: $accent-soft;
    margin-bottom: 8px;
  }

  &__step-label {
    font-size: var(--fs-caption);
    color: $accent;
    font-weight: var(--fw-semibold);
    letter-spacing: 1px;
    margin-bottom: 12px;
  }

  &__step-title {
    font-size: var(--fs-h5);
    font-weight: var(--fw-bold);
    margin: 0 0 12px;
    line-height: 1.3;
  }

  &__step-desc {
    color: $muted;
    font-size: var(--fs-body-s);
    line-height: 1.7;
    margin: 0;
  }
}

// ─── CTA ─────────────────────────────────────────────────────────────────────
.cta {
  width: 100%;
  box-sizing: border-box;
  padding: 80px clamp(20px, 5vw, 100px);
  background: $text;
  text-align: center;
  display: flex;
  justify-content: center;

  &__content {
    max-width: 600px;
  }

  &__tag {
    color: $accent;
    font-size: var(--fs-body-s);
    letter-spacing: 1px;
    font-weight: var(--fw-semibold);
    margin: 0 0 12px;
  }

  &__title {
    font-size: var(--fs-h2);
    font-weight: var(--fw-bold);
    margin: 0 0 16px;
    line-height: 1.2;
    color: $card;
  }

  &__desc {
    color: $muted;
    font-size: var(--fs-body-l);
    line-height: 1.7;
    margin: 0 0 32px;
  }

  &__buttons {
    display: flex;
    gap: 16px;
    justify-content: center;
    flex-wrap: wrap;
  }

  &__btn {
    padding: 12px 24px;
    border-radius: $r-xl;
    font-size: var(--fs-body-m);
    font-weight: var(--fw-medium);
    text-decoration: none;
    transition: transform 0.2s ease, box-shadow 0.2s ease;

    &:hover {
      transform: translateY(-1px);
    }

    &--primary {
      background: $accent;
      color: $card;
      box-shadow: $shadow-md;

      &:hover {
        box-shadow: $shadow-lg;
      }
    }

    &--secondary {
      background: $card-light;
      color: $card;
      backdrop-filter: $bgdrop-filter;
      border: 1px solid rgba(255, 255, 255, 0.2);

      &:hover {
        background: rgba(255, 255, 255, 0.15);
      }
    }
  }
}
</style>
