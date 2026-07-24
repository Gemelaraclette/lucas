export type ExerciseType = "qcm" | "association" | "completion" | "reorder";
export type LessonStatus = "locked" | "available" | "completed";

// Row/Insert/Update shapes are inlined as object literals (rather than
// referencing named interfaces) because @supabase/supabase-js's generic
// inference for `Database["public"]` requires each table to structurally
// satisfy `Record<string, unknown>` — named interfaces don't get the
// implicit index-signature treatment anonymous object literals do, which
// silently collapses every query result to `never` under strict mode.
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          username: string | null;
          hearts: number;
          xp: number;
          streak: number;
          last_activity_date: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          username?: string | null;
          hearts?: number;
          xp?: number;
          streak?: number;
          last_activity_date?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          username?: string | null;
          hearts?: number;
          xp?: number;
          streak?: number;
          last_activity_date?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      courses: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          order_index: number;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          order_index: number;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          order_index?: number;
        };
        Relationships: [];
      };
      units: {
        Row: {
          id: string;
          course_id: string;
          title: string;
          order_index: number;
        };
        Insert: {
          id?: string;
          course_id: string;
          title: string;
          order_index: number;
        };
        Update: {
          id?: string;
          course_id?: string;
          title?: string;
          order_index?: number;
        };
        Relationships: [
          {
            foreignKeyName: "units_course_id_fkey";
            columns: ["course_id"];
            isOneToOne: false;
            referencedRelation: "courses";
            referencedColumns: ["id"];
          },
        ];
      };
      lessons: {
        Row: {
          id: string;
          unit_id: string;
          title: string;
          order_index: number;
        };
        Insert: {
          id?: string;
          unit_id: string;
          title: string;
          order_index: number;
        };
        Update: {
          id?: string;
          unit_id?: string;
          title?: string;
          order_index?: number;
        };
        Relationships: [
          {
            foreignKeyName: "lessons_unit_id_fkey";
            columns: ["unit_id"];
            isOneToOne: false;
            referencedRelation: "units";
            referencedColumns: ["id"];
          },
        ];
      };
      vocabulary: {
        Row: {
          id: string;
          breton: string;
          francais: string;
          ipa: string | null;
          audio_url: string | null;
          category: string | null;
          mutation_notes: string | null;
        };
        Insert: {
          id?: string;
          breton: string;
          francais: string;
          ipa?: string | null;
          audio_url?: string | null;
          category?: string | null;
          mutation_notes?: string | null;
        };
        Update: {
          id?: string;
          breton?: string;
          francais?: string;
          ipa?: string | null;
          audio_url?: string | null;
          category?: string | null;
          mutation_notes?: string | null;
        };
        Relationships: [];
      };
      exercises: {
        Row: {
          id: string;
          lesson_id: string;
          type: ExerciseType;
          prompt: string;
          correct_answer: string;
          options: string[] | null;
          vocabulary_id: string | null;
          order_index: number;
        };
        Insert: {
          id?: string;
          lesson_id: string;
          type: ExerciseType;
          prompt: string;
          correct_answer: string;
          options?: string[] | null;
          vocabulary_id?: string | null;
          order_index: number;
        };
        Update: {
          id?: string;
          lesson_id?: string;
          type?: ExerciseType;
          prompt?: string;
          correct_answer?: string;
          options?: string[] | null;
          vocabulary_id?: string | null;
          order_index?: number;
        };
        Relationships: [
          {
            foreignKeyName: "exercises_lesson_id_fkey";
            columns: ["lesson_id"];
            isOneToOne: false;
            referencedRelation: "lessons";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "exercises_vocabulary_id_fkey";
            columns: ["vocabulary_id"];
            isOneToOne: false;
            referencedRelation: "vocabulary";
            referencedColumns: ["id"];
          },
        ];
      };
      user_progress: {
        Row: {
          user_id: string;
          lesson_id: string;
          status: LessonStatus;
          score: number | null;
          completed_at: string | null;
        };
        Insert: {
          user_id: string;
          lesson_id: string;
          status?: LessonStatus;
          score?: number | null;
          completed_at?: string | null;
        };
        Update: {
          user_id?: string;
          lesson_id?: string;
          status?: LessonStatus;
          score?: number | null;
          completed_at?: string | null;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Course = Database["public"]["Tables"]["courses"]["Row"];
export type Unit = Database["public"]["Tables"]["units"]["Row"];
export type Lesson = Database["public"]["Tables"]["lessons"]["Row"];
export type Vocabulary = Database["public"]["Tables"]["vocabulary"]["Row"];
export type Exercise = Database["public"]["Tables"]["exercises"]["Row"];
export type UserProgress = Database["public"]["Tables"]["user_progress"]["Row"];
