<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar>
        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Menu"
          @click="toggleLeftDrawer"
        />

        <q-toolbar-title>
          {{ $t('app.naslov') }}
        </q-toolbar-title>

        <q-btn
          v-if="!korisnik"
          flat
          dense
          no-caps
          icon="login"
          :label="$t('auth.prijava')"
          to="/prijava"
        />

        <q-btn v-else flat dense round icon="account_circle">
          <q-menu anchor="bottom right" self="top right">
            <q-list style="min-width: 220px">
              <q-item>
                <q-item-section>
                  <q-item-label class="text-weight-bold">{{ imeKorisnika }}</q-item-label>
                  <q-item-label caption>{{ korisnik.email }}</q-item-label>
                </q-item-section>
              </q-item>
              <q-separator />
              <q-item v-close-popup clickable @click="odjavi">
                <q-item-section avatar><q-icon name="logout" /></q-item-section>
                <q-item-section>{{ $t('auth.odjava') }}</q-item-section>
              </q-item>
            </q-list>
          </q-menu>
        </q-btn>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>
        <q-item-label header>
          Izbornik
        </q-item-label>

        <q-item clickable to="/" exact>
          <q-item-section avatar>
            <q-icon name="home" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Početna</q-item-label>
          </q-item-section>
        </q-item>

        <q-item v-if="!korisnik" clickable to="/prijava">
          <q-item-section avatar>
            <q-icon name="login" />
          </q-item-section>
          <q-item-section>
            <q-item-label>{{ $t('auth.prijava') }}</q-item-label>
          </q-item-section>
        </q-item>

        <q-item v-if="!korisnik" clickable to="/registracija">
          <q-item-section avatar>
            <q-icon name="person_add" />
          </q-item-section>
          <q-item-section>
            <q-item-label>{{ $t('auth.registracija') }}</q-item-label>
          </q-item-section>
        </q-item>

        <q-item v-if="korisnik" clickable to="/profil">
          <q-item-section avatar>
            <q-icon name="person" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Moj profil</q-item-label>
          </q-item-section>
        </q-item>

        <q-separator v-if="korisnik" class="q-my-sm" />

        <q-item v-if="korisnik" clickable @click="odjavi">
          <q-item-section avatar>
            <q-icon name="logout" />
          </q-item-section>
          <q-item-section>
            <q-item-label>{{ $t('auth.odjava') }}</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '@/boot/supabase'
import { odjava } from '@/services/auth'

const router = useRouter()
const leftDrawerOpen = ref(false)
const korisnik = ref(null)

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}

const { data } = supabase.auth.onAuthStateChange((dogadaj, session) => {
  korisnik.value = session?.user ?? null
})

onUnmounted(() => data.subscription.unsubscribe())

const imeKorisnika = computed(() => korisnik.value?.user_metadata?.ime || korisnik.value?.email)

async function odjavi() {
  await odjava()
  router.push('/prijava')
}
</script>