import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://frqyutdluudxnosexdyg.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZycXl1dGRsdXVkeG5vc2V4ZHlnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIzMDA5MzgsImV4cCI6MjA5Nzg3NjkzOH0.XVSu_oKazP9F_o-hH-0RRBMJF5BRUJpGPFvrNAY0XG4';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
