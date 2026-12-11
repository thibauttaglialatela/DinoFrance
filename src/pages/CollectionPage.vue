<script setup>
import { ref, computed } from 'vue';
import CollectionCard from '@/components/CollectionCard.vue';
import { mockCollections } from '@/data/mockCollections';

const selectedCountry = ref('')

const europeanCountry = [
    "Tous les pays",
    "France",
    "Espagne",
    "Royaume-uni",
    "Italie",
    "Allemagne"
]

const filteredCollection = computed(() => {
    if (!selectedCountry.value || selectedCountry.value === 'Tous les pays') {
        return mockCollections
    }

    return mockCollections.filter(collection => collection.country === selectedCountry.value)
})

</script>

<template>
    <section class="hero-section">
        <h1>Gisements & musées</h1>
        <select name="countries" class="select-menu" v-model="selectedCountry">
            <option value="">-- Pays européens --</option>
            <option v-for="country in europeanCountry" :key="country" :value="country">{{ country }}</option>
        </select>
    </section>
    <section class="main-section">
        <template v-if="filteredCollection.length > 0">
            <CollectionCard v-for="collection in filteredCollection" :key="collection.id" :collection="collection" />
        </template>

        <div v-else class="empty-state">
            <p>Aucun gisement ou musée trouvé pour ce pays.</p>
            <button type="button" class="reset-button" @click="selectedCountry = ''">Afficher tous les gisement</button>
        </div>
    </section>
</template>

<style lang="scss" scoped>
@use 'sass:color';

.hero-section {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    align-items: center;
    padding: 2.75rem 1rem;

    @media screen and (min-width: 768px) {
        padding: 3rem 2rem;
    }

    h1 {
        margin: 0;
        text-align: center;
        color: $provence-clay;
        font-size: 2rem;
    }

    .select-menu {
        height: 2.75rem;
        width: fit-content;
        padding: 0 1rem;
        border: $provence-ochre solid 1px;
        border-radius: 0.5rem;
        background-color: $provence-white;
        color: $provence-dark;
        font-size: 1rem;
        cursor: pointer;
        transition: border-color 0.2s ease, background-color 0.2s ease;

        &:hover {
            border-color: $provence-clay;
        }

        &:focus-visible {
            outline: none;
            background-color: $provence-clay;
            color: $provence-white;
            box-shadow: 0 0 0 3px rgba($provence-clay, 0.15);
        }

        option {
            text-align: center;
            font-size: 1rem;
            color: $provence-dark;
            background-color: $provence-white;
        }
    }
}

.main-section {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
    margin: 2.125rem 0 2.5rem 0;

    @media screen and (min-width: 768px) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 2rem;
        margin: 2.5rem 2rem;
    }

    @media screen and (min-width: 1024px) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
}

.empty-state {
    grid-column: 1 / -1;
    text-align: center;
    padding: 2.5rem 1rem;
    color: $provence-dark;

    .reset-button {
        margin-top: 1rem;
        padding: 0.625rem 1rem;
        border: none;
        border-radius: 0.5rem;
        background-color: $provence-clay;
        color: $provence-white;
        font-weight: 600;
        cursor: pointer;
    }
}
</style>