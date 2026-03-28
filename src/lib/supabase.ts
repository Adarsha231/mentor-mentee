import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  role: 'admin' | 'mentor' | 'mentee';
  mentor_id?: string;
  mentee_id?: string;
  created_at: string;
  updated_at: string;
}

export interface Mentor {
  id: string;
  name: string;
  email: string;
  specialization: string;
  user_id?: string;
  created_at: string;
}

export interface Mentee {
  id: string;
  name: string;
  email: string;
  interests: string;
  user_id?: string;
  created_at: string;
}

export interface Assignment {
  id: string;
  mentor_id: string;
  mentee_id: string;
  status: 'active' | 'inactive' | 'completed';
  assigned_date: string;
  created_at: string;
}

export interface Interaction {
  id: string;
  assignment_id: string;
  interaction_date: string;
  interaction_type: 'meeting' | 'call' | 'email' | 'workshop';
  notes: string;
  created_at: string;
}
