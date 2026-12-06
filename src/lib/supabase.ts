import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || 'https://snwqhhcunmwepuwswcmx.supabase.co';
const SUPABASE_PUBLISHABLE_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_VnfvPmp-6QKurLAeAZemGA_Mt8lTZAC';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

export interface GooglyLabsInquiryRow {
  full_name: string;
  email: string;
  phone: string;
  business_name: string;
  required_service: string;
  estimated_budget: string;
  reference_project: string;
  project_details: string;
}
