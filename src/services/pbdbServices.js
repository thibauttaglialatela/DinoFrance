const BASE_URL = '/api-pbdb/data1.2'

/**
 * fonction de conversion entre les ages en Ma et l'étage correspondant
 */
function formatGeologicalAge(minAge, maxAge) {
    if (maxAge === undefined || minAge === undefined) return 'Âge non renseigné'

    const max = parseFloat(maxAge)
    const min = parseFloat(minAge)

    let epochLabel = 'Mésozoïque'

    if (min <= 252 && max >= 201) {
        if (max >= 237) {
            epochLabel = 'Trias inférieur'
        } else if (max >= 227) {
            epochLabel = 'Trias moyen'
        } else {
            epochLabel = 'Trias supérieur'
        }
    } else if (min <= 201 && max >= 145) {
        if (max >= 174) {
            epochLabel = 'Lias (Jurassique inférieur)'
        } else if (max >= 163) {
            epochLabel = 'Dogger (Jurassique moyen)'
        } else {
            epochLabel = 'Malm (Jurassique supérieur)'
        }
    } else if (min <= 145 && max >= 66) {
        if (min >= 100) {
            epochLabel = 'Crétacé inférieur'
        } else {
            epochLabel = 'Crétacé supérieur'
        }
    }

    const roundedMin = Math.round(min)
    const roundedMax = Math.round(max)

    return `${epochLabel}`
}

/**
 * Récupère les dinosaures de la PBDB pour la France et les formate pour les cartes.
 * @param {string} period - Optionnel : filtre par période (ex: 'Cretaceous', 'Jurassic')
 */
export async function fetchFrenchDinosaurs(period = 'Cretaceous') {
    let url = `${BASE_URL}/specs/list.json?datainfo&rowcount&base_name=Dinosauria&cc=EUR&pgm=gplates&show=full,mslink,acconly`

    if (period) {
        url += `&interval=${encodeURIComponent(period)}`
    }

    try {
        const response = await fetch(url)

        if (!response.ok) {
            throw new Error(`Erreur HTTP : ${response.status}`)
        }

        const data = await response.json()
        const rawOccurences = data.records || []

        const uniqueDinosMap = new Map()

        for (const item of rawOccurences) {
            const dinoName = item.tna

            if (dinoName && !uniqueDinosMap.has(dinoName)) {
                uniqueDinosMap.set(dinoName, {
                    id: item.oid,
                    name: dinoName,
                    scientificName: `${item.idn || item.tna} (${item.aut || ''})`.trim(),
                    period: formatGeologicalAge(item.eag, item.lag),
                    habitat: item.env,
                    diet: item.jdt || item.jdtb || 'inconnu',
                })
            }
        }

        return Array.from(uniqueDinosMap.values())
    } catch (error) {
        console.error('Échec de la récupération des données PBDB :', error)
        throw error
    }
}

/**
 * Récupére un dinosaure de la PBDB et le formate pour afficher les infos correspondantes
 * ?datainfo&rowcount&base_name=Dinosauria&spec_id=spm:55865&pgm=gplates&show=full
 */
export async function fetchOneDinosaur(dinoId) {
    let url = `${BASE_URL}/specs/list.json?datainfo&rowcount&base_name=Dinosauria&pgm=gplates&show=full`

    if (dinoId) {
        url += `&spec_id=${dinoId}`
    }

    try {
        const response = await fetch(url)

        if (!response.ok) {
            throw new Error(`Erreur HTTP : ${response.status}`)
        }

        const data = await response.json()

        const arrayData = data.records

        let dinoMap = {}

        dinoMap = {
            id: arrayData[0].oid,
            name: arrayData[0].tna,
            scientificName: arrayData[0].idn,
            period: formatGeologicalAge(arrayData[0].eag, arrayData[0].lag),
            diet: arrayData[0].jdt,
            lifeHabit: arrayData[0].jlh || '',
            taxonEnv: arrayData[0].jev || '',
            motility: arrayData[0].jmo || '',
            lifeHabit: arrayData[0].jlh || '',
            reproduction: arrayData[0].jre || '',
            phylum: arrayData[0].phl || '',
            class: arrayData[0].cll,
            order: arrayData[0].odl,
            family: arrayData[0].fml,
            genus: arrayData[0].gnl,
        }

        return dinoMap
    } catch (error) {
        console.error('Echec lors de la récupération des données PBDB : ', error)
        throw error
    }
}

