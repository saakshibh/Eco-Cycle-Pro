import { createClient } from '@supabase/supabase-js';

// These lines pull the 'Keys' from your .env.local file
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// This creates the actual connection "client"
export const supabase = createClient(supabaseUrl, supabaseAnonKey);