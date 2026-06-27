<script setup lang="ts">
import { ref, computed } from 'vue'
import ProjectCard from "@/components/ProjectCard.vue"
import Footer from "@/sections/Footer.vue"
import bgImage from "@/assets/bg3.png"
import { useReveal } from "@/app/useReveal"

useReveal('.portfolio-page')
import {useRouter} from "vue-router";
const router = useRouter();

const onclickPath = (path: string) => {
  router.push(path);
}

type Category = 'all' | 'web' | 'mobile' | 'software' | 'design'

const activeCategory = ref<Category>('all')

const categories: { key: Category; label: string }[] = [
  { key: 'all', label: 'Все' },
  { key: 'web', label: 'Веб' },
  { key: 'mobile', label: 'Мобайл' },
  { key: 'software', label: 'ПО' },
  { key: 'design', label: 'Дизайн' },
]

const projects = [
  {
    title: 'Корпоративный портал «Сомон»',
    category: 'web',
    categoryLabel: 'WEB',
    description: 'Разработка внутреннего корпоративного портала с системой документооборота, задачами и автоматизированной отчётностью.',
    tags: ['Vue.js', 'Node.js', 'PostgreSQL'],
    image: bgImage,
  },
  {
    title: 'E-commerce платформа',
    category: 'web',
    categoryLabel: 'WEB',
    description: 'Интернет-магазин с каталогом, корзиной, онлайн-оплатой и системой доставки. Интеграция с 1С и логистикой.',
    tags: ['React', 'Next.js', 'Stripe'],
    image: bgImage,
  },
  {
    title: 'Мобильное приложение доставки',
    category: 'mobile',
    categoryLabel: 'MOBILE',
    description: 'Кроссплатформенное приложение для iOS и Android с личным кабинетом, push-уведомлениями и онлайн-оплатой.',
    tags: ['Flutter', 'Firebase', 'Dart'],
    image: bgImage,
  },
  {
    title: 'CRM для логистической компании',
    category: 'software',
    categoryLabel: 'SOFTWARE',
    description: 'Custom CRM для управления грузоперевозками: маршруты, водители, клиенты, автоматический расчёт стоимости.',
    tags: ['Python', 'Django', 'Redis'],
    image: bgImage,
  },
  {
    title: 'Мобильный банкинг',
    category: 'mobile',
    categoryLabel: 'MOBILE',
    description: 'Приложение для мобильного банкинга с биометрической авторизацией, переводами и оплатой услуг.',
    tags: ['Kotlin', 'Swift', 'gRPC'],
    image: bgImage,
  },
  {
    title: 'Брендинг и айдентика',
    category: 'design',
    categoryLabel: 'DESIGN',
    description: 'Полный ребрендинг компании: логотип, фирменный стиль, дизайн-система, маркетинговые материалы и гайдлайны.',
    tags: ['Figma', 'Branding', 'UI/UX'],
    image: bgImage,
  },
  {
    title: 'Образовательная платформа',
    category: 'web',
    categoryLabel: 'WEB',
    description: 'LMS-система для образовательного центра: курсы, тесты, аналитика прогресса, видеоуроки и сертификаты.',
    tags: ['Vue.js', 'Laravel', 'MySQL'],
    image: bgImage,
  },
  {
    title: 'Система автоматизации склада',
    category: 'software',
    categoryLabel: 'SOFTWARE',
    description: 'Учёт товаров, автоматическое формирование заказов, интеграция со сканерами и весовым оборудованием.',
    tags: ['C#', '.NET', 'MSSQL'],
    image: bgImage,
  },
]

const filteredProjects = computed(() => {
  if (activeCategory.value === 'all') return projects
  return projects.filter(p => p.category === activeCategory.value)
})

const projectCount = computed(() => filteredProjects.value.length)
</script>

