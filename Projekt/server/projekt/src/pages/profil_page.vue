<template>
  <q-page padding class="flex flex-center">
    <q-card flat bordered style="width: 100%; max-width: 400px" class="q-pa-md text-center">
      <q-icon name="account_circle" size="64px" color="primary" />
      <h5 class="text-weight-bold q-my-sm">{{ korisnik?.user_metadata?.ime || 'Korisnik' }}</h5>
      <p class="text-grey-7">{{ korisnik?.email }}</p>
      <q-badge color="positive" label="Prijavljeni korisnik" class="q-mb-md" />
    </q-card>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { trenutniKorisnik } from '@/services/auth'

const korisnik = ref(null)

onMounted(async () => {
  korisnik.value = await trenutniKorisnik()
})
</script>