<script setup lang="ts">
import Header from "@/features/Header.vue";

</script>

<template>
  <Header/>
  <div class="layout">
    <main class="content">
      <router-view />
    </main>
  </div>
</template>
