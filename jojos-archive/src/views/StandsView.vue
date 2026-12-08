<script>
import { useStandsStore } from '@/stores/useStandsStore'

export default {
    name: 'StandsView',

    setup () {
        const standsStore = useStandsStore()

        return{
            stands: standsStore.stands
        }
    }
}
</script>

<template>
    <article>
        <h2>Stands e Habilidades</h2>

        <div v-for="stand in stands" :key="stand.id">
            <h3>{{ stand.nome }}</h3>
            <p>Usuario: {{ stand.usuario }}</p>
            <p>Parte: {{ stand.parte }}</p>
        </div>
       
    </article>
</template>