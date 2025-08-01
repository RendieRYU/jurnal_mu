export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          user_id: string
          email: string
          full_name: string
          role: 'super_admin' | 'admin_kampus' | 'user' | 'reviewer'
          university_id: string | null
          phone_number: string | null
          avatar_url: string | null
          is_verified: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          email: string
          full_name: string
          role?: 'super_admin' | 'admin_kampus' | 'user' | 'reviewer'
          university_id?: string | null
          phone_number?: string | null
          avatar_url?: string | null
          is_verified?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          email?: string
          full_name?: string
          role?: 'super_admin' | 'admin_kampus' | 'user' | 'reviewer'
          university_id?: string | null
          phone_number?: string | null
          avatar_url?: string | null
          is_verified?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
      universities: {
        Row: {
          id: string
          name: string
          short_name: string
          logo_url: string | null
          website_url: string | null
          city: string
          province: string
          address: string | null
          phone: string | null
          email: string | null
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          short_name: string
          logo_url?: string | null
          website_url?: string | null
          city: string
          province: string
          address?: string | null
          phone?: string | null
          email?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          short_name?: string
          logo_url?: string | null
          website_url?: string | null
          city?: string
          province?: string
          address?: string | null
          phone?: string | null
          email?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      subject_areas: {
        Row: {
          id: string
          name: string
          description: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      journals: {
        Row: {
          id: string
          title: string
          university_id: string
          subject_area_id: string
          issn_print: string | null
          issn_online: string | null
          description: string | null
          website_url: string | null
          email: string | null
          frequency_per_year: number
          first_published_year: number
          cover_image_url: string | null
          sinta_rank: number | null
          is_verified: boolean
          is_active: boolean
          editor_in_chief_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          university_id: string
          subject_area_id: string
          issn_print?: string | null
          issn_online?: string | null
          description?: string | null
          website_url?: string | null
          email?: string | null
          frequency_per_year: number
          first_published_year: number
          cover_image_url?: string | null
          sinta_rank?: number | null
          is_verified?: boolean
          is_active?: boolean
          editor_in_chief_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          university_id?: string
          subject_area_id?: string
          issn_print?: string | null
          issn_online?: string | null
          description?: string | null
          website_url?: string | null
          email?: string | null
          frequency_per_year?: number
          first_published_year?: number
          cover_image_url?: string | null
          sinta_rank?: number | null
          is_verified?: boolean
          is_active?: boolean
          editor_in_chief_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "journals_subject_area_id_fkey"
            columns: ["subject_area_id"]
            isOneToOne: false
            referencedRelation: "subject_areas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "journals_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "journals_editor_in_chief_id_fkey"
            columns: ["editor_in_chief_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      assessments: {
        Row: {
          id: string
          journal_id: string
          request_type: 'new_journal' | 'reaccreditation' | 'rank_upgrade'
          status: 'draft' | 'submitted' | 'in_review' | 'completed' | 'rejected'
          submitted_at: string | null
          completed_at: string | null
          score: number | null
          final_rank: number | null
          notes: string | null
          created_by: string
          assigned_reviewer_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          journal_id: string
          request_type: 'new_journal' | 'reaccreditation' | 'rank_upgrade'
          status?: 'draft' | 'submitted' | 'in_review' | 'completed' | 'rejected'
          submitted_at?: string | null
          completed_at?: string | null
          score?: number | null
          final_rank?: number | null
          notes?: string | null
          created_by: string
          assigned_reviewer_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          journal_id?: string
          request_type?: 'new_journal' | 'reaccreditation' | 'rank_upgrade'
          status?: 'draft' | 'submitted' | 'in_review' | 'completed' | 'rejected'
          submitted_at?: string | null
          completed_at?: string | null
          score?: number | null
          final_rank?: number | null
          notes?: string | null
          created_by?: string
          assigned_reviewer_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "assessments_journal_id_fkey"
            columns: ["journal_id"]
            isOneToOne: false
            referencedRelation: "journals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessments_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessments_assigned_reviewer_id_fkey"
            columns: ["assigned_reviewer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      development_submissions: {
        Row: {
          id: string
          journal_id: string
          submission_type: 'website_development' | 'sinta_indexing' | 'scopus_indexing' | 'process_improvement'
          status: 'draft' | 'submitted' | 'in_progress' | 'completed' | 'cancelled'
          budget_estimation: number | null
          timeline_months: number | null
          description: string | null
          requirements: string | null
          submitted_at: string | null
          started_at: string | null
          completed_at: string | null
          assigned_consultant_id: string | null
          progress_percentage: number
          created_by: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          journal_id: string
          submission_type: 'website_development' | 'sinta_indexing' | 'scopus_indexing' | 'process_improvement'
          status?: 'draft' | 'submitted' | 'in_progress' | 'completed' | 'cancelled'
          budget_estimation?: number | null
          timeline_months?: number | null
          description?: string | null
          requirements?: string | null
          submitted_at?: string | null
          started_at?: string | null
          completed_at?: string | null
          assigned_consultant_id?: string | null
          progress_percentage?: number
          created_by: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          journal_id?: string
          submission_type?: 'website_development' | 'sinta_indexing' | 'scopus_indexing' | 'process_improvement'
          status?: 'draft' | 'submitted' | 'in_progress' | 'completed' | 'cancelled'
          budget_estimation?: number | null
          timeline_months?: number | null
          description?: string | null
          requirements?: string | null
          submitted_at?: string | null
          started_at?: string | null
          completed_at?: string | null
          assigned_consultant_id?: string | null
          progress_percentage?: number
          created_by?: string
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "development_submissions_journal_id_fkey"
            columns: ["journal_id"]
            isOneToOne: false
            referencedRelation: "journals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "development_submissions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "development_submissions_assigned_consultant_id_fkey"
            columns: ["assigned_consultant_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      user_role: 'super_admin' | 'admin_kampus' | 'user' | 'reviewer'
      assessment_status: 'draft' | 'submitted' | 'in_review' | 'completed' | 'rejected'
      assessment_type: 'new_journal' | 'reaccreditation' | 'rank_upgrade'
      development_status: 'draft' | 'submitted' | 'in_progress' | 'completed' | 'cancelled'
      development_type: 'website_development' | 'sinta_indexing' | 'scopus_indexing' | 'process_improvement'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
