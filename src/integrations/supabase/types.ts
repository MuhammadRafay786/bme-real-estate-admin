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
      customer_requests: {
        Row: {
          available_properties: string[] | null
          budget: number | null
          created_at: string
          details: string | null
          family_members: number | null
          id: string
          mobile: string
          name: string
          preferred_location: string | null
          rooms: number
          source: string
          status: string
          type: string
          updated_at: string
        }
        Insert: {
          available_properties?: string[] | null
          budget?: number | null
          created_at?: string
          details?: string | null
          family_members?: number | null
          id?: string
          mobile: string
          name: string
          preferred_location?: string | null
          rooms?: number
          source: string
          status?: string
          type: string
          updated_at?: string
        }
        Update: {
          available_properties?: string[] | null
          budget?: number | null
          created_at?: string
          details?: string | null
          family_members?: number | null
          id?: string
          mobile?: string
          name?: string
          preferred_location?: string | null
          rooms?: number
          source?: string
          status?: string
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          full_name: string | null
          id: string
          mobile: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          full_name?: string | null
          id: string
          mobile?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          full_name?: string | null
          id?: string
          mobile?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      properties: {
        Row: {
          area: string | null
          created_at: string
          details: string | null
          id: string
          images: string[] | null
          is_available: boolean
          location: string | null
          owner_contact: string | null
          owner_name: string | null
          price: number
          rooms: number
          status: string
          title: string
          type: string
          updated_at: string
        }
        Insert: {
          area?: string | null
          created_at?: string
          details?: string | null
          id?: string
          images?: string[] | null
          is_available?: boolean
          location?: string | null
          owner_contact?: string | null
          owner_name?: string | null
          price?: number
          rooms?: number
          status?: string
          title: string
          type: string
          updated_at?: string
        }
        Update: {
          area?: string | null
          created_at?: string
          details?: string | null
          id?: string
          images?: string[] | null
          is_available?: boolean
          location?: string | null
          owner_contact?: string | null
          owner_name?: string | null
          price?: number
          rooms?: number
          status?: string
          title?: string
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      receipts: {
        Row: {
          address: string | null
          area: string | null
          balance: number
          client_contact: string
          client_name: string
          created_at: string
          details: string | null
          father_name: string | null
          id: string
          is_rental: boolean | null
          monthly_rent: number | null
          nic_number: string | null
          plot_no: string | null
          receipt_number: string
          received_amount: number
          request_id: string | null
          total_amount: number
          user_id: string | null
        }
        Insert: {
          address?: string | null
          area?: string | null
          balance?: number
          client_contact: string
          client_name: string
          created_at?: string
          details?: string | null
          father_name?: string | null
          id?: string
          is_rental?: boolean | null
          monthly_rent?: number | null
          nic_number?: string | null
          plot_no?: string | null
          receipt_number: string
          received_amount?: number
          request_id?: string | null
          total_amount?: number
          user_id?: string | null
        }
        Update: {
          address?: string | null
          area?: string | null
          balance?: number
          client_contact?: string
          client_name?: string
          created_at?: string
          details?: string | null
          father_name?: string | null
          id?: string
          is_rental?: boolean | null
          monthly_rent?: number | null
          nic_number?: string | null
          plot_no?: string | null
          receipt_number?: string
          received_amount?: number
          request_id?: string | null
          total_amount?: number
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "receipts_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "customer_requests"
            referencedColumns: ["id"]
          },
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
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DefaultSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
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
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof Database },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
