<script setup lang="ts">
import { ref, computed } from 'vue'
import BlogCard from "@/components/BlogCard.vue"
import Footer from "@/sections/Footer.vue"
import bgImage from "@/assets/bg3.png"
import { useReveal } from "@/app/useReveal"

useReveal('.blog-page')

type Category = 'all' | 'dev' | 'design' | 'business' | 'ai'

const activeCategory = ref<Category>('all')

const categories: { key: Category; label: string }[] = [
  { key: 'all', label: 'Все статьи' },
  { key: 'dev', label: 'Разработка' },
  { key: 'design', label: 'Дизайн' },
  { key: 'business', label: 'Бизнес' },
  { key: 'ai', label: 'AI' },
]

const posts = [
  {
    title: 'Как выбрать стек технологий для вашего проекта в 2026 году',
    excerpt: 'Разбираем ключевые критерии выбора фреймворков и языков программирования. Что подходит стартапам, а что — enterprise-решениям.',
    category: 'dev',
    categoryLabel: 'Разработка',
    date: '15 июня 2026',
    readTime: '7 мин',
    image: bgImage,
  },
  {
    title: 'AI в бизнесе: реальные кейсы автоматизации для компаний Таджикистана',
    excerpt: 'Примеры внедрения GPT-ботов, автоматизации документооборота и ML-аналитики в локальном бизнесе. Цифры и результаты.',
    category: 'ai',
    categoryLabel: 'AI',
    date: '10 июня 2026',
    readTime: '10 мин',
    image: bgImage,
  },
  {
    title: 'UX-ошибки, которые убивают конверсию вашего сайта',
    excerpt: 'Топ-7 проблем интерфейса, из-за которых пользователи уходят. Показываем на реальных примерах и даём решения.',
    category: 'design',
    categoryLabel: 'Дизайн',
    date: '5 июня 2026',
    readTime: '5 мин',
    image: bgImage,
  },
  {
    title: 'MVP за 4 недели: пошаговый план запуска цифрового продукта',
    excerpt: 'Как пройти путь от идеи до рабочего прототипа за месяц. Рассказываем процесс, который используем в Somoni.',
    category: 'business',
    categoryLabel: 'Бизнес',
    date: '28 мая 2026',
    readTime: '8 мин',
    image: bgImage,
  },
  {
    title: 'Flutter vs React Native: что выбрать для мобильной разработки',
    excerpt: 'Сравниваем два самых популярных кроссплатформенных фреймворка. Производительность, экосистема, стоимость разработки.',
    category: 'dev',
    categoryLabel: 'Разработка',
    date: '20 мая 2026',
    readTime: '9 мин',
    image: bgImage,
  },
  {
    title: 'Дизайн-система: зачем нужна и как сэкономит бюджет',
    excerpt: 'Почему инвестиция в дизайн-систему окупается уже на втором продукте. Реальная математика и подход Somoni.',
    category: 'design',
    categoryLabel: 'Дизайн',
    date: '14 мая 2026',
    readTime: '6 мин',
    image: bgImage,
  },
  {
    title: 'Как подготовить техзадание, чтобы не переплатить за разработку',
    excerpt: 'Чеклист для заказчика: что включить в ТЗ, как описать требования и на что обратить внимание при оценке предложений.',
    category: 'business',
    categoryLabel: 'Бизнес',
    date: '7 мая 2026',
    readTime: '6 мин',
    image: bgImage,
  },
  {
    title: 'Чат-боты на GPT: от простого FAQ до интеллектуального ассистента',
    excerpt: 'Три уровня сложности AI-ботов и когда какой нужен. Реальная стоимость разработки и поддержки.',
    category: 'ai',
    categoryLabel: 'AI',
    date: '1 мая 2026',
    readTime: '8 мин',
    image: bgImage,
  },
  {
    title: 'SEO для стартапов: минимальные действия — максимальный эффект',
    excerpt: 'Что нужно сделать для продвижения нового сайта в поисковых системах. Техническое SEO, контент и ссылочная стратегия.',
    category: 'business',
    categoryLabel: 'Бизнес',
    date: '24 апреля 2026',
    readTime: '7 мин',
    image: bgImage,
  },
]

