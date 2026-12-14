export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      account_activations: {
        Row: {
          expires_at: string
          token: string
          used_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          expires_at?: string
          token?: string
          used_at?: string | null
          user_id: string
        }
        Update: {
          expires_at?: string
          token?: string
          used_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      attendance: {
        Row: {
          created_at: string
          id: string
          kid_id: string
          recorded_by: string | null
          service_date: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kid_id: string
          recorded_by?: string | null
          service_date: string
          status: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          kid_id?: string
          recorded_by?: string | null
          service_date?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_kid_id_fkey"
            columns: ["kid_id"]
            isOneToOne: false
            referencedRelation: "kids"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          created_at: string
          day: string | null
          description: string | null
          id: string
          is_featured: boolean
          location: string | null
          month: string | null
          pastel: string | null
          sort: number
          tag: string | null
          time_label: string | null
          title: string
          when_label: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day?: string | null
          description?: string | null
          id?: string
          is_featured?: boolean
          location?: string | null
          month?: string | null
          pastel?: string | null
          sort?: number
          tag?: string | null
          time_label?: string | null
          title: string
          when_label?: string | null
        }
        Update: {
          created_at?: string
          day?: string | null
          description?: string | null
          id?: string
          is_featured?: boolean
          location?: string | null
          month?: string | null
          pastel?: string | null
          sort?: number
          tag?: string | null
          time_label?: string | null
          title?: string
          when_label?: string | null
        }
        Relationships: []
      }
      kids: {
        Row: {
          age: number | null
          avatar_url: string | null
          birth_date: string | null
          class: string
          created_at: string
          id: string
          in_attendance: boolean
          name: string
          nickname: string | null
          notes: string | null
          parent_id: string | null
          sort: number
        }
        ComputedFields: never
        Insert: {
          age?: number | null
          avatar_url?: string | null
          birth_date?: string | null
          class: string
          created_at?: string
          id?: string
          in_attendance?: boolean
          name: string
          nickname?: string | null
          notes?: string | null
          parent_id?: string | null
          sort?: number
        }
        Update: {
          age?: number | null
          avatar_url?: string | null
          birth_date?: string | null
          class?: string
          created_at?: string
          id?: string
          in_attendance?: boolean
          name?: string
          nickname?: string | null
          notes?: string | null
          parent_id?: string | null
          sort?: number
        }
        Relationships: [
          {
            foreignKeyName: "kids_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "parents"
            referencedColumns: ["id"]
          },
        ]
      }
      lessons: {
        Row: {
          attachment_name: string | null
          attachment_size: string | null
          created_at: string
          date_label: string | null
          day: string | null
          id: string
          is_featured: boolean
          memory_ref: string | null
          memory_verse: string | null
          month: string | null
          pastel: string | null
          reference: string
          slug: string
          sort: number
          summary: string[]
          tag: string | null
          theme: string | null
          title: string
          verse: string | null
        }
        ComputedFields: never
        Insert: {
          attachment_name?: string | null
          attachment_size?: string | null
          created_at?: string
          date_label?: string | null
          day?: string | null
          id?: string
          is_featured?: boolean
          memory_ref?: string | null
          memory_verse?: string | null
          month?: string | null
          pastel?: string | null
          reference: string
          slug: string
          sort?: number
          summary?: string[]
          tag?: string | null
          theme?: string | null
          title: string
          verse?: string | null
        }
        Update: {
          attachment_name?: string | null
          attachment_size?: string | null
          created_at?: string
          date_label?: string | null
          day?: string | null
          id?: string
          is_featured?: boolean
          memory_ref?: string | null
          memory_verse?: string | null
          month?: string | null
          pastel?: string | null
          reference?: string
          slug?: string
          sort?: number
          summary?: string[]
          tag?: string | null
          theme?: string | null
          title?: string
          verse?: string | null
        }
        Relationships: []
      }
      parent_links: {
        Row: {
          kid_id: string
          parent_id: string
        }
        ComputedFields: never
        Insert: {
          kid_id: string
          parent_id: string
        }
        Update: {
          kid_id?: string
          parent_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "parent_links_kid_id_fkey"
            columns: ["kid_id"]
            isOneToOne: false
            referencedRelation: "kids"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parent_links_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "parents"
            referencedColumns: ["id"]
          },
        ]
      }
      parents: {
        Row: {
          avatar_url: string | null
          created_at: string
          id: string
          name: string
          phone: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          id?: string
          name: string
          phone?: string | null
          user_id?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          id?: string
          name?: string
          phone?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      teachers: {
        Row: {
          avatar_url: string | null
          class: string
          created_at: string
          id: string
          name: string
          on_duty: boolean
          phone: string | null
          sort: number
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          class: string
          created_at?: string
          id?: string
          name: string
          on_duty?: boolean
          phone?: string | null
          sort?: number
          user_id?: string | null
        }
        Update: {
          avatar_url?: string | null
          class?: string
          created_at?: string
          id?: string
          name?: string
          on_duty?: boolean
          phone?: string | null
          sort?: number
          user_id?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      can_view_kid: { Args: { kid: string }; Returns: boolean }
      current_parent_id: { Args: Record<PropertyKey, never>; Returns: string }
      is_teacher: { Args: Record<PropertyKey, never>; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
