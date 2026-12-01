import { createClient } from '@supabase/supabase-js';

// Supabase Dashboard -> Project Settings -> API alanından alınacak değerler
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);