<template>
  <div class="portfolio-page">
    <!-- Hero -->
    <section class="portfolio-hero">
      <div class="portfolio-hero__content">
        <p class="portfolio-hero__tag" data-reveal><span class="accent">●</span> ПОРТФОЛИО · SOMONI</p>
        <h1 class="portfolio-hero__title" data-reveal>
          <span>Работы</span>
          <span>от идеи <span class="accent">до запуска</span></span>
        </h1>
        <div class="portfolio-hero__meta">
          <span class="portfolio-hero__index">INDEX · {{ projectCount }} ПРОЕКТА</span>
        </div>
        <p class="portfolio-hero__desc">
          Подборка кейсов, в которых мы прошли путь от исследования до запуска.
          Цифры подтверждены клиентами, технические детали — внутри каждого проекта.
        </p>
      </div>
    </section>

    <!-- Filter + Projects -->
    <section class="portfolio-content">
      <div class="portfolio-content__filter">
        <button
          v-for="cat in categories"
          :key="cat.key"
          class="portfolio-content__filter-btn"
          :class="{ 'portfolio-content__filter-btn--active': activeCategory === cat.key }"
          @click="activeCategory = cat.key"
        >
          {{ cat.label }}
          <span class="portfolio-content__filter-count">
            {{ cat.key === 'all' ? projects.length : projects.filter(p => p.category === cat.key).length }}
          </span>
        </button>
      </div>

      <div class="portfolio-content__grid" data-reveal-stagger>
        <ProjectCard
          v-for="project in filteredProjects"
          :key="project.title"
          :title="project.title"
          :category="project.categoryLabel"
          :description="project.description"
          :tags="project.tags"
          :image="project.image"
        />
      </div>

      <!-- NDA notice -->
      <div class="portfolio-content__nda" data-reveal-scale>
        <div class="portfolio-content__nda-card">
          <h3>NDA-проекты под запрос</h3>
          <p>Часть наших работ находится под NDA. Если хотите увидеть больше примеров в вашей нише — свяжитесь с нами.</p>
          <router-link to="/home#contact" class="portfolio-content__nda-btn">Обсудить ваш проект →</router-link>
        </div>
      </div>
    </section>

    <!-- Stats -->
    <section class="portfolio-stats">
      <div class="portfolio-stats__grid" data-reveal-stagger>
        <div class="portfolio-stats__item">
          <h2>50<span class="accent">+</span></h2>
          <p>Проектов завершено</p>
        </div>
        <div class="portfolio-stats__item">
          <h2>8</h2>
          <p>Направлений</p>
        </div>
        <div class="portfolio-stats__item">
          <h2>95<span class="accent">%</span></h2>
          <p>Довольных клиентов</p>
        </div>
        <div class="portfolio-stats__item">
          <h2>3<span class="accent">+</span></h2>
          <p>Лет опыта</p>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="portfolio-cta">
      <div class="portfolio-cta__content">
        <h2 class="portfolio-cta__title">Есть задача?<br><span class="accent">Давайте обсудим.</span></h2>
        <p class="portfolio-cta__desc">
          Расскажите о проекте — мы предложим решение и оценим сроки
          в течение одного рабочего дня.
        </p>
        <div class="portfolio-cta__buttons">
          <div class="portfolio-cta__btn portfolio-cta__btn--primary" @click="onclickPath('/contact')">Начать проект</div>
          <div class="portfolio-cta__btn portfolio-cta__btn--secondary" @click="onclickPath('/services')">Наши услуги</div>
        </div>
      </div>
    </section>

    <Footer />
  </div>
</template>

<style scoped lang="scss">
@use "@/styles/_tokens" as *;

.portfolio-page {
  width: 100%;
}

.accent {
  color: $accent;
}

