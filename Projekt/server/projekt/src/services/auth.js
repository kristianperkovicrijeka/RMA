import { supabase } from '@/boot/supabase'

const GRESKE = {
  invalid_credentials: 'auth.greske.neispravniPodaci',
  user_already_exists: 'auth.greske.zauzeto',
  email_exists: 'auth.greske.zauzeto',
  weak_password: 'auth.greske.kratkaLozinka',
  email_address_invalid: 'auth.greske.email',
  email_not_confirmed: 'auth.greske.emailNijePotvrden',
}

export function porukaGreske(err, t) {
  if (err.name === 'AuthRetryableFetchError') return t('auth.greske.mreza')
  return t(GRESKE[err.code] || 'auth.greske.nepoznata')
}

export async function registracija(ime, email, lozinka) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password: lozinka,
    options: { data: { ime } },
  })
  if (error) throw error
  return data.user
}

export async function prijava(email, lozinka) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password: lozinka,
  })
  if (error) throw error
  return data.user
}

export async function odjava() {
  await supabase.auth.signOut()
}

export async function trenutniKorisnik() {
  const {
    data: { user },
  } = await supabase.auth.getUser()
  return user
}