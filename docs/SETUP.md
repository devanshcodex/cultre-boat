# Setup guide: API key, GitHub, Netlify

## 1. Get your Claude API key
1. Go to **console.anthropic.com** and sign in.
2. Add a payment method / credits under **Billing**. Then set a **monthly spend limit** so a surprise can never cost more than you choose.
3. Open **API keys → Create key**, name it `cultre-boat-ride`, and copy it. You only see it once.

**Treat the key like a password.** Never paste it into the website code, a chat, an email or a public GitHub repo.
If it is ever exposed, delete it in the console and create a new one.

## 2. Test Ride on your computer
1. Install Node.js 18+ from nodejs.org.
2. In the project folder:
   ```bash
   npm install -g netlify-cli
   copy .env.example .env        # Mac/Linux: cp .env.example .env
   ```
3. Open `.env` in a text editor and replace `paste-your-key-here` with your key. Save.
4. Run `netlify dev` and open the address it prints (http://localhost:8888).
5. Click **Talk to Ride** and ask something. The badge in the chat header should say **AI**.
   If it answers with "I'm offline right now", check the key in `.env` and look at the terminal for the error.

`.env` is listed in `.gitignore`, so it is never uploaded to GitHub.

## 3. Put the project on GitHub
1. Create a free account at **github.com**, then click **New repository**. Name it `cultre-boat`.
   Keep it **Private** if the photos are not yet cleared for public sharing. Do **not** tick "Add a README".
2. In the project folder run:
   ```bash
   git init
   git add .
   git status                 # check that ".env" is NOT in the list
   git commit -m "Cultre Boat website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/cultre-boat.git
   git push -u origin main
   ```
   (GitHub will ask you to sign in the first time.)
3. Later, after any change: `git add .` → `git commit -m "what you changed"` → `git push`.

## 4. Publish on Netlify
1. Create a free account at **netlify.com** (sign up with GitHub).
2. **Add new site → Import an existing project → GitHub**, then choose the `cultre-boat` repository.
3. Build settings come from `netlify.toml`, so leave them as shown:
   - Build command: *(empty)*
   - Publish directory: `public`
   - Functions directory: `netlify/functions`
4. Before the first deploy, open **Site configuration → Environment variables → Add a variable**:
   - Key: `ANTHROPIC_API_KEY`  Value: your key  (Scopes: all, including Functions)
5. Click **Deploy**. In a minute you get a `something.netlify.app` address.
6. Open the site, click **Talk to Ride**, and ask a question. The badge should say **AI**.

If you added the variable after deploying, go to **Deploys → Trigger deploy → Deploy site** so the function picks it up.

### Custom domain (optional)
Netlify → **Domain management → Add a domain**, then follow the DNS steps. HTTPS is automatic.

## 5. Updating the site later
Edit files → `git add . && git commit -m "..." && git push`. Netlify redeploys automatically.

## Troubleshooting
| Problem | Fix |
| --- | --- |
| Ride says "offline" on the live site | Check `ANTHROPIC_API_KEY` is set in Netlify and redeploy. Check **Logs → Functions → ride**. |
| Error mentions the model | Set `RIDE_MODEL` (Netlify environment variable) to a model name available on your account. |
| Page is blank locally | Don't open `index.html` directly; run `netlify dev`. |
| Reels don't play | They need internet and a public reel. |
| `git push` rejected | Run `git pull origin main --rebase`, then push again. |