const filteredPosts = computed(() => {
  if (activeCategory.value === 'all') return posts
  return posts.filter(p => p.category === activeCategory.value)
})

const postCount = computed(() => filteredPosts.value.length)
</script>

<template>
  <div class="blog-page">
    <!-- Hero -->
    <section class="blog-hero">
      <div class="blog-hero__content">
        <p class="blog-hero__tag" data-reveal><span class="accent">●</span> БЛОГ · {{ postCount }} СТАТЬИ</p>
        <h1 class="blog-hero__title" data-reveal>
          <span>Идеи и опыт</span>
          <span><span class="accent">команды</span></span>
        </h1>
        <p class="blog-hero__desc">
          Делимся практикой разработки, дизайна и запуска цифровых продуктов
          в Таджикистане и СНГ. Без воды — только то, что сами проверили в проектах.
        </p>
      </div>
    </section>

    <!-- Featured Post -->
    <section class="blog-featured">
      <div class="blog-featured__card" data-reveal-scale>
        <div class="blog-featured__img">
          <img :src="bgImage" alt="Featured post" />
        </div>
        <div class="blog-featured__content">
          <div class="blog-featured__meta">
            <span class="blog-featured__cat">AI</span>
            <span>10 июня 2026</span>
            <span>·</span>
            <span>10 мин чтения</span>
          </div>
          <h2 class="blog-featured__title">AI в бизнесе: реальные кейсы автоматизации для компаний Таджикистана</h2>
          <p class="blog-featured__excerpt">
            Примеры внедрения GPT-ботов, автоматизации документооборота и ML-аналитики
            в локальном бизнесе. Разбираем цифры и результаты на примере наших клиентов.
          </p>
          <div class="blog-featured__btn">Читать статью →</div>
        </div>
      </div>
    </section>

    <!-- Filter + Posts -->
    <section class="blog-posts">
      <div class="blog-posts__filter">
        <button
          v-for="cat in categories"
          :key="cat.key"
          class="blog-posts__filter-btn"
          :class="{ 'blog-posts__filter-btn--active': activeCategory === cat.key }"
          @click="activeCategory = cat.key"
        >
          {{ cat.label }}
        </button>
      </div>

      <div class="blog-posts__grid" data-reveal-stagger>
        <BlogCard
          v-for="post in filteredPosts"
          :key="post.title"
          :title="post.title"
          :excerpt="post.excerpt"
          :category="post.categoryLabel"
          :date="post.date"
          :read-time="post.readTime"
          :image="post.image"
        />
      </div>
    </section>

    <!-- Newsletter -->
    <section class="blog-newsletter">
      <div class="blog-newsletter__content" data-reveal>
        <h2 class="blog-newsletter__title">Подпишитесь на <span class="accent">рассылку</span></h2>
        <p class="blog-newsletter__desc">
          Раз в две недели — подборка лучших статей, кейсов и инсайтов.
          Без спама, только ценность.
        </p>
        <div class="blog-newsletter__form">
          <input
            type="email"
            class="blog-newsletter__input"
            placeholder="your@email.com"
          />
          <button class="blog-newsletter__btn">Подписаться</button>
        </div>
      </div>
    </section>

    <Footer />
  </div>
</template>

<style scoped lang="scss">
@use "@/styles/_tokens" as *;

.blog-page {
  width: 100%;
}

.accent {
  color: $accent;
}

// ─── Hero ────────────────────────────────────────────────────────────────────
.blog-hero {
  width: 100%;
  box-sizing: border-box;
  padding: 140px clamp(20px, 5vw, 100px) 60px;

  @media (max-width: 768px) {
    padding-top: 100px;
    padding-bottom: 40px;
  }

  &__content {
    max-width: 650px;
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
    margin: 0;
    max-width: 560px;
  }
}

