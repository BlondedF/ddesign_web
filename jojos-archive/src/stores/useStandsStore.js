
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { standsLista } from '@/data/standsLista'

export const useStandsStore = defineStore(
  'stands',
  () => {

    const stands = ref(standsLista)

    const quantidade = () => stands.value.length

    return {
      stands,
      quantidade
    }
  }
)
