<script setup lang="ts">
import ServiceCard from "@/components/ServiceCard.vue"
import FaqItem from "@/components/FaqItem.vue"
import Form from "@/components/Form.vue"
import Footer from "@/sections/Footer.vue"
import { useReveal } from "@/app/useReveal"
import { FeMail, BsTelephone, LuMapPin } from '@kalimahapps/vue-icons'

useReveal('.services-page')
import {useRouter} from "vue-router";
const router = useRouter();

const onclickPath = (path: string) => {
  router.push(path);
}
const services = [
  {
    number: '01',
    label: 'AI / NEW',
    title: 'AI и автоматизация',
    description: 'Внедряем искусственный интеллект в рабочие процессы: GPT-боты, автоматическая обработка документов, аналитика на основе ML. Освобождаем людей от рутины.',
    features: [
      'Чат-боты с интеграцией GPT/Claude',
      'Автоматизация повторяющихся задач',
      'OCR и обработка документов',
      'ML-аналитика и предсказания',
      'Голосовые ассистенты',
    ],
    price: '5 000 сомони',
  },
  {
    number: '02',
    label: 'WEB',
    title: 'Веб-разработка',
    description: 'Создаём веб-приложения и сайты, которые быстро работают, легко масштабируются и приносят деньги. Никакого оверинжиниринга — только то, что нужно задаче.',
    features: [
      'Корпоративные сайты и лендинги',
      'SaaS-платформы и веб-приложения',
      'E-commerce и маркетплейсы',
      'API-интеграции и бэкенд-сервисы',
      'Техническая поддержка и развитие',
    ],
    price: '3 000 сомони',
  },
  {
    number: '03',
    label: 'MOBILE',
    title: 'Мобильные приложения',
    description: 'Разрабатываем нативные и кроссплатформенные приложения под iOS и Android. От MVP за 6 недель до полноценного продукта с тысячами пользователей.',
    features: [
      'Нативная разработка: Swift и Kotlin',
      'React Native / Flutter кросс-платформа',
      'MVP для валидации гипотез',
      'Push-уведомления и оффлайн-режим',
      'Публикация в App Store и Google Play',
    ],
    price: '10 000 сомони',
  },
  {
    number: '04',
    label: 'SOFTWARE',
    title: 'Разработка ПО',
    description: 'Custom-софт под бизнес-процессы: от внутренних CRM и ERP до десктоп-инструментов и интеграций между системами.',
    features: [
      'CRM, ERP и внутренние системы',
      'Десктоп-приложения для Windows/macOS',
      'Автоматизация бизнес-процессов',
      'Интеграции с 1С, Bitrix, складами',
      'Telegram-боты и микро-сервисы',
    ],
    price: '8 000 сомони',
  },
  {
    number: '05',
    label: 'DESIGN',
    title: 'Графический и моушн дизайн',
    description: 'Проектируем интерфейсы и фирменный стиль, которые работают на бизнес. Анимация и моушн — там, где они усиливают смысл.',
    features: [
      'UX-исследование и прототипирование',
      'UI-дизайн и дизайн-система',
      'Брендинг, логотип и айдентика',
      'Презентации и маркетинг-материалы',
      'Моушн-графика и видеоролики',
    ],
    price: '850 сомони',
  },
  {
    number: '06',
    label: 'CONSULTING',
    title: 'IT-консалтинг',
    description: 'Аудит инфраструктуры, выбор технологий и архитектура решений до начала разработки. Помогаем сэкономить, отделяя нужное от модного.',
    features: [
      'Аудит инфраструктуры и безопасности',
      'Выбор стека и архитектуры',
      'CTO-as-a-Service по запросу',
      'Сопровождение тендеров и подрядчиков',
      'Стратегия цифровой трансформации',
    ],
    price: 'по запросу',
  },
  {
    number: '07',
    label: 'HARDWARE',
    title: 'Поставка оборудования',
    description: 'Подбираем и поставляем серверы, сетевое оборудование, рабочие станции и периферию. Правильная инфраструктура с первого дня.',
    features: [
      'Серверы Dell, HP, Supermicro',
      'Сетевое оборудование Mikrotik, Cisco',
      'Wi-Fi 6/6E точки и контроллеры',
      'Рабочие станции и моноблоки',
      'Гарантия и сервисное обслуживание',
    ],
    price: 'по запросу',
  },
  {
    number: '08',
    label: 'MARKETING',
    title: 'Digital-маркетинг',
    description: 'Помогаем бизнесу привлекать клиентов, усиливать бренд и увеличивать продажи с помощью современных digital-инструментов.',
    features: [
      'SMM и продвижение в соцсетях',
      'Таргетированная реклама Meta и TikTok',
      'Брендинг и визуальная коммуникация',
      'SEO и продвижение сайтов',
      'Аналитика, стратегия и рост продаж',
    ],
    price: 'по запросу',
  },
]