// ─── Featured ────────────────────────────────────────────────────────────────
.blog-featured {
  width: 100%;
  box-sizing: border-box;
  padding: 0 clamp(20px, 5vw, 100px) 60px;

  &__card {
    display: grid;
    grid-template-columns: 1.2fr 1fr;
    border-radius: $r-xl;
    overflow: hidden;
    border: 1px solid $accent-soft;
    background: $card;
    box-shadow: $shadow-md;

    @media (max-width: 900px) {
      grid-template-columns: 1fr;
    }
  }

  &__img {
    height: 100%;
    min-height: 250px;
    overflow: hidden;

    @media (max-width: 900px) {
      min-height: 200px;
      max-height: 200px;
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  &__content {
    padding: 40px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 16px;

    @media (max-width: 768px) {
      padding: 24px;
    }
  }

  &__meta {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: var(--fs-caption);
    color: $muted;
  }

  &__cat {
    background: $accent-soft;
    color: $accent;
    padding: 2px 8px;
    border-radius: $r-xs;
    font-weight: var(--fw-semibold);
  }

  &__title {
    font-size: var(--fs-h3);
    font-weight: var(--fw-bold);
    margin: 0;
    line-height: 1.3;
  }

  &__excerpt {
    color: $muted;
    font-size: var(--fs-body-m);
    line-height: 1.7;
    margin: 0;
  }

  &__btn {
    width: max-content;
    padding: 10px 20px;
    background: $text;
    color: $card;
    border-radius: $r-md;
    font-size: var(--fs-body-s);
    font-weight: var(--fw-medium);
    cursor: pointer;
    transition: background 0.2s ease;

    &:hover {
      background: $accent;
    }
  }
}

// ─── Posts ───────────────────────────────────────────────────────────────────
.blog-posts {
  width: 100%;
  box-sizing: border-box;
  padding: 40px clamp(20px, 5vw, 100px) 80px;

  &__filter {
    display: flex;
    gap: 8px;
    margin-bottom: 40px;
    flex-wrap: wrap;
    border-bottom: 1px solid $accent-soft;
    padding-bottom: 16px;
  }

  &__filter-btn {
    padding: 8px 16px;
    border-radius: $r-md;
    border: none;
    background: transparent;
    font-size: var(--fs-body-s);
    font-weight: var(--fw-medium);
    cursor: pointer;
    transition: all 0.2s ease;
    color: $muted;
    font-family: inherit;

    &:hover {
      color: $text;
      background: $bg;
    }

    &--active {
      background: $text;
      color: $card;

      &:hover {
        background: $text;
        color: $card;
      }
    }
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 24px;

    @media (max-width: 400px) {
      grid-template-columns: 1fr;
    }
  }
}

// ─── Newsletter ──────────────────────────────────────────────────────────────
.blog-newsletter {
  width: 100%;
  box-sizing: border-box;
  padding: 80px clamp(20px, 5vw, 100px);
  background: $card;
  display: flex;
  justify-content: center;

  &__content {
    max-width: 500px;
    text-align: center;
  }

  &__title {
    font-size: var(--fs-h3);
    font-weight: var(--fw-bold);
    margin: 0 0 12px;
  }

  &__desc {
    color: $muted;
    font-size: var(--fs-body-m);
    line-height: 1.7;
    margin: 0 0 28px;
  }

  &__form {
    display: flex;
    gap: 10px;

    @media (max-width: 500px) {
      flex-direction: column;
    }
  }

  &__input {
    flex: 1;
    padding: 12px 16px;
    border-radius: $r-md;
    border: 1px solid $accent-soft;
    background: $bg;
    font-size: var(--fs-body-m);
    font-family: inherit;
    color: $text;
    box-shadow: $shadow-sm;

    &:focus {
      outline: none;
      border-color: $accent;
      box-shadow: 0 0 0 3px rgba($accent, 0.1);
    }
  }

  &__btn {
    padding: 12px 24px;
    background: $accent;
    color: $card;
    border: none;
    border-radius: $r-md;
    font-size: var(--fs-body-m);
    font-weight: var(--fw-medium);
    font-family: inherit;
    cursor: pointer;
    box-shadow: $shadow-md;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    white-space: nowrap;

    &:hover {
      transform: translateY(-1px);
      box-shadow: $shadow-lg;
    }
  }
}
</style>
