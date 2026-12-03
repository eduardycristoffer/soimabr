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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      audit_logs: {
        Row: {
          action: string
          created_at: string
          id: string
          ip_address: string | null
          new_values: Json | null
          old_values: Json | null
          record_id: string | null
          table_name: string | null
          user_agent: string | null
          user_email: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          id?: string
          ip_address?: string | null
          new_values?: Json | null
          old_values?: Json | null
          record_id?: string | null
          table_name?: string | null
          user_agent?: string | null
          user_email?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          ip_address?: string | null
          new_values?: Json | null
          old_values?: Json | null
          record_id?: string | null
          table_name?: string | null
          user_agent?: string | null
          user_email?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      client_access_requests: {
        Row: {
          cnpj_digits: string
          created_at: string
          decided_at: string | null
          decided_by: string | null
          decision_notes: string | null
          id: string
          reason: string | null
          requester_id: string
          status: Database["public"]["Enums"]["access_request_status"]
        }
        ComputedFields: never
        Insert: {
          cnpj_digits: string
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decision_notes?: string | null
          id?: string
          reason?: string | null
          requester_id: string
          status?: Database["public"]["Enums"]["access_request_status"]
        }
        Update: {
          cnpj_digits?: string
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decision_notes?: string | null
          id?: string
          reason?: string | null
          requester_id?: string
          status?: Database["public"]["Enums"]["access_request_status"]
        }
        Relationships: []
      }
      clients: {
        Row: {
          assigned_to: string | null
          cep: string | null
          cidade: string | null
          client_type: Database["public"]["Enums"]["client_type"]
          cnpj: string | null
          cnpj_digits: string | null
          contato_email: string | null
          contato_nome: string | null
          contato_telefone: string | null
          cpf: string | null
          created_at: string
          created_by: string | null
          email: string | null
          endereco: string | null
          estado: string | null
          id: string
          inscricao_estadual: string | null
          is_active: boolean
          nome_fantasia: string | null
          observacoes: string | null
          pais: string
          razao_social: string
          tax_id: string | null
          telefone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          cep?: string | null
          cidade?: string | null
          client_type?: Database["public"]["Enums"]["client_type"]
          cnpj?: string | null
          cnpj_digits?: string | null
          contato_email?: string | null
          contato_nome?: string | null
          contato_telefone?: string | null
          cpf?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          endereco?: string | null
          estado?: string | null
          id?: string
          inscricao_estadual?: string | null
          is_active?: boolean
          nome_fantasia?: string | null
          observacoes?: string | null
          pais?: string
          razao_social: string
          tax_id?: string | null
          telefone?: string | null
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          cep?: string | null
          cidade?: string | null
          client_type?: Database["public"]["Enums"]["client_type"]
          cnpj?: string | null
          cnpj_digits?: string | null
          contato_email?: string | null
          contato_nome?: string | null
          contato_telefone?: string | null
          cpf?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          endereco?: string | null
          estado?: string | null
          id?: string
          inscricao_estadual?: string | null
          is_active?: boolean
          nome_fantasia?: string | null
          observacoes?: string | null
          pais?: string
          razao_social?: string
          tax_id?: string | null
          telefone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      cnpj_lookup_config: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          provider: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          provider?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          provider?: string
          updated_at?: string
        }
        Relationships: []
      }
      cnpj_lookup_logs: {
        Row: {
          cnpj: string
          created_at: string
          duration_ms: number | null
          http_status: number | null
          id: string
          message: string | null
          provider: string
          situacao_cadastral: string | null
          status: string
          user_email: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          cnpj: string
          created_at?: string
          duration_ms?: number | null
          http_status?: number | null
          id?: string
          message?: string | null
          provider?: string
          situacao_cadastral?: string | null
          status: string
          user_email?: string | null
          user_id?: string | null
        }
        Update: {
          cnpj?: string
          created_at?: string
          duration_ms?: number | null
          http_status?: number | null
          id?: string
          message?: string | null
          provider?: string
          situacao_cadastral?: string | null
          status?: string
          user_email?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      company_settings: {
        Row: {
          address: string | null
          cnpj: string | null
          company_name: string
          crea_registration: string | null
          created_at: string
          email: string | null
          id: string
          inscricao_estadual: string | null
          logo_url: string | null
          phone: string | null
          razao_social: string
          representante_cargo: string | null
          representante_cpf: string | null
          representante_nome: string | null
          representante_rg: string | null
          slug: string | null
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          cnpj?: string | null
          company_name?: string
          crea_registration?: string | null
          created_at?: string
          email?: string | null
          id?: string
          inscricao_estadual?: string | null
          logo_url?: string | null
          phone?: string | null
          razao_social?: string
          representante_cargo?: string | null
          representante_cpf?: string | null
          representante_nome?: string | null
          representante_rg?: string | null
          slug?: string | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          address?: string | null
          cnpj?: string | null
          company_name?: string
          crea_registration?: string | null
          created_at?: string
          email?: string | null
          id?: string
          inscricao_estadual?: string | null
          logo_url?: string | null
          phone?: string | null
          razao_social?: string
          representante_cargo?: string | null
          representante_cpf?: string | null
          representante_nome?: string | null
          representante_rg?: string | null
          slug?: string | null
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      contract_clause_snapshots: {
        Row: {
          body: string
          clause_key: string | null
          contract_id: string
          created_at: string
          edited_at: string | null
          edited_by: string | null
          id: string
          is_core: boolean
          order_index: number
          source_clause_id: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          body: string
          clause_key?: string | null
          contract_id: string
          created_at?: string
          edited_at?: string | null
          edited_by?: string | null
          id?: string
          is_core?: boolean
          order_index: number
          source_clause_id?: string | null
          title: string
        }
        Update: {
          body?: string
          clause_key?: string | null
          contract_id?: string
          created_at?: string
          edited_at?: string | null
          edited_by?: string | null
          id?: string
          is_core?: boolean
          order_index?: number
          source_clause_id?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "contract_clause_snapshots_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_clause_snapshots_source_clause_id_fkey"
            columns: ["source_clause_id"]
            isOneToOne: false
            referencedRelation: "contract_clauses"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_clauses: {
        Row: {
          body: string
          clause_key: string | null
          created_at: string
          id: string
          is_core: boolean
          order_index: number
          template_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body: string
          clause_key?: string | null
          created_at?: string
          id?: string
          is_core?: boolean
          order_index: number
          template_id: string
          title: string
          updated_at?: string
        }
        Update: {
          body?: string
          clause_key?: string | null
          created_at?: string
          id?: string
          is_core?: boolean
          order_index?: number
          template_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contract_clauses_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "contract_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_signatories: {
        Row: {
          cargo: string | null
          contract_id: string
          cpf: string | null
          created_at: string
          email: string | null
          id: string
          name: string | null
          order_index: number
          phone: string | null
          rg: string | null
          side: string
        }
        ComputedFields: never
        Insert: {
          cargo?: string | null
          contract_id: string
          cpf?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string | null
          order_index?: number
          phone?: string | null
          rg?: string | null
          side: string
        }
        Update: {
          cargo?: string | null
          contract_id?: string
          cpf?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string | null
          order_index?: number
          phone?: string | null
          rg?: string | null
          side?: string
        }
        Relationships: [
          {
            foreignKeyName: "contract_signatories_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_signature_events: {
        Row: {
          contract_id: string | null
          event_id: string | null
          event_type: string
          id: string
          payload: Json | null
          received_at: string
        }
        ComputedFields: never
        Insert: {
          contract_id?: string | null
          event_id?: string | null
          event_type: string
          id?: string
          payload?: Json | null
          received_at?: string
        }
        Update: {
          contract_id?: string | null
          event_id?: string | null
          event_type?: string
          id?: string
          payload?: Json | null
          received_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contract_signature_events_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_signature_requests: {
        Row: {
          autentique_public_id: string | null
          contract_id: string
          created_at: string
          email: string | null
          id: string
          name: string
          phone: string | null
          rejected_at: string | null
          rejected_reason: string | null
          sign_link: string | null
          signed_at: string | null
          signer_id: string | null
          signer_kind: string
          status: string
          updated_at: string
          viewed_at: string | null
        }
        ComputedFields: never
        Insert: {
          autentique_public_id?: string | null
          contract_id: string
          created_at?: string
          email?: string | null
          id?: string
          name: string
          phone?: string | null
          rejected_at?: string | null
          rejected_reason?: string | null
          sign_link?: string | null
          signed_at?: string | null
          signer_id?: string | null
          signer_kind: string
          status?: string
          updated_at?: string
          viewed_at?: string | null
        }
        Update: {
          autentique_public_id?: string | null
          contract_id?: string
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          phone?: string | null
          rejected_at?: string | null
          rejected_reason?: string | null
          sign_link?: string | null
          signed_at?: string | null
          signer_id?: string | null
          signer_kind?: string
          status?: string
          updated_at?: string
          viewed_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contract_signature_requests_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_templates: {
        Row: {
          company_id: string | null
          contract_type: Database["public"]["Enums"]["quote_type"]
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          name: string
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          company_id?: string | null
          contract_type: Database["public"]["Enums"]["quote_type"]
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          name: string
          updated_at?: string
          version?: number
        }
        Update: {
          company_id?: string | null
          contract_type?: Database["public"]["Enums"]["quote_type"]
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          name?: string
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "contract_templates_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_settings"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_versions: {
        Row: {
          change_summary: string | null
          clauses_data: NonNullable<Json>
          contract_data: NonNullable<Json>
          contract_id: string
          created_at: string
          created_by: string | null
          id: string
          rendered_html: string | null
          signatories_data: Json | null
          version_number: number
          witnesses_data: Json | null
        }
        ComputedFields: never
        Insert: {
          change_summary?: string | null
          clauses_data: NonNullable<Json>
          contract_data: NonNullable<Json>
          contract_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          rendered_html?: string | null
          signatories_data?: Json | null
          version_number: number
          witnesses_data?: Json | null
        }
        Update: {
          change_summary?: string | null
          clauses_data?: NonNullable<Json>
          contract_data?: NonNullable<Json>
          contract_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          rendered_html?: string | null
          signatories_data?: Json | null
          version_number?: number
          witnesses_data?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "contract_versions_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_witnesses: {
        Row: {
          contract_id: string
          cpf: string | null
          created_at: string
          email: string | null
          id: string
          name: string | null
          order_index: number
          phone: string | null
        }
        ComputedFields: never
        Insert: {
          contract_id: string
          cpf?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string | null
          order_index?: number
          phone?: string | null
        }
        Update: {
          contract_id?: string
          cpf?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string | null
          order_index?: number
          phone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contract_witnesses_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      contracts: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          autentique_document_id: string | null
          autentique_sent_at: string | null
          autentique_status: string | null
          buyer_manager_cpf: string | null
          buyer_manager_email: string | null
          buyer_manager_name: string | null
          buyer_manager_phone: string | null
          buyer_rep_cargo: string | null
          buyer_rep_cpf: string | null
          buyer_rep_name: string | null
          buyer_rep_rg: string | null
          cancelled_at: string | null
          company_id: string | null
          contract_number: string
          created_at: string
          created_by: string | null
          current_version: number
          delivery_days: number | null
          extra_services: NonNullable<Json>
          finalized_at: string | null
          generated_at: string | null
          id: string
          payment_schedule: NonNullable<Json>
          pdf_url: string | null
          quote_id: string
          seller_manager_cpf: string | null
          seller_manager_email: string | null
          seller_manager_name: string | null
          seller_manager_phone: string | null
          seller_rep_cargo: string | null
          seller_rep_cpf: string | null
          seller_rep_name: string | null
          seller_rep_rg: string | null
          sent_at: string | null
          signed_at: string | null
          signed_pdf_url: string | null
          status: Database["public"]["Enums"]["contract_status"]
          template_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          autentique_document_id?: string | null
          autentique_sent_at?: string | null
          autentique_status?: string | null
          buyer_manager_cpf?: string | null
          buyer_manager_email?: string | null
          buyer_manager_name?: string | null
          buyer_manager_phone?: string | null
          buyer_rep_cargo?: string | null
          buyer_rep_cpf?: string | null
          buyer_rep_name?: string | null
          buyer_rep_rg?: string | null
          cancelled_at?: string | null
          company_id?: string | null
          contract_number: string
          created_at?: string
          created_by?: string | null
          current_version?: number
          delivery_days?: number | null
          extra_services?: NonNullable<Json>
          finalized_at?: string | null
          generated_at?: string | null
          id?: string
          payment_schedule?: NonNullable<Json>
          pdf_url?: string | null
          quote_id: string
          seller_manager_cpf?: string | null
          seller_manager_email?: string | null
          seller_manager_name?: string | null
          seller_manager_phone?: string | null
          seller_rep_cargo?: string | null
          seller_rep_cpf?: string | null
          seller_rep_name?: string | null
          seller_rep_rg?: string | null
          sent_at?: string | null
          signed_at?: string | null
          signed_pdf_url?: string | null
          status?: Database["public"]["Enums"]["contract_status"]
          template_id: string
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          autentique_document_id?: string | null
          autentique_sent_at?: string | null
          autentique_status?: string | null
          buyer_manager_cpf?: string | null
          buyer_manager_email?: string | null
          buyer_manager_name?: string | null
          buyer_manager_phone?: string | null
          buyer_rep_cargo?: string | null
          buyer_rep_cpf?: string | null
          buyer_rep_name?: string | null
          buyer_rep_rg?: string | null
          cancelled_at?: string | null
          company_id?: string | null
          contract_number?: string
          created_at?: string
          created_by?: string | null
          current_version?: number
          delivery_days?: number | null
          extra_services?: NonNullable<Json>
          finalized_at?: string | null
          generated_at?: string | null
          id?: string
          payment_schedule?: NonNullable<Json>
          pdf_url?: string | null
          quote_id?: string
          seller_manager_cpf?: string | null
          seller_manager_email?: string | null
          seller_manager_name?: string | null
          seller_manager_phone?: string | null
          seller_rep_cargo?: string | null
          seller_rep_cpf?: string | null
          seller_rep_name?: string | null
          seller_rep_rg?: string | null
          sent_at?: string | null
          signed_at?: string | null
          signed_pdf_url?: string | null
          status?: Database["public"]["Enums"]["contract_status"]
          template_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contracts_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_settings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "quotes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "contract_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      default_panel_items: {
        Row: {
          created_at: string | null
          id: string
          item_text: string
          order_index: number
          product_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          item_text: string
          order_index?: number
          product_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          item_text?: string
          order_index?: number
          product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "default_panel_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      discount_approval_requests: {
        Row: {
          created_at: string
          decided_at: string | null
          decided_by: string | null
          decision_notes: string | null
          discount_percent: number
          id: string
          justification: string
          quote_id: string
          requested_at: string
          requested_by: string
          status: Database["public"]["Enums"]["approval_status"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decision_notes?: string | null
          discount_percent: number
          id?: string
          justification: string
          quote_id: string
          requested_at?: string
          requested_by: string
          status?: Database["public"]["Enums"]["approval_status"]
        }
        Update: {
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decision_notes?: string | null
          discount_percent?: number
          id?: string
          justification?: string
          quote_id?: string
          requested_at?: string
          requested_by?: string
          status?: Database["public"]["Enums"]["approval_status"]
        }
        Relationships: [
          {
            foreignKeyName: "discount_approval_requests_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "quotes"
            referencedColumns: ["id"]
          },
        ]
      }
      discount_rules: {
        Row: {
          created_at: string
          description: string | null
          id: string
          max_discount_percent: number
          requires_approval: boolean
          role: Database["public"]["Enums"]["app_role"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          max_discount_percent: number
          requires_approval?: boolean
          role: Database["public"]["Enums"]["app_role"]
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          max_discount_percent?: number
          requires_approval?: boolean
          role?: Database["public"]["Enums"]["app_role"]
        }
        Relationships: []
      }
      email_integration: {
        Row: {
          bcc_email: string | null
          enabled: boolean
          from_email: string | null
          from_name: string | null
          id: boolean
          last_test_at: string | null
          last_test_error: string | null
          last_test_ok: boolean | null
          reply_to: string | null
          require_admin_approval: boolean
          signature_text: string | null
          smtp_host: string | null
          smtp_password_encrypted: string | null
          smtp_port: number
          smtp_security: string
          smtp_username: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          bcc_email?: string | null
          enabled?: boolean
          from_email?: string | null
          from_name?: string | null
          id?: boolean
          last_test_at?: string | null
          last_test_error?: string | null
          last_test_ok?: boolean | null
          reply_to?: string | null
          require_admin_approval?: boolean
          signature_text?: string | null
          smtp_host?: string | null
          smtp_password_encrypted?: string | null
          smtp_port?: number
          smtp_security?: string
          smtp_username?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          bcc_email?: string | null
          enabled?: boolean
          from_email?: string | null
          from_name?: string | null
          id?: boolean
          last_test_at?: string | null
          last_test_error?: string | null
          last_test_ok?: boolean | null
          reply_to?: string | null
          require_admin_approval?: boolean
          signature_text?: string | null
          smtp_host?: string | null
          smtp_password_encrypted?: string | null
          smtp_port?: number
          smtp_security?: string
          smtp_username?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      email_verification_tokens: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          token: string
          used_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string
          id?: string
          token?: string
          used_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          token?: string
          used_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      fleet_costs: {
        Row: {
          amount: number
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          incurred_on: string
          kind: string
          rental_id: string | null
          unit_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          incurred_on: string
          kind: string
          rental_id?: string | null
          unit_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          incurred_on?: string
          kind?: string
          rental_id?: string | null
          unit_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fleet_costs_rental_id_fkey"
            columns: ["rental_id"]
            isOneToOne: false
            referencedRelation: "fleet_rentals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fleet_costs_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "fleet_units"
            referencedColumns: ["id"]
          },
        ]
      }
      fleet_rentals: {
        Row: {
          actual_end_date: string | null
          cancelled_at: string | null
          client_id: string | null
          contract_id: string | null
          created_at: string
          created_by: string | null
          demobilization_value: number
          id: string
          mobilization_value: number
          monthly_value: number
          notes: string | null
          planned_end_date: string
          quote_id: string | null
          site_location: string | null
          site_name: string | null
          start_date: string
          unit_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actual_end_date?: string | null
          cancelled_at?: string | null
          client_id?: string | null
          contract_id?: string | null
          created_at?: string
          created_by?: string | null
          demobilization_value?: number
          id?: string
          mobilization_value?: number
          monthly_value?: number
          notes?: string | null
          planned_end_date: string
          quote_id?: string | null
          site_location?: string | null
          site_name?: string | null
          start_date: string
          unit_id: string
          updated_at?: string
        }
        Update: {
          actual_end_date?: string | null
          cancelled_at?: string | null
          client_id?: string | null
          contract_id?: string | null
          created_at?: string
          created_by?: string | null
          demobilization_value?: number
          id?: string
          mobilization_value?: number
          monthly_value?: number
          notes?: string | null
          planned_end_date?: string
          quote_id?: string | null
          site_location?: string | null
          site_name?: string | null
          start_date?: string
          unit_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fleet_rentals_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fleet_rentals_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fleet_rentals_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "quotes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fleet_rentals_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "fleet_units"
            referencedColumns: ["id"]
          },
        ]
      }
      fleet_units: {
        Row: {
          acquisition_cost: number
          acquisition_date: string | null
          altura_torre_m: number | null
          carga_maxima_kg: number | null
          carga_ponta_kg: number | null
          code: string
          created_at: string
          created_by: string | null
          id: string
          lanca_m: number | null
          location_note: string | null
          model_name: string | null
          notes: string | null
          product_id: string | null
          serial_number: string | null
          status: string
          updated_at: string
          year_manufactured: number | null
        }
        ComputedFields: never
        Insert: {
          acquisition_cost?: number
          acquisition_date?: string | null
          altura_torre_m?: number | null
          carga_maxima_kg?: number | null
          carga_ponta_kg?: number | null
          code: string
          created_at?: string
          created_by?: string | null
          id?: string
          lanca_m?: number | null
          location_note?: string | null
          model_name?: string | null
          notes?: string | null
          product_id?: string | null
          serial_number?: string | null
          status?: string
          updated_at?: string
          year_manufactured?: number | null
        }
        Update: {
          acquisition_cost?: number
          acquisition_date?: string | null
          altura_torre_m?: number | null
          carga_maxima_kg?: number | null
          carga_ponta_kg?: number | null
          code?: string
          created_at?: string
          created_by?: string | null
          id?: string
          lanca_m?: number | null
          location_note?: string | null
          model_name?: string | null
          notes?: string | null
          product_id?: string | null
          serial_number?: string | null
          status?: string
          updated_at?: string
          year_manufactured?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "fleet_units_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      google_sheets_config: {
        Row: {
          apps_script_url: string | null
          created_at: string
          field_mapping: NonNullable<Json>
          id: string
          is_active: boolean
          sheet_name: string | null
          spreadsheet_id: string | null
          trigger_on: string
          trigger_stage_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          apps_script_url?: string | null
          created_at?: string
          field_mapping?: NonNullable<Json>
          id?: string
          is_active?: boolean
          sheet_name?: string | null
          spreadsheet_id?: string | null
          trigger_on?: string
          trigger_stage_id?: string | null
          updated_at?: string
        }
        Update: {
          apps_script_url?: string | null
          created_at?: string
          field_mapping?: NonNullable<Json>
          id?: string
          is_active?: boolean
          sheet_name?: string | null
          spreadsheet_id?: string | null
          trigger_on?: string
          trigger_stage_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "google_sheets_config_trigger_stage_id_fkey"
            columns: ["trigger_stage_id"]
            isOneToOne: false
            referencedRelation: "pipeline_stages"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_histories: {
        Row: {
          action: string
          created_at: string
          from_stage_id: string | null
          id: string
          lead_id: string
          notes: string | null
          to_stage_id: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          from_stage_id?: string | null
          id?: string
          lead_id: string
          notes?: string | null
          to_stage_id?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          from_stage_id?: string | null
          id?: string
          lead_id?: string
          notes?: string | null
          to_stage_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lead_histories_from_stage_id_fkey"
            columns: ["from_stage_id"]
            isOneToOne: false
            referencedRelation: "pipeline_stages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_histories_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_histories_to_stage_id_fkey"
            columns: ["to_stage_id"]
            isOneToOne: false
            referencedRelation: "pipeline_stages"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          client_id: string | null
          company_name: string | null
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          converted_at: string | null
          created_at: string
          estimated_value: number | null
          expected_close_date: string | null
          id: string
          is_converted: boolean
          lead_origin: string
          metadata: Json | null
          notes: string | null
          owner_id: string
          quote_id: string | null
          source: string
          stage_id: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id?: string | null
          company_name?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          converted_at?: string | null
          created_at?: string
          estimated_value?: number | null
          expected_close_date?: string | null
          id?: string
          is_converted?: boolean
          lead_origin?: string
          metadata?: Json | null
          notes?: string | null
          owner_id: string
          quote_id?: string | null
          source?: string
          stage_id?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          client_id?: string | null
          company_name?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          converted_at?: string | null
          created_at?: string
          estimated_value?: number | null
          expected_close_date?: string | null
          id?: string
          is_converted?: boolean
          lead_origin?: string
          metadata?: Json | null
          notes?: string | null
          owner_id?: string
          quote_id?: string | null
          source?: string
          stage_id?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "leads_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "quotes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_stage_id_fkey"
            columns: ["stage_id"]
            isOneToOne: false
            referencedRelation: "pipeline_stages"
            referencedColumns: ["id"]
          },
        ]
      }
      login_otp_codes: {
        Row: {
          code: string
          created_at: string
          expires_at: string
          id: string
          used_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          expires_at?: string
          id?: string
          used_at?: string | null
          user_id: string
        }
        Update: {
          code?: string
          created_at?: string
          expires_at?: string
          id?: string
          used_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      otp_attempts: {
        Row: {
          attempts: number
          created_at: string
          id: string
          last_attempt_at: string | null
          locked_until: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          id?: string
          last_attempt_at?: string | null
          locked_until?: string | null
          user_id: string
        }
        Update: {
          attempts?: number
          created_at?: string
          id?: string
          last_attempt_at?: string | null
          locked_until?: string | null
          user_id?: string
        }
        Relationships: []
      }
      outbound_webhooks: {
        Row: {
          created_at: string
          event_type: string
          headers: NonNullable<Json>
          id: string
          is_active: boolean
          retry_count: number
          target_url: string
          timeout_ms: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_type: string
          headers?: NonNullable<Json>
          id?: string
          is_active?: boolean
          retry_count?: number
          target_url: string
          timeout_ms?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          event_type?: string
          headers?: NonNullable<Json>
          id?: string
          is_active?: boolean
          retry_count?: number
          target_url?: string
          timeout_ms?: number
          updated_at?: string
        }
        Relationships: []
      }
      password_reset_tokens: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          token: string
          used_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string
          id?: string
          token?: string
          used_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          token?: string
          used_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      pipeline_history: {
        Row: {
          from_stage_id: string | null
          id: string
          lead_id: string
          moved_at: string
          moved_by: string
          notes: string | null
          to_stage_id: string | null
        }
        ComputedFields: never
        Insert: {
          from_stage_id?: string | null
          id?: string
          lead_id: string
          moved_at?: string
          moved_by: string
          notes?: string | null
          to_stage_id?: string | null
        }
        Update: {
          from_stage_id?: string | null
          id?: string
          lead_id?: string
          moved_at?: string
          moved_by?: string
          notes?: string | null
          to_stage_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pipeline_history_from_stage_id_fkey"
            columns: ["from_stage_id"]
            isOneToOne: false
            referencedRelation: "pipeline_stages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pipeline_history_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pipeline_history_to_stage_id_fkey"
            columns: ["to_stage_id"]
            isOneToOne: false
            referencedRelation: "pipeline_stages"
            referencedColumns: ["id"]
          },
        ]
      }
      pipeline_stages: {
        Row: {
          color: string
          created_at: string
          id: string
          is_final: boolean
          is_fixed: boolean
          is_lost: boolean
          name: string
          order_index: number
          stage_type: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          id?: string
          is_final?: boolean
          is_fixed?: boolean
          is_lost?: boolean
          name: string
          order_index: number
          stage_type?: string
        }
        Update: {
          color?: string
          created_at?: string
          id?: string
          is_final?: boolean
          is_fixed?: boolean
          is_lost?: boolean
          name?: string
          order_index?: number
          stage_type?: string
        }
        Relationships: []
      }
      products: {
        Row: {
          categoria: Database["public"]["Enums"]["product_category"]
          codigo: string
          created_at: string
          default_altura_torre_m: number | null
          default_altura_trabalho_m: number | null
          default_carga_maxima_kg: number | null
          default_carga_ponta_kg: number | null
          default_lanca_m: number | null
          default_motor_elev_hp: number | null
          default_motor_elev_kw: number | null
          default_motor_elev_vel: string | null
          default_motor_rot_hp: number | null
          default_motor_rot_kw: number | null
          default_motor_rot_vel: string | null
          default_motor_trans_hp: number | null
          default_motor_trans_kw: number | null
          default_motor_trans_vel: string | null
          default_panel_include_motors: boolean | null
          default_panel_potencia_total: number | null
          default_panel_voltage: string | null
          default_potencia_total: number | null
          default_warranty_components_years: number | null
          default_warranty_paint_years: number | null
          default_warranty_struct_years: number | null
          descricao: string | null
          descricao_en: string | null
          descricao_tecnica: string | null
          descricao_tecnica_en: string | null
          id: string
          international_price_brl: number | null
          is_active: boolean
          needs_review: boolean
          nome: string
          nome_en: string | null
          preco: number
          rental_assembly_default: number | null
          rental_mobilization_default: number | null
          rental_monthly_price: number | null
          show_tech_desc_pdf: boolean
          spec_tipo: string | null
          spec_vel_elevacao: string | null
          spec_vel_rotacao: string | null
          spec_vel_translacao: string | null
          unidade: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          categoria: Database["public"]["Enums"]["product_category"]
          codigo: string
          created_at?: string
          default_altura_torre_m?: number | null
          default_altura_trabalho_m?: number | null
          default_carga_maxima_kg?: number | null
          default_carga_ponta_kg?: number | null
          default_lanca_m?: number | null
          default_motor_elev_hp?: number | null
          default_motor_elev_kw?: number | null
          default_motor_elev_vel?: string | null
          default_motor_rot_hp?: number | null
          default_motor_rot_kw?: number | null
          default_motor_rot_vel?: string | null
          default_motor_trans_hp?: number | null
          default_motor_trans_kw?: number | null
          default_motor_trans_vel?: string | null
          default_panel_include_motors?: boolean | null
          default_panel_potencia_total?: number | null
          default_panel_voltage?: string | null
          default_potencia_total?: number | null
          default_warranty_components_years?: number | null
          default_warranty_paint_years?: number | null
          default_warranty_struct_years?: number | null
          descricao?: string | null
          descricao_en?: string | null
          descricao_tecnica?: string | null
          descricao_tecnica_en?: string | null
          id?: string
          international_price_brl?: number | null
          is_active?: boolean
          needs_review?: boolean
          nome: string
          nome_en?: string | null
          preco?: number
          rental_assembly_default?: number | null
          rental_mobilization_default?: number | null
          rental_monthly_price?: number | null
          show_tech_desc_pdf?: boolean
          spec_tipo?: string | null
          spec_vel_elevacao?: string | null
          spec_vel_rotacao?: string | null
          spec_vel_translacao?: string | null
          unidade?: string
          updated_at?: string
        }
        Update: {
          categoria?: Database["public"]["Enums"]["product_category"]
          codigo?: string
          created_at?: string
          default_altura_torre_m?: number | null
          default_altura_trabalho_m?: number | null
          default_carga_maxima_kg?: number | null
          default_carga_ponta_kg?: number | null
          default_lanca_m?: number | null
          default_motor_elev_hp?: number | null
          default_motor_elev_kw?: number | null
          default_motor_elev_vel?: string | null
          default_motor_rot_hp?: number | null
          default_motor_rot_kw?: number | null
          default_motor_rot_vel?: string | null
          default_motor_trans_hp?: number | null
          default_motor_trans_kw?: number | null
          default_motor_trans_vel?: string | null
          default_panel_include_motors?: boolean | null
          default_panel_potencia_total?: number | null
          default_panel_voltage?: string | null
          default_potencia_total?: number | null
          default_warranty_components_years?: number | null
          default_warranty_paint_years?: number | null
          default_warranty_struct_years?: number | null
          descricao?: string | null
          descricao_en?: string | null
          descricao_tecnica?: string | null
          descricao_tecnica_en?: string | null
          id?: string
          international_price_brl?: number | null
          is_active?: boolean
          needs_review?: boolean
          nome?: string
          nome_en?: string | null
          preco?: number
          rental_assembly_default?: number | null
          rental_mobilization_default?: number | null
          rental_monthly_price?: number | null
          show_tech_desc_pdf?: boolean
          spec_tipo?: string | null
          spec_vel_elevacao?: string | null
          spec_vel_rotacao?: string | null
          spec_vel_translacao?: string | null
          unidade?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string
          id: string
          is_active: boolean
          must_complete_profile: boolean
          name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email: string
          id?: string
          is_active?: boolean
          must_complete_profile?: boolean
          name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string
          id?: string
          is_active?: boolean
          must_complete_profile?: boolean
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      proposal_email_dispatches: {
        Row: {
          attachment_name: string | null
          authorized_at: string | null
          authorized_by: string | null
          body_text: string
          cc_emails: string[]
          created_at: string
          error: string | null
          id: string
          quote_id: string
          rejection_reason: string | null
          requested_by: string
          sent_at: string | null
          status: string
          subject: string
          to_emails: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attachment_name?: string | null
          authorized_at?: string | null
          authorized_by?: string | null
          body_text: string
          cc_emails?: string[]
          created_at?: string
          error?: string | null
          id?: string
          quote_id: string
          rejection_reason?: string | null
          requested_by: string
          sent_at?: string | null
          status?: string
          subject: string
          to_emails: string[]
          updated_at?: string
        }
        Update: {
          attachment_name?: string | null
          authorized_at?: string | null
          authorized_by?: string | null
          body_text?: string
          cc_emails?: string[]
          created_at?: string
          error?: string | null
          id?: string
          quote_id?: string
          rejection_reason?: string | null
          requested_by?: string
          sent_at?: string | null
          status?: string
          subject?: string
          to_emails?: string[]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "proposal_email_dispatches_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "quotes"
            referencedColumns: ["id"]
          },
        ]
      }
      quote_items: {
        Row: {
          created_at: string
          grua_altura_torre_m: number | null
          grua_altura_trabalho_m: number | null
          grua_carga_maxima_kg: number | null
          grua_carga_ponta_kg: number | null
          grua_lanca_m: number | null
          id: string
          international_unit_price_brl: number | null
          is_optional: boolean
          notes: string | null
          order_index: number
          product_category: Database["public"]["Enums"]["product_category"]
          product_code: string
          product_id: string | null
          product_name: string
          quantity: number
          quote_id: string
          total_price: number
          unit: string | null
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          grua_altura_torre_m?: number | null
          grua_altura_trabalho_m?: number | null
          grua_carga_maxima_kg?: number | null
          grua_carga_ponta_kg?: number | null
          grua_lanca_m?: number | null
          id?: string
          international_unit_price_brl?: number | null
          is_optional?: boolean
          notes?: string | null
          order_index?: number
          product_category: Database["public"]["Enums"]["product_category"]
          product_code: string
          product_id?: string | null
          product_name: string
          quantity?: number
          quote_id: string
          total_price: number
          unit?: string | null
          unit_price: number
        }
        Update: {
          created_at?: string
          grua_altura_torre_m?: number | null
          grua_altura_trabalho_m?: number | null
          grua_carga_maxima_kg?: number | null
          grua_carga_ponta_kg?: number | null
          grua_lanca_m?: number | null
          id?: string
          international_unit_price_brl?: number | null
          is_optional?: boolean
          notes?: string | null
          order_index?: number
          product_category?: Database["public"]["Enums"]["product_category"]
          product_code?: string
          product_id?: string | null
          product_name?: string
          quantity?: number
          quote_id?: string
          total_price?: number
          unit?: string | null
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "quote_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quote_items_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "quotes"
            referencedColumns: ["id"]
          },
        ]
      }
      quote_panel_items: {
        Row: {
          created_at: string | null
          id: string
          item_text: string
          order_index: number
          quote_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          item_text: string
          order_index?: number
          quote_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          item_text?: string
          order_index?: number
          quote_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quote_panel_items_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "quotes"
            referencedColumns: ["id"]
          },
        ]
      }
      quote_shares: {
        Row: {
          created_at: string
          granted_by: string
          id: string
          quote_id: string
          shared_with_user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          granted_by: string
          id?: string
          quote_id: string
          shared_with_user_id: string
        }
        Update: {
          created_at?: string
          granted_by?: string
          id?: string
          quote_id?: string
          shared_with_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quote_shares_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "quotes"
            referencedColumns: ["id"]
          },
        ]
      }
      quote_versions: {
        Row: {
          edited_at: string
          edited_by: string
          id: string
          quote_id: string
          snapshot: NonNullable<Json>
          version_number: number
        }
        ComputedFields: never
        Insert: {
          edited_at?: string
          edited_by: string
          id?: string
          quote_id: string
          snapshot: NonNullable<Json>
          version_number?: number
        }
        Update: {
          edited_at?: string
          edited_by?: string
          id?: string
          quote_id?: string
          snapshot?: NonNullable<Json>
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "quote_versions_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "quotes"
            referencedColumns: ["id"]
          },
        ]
      }
      quotes: {
        Row: {
          cancelled_at: string | null
          client_id: string
          closed_at: string | null
          closed_by: string | null
          closing_note: string | null
          created_at: string
          created_by: string
          currency: Database["public"]["Enums"]["currency"]
          delivery_time: string | null
          discount_approved: boolean
          discount_approved_at: string | null
          discount_approved_by: string | null
          discount_percent: number
          discount_value: number
          finalized_at: string | null
          freight_terms: string | null
          grua_altura_torre_m: number | null
          grua_altura_trabalho_m: number | null
          grua_carga_maxima_kg: number | null
          grua_carga_ponta_kg: number | null
          grua_lanca_m: number | null
          hide_discount_value: boolean | null
          hide_unit_prices: boolean | null
          id: string
          language: string
          lead_id: string | null
          notes: string | null
          panel_include_motors: boolean | null
          panel_motor_elev_hp: number | null
          panel_motor_elev_kw: number | null
          panel_motor_elev_vel: string | null
          panel_motor_rot_hp: number | null
          panel_motor_rot_kw: number | null
          panel_motor_rot_vel: string | null
          panel_motor_trans_hp: number | null
          panel_motor_trans_kw: number | null
          panel_motor_trans_vel: string | null
          panel_potencia_total: number | null
          panel_voltage: string | null
          payment_terms: string | null
          payment_terms_items: Json | null
          pdf_generated_at: string | null
          pdf_hash: string | null
          project_location: string | null
          project_name: string | null
          quote_number: string
          quote_type: Database["public"]["Enums"]["quote_type"]
          rental_assembly: number | null
          rental_demobilization: number | null
          rental_disassembly: number | null
          rental_duration_months: number | null
          rental_freight: number | null
          rental_height_needed: number | null
          rental_insurance_included: boolean | null
          rental_jib_needed: number | null
          rental_maintenance_included: boolean | null
          rental_max_weight: number | null
          rental_mobilization: number | null
          rental_monthly_value: number | null
          rental_operator_included: boolean | null
          rental_special_foundation: boolean | null
          rental_start_date: string | null
          rental_tax_percent: number | null
          rental_technical_assistance: boolean | null
          rental_terrain_condition: string | null
          rental_work_type: string | null
          service_data: Json | null
          spec_override_enabled: boolean | null
          spec_tipo: string | null
          spec_vel_elevacao: string | null
          spec_vel_rotacao: string | null
          spec_vel_translacao: string | null
          status: Database["public"]["Enums"]["quote_status"]
          subtotal: number
          total: number
          updated_at: string
          usd_brl_rate_updated_at: string | null
          usd_brl_rate_used: number | null
          validity_days: number
          warranty_components_years: number | null
          warranty_paint_years: number | null
          warranty_struct_years: number | null
        }
        ComputedFields: never
        Insert: {
          cancelled_at?: string | null
          client_id: string
          closed_at?: string | null
          closed_by?: string | null
          closing_note?: string | null
          created_at?: string
          created_by?: string
          currency?: Database["public"]["Enums"]["currency"]
          delivery_time?: string | null
          discount_approved?: boolean
          discount_approved_at?: string | null
          discount_approved_by?: string | null
          discount_percent?: number
          discount_value?: number
          finalized_at?: string | null
          freight_terms?: string | null
          grua_altura_torre_m?: number | null
          grua_altura_trabalho_m?: number | null
          grua_carga_maxima_kg?: number | null
          grua_carga_ponta_kg?: number | null
          grua_lanca_m?: number | null
          hide_discount_value?: boolean | null
          hide_unit_prices?: boolean | null
          id?: string
          language?: string
          lead_id?: string | null
          notes?: string | null
          panel_include_motors?: boolean | null
          panel_motor_elev_hp?: number | null
          panel_motor_elev_kw?: number | null
          panel_motor_elev_vel?: string | null
          panel_motor_rot_hp?: number | null
          panel_motor_rot_kw?: number | null
          panel_motor_rot_vel?: string | null
          panel_motor_trans_hp?: number | null
          panel_motor_trans_kw?: number | null
          panel_motor_trans_vel?: string | null
          panel_potencia_total?: number | null
          panel_voltage?: string | null
          payment_terms?: string | null
          payment_terms_items?: Json | null
          pdf_generated_at?: string | null
          pdf_hash?: string | null
          project_location?: string | null
          project_name?: string | null
          quote_number: string
          quote_type?: Database["public"]["Enums"]["quote_type"]
          rental_assembly?: number | null
          rental_demobilization?: number | null
          rental_disassembly?: number | null
          rental_duration_months?: number | null
          rental_freight?: number | null
          rental_height_needed?: number | null
          rental_insurance_included?: boolean | null
          rental_jib_needed?: number | null
          rental_maintenance_included?: boolean | null
          rental_max_weight?: number | null
          rental_mobilization?: number | null
          rental_monthly_value?: number | null
          rental_operator_included?: boolean | null
          rental_special_foundation?: boolean | null
          rental_start_date?: string | null
          rental_tax_percent?: number | null
          rental_technical_assistance?: boolean | null
          rental_terrain_condition?: string | null
          rental_work_type?: string | null
          service_data?: Json | null
          spec_override_enabled?: boolean | null
          spec_tipo?: string | null
          spec_vel_elevacao?: string | null
          spec_vel_rotacao?: string | null
          spec_vel_translacao?: string | null
          status?: Database["public"]["Enums"]["quote_status"]
          subtotal?: number
          total?: number
          updated_at?: string
          usd_brl_rate_updated_at?: string | null
          usd_brl_rate_used?: number | null
          validity_days?: number
          warranty_components_years?: number | null
          warranty_paint_years?: number | null
          warranty_struct_years?: number | null
        }
        Update: {
          cancelled_at?: string | null
          client_id?: string
          closed_at?: string | null
          closed_by?: string | null
          closing_note?: string | null
          created_at?: string
          created_by?: string
          currency?: Database["public"]["Enums"]["currency"]
          delivery_time?: string | null
          discount_approved?: boolean
          discount_approved_at?: string | null
          discount_approved_by?: string | null
          discount_percent?: number
          discount_value?: number
          finalized_at?: string | null
          freight_terms?: string | null
          grua_altura_torre_m?: number | null
          grua_altura_trabalho_m?: number | null
          grua_carga_maxima_kg?: number | null
          grua_carga_ponta_kg?: number | null
          grua_lanca_m?: number | null
          hide_discount_value?: boolean | null
          hide_unit_prices?: boolean | null
          id?: string
          language?: string
          lead_id?: string | null
          notes?: string | null
          panel_include_motors?: boolean | null
          panel_motor_elev_hp?: number | null
          panel_motor_elev_kw?: number | null
          panel_motor_elev_vel?: string | null
          panel_motor_rot_hp?: number | null
          panel_motor_rot_kw?: number | null
          panel_motor_rot_vel?: string | null
          panel_motor_trans_hp?: number | null
          panel_motor_trans_kw?: number | null
          panel_motor_trans_vel?: string | null
          panel_potencia_total?: number | null
          panel_voltage?: string | null
          payment_terms?: string | null
          payment_terms_items?: Json | null
          pdf_generated_at?: string | null
          pdf_hash?: string | null
          project_location?: string | null
          project_name?: string | null
          quote_number?: string
          quote_type?: Database["public"]["Enums"]["quote_type"]
          rental_assembly?: number | null
          rental_demobilization?: number | null
          rental_disassembly?: number | null
          rental_duration_months?: number | null
          rental_freight?: number | null
          rental_height_needed?: number | null
          rental_insurance_included?: boolean | null
          rental_jib_needed?: number | null
          rental_maintenance_included?: boolean | null
          rental_max_weight?: number | null
          rental_mobilization?: number | null
          rental_monthly_value?: number | null
          rental_operator_included?: boolean | null
          rental_special_foundation?: boolean | null
          rental_start_date?: string | null
          rental_tax_percent?: number | null
          rental_technical_assistance?: boolean | null
          rental_terrain_condition?: string | null
          rental_work_type?: string | null
          service_data?: Json | null
          spec_override_enabled?: boolean | null
          spec_tipo?: string | null
          spec_vel_elevacao?: string | null
          spec_vel_rotacao?: string | null
          spec_vel_translacao?: string | null
          status?: Database["public"]["Enums"]["quote_status"]
          subtotal?: number
          total?: number
          updated_at?: string
          usd_brl_rate_updated_at?: string | null
          usd_brl_rate_used?: number | null
          validity_days?: number
          warranty_components_years?: number | null
          warranty_paint_years?: number | null
          warranty_struct_years?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "quotes_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quotes_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      rental_defaults: {
        Row: {
          data: NonNullable<Json>
          id: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          data: NonNullable<Json>
          id?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          data?: NonNullable<Json>
          id?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      security_logs: {
        Row: {
          action: string
          created_at: string
          id: string
          ip_address: string | null
          metadata: Json | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      system_settings: {
        Row: {
          id: boolean
          maintenance_banner_enabled: boolean
          maintenance_banner_message: string
          super_admin_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: boolean
          maintenance_banner_enabled?: boolean
          maintenance_banner_message?: string
          super_admin_id: string
          updated_at?: string
        }
        Update: {
          id?: boolean
          maintenance_banner_enabled?: boolean
          maintenance_banner_message?: string
          super_admin_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_quote_access: {
        Row: {
          created_at: string
          id: string
          owner_id: string
          viewer_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          owner_id: string
          viewer_id: string
        }
        Update: {
          created_at?: string
          id?: string
          owner_id?: string
          viewer_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      webhook_configs: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          secret_token: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          secret_token?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          secret_token?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      webhook_logs: {
        Row: {
          created_at: string
          direction: string
          endpoint: string | null
          event_type: string | null
          http_status: number | null
          id: string
          payload: Json | null
          response: Json | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          direction: string
          endpoint?: string | null
          event_type?: string | null
          http_status?: number | null
          id?: string
          payload?: Json | null
          response?: Json | null
          status: string
        }
        Update: {
          created_at?: string
          direction?: string
          endpoint?: string | null
          event_type?: string | null
          http_status?: number | null
          id?: string
          payload?: Json | null
          response?: Json | null
          status?: string
        }
        Relationships: []
      }
    }
    Views: {
      profiles_directory: {
        Row: {
          name: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          name?: string | null
          user_id?: string | null
        }
        Update: {
          name?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      can_view_quote: {
        Args: { _quote_id: string; _user: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_quote_owner: {
        Args: { _quote_id: string; _user: string }
        Returns: boolean
      }
    }
    Enums: {
      access_request_status: "pending" | "approved" | "rejected"
      app_role: "admin" | "operator"
      approval_status: "pending" | "approved" | "rejected"
      client_type: "nacional" | "internacional"
      contract_status:
        | "draft"
        | "sent"
        | "signed"
        | "cancelled"
        | "em_revisao"
        | "aprovado"
      currency: "BRL" | "USD" | "EUR"
      product_category:
        | "grua"
        | "configuracao"
        | "torre"
        | "tramo"
        | "chassis"
        | "acessorio"
        | "servico"
        | "montagem"
        | "frete"
        | "transporte"
        | "operador"
        | "manutencao"
      quote_status: "draft" | "finalized" | "cancelled"
      quote_type: "venda" | "locacao" | "servico"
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
    Enums: {
      access_request_status: ["pending", "approved", "rejected"],
      app_role: ["admin", "operator"],
      approval_status: ["pending", "approved", "rejected"],
      client_type: ["nacional", "internacional"],
      contract_status: [
        "draft",
        "sent",
        "signed",
        "cancelled",
        "em_revisao",
        "aprovado",
      ],
      currency: ["BRL", "USD", "EUR"],
      product_category: [
        "grua",
        "configuracao",
        "torre",
        "tramo",
        "chassis",
        "acessorio",
        "servico",
        "montagem",
        "frete",
        "transporte",
        "operador",
        "manutencao",
      ],
      quote_status: ["draft", "finalized", "cancelled"],
      quote_type: ["venda", "locacao", "servico"],
    },
  },
} as const
