/**
 * Seeds the "Breton pour débutants" course with the "Salutations" unit
 * (lesson "Salutations de base"): vocabulary + exercises.
 *
 * Usage: npm run seed
 * Requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (the
 * service role key bypasses RLS, needed since content tables are seeded
 * outside of any user session).
 */
import { createClient } from "@supabase/supabase-js";
import type { Database } from "../types/database";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in the environment.",
  );
  process.exit(1);
}

const supabase = createClient<Database>(supabaseUrl, serviceRoleKey);

const VOCABULARY = [
  { breton: "Demat", francais: "Bonjour", mutation_notes: null },
  { breton: "Kenavo", francais: "Au revoir", mutation_notes: null },
  { breton: "Trugarez", francais: "Merci", mutation_notes: null },
  {
    breton: "Mat an traoù ?",
    francais: "Ça va ?",
    mutation_notes: 'littéralement "les choses vont bien ?"',
  },
  { breton: "Ya", francais: "Oui", mutation_notes: null },
  { breton: "Ket", francais: "Non", mutation_notes: null },
  { breton: "Digarezit", francais: "Excusez-moi", mutation_notes: null },
  {
    breton: "Noz vat",
    francais: "Bonne nuit",
    mutation_notes: 'mutation douce de "noz mat"',
  },
] as const;

async function main() {
  console.log("Seeding course...");
  let { data: course } = await supabase
    .from("courses")
    .select("*")
    .eq("name", "Breton pour débutants")
    .maybeSingle();

  if (!course) {
    const { data: inserted, error } = await supabase
      .from("courses")
      .insert({
        name: "Breton pour débutants",
        description: "Apprends les bases du breton, pas à pas.",
        order_index: 1,
      })
      .select()
      .single();
    if (error || !inserted) throw error ?? new Error("Failed to create course");
    course = inserted;
  }

  await createRest(course.id);
}

async function createRest(courseId: string) {
  console.log("Seeding unit...");
  let { data: unit } = await supabase
    .from("units")
    .select("*")
    .eq("course_id", courseId)
    .eq("title", "Salutations")
    .maybeSingle();

  if (!unit) {
    const { data: insertedUnit, error } = await supabase
      .from("units")
      .insert({ course_id: courseId, title: "Salutations", order_index: 1 })
      .select()
      .single();
    if (error || !insertedUnit) throw error ?? new Error("Failed to create unit");
    unit = insertedUnit;
  }

  console.log("Seeding lesson...");
  let { data: lesson } = await supabase
    .from("lessons")
    .select("*")
    .eq("unit_id", unit.id)
    .eq("title", "Salutations de base")
    .maybeSingle();

  if (!lesson) {
    const { data: insertedLesson, error } = await supabase
      .from("lessons")
      .insert({ unit_id: unit.id, title: "Salutations de base", order_index: 1 })
      .select()
      .single();
    if (error || !insertedLesson) throw error ?? new Error("Failed to create lesson");
    lesson = insertedLesson;
  }

  console.log("Seeding vocabulary...");
  const vocabById = new Map<string, string>();
  for (const entry of VOCABULARY) {
    let { data: vocab } = await supabase
      .from("vocabulary")
      .select("*")
      .eq("breton", entry.breton)
      .maybeSingle();

    if (!vocab) {
      const { data: insertedVocab, error } = await supabase
        .from("vocabulary")
        .insert({
          breton: entry.breton,
          francais: entry.francais,
          category: "salutations",
          mutation_notes: entry.mutation_notes,
        })
        .select()
        .single();
      if (error || !insertedVocab) throw error ?? new Error("Failed to create vocabulary");
      vocab = insertedVocab;
    }
    vocabById.set(entry.breton, vocab.id);
  }

  console.log("Seeding exercises...");
  const exercises = [
    {
      type: "qcm" as const,
      prompt: 'Comment dit-on "Bonjour" en breton ?',
      correct_answer: "Demat",
      options: ["Demat", "Kenavo", "Trugarez", "Ya"],
      vocabulary_id: vocabById.get("Demat"),
      order_index: 1,
    },
    {
      type: "qcm" as const,
      prompt: 'Que signifie "Kenavo" ?',
      correct_answer: "Au revoir",
      options: ["Bonjour", "Au revoir", "Merci", "Non"],
      vocabulary_id: vocabById.get("Kenavo"),
      order_index: 2,
    },
    {
      type: "qcm" as const,
      prompt: 'Comment dit-on "Merci" en breton ?',
      correct_answer: "Trugarez",
      options: ["Digarezit", "Ket", "Trugarez", "Noz vat"],
      vocabulary_id: vocabById.get("Trugarez"),
      order_index: 3,
    },
    {
      type: "qcm" as const,
      prompt: 'Que signifie "Ya" ?',
      correct_answer: "Oui",
      options: ["Oui", "Non", "Bonjour", "Excusez-moi"],
      vocabulary_id: vocabById.get("Ya"),
      order_index: 4,
    },
    {
      type: "qcm" as const,
      prompt: 'Comment dit-on "Non" en breton ?',
      correct_answer: "Ket",
      options: ["Ket", "Ya", "Kenavo", "Demat"],
      vocabulary_id: vocabById.get("Ket"),
      order_index: 5,
    },
    {
      type: "qcm" as const,
      prompt: 'Que signifie "Digarezit" ?',
      correct_answer: "Excusez-moi",
      options: ["Bonne nuit", "Excusez-moi", "Ça va ?", "Merci"],
      vocabulary_id: vocabById.get("Digarezit"),
      order_index: 6,
    },
    {
      type: "reorder" as const,
      prompt: 'Remets les mots dans l\'ordre pour former "Ça va ?" en breton',
      correct_answer: "Mat an traoù ?",
      options: ["traoù", "?", "Mat", "an"],
      vocabulary_id: vocabById.get("Mat an traoù ?"),
      order_index: 7,
    },
    {
      type: "reorder" as const,
      prompt: 'Remets les mots dans l\'ordre pour former "Bonne nuit" en breton',
      correct_answer: "Noz vat",
      options: ["vat", "Noz"],
      vocabulary_id: vocabById.get("Noz vat"),
      order_index: 8,
    },
    {
      // Demonstrates mutation-aware correction: "Noz mat" (dictionary form)
      // is accepted as equivalent to the taught mutated form "Noz vat".
      type: "qcm" as const,
      prompt: 'Comment dit-on "Bonne nuit" en breton ?',
      correct_answer: "Noz vat",
      options: ["Noz vat", "Noz mat", "Demat", "Trugarez"],
      vocabulary_id: vocabById.get("Noz vat"),
      order_index: 9,
    },
  ];

  for (const exercise of exercises) {
    const { data: existing } = await supabase
      .from("exercises")
      .select("id")
      .eq("lesson_id", lesson.id)
      .eq("order_index", exercise.order_index)
      .maybeSingle();

    if (existing) {
      await supabase.from("exercises").update(exercise).eq("id", existing.id);
    } else {
      await supabase.from("exercises").insert({ ...exercise, lesson_id: lesson.id });
    }
  }

  console.log(`Seeded ${exercises.length} exercises for lesson "${lesson.title}".`);
}

main()
  .then(() => {
    console.log("Done.");
    process.exit(0);
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
