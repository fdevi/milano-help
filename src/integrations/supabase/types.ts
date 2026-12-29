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
      activity_logs: {
        Row: {
          azione: string
          created_at: string
          dettagli: string | null
          id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          azione: string
          created_at?: string
          dettagli?: string | null
          id?: string
          user_id?: string | null
        }
        Update: {
          azione?: string
          created_at?: string
          dettagli?: string | null
          id?: string
          user_id?: string | null
        }
        Relationships: []
      }
      annunci: {
        Row: {
          cap: string | null
          categoria_attivita: string | null
          categoria_id: string | null
          citta: string | null
          civico: string | null
          condizione: string | null
          contenuto_speciale: string | null
          created_at: string
          data_scadenza: string | null
          descrizione: string | null
          id: string
          immagini: string[] | null
          lat: number | null
          lon: number | null
          mi_piace: number
          moderato_da: string | null
          moderato_il: string | null
          mostra_email: boolean
          mostra_telefono: boolean
          motivo_rifiuto: string | null
          orari_apertura: string | null
          prezzo: number | null
          proroghe_effettuate: number
          pubblicato_come_admin: boolean | null
          quartiere: string | null
          sito_web: string | null
          stato: string
          tipo_operazione: string | null
          titolo: string
          updated_at: string
          user_id: string
          via: string | null
          visualizzazioni: number
        }
        ComputedFields: never
        Insert: {
          cap?: string | null
          categoria_attivita?: string | null
          categoria_id?: string | null
          citta?: string | null
          civico?: string | null
          condizione?: string | null
          contenuto_speciale?: string | null
          created_at?: string
          data_scadenza?: string | null
          descrizione?: string | null
          id?: string
          immagini?: string[] | null
          lat?: number | null
          lon?: number | null
          mi_piace?: number
          moderato_da?: string | null
          moderato_il?: string | null
          mostra_email?: boolean
          mostra_telefono?: boolean
          motivo_rifiuto?: string | null
          orari_apertura?: string | null
          prezzo?: number | null
          proroghe_effettuate?: number
          pubblicato_come_admin?: boolean | null
          quartiere?: string | null
          sito_web?: string | null
          stato?: string
          tipo_operazione?: string | null
          titolo: string
          updated_at?: string
          user_id: string
          via?: string | null
          visualizzazioni?: number
        }
        Update: {
          cap?: string | null
          categoria_attivita?: string | null
          categoria_id?: string | null
          citta?: string | null
          civico?: string | null
          condizione?: string | null
          contenuto_speciale?: string | null
          created_at?: string
          data_scadenza?: string | null
          descrizione?: string | null
          id?: string
          immagini?: string[] | null
          lat?: number | null
          lon?: number | null
          mi_piace?: number
          moderato_da?: string | null
          moderato_il?: string | null
          mostra_email?: boolean
          mostra_telefono?: boolean
          motivo_rifiuto?: string | null
          orari_apertura?: string | null
          prezzo?: number | null
          proroghe_effettuate?: number
          pubblicato_come_admin?: boolean | null
          quartiere?: string | null
          sito_web?: string | null
          stato?: string
          tipo_operazione?: string | null
          titolo?: string
          updated_at?: string
          user_id?: string
          via?: string | null
          visualizzazioni?: number
        }
        Relationships: [
          {
            foreignKeyName: "annunci_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "categorie_annunci"
            referencedColumns: ["id"]
          },
        ]
      }
      annunci_commenti: {
        Row: {
          annuncio_id: string
          created_at: string
          id: string
          parent_id: string | null
          pubblicato_come_admin: boolean | null
          testo: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          annuncio_id: string
          created_at?: string
          id?: string
          parent_id?: string | null
          pubblicato_come_admin?: boolean | null
          testo: string
          user_id: string
        }
        Update: {
          annuncio_id?: string
          created_at?: string
          id?: string
          parent_id?: string | null
          pubblicato_come_admin?: boolean | null
          testo?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "annunci_commenti_annuncio_id_fkey"
            columns: ["annuncio_id"]
            isOneToOne: false
            referencedRelation: "annunci"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "annunci_commenti_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "annunci_commenti"
            referencedColumns: ["id"]
          },
        ]
      }
      annunci_commenti_piace: {
        Row: {
          commento_id: string
          created_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          commento_id: string
          created_at?: string
          user_id: string
        }
        Update: {
          commento_id?: string
          created_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "annunci_commenti_piace_commento_id_fkey"
            columns: ["commento_id"]
            isOneToOne: false
            referencedRelation: "annunci_commenti"
            referencedColumns: ["id"]
          },
        ]
      }
      annunci_mi_piace: {
        Row: {
          annuncio_id: string
          created_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          annuncio_id: string
          created_at?: string
          user_id: string
        }
        Update: {
          annuncio_id?: string
          created_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "annunci_mi_piace_annuncio_id_fkey"
            columns: ["annuncio_id"]
            isOneToOne: false
            referencedRelation: "annunci"
            referencedColumns: ["id"]
          },
        ]
      }
      categorie: {
        Row: {
          attiva: boolean
          created_at: string
          icona: string
          id: string
          nome: string
          ordine: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attiva?: boolean
          created_at?: string
          icona?: string
          id?: string
          nome: string
          ordine?: number
          updated_at?: string
        }
        Update: {
          attiva?: boolean
          created_at?: string
          icona?: string
          id?: string
          nome?: string
          ordine?: number
          updated_at?: string
        }
        Relationships: []
      }
      categorie_annunci: {
        Row: {
          approvazione_automatica: boolean
          created_at: string
          icona: string
          id: string
          label: string
          nome: string
          ordine: number
          richiede_prezzo: boolean
        }
        ComputedFields: never
        Insert: {
          approvazione_automatica?: boolean
          created_at?: string
          icona?: string
          id?: string
          label: string
          nome: string
          ordine?: number
          richiede_prezzo?: boolean
        }
        Update: {
          approvazione_automatica?: boolean
          created_at?: string
          icona?: string
          id?: string
          label?: string
          nome?: string
          ordine?: number
          richiede_prezzo?: boolean
        }
        Relationships: []
      }
      comuni: {
        Row: {
          attivo: boolean | null
          cap: string[] | null
          codice_istat: string | null
          created_at: string | null
          id: string
          lat: number | null
          lon: number | null
          nome: string
          provincia_id: string | null
        }
        ComputedFields: never
        Insert: {
          attivo?: boolean | null
          cap?: string[] | null
          codice_istat?: string | null
          created_at?: string | null
          id?: string
          lat?: number | null
          lon?: number | null
          nome: string
          provincia_id?: string | null
        }
        Update: {
          attivo?: boolean | null
          cap?: string[] | null
          codice_istat?: string | null
          created_at?: string | null
          id?: string
          lat?: number | null
          lon?: number | null
          nome?: string
          provincia_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "comuni_provincia_id_fkey"
            columns: ["provincia_id"]
            isOneToOne: false
            referencedRelation: "province"
            referencedColumns: ["id"]
          },
        ]
      }
      conversazioni: {
        Row: {
          id: string
          servizio_id: string | null
          ultimo_aggiornamento: string
          ultimo_messaggio: string | null
          utente1_id: string
          utente2_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          servizio_id?: string | null
          ultimo_aggiornamento?: string
          ultimo_messaggio?: string | null
          utente1_id: string
          utente2_id: string
        }
        Update: {
          id?: string
          servizio_id?: string | null
          ultimo_aggiornamento?: string
          ultimo_messaggio?: string | null
          utente1_id?: string
          utente2_id?: string
        }
        Relationships: []
      }
      conversazioni_private: {
        Row: {
          acquirente_id: string | null
          annuncio_id: string | null
          created_at: string | null
          id: string
          ultimo_aggiornamento: string | null
          ultimo_messaggio: string | null
          ultimo_mittente_id: string | null
          venditore_id: string | null
        }
        ComputedFields: never
        Insert: {
          acquirente_id?: string | null
          annuncio_id?: string | null
          created_at?: string | null
          id?: string
          ultimo_aggiornamento?: string | null
          ultimo_messaggio?: string | null
          ultimo_mittente_id?: string | null
          venditore_id?: string | null
        }
        Update: {
          acquirente_id?: string | null
          annuncio_id?: string | null
          created_at?: string | null
          id?: string
          ultimo_aggiornamento?: string | null
          ultimo_messaggio?: string | null
          ultimo_mittente_id?: string | null
          venditore_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversazioni_private_annuncio_id_fkey"
            columns: ["annuncio_id"]
            isOneToOne: false
            referencedRelation: "annunci"
            referencedColumns: ["id"]
          },
        ]
      }
      email_changes: {
        Row: {
          created_at: string | null
          expires_at: string
          id: string
          new_email: string
          old_email: string
          token: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          expires_at: string
          id?: string
          new_email: string
          old_email: string
          token: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          expires_at?: string
          id?: string
          new_email?: string
          old_email?: string
          token?: string
          user_id?: string
        }
        Relationships: []
      }
      eventi: {
        Row: {
          categoria: string | null
          created_at: string | null
          data: string
          descrizione: string | null
          external_id: string | null
          fine: string | null
          fonte_esterna: string | null
          gratuito: boolean | null
          id: string
          ig_creation_at: string | null
          ig_creation_id: string | null
          ig_giri: number
          ig_posted_at: string | null
          immagine: string | null
          lat: number | null
          lon: number | null
          luogo: string
          max_partecipanti: number | null
          mi_piace: number
          motivo_rifiuto: string | null
          organizzatore_id: string
          partecipanti: number | null
          prezzo: number | null
          prezzo_max: number | null
          pubblicato_come_admin: boolean | null
          social_posted_at: string | null
          stato: string | null
          titolo: string
          updated_at: string | null
          valuta: string | null
          visualizzazioni: number
        }
        ComputedFields: never
        Insert: {
          categoria?: string | null
          created_at?: string | null
          data: string
          descrizione?: string | null
          external_id?: string | null
          fine?: string | null
          fonte_esterna?: string | null
          gratuito?: boolean | null
          id?: string
          ig_creation_at?: string | null
          ig_creation_id?: string | null
          ig_giri?: number
          ig_posted_at?: string | null
          immagine?: string | null
          lat?: number | null
          lon?: number | null
          luogo: string
          max_partecipanti?: number | null
          mi_piace?: number
          motivo_rifiuto?: string | null
          organizzatore_id: string
          partecipanti?: number | null
          prezzo?: number | null
          prezzo_max?: number | null
          pubblicato_come_admin?: boolean | null
          social_posted_at?: string | null
          stato?: string | null
          titolo: string
          updated_at?: string | null
          valuta?: string | null
          visualizzazioni?: number
        }
        Update: {
          categoria?: string | null
          created_at?: string | null
          data?: string
          descrizione?: string | null
          external_id?: string | null
          fine?: string | null
          fonte_esterna?: string | null
          gratuito?: boolean | null
          id?: string
          ig_creation_at?: string | null
          ig_creation_id?: string | null
          ig_giri?: number
          ig_posted_at?: string | null
          immagine?: string | null
          lat?: number | null
          lon?: number | null
          luogo?: string
          max_partecipanti?: number | null
          mi_piace?: number
          motivo_rifiuto?: string | null
          organizzatore_id?: string
          partecipanti?: number | null
          prezzo?: number | null
          prezzo_max?: number | null
          pubblicato_come_admin?: boolean | null
          social_posted_at?: string | null
          stato?: string | null
          titolo?: string
          updated_at?: string | null
          valuta?: string | null
          visualizzazioni?: number
        }
        Relationships: []
      }
      eventi_commenti: {
        Row: {
          created_at: string
          evento_id: string
          id: string
          parent_id: string | null
          pubblicato_come_admin: boolean | null
          testo: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evento_id: string
          id?: string
          parent_id?: string | null
          pubblicato_come_admin?: boolean | null
          testo: string
          user_id: string
        }
        Update: {
          created_at?: string
          evento_id?: string
          id?: string
          parent_id?: string | null
          pubblicato_come_admin?: boolean | null
          testo?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "eventi_commenti_evento_id_fkey"
            columns: ["evento_id"]
            isOneToOne: false
            referencedRelation: "eventi"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "eventi_commenti_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "eventi_commenti"
            referencedColumns: ["id"]
          },
        ]
      }
      eventi_commenti_piace: {
        Row: {
          commento_id: string
          created_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          commento_id: string
          created_at?: string
          user_id: string
        }
        Update: {
          commento_id?: string
          created_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "eventi_commenti_piace_commento_id_fkey"
            columns: ["commento_id"]
            isOneToOne: false
            referencedRelation: "eventi_commenti"
            referencedColumns: ["id"]
          },
        ]
      }
      eventi_mi_piace: {
        Row: {
          created_at: string
          evento_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evento_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          evento_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "eventi_mi_piace_evento_id_fkey"
            columns: ["evento_id"]
            isOneToOne: false
            referencedRelation: "eventi"
            referencedColumns: ["id"]
          },
        ]
      }
      eventi_partecipanti: {
        Row: {
          created_at: string
          evento_id: string
          id: string
          stato: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evento_id: string
          id?: string
          stato?: string
          user_id: string
        }
        Update: {
          created_at?: string
          evento_id?: string
          id?: string
          stato?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "eventi_partecipanti_evento_id_fkey"
            columns: ["evento_id"]
            isOneToOne: false
            referencedRelation: "eventi"
            referencedColumns: ["id"]
          },
        ]
      }
      eventi_preferiti: {
        Row: {
          created_at: string
          evento_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evento_id: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          evento_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "eventi_preferiti_evento_id_fkey"
            columns: ["evento_id"]
            isOneToOne: false
            referencedRelation: "eventi"
            referencedColumns: ["id"]
          },
        ]
      }
      eventi_promemoria: {
        Row: {
          created_at: string
          evento_id: string
          id: string
          notificato: boolean
          orario_promemoria: string
          tipo: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evento_id: string
          id?: string
          notificato?: boolean
          orario_promemoria: string
          tipo: string
          user_id: string
        }
        Update: {
          created_at?: string
          evento_id?: string
          id?: string
          notificato?: boolean
          orario_promemoria?: string
          tipo?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "eventi_promemoria_evento_id_fkey"
            columns: ["evento_id"]
            isOneToOne: false
            referencedRelation: "eventi"
            referencedColumns: ["id"]
          },
        ]
      }
      fermate_atm: {
        Row: {
          stop_id: string
          stop_lat: number | null
          stop_lon: number | null
          stop_name: string | null
        }
        ComputedFields: never
        Insert: {
          stop_id: string
          stop_lat?: number | null
          stop_lon?: number | null
          stop_name?: string | null
        }
        Update: {
          stop_id?: string
          stop_lat?: number | null
          stop_lon?: number | null
          stop_name?: string | null
        }
        Relationships: []
      }
      fermate_linee_lookup: {
        Row: {
          route_short_name: string
          route_type: number
          stop_id: string
        }
        ComputedFields: never
        Insert: {
          route_short_name: string
          route_type?: number
          stop_id: string
        }
        Update: {
          route_short_name?: string
          route_type?: number
          stop_id?: string
        }
        Relationships: []
      }
      fermate_preferite: {
        Row: {
          created_at: string
          id: string
          stop_id: string
          stop_name: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          stop_id: string
          stop_name?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          stop_id?: string
          stop_name?: string | null
          user_id?: string
        }
        Relationships: []
      }
      gruppi: {
        Row: {
          categoria: string | null
          created_at: string
          creatore_id: string
          descrizione: string | null
          id: string
          immagine: string | null
          nome: string
          pubblicato_come_admin: boolean | null
          quartiere: string | null
          tipo: string
        }
        ComputedFields: never
        Insert: {
          categoria?: string | null
          created_at?: string
          creatore_id: string
          descrizione?: string | null
          id?: string
          immagine?: string | null
          nome: string
          pubblicato_come_admin?: boolean | null
          quartiere?: string | null
          tipo?: string
        }
        Update: {
          categoria?: string | null
          created_at?: string
          creatore_id?: string
          descrizione?: string | null
          id?: string
          immagine?: string | null
          nome?: string
          pubblicato_come_admin?: boolean | null
          quartiere?: string | null
          tipo?: string
        }
        Relationships: []
      }
      gruppi_membri: {
        Row: {
          created_at: string
          gruppo_id: string
          id: string
          ruolo: string
          stato: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gruppo_id: string
          id?: string
          ruolo?: string
          stato?: string
          user_id: string
        }
        Update: {
          created_at?: string
          gruppo_id?: string
          id?: string
          ruolo?: string
          stato?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gruppi_membri_gruppo_id_fkey"
            columns: ["gruppo_id"]
            isOneToOne: false
            referencedRelation: "gruppi"
            referencedColumns: ["id"]
          },
        ]
      }
      gruppi_messaggi: {
        Row: {
          created_at: string
          gruppo_id: string
          id: string
          immagini: string[] | null
          mittente_id: string
          parent_id: string | null
          pubblicato_come_admin: boolean | null
          testo: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gruppo_id: string
          id?: string
          immagini?: string[] | null
          mittente_id: string
          parent_id?: string | null
          pubblicato_come_admin?: boolean | null
          testo: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          gruppo_id?: string
          id?: string
          immagini?: string[] | null
          mittente_id?: string
          parent_id?: string | null
          pubblicato_come_admin?: boolean | null
          testo?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "gruppi_messaggi_gruppo_id_fkey"
            columns: ["gruppo_id"]
            isOneToOne: false
            referencedRelation: "gruppi"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gruppi_messaggi_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "gruppi_messaggi"
            referencedColumns: ["id"]
          },
        ]
      }
      gruppi_messaggi_piace: {
        Row: {
          created_at: string
          messaggio_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          messaggio_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          messaggio_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gruppi_messaggi_piace_messaggio_id_fkey"
            columns: ["messaggio_id"]
            isOneToOne: false
            referencedRelation: "gruppi_messaggi"
            referencedColumns: ["id"]
          },
        ]
      }
      gruppi_post_commenti: {
        Row: {
          created_at: string
          gruppo_id: string
          id: string
          parent_id: string | null
          post_id: string
          pubblicato_come_admin: boolean | null
          testo: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gruppo_id: string
          id?: string
          parent_id?: string | null
          post_id: string
          pubblicato_come_admin?: boolean | null
          testo: string
          user_id: string
        }
        Update: {
          created_at?: string
          gruppo_id?: string
          id?: string
          parent_id?: string | null
          post_id?: string
          pubblicato_come_admin?: boolean | null
          testo?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gruppi_post_commenti_gruppo_id_fkey"
            columns: ["gruppo_id"]
            isOneToOne: false
            referencedRelation: "gruppi"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gruppi_post_commenti_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "gruppi_post_commenti"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gruppi_post_commenti_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "gruppi_messaggi"
            referencedColumns: ["id"]
          },
        ]
      }
      gruppi_post_condivisioni: {
        Row: {
          created_at: string
          gruppo_destinazione_id: string | null
          id: string
          post_originale_id: string
          tipo: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gruppo_destinazione_id?: string | null
          id?: string
          post_originale_id: string
          tipo?: string
          user_id: string
        }
        Update: {
          created_at?: string
          gruppo_destinazione_id?: string | null
          id?: string
          post_originale_id?: string
          tipo?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gruppi_post_condivisioni_gruppo_destinazione_id_fkey"
            columns: ["gruppo_destinazione_id"]
            isOneToOne: false
            referencedRelation: "gruppi"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gruppi_post_condivisioni_post_originale_id_fkey"
            columns: ["post_originale_id"]
            isOneToOne: false
            referencedRelation: "gruppi_messaggi"
            referencedColumns: ["id"]
          },
        ]
      }
      importazioni_log: {
        Row: {
          created_at: string
          dettaglio: Json | null
          eventi_inseriti: number
          eventi_scartati: number
          eventi_trovati: number
          fonte: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dettaglio?: Json | null
          eventi_inseriti?: number
          eventi_scartati?: number
          eventi_trovati?: number
          fonte: string
          id?: string
        }
        Update: {
          created_at?: string
          dettaglio?: Json | null
          eventi_inseriti?: number
          eventi_scartati?: number
          eventi_trovati?: number
          fonte?: string
          id?: string
        }
        Relationships: []
      }
      impostazioni: {
        Row: {
          chiave: string
          created_at: string
          id: string
          updated_at: string
          valore: string
        }
        ComputedFields: never
        Insert: {
          chiave: string
          created_at?: string
          id?: string
          updated_at?: string
          valore?: string
        }
        Update: {
          chiave?: string
          created_at?: string
          id?: string
          updated_at?: string
          valore?: string
        }
        Relationships: []
      }
      messaggi: {
        Row: {
          allegato_url: string | null
          conversazione_id: string
          created_at: string
          id: string
          letto: boolean
          mittente_id: string
          testo: string
        }
        ComputedFields: never
        Insert: {
          allegato_url?: string | null
          conversazione_id: string
          created_at?: string
          id?: string
          letto?: boolean
          mittente_id: string
          testo: string
        }
        Update: {
          allegato_url?: string | null
          conversazione_id?: string
          created_at?: string
          id?: string
          letto?: boolean
          mittente_id?: string
          testo?: string
        }
        Relationships: [
          {
            foreignKeyName: "messaggi_conversazione_id_fkey"
            columns: ["conversazione_id"]
            isOneToOne: false
            referencedRelation: "conversazioni"
            referencedColumns: ["id"]
          },
        ]
      }
      messaggi_letti: {
        Row: {
          created_at: string | null
          gruppo_id: string
          id: string
          ultimo_letto: string | null
          ultimo_messaggio_letto_id: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          gruppo_id: string
          id?: string
          ultimo_letto?: string | null
          ultimo_messaggio_letto_id?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          gruppo_id?: string
          id?: string
          ultimo_letto?: string | null
          ultimo_messaggio_letto_id?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messaggi_letti_gruppo_id_fkey"
            columns: ["gruppo_id"]
            isOneToOne: false
            referencedRelation: "gruppi"
            referencedColumns: ["id"]
          },
        ]
      }
      messaggi_privati: {
        Row: {
          conversazione_id: string | null
          created_at: string | null
          id: string
          letto: boolean | null
          letto_at: string | null
          mittente_id: string | null
          parent_id: string | null
          pubblicato_come_admin: boolean | null
          testo: string
        }
        ComputedFields: never
        Insert: {
          conversazione_id?: string | null
          created_at?: string | null
          id?: string
          letto?: boolean | null
          letto_at?: string | null
          mittente_id?: string | null
          parent_id?: string | null
          pubblicato_come_admin?: boolean | null
          testo: string
        }
        Update: {
          conversazione_id?: string | null
          created_at?: string | null
          id?: string
          letto?: boolean | null
          letto_at?: string | null
          mittente_id?: string | null
          parent_id?: string | null
          pubblicato_come_admin?: boolean | null
          testo?: string
        }
        Relationships: [
          {
            foreignKeyName: "messaggi_privati_conversazione_id_fkey"
            columns: ["conversazione_id"]
            isOneToOne: false
            referencedRelation: "conversazioni_private"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messaggi_privati_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "messaggi_privati"
            referencedColumns: ["id"]
          },
        ]
      }
      messaggi_privati_letti: {
        Row: {
          conversazione_id: string | null
          created_at: string | null
          id: string
          ultimo_letto: string | null
          ultimo_messaggio_letto_id: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          conversazione_id?: string | null
          created_at?: string | null
          id?: string
          ultimo_letto?: string | null
          ultimo_messaggio_letto_id?: string | null
          user_id?: string | null
        }
        Update: {
          conversazione_id?: string | null
          created_at?: string | null
          id?: string
          ultimo_letto?: string | null
          ultimo_messaggio_letto_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "messaggi_privati_letti_conversazione_id_fkey"
            columns: ["conversazione_id"]
            isOneToOne: false
            referencedRelation: "conversazioni_private"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messaggi_privati_letti_ultimo_messaggio_letto_id_fkey"
            columns: ["ultimo_messaggio_letto_id"]
            isOneToOne: false
            referencedRelation: "messaggi_privati"
            referencedColumns: ["id"]
          },
        ]
      }
      messaggi_privati_piace: {
        Row: {
          created_at: string
          messaggio_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          messaggio_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          messaggio_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messaggi_privati_piace_messaggio_id_fkey"
            columns: ["messaggio_id"]
            isOneToOne: false
            referencedRelation: "messaggi_privati"
            referencedColumns: ["id"]
          },
        ]
      }
      notifiche: {
        Row: {
          created_at: string
          id: string
          letta: boolean
          link: string | null
          messaggio: string | null
          mittente_id: string | null
          riferimento_id: string | null
          tipo: string
          titolo: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          letta?: boolean
          link?: string | null
          messaggio?: string | null
          mittente_id?: string | null
          riferimento_id?: string | null
          tipo: string
          titolo: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          letta?: boolean
          link?: string | null
          messaggio?: string | null
          mittente_id?: string | null
          riferimento_id?: string | null
          tipo?: string
          titolo?: string
          user_id?: string
        }
        Relationships: []
      }
      notifiche_approvazione: {
        Row: {
          attesa_in_corso: boolean
          attivo: boolean
          frequenza: string
          id: number
          ultimo_invio: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attesa_in_corso?: boolean
          attivo?: boolean
          frequenza?: string
          id?: number
          ultimo_invio?: string | null
          updated_at?: string
        }
        Update: {
          attesa_in_corso?: boolean
          attivo?: boolean
          frequenza?: string
          id?: number
          ultimo_invio?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      notifiche_approvazione_inviate: {
        Row: {
          elemento_id: string
          id: string
          inviata_at: string
          tipo: string
        }
        ComputedFields: never
        Insert: {
          elemento_id: string
          id?: string
          inviata_at?: string
          tipo: string
        }
        Update: {
          elemento_id?: string
          id?: string
          inviata_at?: string
          tipo?: string
        }
        Relationships: []
      }
      password_resets: {
        Row: {
          created_at: string | null
          email: string
          expires_at: string
          id: string
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email: string
          expires_at: string
          id?: string
          token: string
        }
        Update: {
          created_at?: string | null
          email?: string
          expires_at?: string
          id?: string
          token?: string
        }
        Relationships: []
      }
      prenotazioni: {
        Row: {
          created_at: string
          data_prenotazione: string
          id: string
          note: string | null
          servizio_id: string
          stato: string
          updated_at: string
          utente_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data_prenotazione?: string
          id?: string
          note?: string | null
          servizio_id: string
          stato?: string
          updated_at?: string
          utente_id: string
        }
        Update: {
          created_at?: string
          data_prenotazione?: string
          id?: string
          note?: string | null
          servizio_id?: string
          stato?: string
          updated_at?: string
          utente_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "prenotazioni_servizio_id_fkey"
            columns: ["servizio_id"]
            isOneToOne: false
            referencedRelation: "servizi"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bloccato: boolean | null
          cap: string | null
          citta: string | null
          civico: string | null
          cognome: string | null
          created_at: string
          data_nascita: string | null
          email: string | null
          email_verificata: boolean | null
          id: string
          indirizzo: string | null
          lat: number | null
          lon: number | null
          mostra_email: boolean | null
          mostra_telefono: boolean | null
          newsletter: boolean | null
          nome: string | null
          nome_attivita: string | null
          notifiche_email: boolean | null
          notifiche_push: boolean | null
          partita_iva: string | null
          privacy_consensi: Json | null
          profilo_pubblico: boolean | null
          quartiere: string | null
          sesso: string | null
          telefono: string | null
          tipo_account: string | null
          updated_at: string
          user_id: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bloccato?: boolean | null
          cap?: string | null
          citta?: string | null
          civico?: string | null
          cognome?: string | null
          created_at?: string
          data_nascita?: string | null
          email?: string | null
          email_verificata?: boolean | null
          id?: string
          indirizzo?: string | null
          lat?: number | null
          lon?: number | null
          mostra_email?: boolean | null
          mostra_telefono?: boolean | null
          newsletter?: boolean | null
          nome?: string | null
          nome_attivita?: string | null
          notifiche_email?: boolean | null
          notifiche_push?: boolean | null
          partita_iva?: string | null
          privacy_consensi?: Json | null
          profilo_pubblico?: boolean | null
          quartiere?: string | null
          sesso?: string | null
          telefono?: string | null
          tipo_account?: string | null
          updated_at?: string
          user_id: string
          username?: string | null
        }
        Update: {
          avatar_url?: string | null
          bloccato?: boolean | null
          cap?: string | null
          citta?: string | null
          civico?: string | null
          cognome?: string | null
          created_at?: string
          data_nascita?: string | null
          email?: string | null
          email_verificata?: boolean | null
          id?: string
          indirizzo?: string | null
          lat?: number | null
          lon?: number | null
          mostra_email?: boolean | null
          mostra_telefono?: boolean | null
          newsletter?: boolean | null
          nome?: string | null
          nome_attivita?: string | null
          notifiche_email?: boolean | null
          notifiche_push?: boolean | null
          partita_iva?: string | null
          privacy_consensi?: Json | null
          profilo_pubblico?: boolean | null
          quartiere?: string | null
          sesso?: string | null
          telefono?: string | null
          tipo_account?: string | null
          updated_at?: string
          user_id?: string
          username?: string | null
        }
        Relationships: []
      }
      province: {
        Row: {
          codice_istat: string | null
          created_at: string | null
          id: string
          nome: string
          regione_id: string | null
          sigla: string
        }
        ComputedFields: never
        Insert: {
          codice_istat?: string | null
          created_at?: string | null
          id?: string
          nome: string
          regione_id?: string | null
          sigla: string
        }
        Update: {
          codice_istat?: string | null
          created_at?: string | null
          id?: string
          nome?: string
          regione_id?: string | null
          sigla?: string
        }
        Relationships: [
          {
            foreignKeyName: "province_regione_id_fkey"
            columns: ["regione_id"]
            isOneToOne: false
            referencedRelation: "regioni"
            referencedColumns: ["id"]
          },
        ]
      }
      quartieri: {
        Row: {
          area: string | null
          attivo: boolean | null
          comune_id: string | null
          created_at: string | null
          id: string
          lat: number | null
          lon: number | null
          nome: string
        }
        ComputedFields: never
        Insert: {
          area?: string | null
          attivo?: boolean | null
          comune_id?: string | null
          created_at?: string | null
          id?: string
          lat?: number | null
          lon?: number | null
          nome: string
        }
        Update: {
          area?: string | null
          attivo?: boolean | null
          comune_id?: string | null
          created_at?: string | null
          id?: string
          lat?: number | null
          lon?: number | null
          nome?: string
        }
        Relationships: [
          {
            foreignKeyName: "quartieri_comune_id_fkey"
            columns: ["comune_id"]
            isOneToOne: false
            referencedRelation: "comuni"
            referencedColumns: ["id"]
          },
        ]
      }
      recensioni: {
        Row: {
          annuncio_id: string
          commento: string | null
          created_at: string
          id: string
          utente_id: string
          voto: number
        }
        ComputedFields: never
        Insert: {
          annuncio_id: string
          commento?: string | null
          created_at?: string
          id?: string
          utente_id: string
          voto: number
        }
        Update: {
          annuncio_id?: string
          commento?: string | null
          created_at?: string
          id?: string
          utente_id?: string
          voto?: number
        }
        Relationships: [
          {
            foreignKeyName: "recensioni_annuncio_id_fkey"
            columns: ["annuncio_id"]
            isOneToOne: false
            referencedRelation: "annunci"
            referencedColumns: ["id"]
          },
        ]
      }
      regioni: {
        Row: {
          codice_istat: string | null
          created_at: string | null
          id: string
          nome: string
        }
        ComputedFields: never
        Insert: {
          codice_istat?: string | null
          created_at?: string | null
          id?: string
          nome: string
        }
        Update: {
          codice_istat?: string | null
          created_at?: string | null
          id?: string
          nome?: string
        }
        Relationships: []
      }
      routes_atm: {
        Row: {
          route_id: string
          route_long_name: string | null
          route_short_name: string | null
          route_type: number | null
        }
        ComputedFields: never
        Insert: {
          route_id: string
          route_long_name?: string | null
          route_short_name?: string | null
          route_type?: number | null
        }
        Update: {
          route_id?: string
          route_long_name?: string | null
          route_short_name?: string | null
          route_type?: number | null
        }
        Relationships: []
      }
      segnalazioni: {
        Row: {
          annuncio_id: string
          created_at: string
          gestita_da: string | null
          id: string
          motivo: string
          note: string | null
          stato: string
          utente_id: string
        }
        ComputedFields: never
        Insert: {
          annuncio_id: string
          created_at?: string
          gestita_da?: string | null
          id?: string
          motivo: string
          note?: string | null
          stato?: string
          utente_id: string
        }
        Update: {
          annuncio_id?: string
          created_at?: string
          gestita_da?: string | null
          id?: string
          motivo?: string
          note?: string | null
          stato?: string
          utente_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "segnalazioni_annuncio_id_fkey"
            columns: ["annuncio_id"]
            isOneToOne: false
            referencedRelation: "annunci"
            referencedColumns: ["id"]
          },
        ]
      }
      servizi: {
        Row: {
          categoria_id: string | null
          created_at: string
          descrizione: string | null
          id: string
          immagini: string[] | null
          operatore_id: string
          prezzo: number | null
          quartiere: string | null
          stato: string
          titolo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          categoria_id?: string | null
          created_at?: string
          descrizione?: string | null
          id?: string
          immagini?: string[] | null
          operatore_id: string
          prezzo?: number | null
          quartiere?: string | null
          stato?: string
          titolo: string
          updated_at?: string
        }
        Update: {
          categoria_id?: string | null
          created_at?: string
          descrizione?: string | null
          id?: string
          immagini?: string[] | null
          operatore_id?: string
          prezzo?: number | null
          quartiere?: string | null
          stato?: string
          titolo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "servizi_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "categorie"
            referencedColumns: ["id"]
          },
        ]
      }
      social_cron_token: {
        Row: {
          id: number
          token: string
        }
        ComputedFields: never
        Insert: {
          id?: number
          token?: string
        }
        Update: {
          id?: number
          token?: string
        }
        Relationships: []
      }
      social_post_logs: {
        Row: {
          created_at: string
          creation_id: string | null
          dettaglio: string | null
          esito: string
          evento_id: string | null
          id: string
          piattaforma: string
          risposta: Json | null
          tentativo: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          creation_id?: string | null
          dettaglio?: string | null
          esito: string
          evento_id?: string | null
          id?: string
          piattaforma: string
          risposta?: Json | null
          tentativo?: number | null
        }
        Update: {
          created_at?: string
          creation_id?: string | null
          dettaglio?: string | null
          esito?: string
          evento_id?: string | null
          id?: string
          piattaforma?: string
          risposta?: Json | null
          tentativo?: number | null
        }
        Relationships: []
      }
      stop_times_atm: {
        Row: {
          arrival_time: string | null
          departure_time: string | null
          stop_id: string
          stop_sequence: number
          trip_id: string
        }
        ComputedFields: never
        Insert: {
          arrival_time?: string | null
          departure_time?: string | null
          stop_id: string
          stop_sequence: number
          trip_id: string
        }
        Update: {
          arrival_time?: string | null
          departure_time?: string | null
          stop_id?: string
          stop_sequence?: number
          trip_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "stop_times_atm_stop_id_fkey"
            columns: ["stop_id"]
            isOneToOne: false
            referencedRelation: "fermate_atm"
            referencedColumns: ["stop_id"]
          },
          {
            foreignKeyName: "stop_times_atm_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips_atm"
            referencedColumns: ["trip_id"]
          },
        ]
      }
      trips_atm: {
        Row: {
          direction_id: number | null
          route_id: string | null
          trip_headsign: string | null
          trip_id: string
        }
        ComputedFields: never
        Insert: {
          direction_id?: number | null
          route_id?: string | null
          trip_headsign?: string | null
          trip_id: string
        }
        Update: {
          direction_id?: number | null
          route_id?: string | null
          trip_headsign?: string | null
          trip_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trips_atm_route_id_fkey"
            columns: ["route_id"]
            isOneToOne: false
            referencedRelation: "routes_atm"
            referencedColumns: ["route_id"]
          },
        ]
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
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      conta_partecipanti_evento: {
        Args: { _evento_id: string }
        Returns: {
          confermati: number
          forse: number
        }[]
      }
      count_group_members: { Args: { _gruppo_id: string }; Returns: number }
      fermate_con_linee: {
        Args: { stop_ids: string[] }
        Returns: {
          route_short_name: string
          route_type: number
          stop_id: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      incrementa_visualizzazioni: {
        Args: { _annuncio_id: string }
        Returns: undefined
      }
      incrementa_visualizzazioni_evento: {
        Args: { _evento_id: string }
        Returns: undefined
      }
      is_group_admin: {
        Args: { _gruppo_id: string; _user_id: string }
        Returns: boolean
      }
      is_group_creator: {
        Args: { _gruppo_id: string; _user_id: string }
        Returns: boolean
      }
      is_group_member: {
        Args: { _gruppo_id: string; _user_id: string }
        Returns: boolean
      }
      prossimi_arrivi: {
        Args: { _ora_corrente?: string; _stop_id: string }
        Returns: {
          arrival_time: string
          route_short_name: string
          route_type: number
          trip_headsign: string
          trip_id: string
        }[]
      }
      prossimi_arrivi_multi: {
        Args: { _ora_corrente?: string; _stop_ids: string[] }
        Returns: {
          arrival_time: string
          route_short_name: string
          route_type: number
          trip_headsign: string
          trip_id: string
        }[]
      }
      toggle_like_annuncio: {
        Args: { _annuncio_id: string; _user_id?: string }
        Returns: number
      }
      verify_email_by_address: { Args: { _email: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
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
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
