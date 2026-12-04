<script setup>
const europeanCountry = [
    "Tous les pays",
    "France",
    "Espagne",
    "Royaume-uni",
    "Italie",
    "Allemagne"
]
</script>

<template>
    <section class="hero-section">
        <h1>Gisements & musées</h1>
        <select name="countries" class="select-menu">
            <option value="">-- Pays européens --</option>
            <option v-for="country in europeanCountry" :key="country.id">{{ country }}</option>
        </select>
    </section>
</template>

<style lang="scss" scoped>
@use 'sass:color';

.hero-section {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    align-items: center;
    padding: 2.75rem 0;

    @media screen and (min-width: 768px) {
        padding: 3rem 0;
    }

    h1 {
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
            font-size: 1rem;
            color: $provence-dark;
            text-align: center;
        }
    }
}
</style>