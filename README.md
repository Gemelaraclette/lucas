# Duo Brezhoneg

Application d'apprentissage du breton façon Duolingo. Next.js (App Router) +
TypeScript + Tailwind CSS + Supabase (Auth + Postgres).

## Sprint 1 — fondations

- Schéma de base de données (courses/units/lessons/vocabulary/exercises,
  profiles, user_progress) avec RLS sur les données utilisateur.
- Moteur d'exercices (`ExerciseRunner`) : QCM + réordonnement, correction
  normalisée (apostrophes bretonnes, casse), gestion des cœurs/XP, feedback
  pédagogique sur les mutations consonantiques.
- Unité "Salutations" (leçon "Salutations de base", 9 exercices) prête à
  être seedée.
- Auth email/password (Supabase), page `/learn` (skill tree) et
  `/lesson/[lessonId]` (session d'exercices).

## Setup

1. Créer un projet [Supabase](https://supabase.com).
2. Copier `.env.example` vers `.env.local` et renseigner :
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (uniquement pour le seed, ne jamais exposer côté client)
3. Appliquer les migrations SQL dans `supabase/migrations/` (via le SQL
   Editor de Supabase, ou `supabase db push` si la CLI est configurée).
4. Installer les dépendances puis seeder le contenu :

```bash
npm install
npm run seed
```

5. Lancer le serveur de développement :

```bash
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) — la page d'accueil
redirige vers `/login` (ou `/learn` si déjà connecté).

## Structure

```
/app
  /(auth)/login, /(auth)/signup   pages + server actions Supabase Auth
  /learn, /learn/[courseId]       skill tree
  /lesson/[lessonId]              session d'exercices
/components
  /exercises   QcmExercise, ReorderExercise, ExerciseRunner
  /ui          HeartsBar, XPBar, StreakBadge, LessonCard, SkillTree
/lib
  /supabase    clients browser/server + middleware de session
  /exercises   correction des réponses, mutations bretonnes, cœurs/XP
  /learn       construction du skill tree à partir de la progression
/types         types DB + exercices
/supabase/migrations   schéma SQL + RLS + trigger de création de profil
/scripts/seed.ts       seed de l'unité "Salutations"
```
