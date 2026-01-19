
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://uoybiawvguhndgfdezcs.supabase.co';
const supabaseAnonKey = 'sb_publishable_ENYCr0UUgCZLSaiU2j9UUQ_DjFJ6euK';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
