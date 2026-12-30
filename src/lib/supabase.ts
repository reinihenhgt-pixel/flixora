import { createClient } from '@supabase/supabase-js';

const supabaseUrl = ['https://', 'fcisghqearitmhktolvd', '.supabase.co'].join('');
const supabaseAnonKey = 'sb_publishable_UVNnr1sGsB-AqEP6oAiBmQ_xOGZiqH_';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);


