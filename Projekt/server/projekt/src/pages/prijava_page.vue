<template>
  <q-page padding class="flex flex-center">
    <div style="width: 100%; max-width: 400px" class="text-center">
      <h5 class="text-weight-bold q-mt-md q-mb-lg">{{ $t('auth.prijava') }}</h5>

      <q-form class="q-gutter-md text-left" @submit="prijavi">
        <q-input
          v-model="email"
          :label="$t('auth.email')"
          type="email"
          outlined
          autofocus
          :rules="[(v) => !!v || $t('auth.greske.obavezno')]"
        />

        <q-input
          v-model="password"
          :label="$t('auth.lozinka')"
          outlined
          :type="prikaziLozinku ? 'text' : 'password'"
          :rules="[(v) => !!v || $t('auth.greske.obavezno')]"
        >
          <template #append>
            <q-icon
              :name="prikaziLozinku ? 'visibility_off' : 'visibility'"
              class="cursor-pointer"
              @click="prikaziLozinku = !prikaziLozinku"
            />
          </template>
        </q-input>

        <div class="row flex flex-center">
          <q-btn
          type="submit"
          color="primary"
          unelevated
          size="lg"
          no-caps
          class="full-width"
          :loading="ucitavanje"
          :label="$t('auth.prijaviSe')"
          />
        </div>
      </q-form>

      <p class="text-grey-8 q-mt-md">
        {{ $t('auth.nemateRacun') }}
        <router-link to="/registracija" class="text-primary text-weight-medium">
          {{ $t('auth.registrirajSe') }}
        </router-link>
      </p>
    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
import { prijava, porukaGreske } from '@/services/auth'

const $q = useQuasar()
const router = useRouter()
const { t } = useI18n()

const email = ref('')
const password = ref('')
const prikaziLozinku = ref(false)
const ucitavanje = ref(false)

async function prijavi() {
  ucitavanje.value = true
  try {
    const user = await prijava(email.value, password.value)
    $q.notify({
      type: 'positive',
      message: t('auth.dobrodosli', { ime: user.user_metadata?.ime || user.email }),
    })
    router.push('/')
  } catch (err) {
    $q.notify({ type: 'negative', message: porukaGreske(err, t) })
  } finally {
    ucitavanje.value = false
  }
}
</script>