const faqs = [
  {
    question: 'Сколько стоит разработка сайта?',
    answer: 'Стоимость зависит от сложности и объёма задачи. Лендинг и корпоративный сайт — от 3 000 сомони, веб-приложение — от 15 000 сомони. После первой встречи мы даём точную оценку с разбивкой по этапам — без скрытых платежей.',
  },
  {
    question: 'Сколько времени занимает проект?',
    answer: 'MVP-версию запускаем за 4–6 недель. Полноценный продукт — 2–4 месяца в зависимости от функционала. Точные сроки всегда фиксируются в договоре, и мы их соблюдаем.',
  },
  {
    question: 'Как проходит работа? Как вы держите в курсе?',
    answer: 'Рабочий чат в мессенджере, ежедневные статусы, демо каждые 2 недели. Вы всегда знаете, на каком этапе находится проект. Никаких неожиданностей за день до дедлайна.',
  },
  {
    question: 'Что будет после запуска?',
    answer: 'После запуска — 3 месяца бесплатной поддержки: фиксим баги, отвечаем на вопросы, помогаем с мелкими доработками. Дальше можно перейти на ретейнер или работать по задачам.',
  },
  {
    question: 'Вы работаете с небольшими бюджетами?',
    answer: 'Да, если задача нам интересна. Мы не отказываемся от стартапов с ограниченным бюджетом — главное, чтобы были чёткие цели и понимание, чего хочется достичь.',
  },
  {
    question: 'Можно ли заказать только дизайн или только разработку?',
    answer: 'Конечно. Мы работаем как по полному циклу, так и по отдельным направлениям. Нужен только редизайн? Ок. Только фронтенд по готовым макетам? Тоже берёмся.',
  },
]
</script>

