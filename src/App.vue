<script setup>
import { RouterView } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue';
import CollectionCard from './components/CollectionCard.vue';
</script>

<template>
  <section class="main-page">
    <AppHeader />

    <main class="hero-section">
      <RouterView />
      <CollectionCard />
    </main>

    <AppFooter />

  </section>
</template>

<style lang="scss" scoped>
main {
  display: flex;
  flex-direction: column;
  flex: 1 0 auto;
  background-color: $provence-sand;
  margin-left: 16px;
  margin-right: 16px;

  @media screen and (min-width: 768px) {
    margin-left: 80px;
    margin-right: 80px;
  }
}

.main-page {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
}

.hero-section {
  padding: 5.5rem 1rem 2.12rem 1rem;

  @media screen and (min-width: 768px) {
    padding: 6rem 2rem 3.5rem 2rem; // Un peu plus d'espace sur desktop
  }
}
</style>