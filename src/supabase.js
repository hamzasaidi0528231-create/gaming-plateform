
import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://vjxrzfysbgykmnbyonaw.supabase.co'
const supabaseKey = process.env.sb_secret_1qAbrYkGMrLgezZgGD8wmw_ZfgPaQ2R
const supabase = createClient(supabaseUrl, supabaseKey)