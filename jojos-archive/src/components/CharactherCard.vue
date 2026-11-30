<template>
    <div class="character-card">
        <img src="imagem" alt="nome">

        <h3>{{ nome }}</h3>
        <p>{{ parte }}</p>
        <button @click="$emit('favoritar')">
            Favoritar
        </button>
    </div>
</template>

<script>
export default {
    name: 'CharacterCard',
    props: {
        nome: String,
        parte: String,
        imagem: String
    },
    emits: ['favoritar']
}
</script>