<template>
  <div class="services-page">
    <!-- Hero -->
    <section class="services-hero">
      <div class="services-hero__content">
        <p class="services-hero__tag"><span class="accent">●</span> УСЛУГИ · SOMONI</p>
        <h1 class="services-hero__title">
          <span>Делаем то,</span>
          <span>что <span class="accent">работает</span></span>
        </h1>
        <p class="services-hero__desc">
          Восемь направлений — одна команда. Разработка, дизайн, мобайл и маркетинг
          под одной крышей: меньше согласований, быстрее результат.
        </p>
        <div class="services-hero__buttons">
          <div class="services-hero__btn services-hero__btn--primary" @click="onclickPath('/contact')">Обсудить проект</div>
          <a href="#services-list" class="services-hero__btn services-hero__btn--secondary">Смотреть услуги ↓</a>
        </div>
      </div>
    </section>

    <!-- Services List -->
    <section id="services-list" class="services-list">
      <div class="services-list__header">
        <p class="services-list__tag" data-reveal>ЧТО МЫ ДЕЛАЕМ</p>
        <h2 class="services-list__title" data-reveal>Наши услуги</h2>
        <p class="services-list__subtitle" data-reveal>Каждое направление — полный цикл: от стратегии до поддержки после запуска.</p>
      </div>
      <div class="services-list__grid" data-reveal-stagger>
        <ServiceCard
          v-for="service in services"
          :key="service.number"
          :number="service.number"
          :label="service.label"
          :title="service.title"
          :description="service.description"
          :features="service.features"
          :price="service.price"
        />
      </div>
    </section>

    <!-- Advantages -->
    <section class="advantages">
      <div class="advantages__header">
        <p class="advantages__tag" data-reveal>НАШИ ПРЕИМУЩЕСТВА</p>
        <h2 class="advantages__title" data-reveal>Почему нас выбирают</h2>
        <p class="advantages__subtitle" data-reveal>87% клиентов продолжают работать с нами после первого проекта.</p>
      </div>
      <div class="advantages__grid" data-reveal-stagger>
        <div class="advantages__card">
          <div class="advantages__card-img">
            <img src="@/assets/bg3.png" alt="Фокус на результат">
          </div>
          <div class="advantages__card-content">
            <span class="advantages__card-num">01</span>
            <h3>Фокус на результат</h3>
            <p>Мы не просто делаем красивые сайты — мы строим системы, которые приносят деньги. KPI зашиты в каждый этап работы.</p>
          </div>
        </div>
        <div class="advantages__card">
          <div class="advantages__card-img">
            <img src="@/assets/bg3.png" alt="Скорость">
          </div>
          <div class="advantages__card-content">
            <span class="advantages__card-num">02</span>
            <h3>Скорость без ущерба качеству</h3>
            <p>Первый MVP — за 4 недели. Без багов, без компромиссов в архитектуре. Наш процесс отточен на десятках проектов.</p>
          </div>
        </div>
        <div class="advantages__card">
          <div class="advantages__card-img">
            <img src="@/assets/bg3.png" alt="Прозрачность">
          </div>
          <div class="advantages__card-content">
            <span class="advantages__card-num">03</span>
            <h3>Прозрачный процесс</h3>
            <p>Никаких закрытых кухонь. Вы видите прогресс каждый день, участвуете в демонстрациях и знаете, за что платите.</p>
          </div>
        </div>
        <div class="advantages__card">
          <div class="advantages__card-img">
            <img src="@/assets/bg3.png" alt="Команда">
          </div>
          <div class="advantages__card-content">
            <span class="advantages__card-num">04</span>
            <h3>Команда, а не фрилансеры</h3>
            <p>Постоянная команда с общей культурой и единым стандартом качества. Не аутсорс-цепочка, а люди, которые болеют за продукт.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="faq">
      <div class="faq__header">
        <p class="faq__tag" data-reveal>ВОПРОСЫ И ОТВЕТЫ</p>
        <h2 class="faq__title" data-reveal>Часто спрашивают</h2>
        <p class="faq__subtitle" data-reveal>Если не нашли ответ — просто напишите нам.</p>
      </div>
      <div class="faq__list" data-reveal-stagger>
        <FaqItem
          v-for="(faq, i) in faqs"
          :key="i"
          :question="faq.question"
          :answer="faq.answer"
        />
      </div>
    </section>

    <!-- Contact CTA -->
    <section class="contact-cta">
      <div class="contact-cta__info">
        <p class="contact-cta__tag">НАЧНЁМ РАБОТУ</p>
        <h2 class="contact-cta__title">Расскажите<br>о <span class="accent">проекте</span></h2>
        <p class="contact-cta__desc">
          Опишите задачу — оценим объём, предложим стек и дадим честную оценку
          сроков в течение одного рабочего дня.
        </p>
        <div class="contact-cta__contacts">
          <p class="contact-cta__item"><FeMail class="contact-cta__ico"/> info@somoni.tj</p>
          <p class="contact-cta__item"><BsTelephone class="contact-cta__ico"/> +992 000 00 00 00</p>
          <p class="contact-cta__item"><LuMapPin class="contact-cta__ico"/> г. Душанбе, Таджикистан</p>
        </div>
      </div>
      <Form />
    </section>

    <Footer />
  </div>
</template>

<style scoped lang="scss">
@use "@/styles/_tokens" as *;

.services-page {
  width: 100%;
}

.accent {
  color: $accent;
}

