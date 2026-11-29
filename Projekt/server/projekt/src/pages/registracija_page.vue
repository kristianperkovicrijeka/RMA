<template>
  <q-page padding class="flex flex-center">
    <div style="width: 100%; max-width: 400px" class="text-center">
      <h5 class="text-weight-bold q-mt-md q-mb-lg">{{ $t('auth.registracija') }}</h5>

      <q-form class="q-gutter-md text-left" @submit="registriraj">
        <q-input
          v-model="forma.ime"
          :label="$t('auth.ime')"
          outlined
          autofocus
          :rules="[(v) => !!v || $t('auth.greske.obavezno')]"
        />

        <q-input
          v-model="forma.email"
          :label="$t('auth.email')"
          type="email"
          outlined
          :rules="[
            (v) => !!v || $t('auth.greske.obavezno'),
            (v) => /^\S+@\S+\.\S+$/.test(v) || $t('auth.greske.email'),
          ]"
        />

        <q-input
          v-model="forma.password"
          :label="$t('auth.lozinka')"
          outlined
          :type="prikaziLozinku ? 'text' : 'password'"
          :rules="[(v) => (v && v.length >= 6) || $t('auth.greske.kratkaLozinka')]"
        >
          <template #append>
            <q-icon
              :name="prikaziLozinku ? 'visibility_off' : 'visibility'"
              class="cursor-pointer"
              @click="prikaziLozinku = !prikaziLozinku"
            />
          </template>
        </q-input>

        <q-input
          v-model="forma.ponovljena"
          :label="$t('auth.ponoviLozinku')"
          outlined
          :type="prikaziLozinku ? 'text' : 'password'"
          :rules="[(v) => v === forma.password || $t('auth.greske.lozinkeRazlicite')]"
        />

        <div class="row flex flex-center">
          <q-btn
            type="submit"
            color="primary"
            unelevated
            size="lg"
            no-caps
            class="full-width"
            :loading="ucitavanje"
            :label="$t('auth.registrirajSe')"
          />
        </div>
      </q-form>

      <p class="text-grey-8 q-mt-md">
        {{ $t('auth.imateRacun') }}
        <router-link to="/prijava" class="text-primary text-weight-medium">
          {{ $t('auth.prijaviSe') }}
        </router-link>
      </p>
    </div>
  </q-page>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
import { registracija, porukaGreske } from '@/services/auth'

const $q = useQuasar()
const router = useRouter()
const { t } = useI18n()

const forma = reactive({
  ime: '',
  email: '',
  password: '',
  ponovljena: '',
})
const prikaziLozinku = ref(false)
const ucitavanje = ref(false)

async function registriraj() {
  ucitavanje.value = true
  try {
    await registracija(forma.ime, forma.email, forma.password)
    $q.notify({
      type: 'positive',
      message: t('auth.registracijaUspjesna', { ime: forma.ime }),
    })
    router.push('/')
  } catch (err) {
    $q.notify({ type: 'negative', message: porukaGreske(err, t) })
  } finally {
    ucitavanje.value = false
  }
}
</script>