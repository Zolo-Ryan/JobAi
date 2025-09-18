import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          full_name: string
          email: string
          phone: string | null
          location: string | null
          resume_url: string | null
          skills: string[]
          experience_years: number
          preferred_roles: string[]
          preferred_locations: string[]
          salary_min: number
          salary_max: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          full_name?: string
          email?: string
          phone?: string | null
          location?: string | null
          resume_url?: string | null
          skills?: string[]
          experience_years?: number
          preferred_roles?: string[]
          preferred_locations?: string[]
          salary_min?: number
          salary_max?: number
        }
        Update: {
          full_name?: string
          email?: string
          phone?: string | null
          location?: string | null
          resume_url?: string | null
          skills?: string[]
          experience_years?: number
          preferred_roles?: string[]
          preferred_locations?: string[]
          salary_min?: number
          salary_max?: number
          updated_at?: string
        }
      }
      jobs: {
        Row: {
          id: string
          title: string
          company: string
          location: string
          description: string
          requirements: string | null
          salary_min: number
          salary_max: number
          job_type: string
          source_url: string
          source_platform: string
          posted_date: string
          scraped_at: string
          is_active: boolean
        }
      }
      job_matches: {
        Row: {
          id: string
          profile_id: string
          job_id: string
          fit_score: number
          match_reasons: string[]
          missing_skills: string[]
          ai_analysis: string
          created_at: string
        }
        Insert: {
          profile_id: string
          job_id: string
          fit_score: number
          match_reasons?: string[]
          missing_skills?: string[]
          ai_analysis?: string
        }
      }
      applications: {
        Row: {
          id: string
          profile_id: string
          job_id: string
          status: 'pending' | 'applied' | 'rejected' | 'interview' | 'offer'
          applied_at: string
          cover_letter: string | null
          notes: string | null
        }
        Insert: {
          profile_id: string
          job_id: string
          status?: 'pending' | 'applied' | 'rejected' | 'interview' | 'offer'
          cover_letter?: string | null
          notes?: string | null
        }
        Update: {
          status?: 'pending' | 'applied' | 'rejected' | 'interview' | 'offer'
          cover_letter?: string | null
          notes?: string | null
        }
      }
    }
  }
}