import { defineStore } from 'pinia'
import { ref } from 'vue'
import { personagensLista } from '@/data/personagensLista'

export const usePersonagensStore = defineStore(
    'personagens',
    () => {
        
        const personagens = ref(personagensLista)
        
        const quantidade = () => personagens.value.length

        return {
            personagens,
            quantidade
        }
    }
)