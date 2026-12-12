<script setup>
import ButtonPill from './ButtonPill.vue';

defineProps({
  collection: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <article class="collection-card">
    <div class="image-card">
      <img src="@/assets/images/dinosaur-footprint.jpg" alt="Empreinte de pas de dinosaure">
    </div>

    <div class="card-body">
      <h3>{{ collection.name }}</h3>

      <p class="label">Interval stratigraphique</p>
      <div class="stratigraphy-container">
        <ButtonPill v-if="collection.earlyInterval" :title="collection.earlyInterval" variant="fossil" />
        <ButtonPill v-if="collection.lateInterval && collection.lateInterval !== collection.earlyInterval"
          :title="collection.lateInterval" variant="fossil" />
        <span v-if="!collection.earlyInterval && !collection.lateInterval" class="is-muted">
          Âge non précisé
        </span>
      </div>

      <p class="label">Localisation</p>
      <div class="localisation-container">
        <span>{{ collection.city }}</span>
        <span>{{ collection.county }}</span>
        <span>{{ collection.country }}</span>
      </div>

      <RouterLink to="#" class="link-collection">Découvrir</RouterLink>
    </div>
  </article>
</template>

<style lang="scss" scoped>
@use "sass:color";

.collection-card {
  display: flex;
  flex-direction: column;
  background-color: $provence-white;
  border: 1px solid $provence-fossil;
  border-radius: 1rem;
  overflow: hidden;
  width: 100%;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  @media screen and (min-width: 768px) {
    &:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 20px rgba($provence-dark, 0.08);
    }
  }

  .image-card {
    width: 100%;
    height: 11.25rem;
    overflow: hidden;

    @media screen and (min-width: 768px) {
      height: 13.5rem;
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
  }

  .card-body {
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: 0.6rem;
    padding: 1rem;
    width: 100%;

    @media screen and (min-width: 768px) {
      padding: 1.25rem;
      gap: 0.85rem;
    }
  }

  h3 {
    font-size: 1rem;
    font-weight: bold;
    text-align: center;
    color: $provence-clay;
    margin: 0;
  }

  .label {
    color: $provence-dark;
    text-align: center;
    font-size: 1rem;
    margin: 0;
  }
}

.stratigraphy-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem 1.25rem;
}

.localisation-container {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.35rem 1rem;
    font-size: 0.875rem;
    color: #2b221e;
    flex-direction: column;
    align-content: center;
    align-items: center;
}

.link-collection {
  display: inline-block;
  text-decoration: none;
  background-color: $provence-clay;
  color: $provence-white;
  padding: 0.75rem 0.625rem;
  border-radius: 0.5rem;
  width: 100%;
  text-align: center;
  font-weight: 600;
  font-size: 0.9rem;
  margin-top: auto;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: color.adjust($provence-clay, $lightness: -5%);
  }
}
</style>