// ─── Hero ────────────────────────────────────────────────────────────────────
.services-hero {
  width: 100%;
  min-height: 70vh;
  box-sizing: border-box;
  padding: 140px clamp(20px, 5vw, 100px) 80px;
  display: flex;
  align-items: center;
  background: linear-gradient(
    160deg,
    rgba(251, 100, 14, 0.04) 0%,
    rgba(255, 255, 255, 0) 40%
  );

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
    margin: 0 0 20px;
    line-height: 1.05;

    span {
      display: block;
    }
  }

  &__desc {
    color: $muted;
    font-size: var(--fs-body-l);
    line-height: 1.7;
    margin: 0 0 32px;
    max-width: 560px;
  }

  &__buttons {
    display: flex;
    gap: 16px;
    flex-wrap: wrap;
  }

  &__btn {
    padding: 10px 20px;
    border-radius: $r-xl;
    font-size: var(--fs-body-m);
    font-weight: var(--fw-medium);
    text-decoration: none;
    transition: transform 0.2s ease;

    &:hover {
      transform: translateY(-1px);
    }

    &--primary {
      background: $accent;
      color: $card;
      box-shadow: $shadow-md;
    }

    &--secondary {
      background: $card-light;
      backdrop-filter: $bgdrop-filter;
      border: $border-dark;
      color: $text;
    }
  }
}

// ─── Services List ───────────────────────────────────────────────────────────
.services-list {
  width: 100%;
  box-sizing: border-box;
  padding: 80px clamp(20px, 5vw, 100px);

  &__header {
    margin-bottom: 48px;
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
    margin: 0 0 12px;
  }

  &__subtitle {
    color: $muted;
    font-size: var(--fs-body-l);
    margin: 0;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;

    @media (max-width: 1000px) {
      grid-template-columns: 1fr;
    }
  }
}

// ─── Advantages ──────────────────────────────────────────────────────────────
.advantages {
  width: 100%;
  box-sizing: border-box;
  padding: 80px clamp(20px, 5vw, 100px);
  background: $bg;

  @media (max-width: 768px) {
    padding: 40px clamp(20px, 5vw, 100px);
  }

  &__header {
    margin-bottom: 48px;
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
    margin: 0 0 12px;
  }

  &__subtitle {
    color: $muted;
    font-size: var(--fs-body-l);
    margin: 0;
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
    border-radius: $r-xl;
    border: 1px solid $accent-soft;
    background: $card;
    overflow: hidden;
    box-shadow: $shadow-card;
    transition: box-shadow 0.3s ease, transform 0.3s ease;

    &:hover {
      box-shadow: $shadow-hover;
      transform: translateY(-2px);
    }
  }

  &__card-img {
    height: 180px;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  &__card-content {
    padding: 24px;
  }

  &__card-num {
    font-size: var(--fs-body-s);
    color: $accent;
    font-weight: var(--fw-bold);
  }

  &__card-content h3 {
    font-size: var(--fs-h5);
    margin: 8px 0 12px;
  }

  &__card-content p {
    color: $muted;
    font-size: var(--fs-body-m);
    line-height: 1.7;
    margin: 0;
  }
}

// ─── FAQ ─────────────────────────────────────────────────────────────────────
.faq {
  width: 100%;
  box-sizing: border-box;
  padding: 80px clamp(20px, 5vw, 100px);

  &__header {
    margin-bottom: 40px;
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
    margin: 0 0 12px;
  }

  &__subtitle {
    color: $muted;
    font-size: var(--fs-body-m);
    margin: 0;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 12px;
    max-width: 800px;
  }
}

// ─── Contact CTA ─────────────────────────────────────────────────────────────
.contact-cta {
  width: 100%;
  box-sizing: border-box;
  padding: 80px clamp(20px, 5vw, 100px);
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 40px;
  align-items: start;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding: 40px clamp(20px, 5vw, 100px);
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
  }

  &__desc {
    color: $muted;
    font-size: var(--fs-body-l);
    line-height: 1.7;
    margin: 0 0 24px;
    max-width: 450px;
  }

  &__contacts {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__item {
    display: flex;
    align-items: center;
    gap: 10px;
    color: $muted;
    margin: 0;
    font-size: var(--fs-body-m);
  }

  &__ico {
    background: $card;
    padding: 5px;
    width: var(--fs-h4);
    height: var(--fs-h4);
    border-radius: $r-sm;
    border: 1px solid $accent-soft;
    box-shadow: $shadow-md;
    color: $accent;
  }
}
</style>
