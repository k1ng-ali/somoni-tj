<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const isMenuOpen = ref(false)

const navItems = [
  { label: 'Главная', to: '/home' },
  { label: 'О компании', to: '/about' },
  { label: 'Услуги', to: '/services' },
  { label: 'Портфолио', to: '/portfolio' },
  { label: 'Блог', to: '/blog' },
  { label: 'Контакты', to: '/contact' },
]

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
  isMenuOpen.value = false
}

// Close menu on route change
watch(() => route.path, () => {
  closeMenu()
})
</script>

<template>
  <div class="header">
    <div class="header-container">
      <router-link to="/home" class="logo" @click="closeMenu">Somoni</router-link>

      <!-- Desktop nav -->
      <nav class="nav">
        <router-link
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="nav__item"
          :class="{ 'nav__item--active': route.path === item.to }"
        >
          {{ item.label }}
        </router-link>
      </nav>

      <div class="header-actions">
        <router-link to="/contact" class="btn">Связаться</router-link>

        <!-- Burger button (mobile) -->
        <button
          class="burger"
          :class="{ 'burger--open': isMenuOpen }"
          @click="toggleMenu"
          aria-label="Открыть меню"
        >
          <span class="burger__line"></span>
          <span class="burger__line"></span>
          <span class="burger__line"></span>
        </button>
      </div>
    </div>
  </div>

  <!-- Mobile drawer overlay -->
  <Transition name="fade">
    <div
      v-if="isMenuOpen"
      class="overlay"
      @click="closeMenu"
    ></div>
  </Transition>

  <!-- Mobile drawer -->
  <Transition name="slide">
    <div v-if="isMenuOpen" class="drawer">
      <div class="drawer__header">
        <span class="drawer__title">Меню</span>
        <button class="drawer__close" @click="closeMenu" aria-label="Закрыть меню">✕</button>
      </div>
      <nav class="drawer__nav">
        <router-link
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="drawer__item"
          :class="{ 'drawer__item--active': route.path === item.to }"
          @click="closeMenu"
        >
          {{ item.label }}
        </router-link>
      </nav>
      <router-link to="/contact" class="drawer__btn" @click="closeMenu">
        Связаться
      </router-link>
    </div>
  </Transition>
</template>

<style scoped lang="scss">
@use "@/styles/_tokens" as *;

// ─── Header ──────────────────────────────────────────────────────────────────
.header {
  position: fixed;
  top: 10px;
  left: 0;
  width: 100%;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}

.header-container {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  background: $card-light;
  backdrop-filter: $bgdrop-filter;
  box-shadow: $shadow-md;
  width: calc(100% - 50px);
  max-width: 900px;
  border-radius: $r-xxl;
  padding: 10px 20px;
  border: $border-md;
  box-sizing: border-box;

  @media (max-width: 800px) {
    width: calc(100% - 50px);
    padding: 10px 16px;
  }
}

// ─── Logo ────────────────────────────────────────────────────────────────────
.logo {
  display: flex;
  align-items: center;
  color: $accent;
  font-size: 20px;
  font-weight: bold;
  text-decoration: none;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.8;
  }
}

// ─── Desktop Nav ─────────────────────────────────────────────────────────────
.nav {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 4px;

  @media (max-width: 800px) {
    display: none;
  }

  &__item {
    color: $muted;
    text-decoration: none;
    font-size: var(--fs-body-s);
    padding: 6px 12px;
    border-radius: $r-md;
    transition: color 0.2s ease, background 0.2s ease;

    &:hover {
      color: $text;
      background: rgba(0, 0, 0, 0.04);
    }

    &--active {
      color: $accent;
      font-weight: var(--fw-medium);
      background: $accent-soft;

      &:hover {
        color: $accent;
        background: $accent-soft;
      }
    }
  }
}

// ─── Header Actions ──────────────────────────────────────────────────────────
.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.btn {
  background: $text;
  color: $card;
  border-radius: $r-xl;
  padding: 8px 16px;
  box-shadow: $shadow-sm;
  border: none;
  font-size: var(--fs-body-s);
  font-weight: var(--fw-medium);
  text-decoration: none;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.2s ease;

  &:hover {
    background: $accent;
    transform: translateY(-1px);
  }

  @media (max-width: 800px) {
    display: none;
  }
}

// ─── Burger ──────────────────────────────────────────────────────────────────
.burger {
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 36px;
  height: 36px;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 6px;
  border-radius: $r-sm;
  transition: background 0.2s ease;

  @media (max-width: 800px) {
    display: flex;
  }

  &:hover {
    background: rgba(0, 0, 0, 0.05);
  }

  &__line {
    display: block;
    width: 20px;
    height: 2px;
    background: $text;
    border-radius: 2px;
    transition: transform 0.3s ease, opacity 0.3s ease;
  }

  &--open {
    .burger__line:nth-child(1) {
      transform: translateY(7px) rotate(45deg);
    }
    .burger__line:nth-child(2) {
      opacity: 0;
    }
    .burger__line:nth-child(3) {
      transform: translateY(-7px) rotate(-45deg);
    }
  }
}

// ─── Overlay ─────────────────────────────────────────────────────────────────
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.3);
  z-index: 150;
  backdrop-filter: blur(2px);
}

// ─── Drawer ──────────────────────────────────────────────────────────────────
.drawer {
  position: fixed;
  top: 0;
  right: 0;
  width: 280px;
  max-width: 80vw;
  height: 100vh;
  background: $card;
  box-shadow: $shadow-lg;
  z-index: 200;
  display: flex;
  flex-direction: column;
  padding: 24px;
  box-sizing: border-box;

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 32px;
  }

  &__title {
    font-size: var(--fs-h5);
    font-weight: var(--fw-bold);
    color: $text;
  }

  &__close {
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: $bg;
    border: 1px solid $accent-soft;
    border-radius: $r-sm;
    font-size: 18px;
    color: $muted;
    cursor: pointer;
    transition: color 0.2s ease, border-color 0.2s ease;

    &:hover {
      color: $accent;
      border-color: $accent;
    }
  }

  &__nav {
    display: flex;
    flex-direction: column;
    gap: 4px;
    flex: 1;
  }

  &__item {
    padding: 12px 16px;
    border-radius: $r-md;
    color: $text;
    text-decoration: none;
    font-size: var(--fs-body-l);
    font-weight: var(--fw-medium);
    transition: background 0.2s ease, color 0.2s ease;

    &:hover {
      background: rgba(0, 0, 0, 0.04);
    }

    &--active {
      color: $accent;
      background: $accent-soft;

      &:hover {
        background: $accent-soft;
      }
    }
  }

  &__btn {
    display: flex;
    justify-content: center;
    padding: 14px;
    background: $accent;
    color: $card;
    border-radius: $r-xl;
    text-decoration: none;
    font-size: var(--fs-body-m);
    font-weight: var(--fw-medium);
    box-shadow: $shadow-md;
    transition: transform 0.2s ease;
    margin-top: 16px;

    &:hover {
      transform: translateY(-1px);
    }
  }
}

// ─── Transitions ─────────────────────────────────────────────────────────────
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}
</style>
