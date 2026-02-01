# Coda - Code Reading Practice Platform

A full-stack web application where users practice reading code snippets by either explaining what the code does or predicting its output. An LLM grades their answers and provides feedback.

## Tech Stack

- **Frontend & Backend**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Database & Auth**: Supabase (PostgreSQL with SSR)
- **LLM**: OpenRouter API
- **Styling**: Tailwind CSS + Custom CSS

## Features

- 🔐 Secure authentication with Supabase
- 📖 Two practice modes: Explain code or Predict output
- 🎯 Multiple languages: Python, JavaScript, Java, C++
- 📊 Difficulty levels: Easy, Medium, Hard
- 🤖 AI-powered grading with detailed feedback
- 📈 Practice history and progress tracking
- 🎨 Modern, responsive UI with code-focused design

## Prerequisites

- Node.js 18+ and npm
- A Supabase account (free tier works)
- An OpenRouter API key (free tier available)

## Setup Instructions

### 1. Clone and Install

```bash
cd coda
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **Settings** → **API** and copy:
   - Project URL
   - `anon` public key

3. In the Supabase dashboard, go to **SQL Editor** and run:
   - First, execute `supabase/schema.sql` to create tables
   - Then, execute `supabase/seed.sql` to populate snippets

### 3. Get OpenRouter API Key

1. Sign up at [openrouter.ai](https://openrouter.ai)
2. Go to **Keys** and create a new API key
3. The free tier includes access to free models like `meta-llama/llama-3.2-3b-instruct:free`

### 4. Configure Environment Variables

Create `.env.local` in the project root:

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# OpenRouter API Key
OPENROUTER_API_KEY=your_openrouter_api_key
```

Replace the placeholder values with your actual credentials.

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
coda/
├── app/
│   ├── api/
│   │   ├── attempts/route.ts      # Save/fetch user attempts
│   │   ├── grade/route.ts          # Grade answers with LLM
│   │   └── snippets/random/route.ts # Fetch random snippet
│   ├── dashboard/page.tsx          # User dashboard
│   ├── history/page.tsx            # Practice history
│   ├── login/page.tsx              # Login page
│   ├── practice/page.tsx           # Main practice interface
│   ├── result/page.tsx             # Show grading results
│   ├── signup/page.tsx             # Signup page
│   ├── globals.css                 # Global styles
│   ├── layout.tsx                  # Root layout
│   └── page.tsx                    # Landing page
├── components/
│   ├── CodeBlock.tsx               # Code display component
│   └── LogoutButton.tsx            # Logout functionality
├── lib/
│   ├── openrouter.ts               # OpenRouter integration
│   └── supabase.ts                 # Supabase client utilities
├── supabase/
│   ├── schema.sql                  # Database schema
│   └── seed.sql                    # Seed data (30 snippets)
├── middleware.ts                   # Route protection
└── package.json
```

## Database Schema

### `snippets` table
- Stores code snippets for practice
- Fields: language, difficulty, title, code, mode, expected_answer, tags

### `attempts` table
- Stores user practice attempts
- Fields: user_id, snippet_id, user_answer, score, feedback
- Protected by RLS (users can only see their own attempts)

## Security Features

- ✅ Server-side session validation
- ✅ Row Level Security (RLS) policies
- ✅ Protected API routes
- ✅ Middleware-based route protection
- ✅ Never trusts client-provided user_id

## Deploy to Vercel

1. Push your code to GitHub
2. Import the repository in Vercel
3. Add environment variables in Vercel project settings
4. Deploy!

Vercel automatically:
- Detects Next.js
- Installs dependencies
- Builds the project
- Deploys to a production URL

## Usage

1. **Sign up** for an account
2. **Choose** language, difficulty, and mode
3. **Read** the code snippet
4. **Submit** your answer (explanation or prediction)
5. **Review** AI feedback and score
6. **Track** progress in history

## Grading

The app uses OpenRouter's LLM API (default: Llama 3.2 3B) to grade answers based on:
- **Explain mode**: Correctness, completeness, and clarity
- **Predict mode**: Accuracy and precision

Scores range from 0-100 with detailed feedback.

## Customization

### Add More Snippets

Add entries to `supabase/seed.sql` following the existing format, then run the SQL in Supabase SQL Editor.

### Change LLM Model

Edit `lib/openrouter.ts` and change the model to any available on OpenRouter (e.g., `gpt-4` for better accuracy).

### Modify Difficulty Levels

Edit the select options in `app/practice/page.tsx` and add corresponding snippets to the database.

## Troubleshooting

### "No snippets found"
- Make sure you ran both `schema.sql` and `seed.sql`
- Check that snippets match your selected language/difficulty

### Authentication errors
- Verify `.env.local` has correct Supabase credentials
- Ensure `NEXT_PUBLIC_` prefix is used for public variables

### Grading fails
- Verify OpenRouter API key is correct
- Check you have credits/access to the model
- Review network console for API errors

## License

MIT

## Contributing

This is an MVP. Feel free to fork and extend with features like:
- More languages (Go, Rust, etc.)
- Leaderboards
- Streak tracking
- Social features
- Custom snippet uploads
