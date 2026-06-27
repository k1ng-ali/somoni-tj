<script setup lang="ts">
import Hero from "@/sections/Hero.vue"
import Services from "@/sections/Services.vue";
import Projects from "@/sections/Projects.vue";
import About from "@/sections/About.vue";
import Contact from "@/sections/Contact.vue";
import Blogs from "@/sections/Blogs.vue";
import Footer from "@/sections/Footer.vue";
import { useReveal } from "@/app/useReveal";

useReveal('.home');
</script>

<template>
  <div class="home">
    <Hero />
    <Services />
    <Projects />
    <About />
    <Contact />
    <Blogs />
    <Footer />
  </div>
</template>

<style scoped lang="scss">

</style>