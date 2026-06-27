<script setup lang="ts">
import { FeMail, BsTelephone, LuMapPin } from '@kalimahapps/vue-icons'
import Form from "@/components/Form.vue"
import Footer from "@/sections/Footer.vue"
import { useReveal } from "@/app/useReveal"

useReveal('.contact-page')
</script>

<template>
  <div class="contact-page">
    <!-- Hero -->
    <section class="contact-hero">
      <div class="contact-hero__content">
        <p class="contact-hero__tag" data-reveal><span class="accent">●</span> КОНТАКТЫ · SOMONI</p>
        <h1 class="contact-hero__title" data-reveal>
          <span>Давайте обсудим</span>
          <span>ваш <span class="accent">проект</span></span>
        </h1>
        <p class="contact-hero__desc">
          Напишите нам — мы ответим в течение одного рабочего дня и предложим первый шаг.
          Без лишних слов.
        </p>
      </div>
    </section>

    <!-- Contact Info -->
    <section class="contact-info">
      <div class="contact-info__grid">
        <!-- Location -->
        <div class="contact-info__card" data-reveal-left>
          <div class="contact-info__card-header">
            <p class="contact-info__card-label">ГДЕ МЫ</p>
          </div>
          <div class="contact-info__card-map">
            <img src="@/assets/bg3.png" alt="Офис Somoni" />
          </div>
          <div class="contact-info__card-body">
            <LuMapPin class="contact-info__icon" />
            <div>
              <p class="contact-info__card-title">Офис</p>
              <p class="contact-info__card-value">г. Душанбе, Таджикистан</p>
            </div>
          </div>
        </div>

        <!-- Phone & Email & Telegram -->
        <div class="contact-info__contacts" data-reveal-right>
          <p class="contact-info__contacts-label">НАПИШИТЕ ИЛИ ПОЗВОНИТЕ</p>

          <div class="contact-info__contact-item">
            <BsTelephone class="contact-info__icon" />
            <div>
              <p class="contact-info__contact-title">Телефон</p>
              <a href="tel:+992000000000" class="contact-info__contact-value">+992 000 00 00 00</a>
            </div>
          </div>

          <div class="contact-info__contact-item">
            <FeMail class="contact-info__icon" />
            <div>
              <p class="contact-info__contact-title">Email</p>
              <a href="mailto:info@somoni.tj" class="contact-info__contact-value">info@somoni.tj</a>
            </div>
          </div>

          <div class="contact-info__contact-item">
            <svg class="contact-info__icon contact-info__icon--svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" fill="currentColor"/>
            </svg>
            <div>
              <p class="contact-info__contact-title">Telegram</p>
              <a href="https://t.me/somoni_tj" target="_blank" class="contact-info__contact-value">@somoni_tj</a>
            </div>
          </div>

          <!-- Social links -->
          <div class="contact-info__social">
            <p class="contact-info__social-label">МЫ В СОЦСЕТЯХ</p>
            <div class="contact-info__social-links">
              <a href="#" class="contact-info__social-link">Instagram</a>
              <a href="#" class="contact-info__social-link">Facebook</a>
              <a href="#" class="contact-info__social-link">TikTok</a>
              <a href="#" class="contact-info__social-link">Telegram</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Form Section -->
    <section class="contact-form" data-reveal>
      <Form />
    </section>

    <Footer />
  </div>
</template>

<style scoped lang="scss">
@use "@/styles/_tokens" as *;

.contact-page {
  width: 100%;
}

.accent {
  color: $accent;
}

// ─── Hero ────────────────────────────────────────────────────────────────────
.contact-hero {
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
  }
}

// ─── Contact Info ────────────────────────────────────────────────────────────
.contact-info {
  width: 100%;
  box-sizing: border-box;
  padding: 0 clamp(20px, 5vw, 100px) 80px;

  &__grid {
    display: grid;
    grid-template-columns: 1.2fr 1fr;
    gap: 32px;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
      gap: 24px;
    }
  }

  &__card {
    border-radius: $r-xl;
    border: 1px solid $accent-soft;
    background: $card;
    overflow: hidden;
    box-shadow: $shadow-card;
  }

  &__card-header {
    padding: 20px 24px 0;
  }

  &__card-label {
    font-size: var(--fs-caption);
    color: $accent;
    font-weight: var(--fw-semibold);
    letter-spacing: 1px;
    margin: 0;
  }

  &__card-map {
    height: 220px;
    margin: 16px;
    border-radius: $r-md;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  &__card-body {
    padding: 0 24px 24px;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  &__card-title {
    font-size: var(--fs-body-s);
    font-weight: var(--fw-semibold);
    margin: 0;
  }

  &__card-value {
    font-size: var(--fs-body-s);
    color: $muted;
    margin: 0;
  }

  &__icon {
    width: 40px;
    height: 40px;
    padding: 8px;
    background: $bg;
    border-radius: $r-sm;
    border: 1px solid $accent-soft;
    box-shadow: $shadow-sm;
    color: $accent;
    flex-shrink: 0;
    box-sizing: border-box;

    &--svg {
      padding: 8px;
    }
  }

  &__contacts {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  &__contacts-label {
    font-size: var(--fs-caption);
    color: $accent;
    font-weight: var(--fw-semibold);
    letter-spacing: 1px;
    margin: 0;
  }

  &__contact-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px 20px;
    background: $card;
    border-radius: $r-md;
    border: 1px solid $accent-soft;
    box-shadow: $shadow-card;
  }

  &__contact-title {
    font-size: var(--fs-body-s);
    color: $muted;
    margin: 0;
  }

  &__contact-value {
    font-size: var(--fs-body-m);
    font-weight: var(--fw-semibold);
    color: $text;
    text-decoration: none;
    margin: 0;

    &:hover {
      color: $accent;
    }
  }

  &__social {
    margin-top: 12px;
    padding-top: 20px;
    border-top: 1px solid $accent-soft;
  }

  &__social-label {
    font-size: var(--fs-caption);
    color: $accent;
    font-weight: var(--fw-semibold);
    letter-spacing: 1px;
    margin: 0 0 12px;
  }

  &__social-links {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }

  &__social-link {
    padding: 8px 14px;
    background: $bg;
    border-radius: $r-sm;
    border: 1px solid $accent-soft;
    font-size: var(--fs-body-s);
    color: $text;
    text-decoration: none;
    font-weight: var(--fw-medium);
    transition: all 0.2s ease;

    &:hover {
      background: $accent;
      color: $card;
      border-color: $accent;
    }
  }
}

// ─── Form ────────────────────────────────────────────────────────────────────
.contact-form {
  width: 100%;
  box-sizing: border-box;
  padding: 0 clamp(20px, 5vw, 100px) 80px;
  max-width: 700px;
}
</style>