const OCCS_BASE_URL = '/api-pbdb/data1.2/colls/list.json'


function formatAgeRange(earlyAge, lateAge) {
    const hasEarly = earlyAge !== null && earlyAge !== undefined && earlyAge !== ''
    const hasLate = lateAge !== null && lateAge !== undefined && lateAge !== ''

    if (hasEarly && hasLate) {
        return earlyAge === lateAge ? `${earlyAge} Ma` : `${earlyAge} – ${lateAge} Ma`
    }
    if (hasEarly) return `${earlyAge} Ma`
    if (hasLate) return `${lateAge} Ma`
    return ''
}

function convertToRealCountryName(isoCountry) {
    const conversionArray = {
        'DE': 'Allemagne',
        AT: 'Autriche',
        BE: 'Belgique',
        FR: 'France',
        LI: 'Lichenstein',
        LU: 'Luxembourg',
        NL: 'Pays-Bas',
        CH: 'Suisse',
        AD: 'Andore',
        ES: 'Espagne',
        IE: 'Ireland',
        IT: 'Italie',
        PT: 'Portugal',
        UK: 'Royaume-Uni',
        DK: 'Danemark',
        NO: 'Norvége',
        SE: 'Suéde',
        FI: 'Finlande'
    }

    return conversionArray[isoCountry]
}

export async function fetchDinosaurCollection(country = 'DE,AT,BE,FR,LI,LU,NL,CH,AD,ES,IE,IT,PT,UK,DK,NO,SE,FI') {
    const cleanCountry = country ? country.replace(/\s+/g, '') : ''
    let url = `${OCCS_BASE_URL}?datainfo&rowcount&base_name=Dinosauria&taxon_reso=species&pgm=gplates&show=full`

    if (cleanCountry) {
        url += `&cc=${encodeURIComponent(cleanCountry)}`
    }

    try {
        const response = await fetch(url)

        if (!response.ok) {
            throw new Error(`Erreur Http : ${response.status}`)
        }

        const data = await response.json()
        const arrayData = Array.isArray(data.records) ? data.records : []

        const uniqueCollectionMap = new Map()

        for (const item of arrayData) {
            const collectionId = item.cid ?? item.oid
            if (!collectionId) continue

            const ageFallback = formatAgeRange(item.eag, item.lag)
            const candidate = {
                id: collectionId,
                name: item.nam || item.aka || item.ggc || 'Gisement sans nom',
                earlyInterval: item.oei || ageFallback || '',
                lateInterval: item.oli || '',
                country: convertToRealCountryName(item.cc2) || item.cc || '',
                county: item.stp || '',
                city: item.cny || ''
            }

            const existing = uniqueCollectionMap.get(collectionId)
            if (!existing) {
                uniqueCollectionMap.set(collectionId, candidate)
            } else {
                uniqueCollectionMap.set(collectionId, {
                    id: existing.id,
                    name: existing.name !== 'Gisement sans nom' ? existing.name : candidate.name,
                    earlyInterval: existing.earlyInterval || candidate.earlyInterval,
                    lateInterval: existing.lateInterval || candidate.lateInterval,
                    country: existing.country || candidate.country,
                    county: existing.county || candidate.county,
                    city: existing.city || candidate.city
                })
            }
        }

        return Array.from(uniqueCollectionMap.values())
    } catch (error) {
        console.error('Echec lors de la récupération des données PBDB : ', error)
        throw error
    }
}

