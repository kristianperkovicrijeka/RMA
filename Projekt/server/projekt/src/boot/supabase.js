import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://ewuqikrrdayougpetoes.supabase.co'
const SUPABASE_ANON_KEY = 'sb_publishable_cbRmUMh0Q0hwe0vzlRPk1g_WXHxrkQY'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)