<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

const isDropdownOpen = ref(false)
const selectedService = ref('')
const dropdownRef = ref<HTMLElement | null>(null)

const services = [
  { value: 'ai', label: 'AI и автоматизация' },
  { value: 'web', label: 'Веб-разработка' },
  { value: 'mobile', label: 'Мобильные приложения' },
  { value: 'software', label: 'Разработка ПО' },
  { value: 'design', label: 'Графический и моушн дизайн' },
  { value: 'consulting', label: 'IT-консалтинг' },
  { value: 'hardware', label: 'Поставка оборудования' },
  { value: 'marketing', label: 'Digital-маркетинг' },
]

const selectedLabel = () => {
  const found = services.find(s => s.value === selectedService.value)
  return found ? found.label : ''
}

const selectService = (value: string) => {
  selectedService.value = value
  isDropdownOpen.value = false
}

const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value
}

const onClickOutside = (e: MouseEvent) => {
  if (dropdownRef.value && !dropdownRef.value.contains(e.target as Node)) {
    isDropdownOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', onClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onClickOutside)
})
</script>

<template>
  <div class="form">
    <h1 class="form__title">Расскажите о проекте</h1>
    <p class="form__subtitle">Заполните форму — ответим в течение 24 часов</p>
    <div class="form__inputs">
      <div class="form__inputs__item">
        <p class="form__inputs__item__title">Имя</p>
        <input class="form__inputs__item__input" placeholder="СафиАллох">
      </div>
      <div class="form__inputs__item">
        <p class="form__inputs__item__title">Телефон</p>
        <input class="form__inputs__item__input" placeholder="+992 900 00 00 00" type="tel">
      </div>
      <div class="form__inputs__item">
        <p class="form__inputs__item__title">Email</p>
        <input class="form__inputs__item__input" placeholder="your@company.com" type="email">
      </div>
      <div class="form__inputs__item">
        <p class="form__inputs__item__title">Услуга</p>
        <div class="dropdown" ref="dropdownRef">
          <div
            class="dropdown__trigger"
            :class="{ 'dropdown__trigger--active': isDropdownOpen, 'dropdown__trigger--selected': selectedService }"
            @click="toggleDropdown"
          >
            <span class="dropdown__value">{{ selectedService ? selectedLabel() : 'Выберите услугу' }}</span>
            <span class="dropdown__arrow" :class="{ 'dropdown__arrow--open': isDropdownOpen }">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </span>
          </div>
          <Transition name="dropdown-fade">
            <div v-if="isDropdownOpen" class="dropdown__menu">
              <div
                v-for="service in services"
                :key="service.value"
                class="dropdown__option"
                :class="{ 'dropdown__option--active': selectedService === service.value }"
                @click="selectService(service.value)"
              >
                {{ service.label }}
              </div>
            </div>
          </Transition>
        </div>
      </div>
      <div class="form__inputs__item full">
        <p class="form__inputs__item__title">Сообщение</p>
        <textarea class="form__inputs__item__input text" placeholder="Коротко о задаче и желаемых сроках..."/>
      </div>
    </div>
    <div class="form__btn">Отправить заявку</div>
  </div>
</template>

<style scoped lang="scss">
@use "@/styles/_tokens" as *;

.form {
  display: flex;
  flex-direction: column;
  padding: var(--fs-h2);
  background-color: $card;
  border-radius: $r-xl;
  border: 1px solid $accent-soft;
  box-shadow: $shadow-md;
  width: 100%;
  box-sizing: border-box;

  @media (max-width: 600px) {
    padding: 20px;
  }

  &__title {
    font-size: var(--fs-h3);
    margin: 0;
  }

  &__subtitle {
    font-size: var(--fs-body-s);
    color: $muted;
    margin: 0;
  }

  &__inputs {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    margin-top: 20px;
    gap: 20px;

    @media (max-width: 600px) {
      grid-template-columns: 1fr;
    }

    &__item {
      display: flex;
      flex-direction: column;
      box-sizing: border-box;
      width: 100%;

      &__title {
        font-size: var(--fs-body-l);
        color: $muted;
        margin: 0;
      }

      &__input {
        background: $bg-subtle;
        border: $accent-soft 1px solid;
        padding: 10px;
        border-radius: $r-md;
        box-shadow: $shadow-sm;
        color: $text;
        box-sizing: border-box;
        font-family: inherit;
        font-size: inherit;

        &:focus {
          outline: none;
          border-color: $accent;
          box-shadow: 0 0 0 3px rgba($accent, 0.1);
        }
      }

      &.full {
        grid-column: 1 / -1;
      }

      & .text {
        height: calc(2 * var(--fs-h1));
        width: 100%;
        box-sizing: border-box;
        resize: vertical;
      }
    }
  }

  &__btn {
    display: flex;
    width: 100%;
    align-self: center;
    justify-content: center;
    padding: 12px;
    background-color: $accent;
    color: $card;
    border-radius: $r-xxl;
    box-sizing: border-box;
    margin-top: 20px;
    font-weight: var(--fw-medium);
    cursor: pointer;
    transition: transform 0.2s ease, box-shadow 0.2s ease;

    &:hover {
      transform: translateY(-1px);
      box-shadow: $shadow-md;
    }
  }
}

// ─── Custom Dropdown ─────────────────────────────────────────────────────────
.dropdown {
  position: relative;

  &__trigger {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: $bg-subtle;
    border: 1px solid $accent-soft;
    padding: 10px 12px;
    border-radius: $r-md;
    box-shadow: $shadow-sm;
    cursor: pointer;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;

    &:hover {
      border-color: rgba($accent, 0.4);
    }

    &--active {
      border-color: $accent;
      box-shadow: 0 0 0 3px rgba($accent, 0.1);
    }

    &--selected .dropdown__value {
      color: $text;
    }
  }

  &__value {
    color: $muted;
    font-size: var(--fs-body-m);
  }

  &__arrow {
    display: flex;
    align-items: center;
    color: $muted;
    transition: transform 0.2s ease;

    &--open {
      transform: rotate(180deg);
    }
  }

  &__menu {
    position: absolute;
    top: calc(100% + 6px);
    left: 0;
    right: 0;
    background: $card;
    border: 1px solid $accent-soft;
    border-radius: $r-md;
    box-shadow: $shadow-lg;
    z-index: 50;
    padding: 6px;
    max-height: 240px;
    overflow-y: auto;

    &::-webkit-scrollbar {
      width: 4px;
    }

    &::-webkit-scrollbar-thumb {
      background: $muted-light;
      border-radius: 4px;
    }
  }

  &__option {
    padding: 10px 12px;
    border-radius: $r-sm;
    font-size: var(--fs-body-m);
    color: $text;
    cursor: pointer;
    transition: background 0.15s ease, color 0.15s ease;

    &:hover {
      background: $accent-soft;
      color: $accent;
    }

    &--active {
      background: $accent-soft;
      color: $accent;
      font-weight: var(--fw-medium);
    }
  }
}

// ─── Dropdown Transition ─────────────────────────────────────────────────────
.dropdown-fade-enter-active,
.dropdown-fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.dropdown-fade-enter-from,
.dropdown-fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
