<script setup>
import ButtonPill from '@/components/ButtonPill.vue';
import { fetchOneDinosaur } from '@/services/pbdbServices';
import { fetchOneDinosaurPicture } from '@/services/wikipediaService';
import { ref, watch } from 'vue';

const props = defineProps({
    id: {
        type: [String, Number],
        required: true
    }
});

const dinosaur = ref(null);
const loading = ref(true);
const error = ref(null);

const dinoPicture = ref(null);
const loadingPicture = ref(false);
const errorPicture = ref(null);

async function loadDinosaur(id) {
    loading.value = true;
    error.value = null;
    dinosaur.value = null;
    dinoPicture.value = null;
    errorPicture.value = null;

    try {
        dinosaur.value = await fetchOneDinosaur(id);
    } catch (err) {
        error.value = 'Impossible de charger le dinosaure';
        console.error(err.message);
        loading.value = false;
        return;
    } finally {
        loading.value = false;
    }

    const dinoName = dinosaur.value?.name;
    if (!dinoName) return;

    loadingPicture.value = true;
    try {
        const picture = await fetchOneDinosaurPicture(dinoName);
        dinoPicture.value = picture?.imageSrc ? picture : null;
    } catch (err) {
        errorPicture.value = 'Image impossible à charger';
        console.error(err.message);
    } finally {
        loadingPicture.value = false;
    }
}

watch(
    () => props.id,
    (newId) => {
        loadDinosaur(newId);
    },
    { immediate: true }
);
</script>

<template>
    <section v-if="loading" class="loading">Chargement de la page...</section>
    <section v-else-if="error" class="error">{{ error }}</section>

    <section v-else-if="dinosaur" class="dino-details">
        <nav aria-label="Fil d'Ariane" class="breadcrumb">
            <ol>
                <li>
                    <RouterLink to="/">Catalogue</RouterLink>
                </li>
                <li aria-current="page">
                    {{ dinosaur.name }}
                </li>
            </ol>
        </nav>

        <section class="hero-section">
            <article class="hero-left">
                <h1>{{ dinosaur.name }}</h1>
                <div class="hero-left-strati-diet">
                    <ButtonPill :title="dinosaur.period" variant="fossil" />
                    <p>{{ dinosaur.diet }}</p>
                </div>
                <p v-if="dinosaur.lifeHabit">
                    <strong>Habitude de vie : </strong>{{ dinosaur.lifeHabit }}
                </p>
            </article>

            <article class="hero-right">
                <p v-if="loadingPicture" class="picture-status">Chargement de l'illustration...</p>
                <img v-else-if="dinoPicture?.imageSrc" :src="dinoPicture.imageSrc"
                    :alt="`Fossile ou illustration de ${dinosaur.name}`" />
                <img v-else src="@/assets/images/allosaurus_fossil.jpg" alt="Illustration de dinosaure" />
                <p v-if="errorPicture" class="picture-status is-muted">{{ errorPicture }}</p>
            </article>
        </section>

        <section class="body">
            <article class="main-content">
                <h2>ÉCOLOGIE</h2>

                <div class="ecology-detail" v-if="dinosaur.taxonEnv">
                    <strong>Environnement général :</strong>
                    <p>{{ dinosaur.taxonEnv }}</p>
                </div>

                <div class="ecology-detail" v-if="dinosaur.motility">
                    <strong>Motilité :</strong>
                    <p>{{ dinosaur.motility }}</p>
                </div>

                <div class="ecology-detail" v-if="dinosaur.reproduction">
                    <strong>Mode de reproduction :</strong>
                    <p>{{ dinosaur.reproduction }}</p>
                </div>
            </article>

            <aside class="taxonomy-sidebar">
                <h2>TAXONOMIE</h2>
                <ol class="taxonomy">
                    <li>{{ dinosaur.phylum || 'phylum' }}</li>
                    <li class="arrow" aria-hidden="true"></li>
                    <li>{{ dinosaur.class || 'class' }}</li>
                    <li class="arrow" aria-hidden="true"></li>
                    <li>{{ dinosaur.order || 'order' }}</li>
                    <li class="arrow" aria-hidden="true"></li>
                    <li>{{ dinosaur.family || 'family' }}</li>
                    <li class="arrow" aria-hidden="true"></li>
                    <li>{{ dinosaur.genus || 'genus' }}</li>
                </ol>
            </aside>
        </section>
    </section>
