import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if(!supabaseAnonKey){
  console.error("anon not found");
  
}
if(!supabaseUrl){
  console.error("url not found");
  
}

// Export a dummy client if variables are missing to prevent crashing, 
// though actual Supabase calls will still fail gracefully in the console.
export const supabase = (supabaseUrl && supabaseAnonKey) 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;