// ─── Hero ────────────────────────────────────────────────────────────────────
.portfolio-hero {
  width: 100%;
  min-height: 60vh;
  box-sizing: border-box;
  padding: 140px clamp(20px, 5vw, 100px) 60px;
  display: flex;
  align-items: center;

  @media (max-width: 768px) {
    min-height: auto;
    padding-top: 100px;
    padding-bottom: 40px;
  }

  &__content {
    max-width: 700px;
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
    margin: 0 0 16px;
    line-height: 1.05;

    span {
      display: block;
    }
  }

  &__meta {
    margin-bottom: 20px;
  }

  &__index {
    font-size: var(--fs-caption);
    letter-spacing: 1px;
    color: $accent;
    font-weight: var(--fw-semibold);
  }

  &__desc {
    color: $muted;
    font-size: var(--fs-body-l);
    line-height: 1.7;
    margin: 0;
    max-width: 560px;
  }
}

// ─── Content ─────────────────────────────────────────────────────────────────
.portfolio-content {
  width: 100%;
  box-sizing: border-box;
  padding: 0 clamp(20px, 5vw, 100px) 80px;

  &__filter {
    display: flex;
    gap: 8px;
    margin-bottom: 40px;
    flex-wrap: wrap;
  }

  &__filter-btn {
    padding: 8px 16px;
    border-radius: $r-md;
    border: 1px solid $accent-soft;
    background: $card;
    font-size: var(--fs-body-s);
    font-weight: var(--fw-medium);
    cursor: pointer;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    gap: 6px;
    color: $text;
    font-family: inherit;

    &:hover {
      border-color: $accent;
      box-shadow: $shadow-sm;
    }

    &--active {
      background: $text;
      color: $card;
      border-color: $text;

      .portfolio-content__filter-count {
        background: rgba(255, 255, 255, 0.2);
        color: $card;
      }
    }
  }

  &__filter-count {
    font-size: var(--fs-caption);
    background: $accent-soft;
    color: $accent;
    padding: 2px 6px;
    border-radius: $r-xs;
    font-weight: var(--fw-semibold);
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 24px;

    @media (max-width: 400px) {
      grid-template-columns: 1fr;
    }
  }

  &__nda {
    margin-top: 48px;
    display: flex;
    justify-content: center;
  }

  &__nda-card {
    background: $bg;
    border: 1px dashed $muted-light;
    border-radius: $r-xl;
    padding: 40px;
    text-align: center;
    max-width: 500px;

    @media (max-width: 768px) {
      padding: 24px;
    }

    h3 {
      font-size: var(--fs-h5);
      margin: 0 0 12px;
    }

    p {
      color: $muted;
      font-size: var(--fs-body-m);
      line-height: 1.6;
      margin: 0 0 20px;
    }
  }

  &__nda-btn {
    display: inline-block;
    padding: 10px 20px;
    background: $text;
    color: $card;
    border-radius: $r-md;
    text-decoration: none;
    font-size: var(--fs-body-s);
    font-weight: var(--fw-medium);
    transition: background 0.2s ease;

    &:hover {
      background: $accent;
    }
  }
}

// ─── Stats ───────────────────────────────────────────────────────────────────
.portfolio-stats {
  width: 100%;
  box-sizing: border-box;
  padding: 60px clamp(20px, 5vw, 100px);
  background: $card;

  &__grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;

    @media (max-width: 768px) {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  &__item {
    text-align: center;
    padding: 24px;

    h2 {
      font-size: var(--fs-h2);
      margin: 0 0 8px;
      font-weight: var(--fw-bold);
    }

    p {
      color: $muted;
      font-size: var(--fs-body-s);
      margin: 0;
    }
  }
}

// ─── CTA ─────────────────────────────────────────────────────────────────────
.portfolio-cta {
  width: 100%;
  box-sizing: border-box;
  padding: 80px clamp(20px, 5vw, 100px);
  background: $text;
  display: flex;
  justify-content: center;
  text-align: center;

  &__content {
    max-width: 550px;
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
      background: transparent;
      color: $card;
      border: 1px solid rgba(255, 255, 255, 0.2);

      &:hover {
        background: rgba(255, 255, 255, 0.1);
      }
    }
  }
}
</style>
