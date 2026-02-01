# Coda - Quick Start Guide

## 🚀 Get Running in 5 Minutes

### Step 1: Install Dependencies
```bash
cd coda
npm install
```

### Step 2: Set Up Supabase
1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Wait for the project to finish setting up (2-3 minutes)
4. Go to **Settings** → **API** in the left sidebar
5. Copy:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public** key (under "Project API keys")

6. Go to **SQL Editor** in the left sidebar
7. Click **New Query**
8. Copy the contents of `supabase/schema.sql` and paste, then click **Run**
9. Click **New Query** again
10. Copy the contents of `supabase/seed.sql` and paste, then click **Run**

### Step 3: Get OpenRouter API Key
1. Go to [openrouter.ai](https://openrouter.ai)
2. Sign up (it's free)
3. Click on your profile → **Keys**
4. Click **Create Key**
5. Copy the API key

### Step 4: Create Environment File
Create a file named `.env.local` in the `coda` folder with this content:

```bash
NEXT_PUBLIC_SUPABASE_URL=paste_your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=paste_your_supabase_anon_key_here
OPENROUTER_API_KEY=paste_your_openrouter_key_here
```

**Important**: Replace the placeholder text with your actual values from steps 2 and 3!

### Step 5: Run the App
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Step 6: Create an Account and Start Practicing!
1. Click **Get Started**
2. Enter an email and password (minimum 6 characters)
3. Click **Sign Up**
4. You'll be redirected to the dashboard
5. Click **Start Practice**
6. Choose your settings and click **Get Challenge**
7. Answer the question and click **Submit Answer**

## 🎯 What You Get

- ✅ Full authentication system
- ✅ 30 pre-loaded code snippets
- ✅ AI-powered grading
- ✅ Practice history tracking
- ✅ Multiple languages and difficulties
- ✅ Two practice modes (explain vs predict)

## ⚡ Test Credentials (Development Only)

For quick testing, you can create any account - Supabase allows instant signups.

Example:
- Email: `test@example.com`
- Password: `test123`

## 🐛 Troubleshooting

**"Invalid credentials"**: Check your `.env.local` file has the right values

**"No snippets found"**: Make sure you ran both SQL files in Supabase

**Page won't load**: Make sure `npm run dev` is running and check the terminal for errors

**Can't authenticate**: Verify your Supabase URL starts with `https://` and ends with `.supabase.co`

## 📦 What's Included

- `/app` - All pages and API routes
- `/components` - Reusable React components
- `/lib` - Utilities (Supabase client, OpenRouter)
- `/supabase` - Database schema and seed data
- `middleware.ts` - Route protection

## 🚢 Deploy to Production

See the main README.md for Vercel deployment instructions.

## 💡 Tips

- Start with **Easy** difficulty to understand the flow
- Try both **Explain** and **Predict** modes
- Check the **History** page to see your progress
- The AI grading is lenient - focus on learning!

---

**Need help?** Check the full README.md for detailed documentation.