</template>

<style lang="scss" scoped>
.breadcrumb {
    margin-bottom: 0.5rem;
    font-size: 0.9rem;

    @media screen and (min-width: 768px) {
        grid-column: 1 / -1;
        margin-bottom: 0;
    }

    ol {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        list-style: none;
        padding: 0;
        margin: 0;
    }

    li+li::before {
        content: '/';
        margin-right: 0.5rem;
        color: $provence-dark;
    }

    a {
        text-decoration: none;
        color: $provence-clay;

        &:hover {
            text-decoration: underline;
        }
    }

    [aria-current='page'] {
        font-weight: 600;
    }
}

.dino-details {
    display: flex;
    flex-direction: column;
    gap: 2rem;
    padding: 1rem;
    max-width: 1200px;
    margin: 0 auto;
    box-sizing: border-box;

    @media screen and (min-width: 768px) {
        display: grid;
        grid-template-columns: 2fr 1fr;
        gap: 2rem;
        grid-template-areas:
            'hero-section hero-section'
            'main sidebar';
    }

    .hero-section {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;

        @media screen and (min-width: 768px) {
            display: grid;
            grid-area: hero-section;
            grid-template-columns: 2fr 1fr;
            align-items: center;
            gap: 2rem;
        }

        .hero-left {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
            align-items: center;

            @media screen and (min-width: 768px) {
                align-items: flex-start;
            }

            h1 {
                color: $provence-clay;
                font-size: clamp(1.8rem, 5vw, 2.5rem);
                font-weight: bold;
                text-align: center;
                line-height: 1.2;

                @media screen and (min-width: 768px) {
                    text-align: left;
                }
            }

            .hero-left-strati-diet {
                display: flex;
                gap: 0.5rem;
                align-items: center;
                justify-content: center;
                flex-wrap: wrap;

                @media screen and (min-width: 768px) {
                    justify-content: flex-start;
                }
            }

            p {
                font-size: 0.9rem;
                text-align: center;

                @media screen and (min-width: 768px) {
                    text-align: left;
                }
            }
        }

        .hero-right {
            width: 100%;

            img {
                display: block;
                width: 100%;
                max-height: 350px;
                object-fit: cover;
                border-radius: 12px;
            }

            .picture-status {
                font-size: 0.85rem;
                text-align: center;
            }
        }
    }

    .body {
        display: flex;
        flex-direction: column;
        gap: 2rem;

        @media screen and (min-width: 768px) {
            display: contents;
        }

        h2 {
            color: $provence-clay;
            font-size: 0.9rem;
            letter-spacing: 1px;
            text-align: center;
            margin-bottom: 1rem;
            text-transform: uppercase;
        }

        .main-content {
            display: flex;
            flex-direction: column;
            gap: 1rem;

            @media screen and (min-width: 768px) {
                grid-area: main;
            }

            h2 {
                @media screen and (min-width: 768px) {
                    text-align: left;
                }
            }

            .ecology-detail {
                background: $provence-card;
                padding: 0.8rem;
                border-radius: 8px;
                max-width: fit-content;
                margin: 0 auto;

                @media screen and (min-width: 768px) {
                    margin: 0;
                }

                strong {
                    font-size: 0.85rem;
                    display: block;
                    margin-bottom: 0.2rem;
                }

                p {
                    font-size: 0.9rem;
                    color: $provence-dark;
                    overflow-wrap: break-word;
                }
            }
        }
    }

    .taxonomy-sidebar {
        margin-top: 1rem;

        @media screen and (min-width: 768px) {
            grid-area: sidebar;
            margin-top: 0;
        }

        h2 {
            color: $provence-clay;
            font-size: 0.9rem;
            letter-spacing: 1px;
            text-align: center;
            margin-bottom: 1rem;
            text-transform: uppercase;

            @media screen and (min-width: 768px) {
                text-align: left;
            }
        }
    }

    .taxonomy {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.4rem;
        list-style: none;
        padding: 0;
        margin: 0;

        li:not(.arrow) {
            text-transform: capitalize;
            font-weight: bold;
            font-size: 0.95rem;
        }

        .arrow {
            border: solid $provence-dark;
            border-width: 0 2px 2px 0;
            display: inline-block;
            padding: 4px;
            transform: rotate(45deg);
            margin: 0.2rem 0;
        }
    }
}
</style>
