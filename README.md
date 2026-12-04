# 🚀 Cultre Boat

### Everybody loves a good story, and we love to build them.

A creative studio website for Design, Communication & Marketing.

\





\


---

## 🌐 Live Demo

**Live Website:** [https://cultreboaat.netlify.app/](https://cultreboaat.netlify.app/)

**GitHub Repository:** [https://github.com/devanshcodex/cultre-boat](https://github.com/devanshcodex/cultre-boat)

---

## 📖 About The Project

**Cultre Boat** is a creative studio website based in Delhi, India, built around the idea that every brand has a story worth telling.

The platform showcases the studio's creative identity across Design, Communication, and Marketing through a visually engaging and interactive digital experience.

Developed using HTML5, CSS3, and Vanilla JavaScript, the project focuses on creative storytelling, responsive design, smooth interactions, and a distinctive visual identity.

The website also features **Ride**, an AI-powered conversational assistant integrated using the OpenRouter API, allowing visitors to interact with the studio through an intelligent chat experience.

## 📸 Website Screenshots

### 🏠 Homepage
https://github.com/devanshcodex/cultre-boat/blob/main/screenshots/about.png?raw=true


### 👥 About Us



---

## ✨ Features

- **Modern UI/UX:** Distinctive visual identity with bold typography, creative layouts, and interactive elements.
- **Responsive Design:** Optimized for desktop, tablet, and mobile devices.
- **Creative Portfolio:** Instagram-inspired portfolio showcasing creative projects.
- **Interactive Lightbox:** Explore portfolio images in an expanded image viewer.
- **Moodboard:** Save and revisit creative inspiration through an interactive moodboard.
- **Ride AI Assistant:** AI-powered conversational assistant using OpenRouter API.
- **Studio Introduction:** Dedicated sections for the founder and creative team.
- **Client Collaborations:** Showcase recent projects and collaborations.
- **Instagram Integration:** Display Instagram reels and creative content.
- **Contact Section:** Allow visitors to connect with the studio and discuss projects.
- **Performance Focused:** Lightweight frontend architecture with optimized assets.

## 🛠️ Tech Stack

| Technology         | Purpose                        |
| ------------------ | ------------------------------ |
| HTML5              | Website structure              |
| CSS3               | Styling and responsive layouts |
| Vanilla JavaScript | Interactive functionality      |
| Node.js            | Runtime and testing            |
| Netlify Functions  | Serverless backend             |
| OpenRouter API     | AI-powered Ride assistant      |
| Netlify            | Hosting and deployment         |
| Git & GitHub       | Version control                |

## 📂 Project Structure

```text
cultre-boat/
│
├── docs/
│   └── SETUP.md
│
├── netlify/
│   ├── functions/
│   │   └── ride.js
│   └── lib/
│       ├── ride-prompt.js
│       └── ride-chat.test.js
│
├── public/
│   ├── index.html
│   ├── about.html
│   │
│   ├── css/
│   │   ├── base.css
│   │   ├── layout.css
│   │   ├── work-feed.css
│   │   ├── recent-clients.css
│   │   ├── contact.css
│   │   ├── moodboard.css
│   │   ├── lightbox.css
│   │   ├── ride-chat.css
│   │   ├── about.css
│   │   └── responsive.css
│   │
│   ├── js/
│   │   ├── main.js
│   │   ├── about.js
│   │   ├── config.js
│   │   ├── store.js
│   │   ├── data/
│   │   ├── features/
│   │   └── lib/
│   │
│   └── assets/
│
├── screenshots/
│   ├── homepage.png
│   └── about.png
│
├── netlify.toml
├── package.json
├── package-lock.json
├── .env.example
├── .gitignore
└── README.md
```

## ⚙️ Getting Started

Follow these steps to run Cultre Boat locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm
- [Git](https://git-scm.com/)
- [Netlify CLI](https://docs.netlify.com/cli/get-started/)

### 1. Clone the Repository

```bash
git clone https://github.com/devanshcodex/cultre-boat.git
```

### 2. Navigate to the Project

```bash
cd cultre-boat
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Install Netlify CLI

```bash
npm install -g netlify-cli
```

### 5. Configure Environment Variables

Create a `.env` file in the project root.

**Windows:**

```bash
copy .env.example .env
```

**macOS / Linux:**

```bash
cp .env.example .env
```

Add your OpenRouter API key to the `.env` file:

```env
OPENROUTER_API_KEY=your_openrouter_api_key_here
```

Get your API key from [OpenRouter](https://openrouter.ai/).

**Important:** Keep your API key private. Never expose it in frontend JavaScript or commit your `.env` file to GitHub.

### 6. Start the Development Server

```bash
netlify dev
```

Open the local development URL:

```text
http://localhost:8888
```

**Note:** Use Netlify CLI instead of opening `index.html` directly so that serverless functions, including the Ride AI assistant, work correctly.

## 🧪 Testing

Run the available test suite:

```bash
npm test
```

The Ride server tests use mocked API responses to avoid unnecessary API requests.

## 🚀 Deployment

Cultre Boat is configured for deployment using Netlify.

### Deploy Using GitHub and Netlify

1. Visit [Netlify](https://www.netlify.com/).
2. Sign in or create an account.
3. Connect your GitHub account.
4. Import the `cultre-boat` repository.
5. Configure the deployment settings according to `netlify.toml`.

For a static deployment with the current project structure:

| Setting             | Value                               |
| ------------------- | ----------------------------------- |
| Build command       | Leave empty if no build is required |
| Publish directory   | `public`                            |
| Functions directory | `netlify/functions`                 |

6. Open **Site Configuration → Environment Variables** in Netlify.
7. Add your OpenRouter API key:

```env
OPENROUTER_API_KEY=your_openrouter_api_key_here
```

8. Save the environment variable.
9. Deploy or trigger a new deployment.

Your website will be published through Netlify.

For additional configuration details, refer to [`docs/SETUP.md`](docs/SETUP.md).

## 🎨 Customization

| What to Customize     | File Location                |
| --------------------- | ---------------------------- |
| Portfolio projects    | `public/js/data/work.js`     |
| Instagram reels       | `public/js/data/reels.js`    |
| Recent collaborations | `public/js/data/recent.js`   |
| Team information      | `public/js/data/team.js`     |
| Ride AI knowledge     | `netlify/lib/ride-prompt.js` |
| Website styling       | `public/css/`                |
| Contact configuration | `public/js/config.js`        |

## 🔐 Security

- Store API credentials in environment variables.
- Never expose OpenRouter API keys in frontend code.
- Keep `.env` excluded from version control.
- Use Netlify environment variables for production deployment.
- Never commit private credentials to GitHub.

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome!

1. Fork this repository.

2. Create a new branch:

   ```bash
   git checkout -b feature/your-feature-name
   ```

3. Make your changes.

4. Commit your changes:

   ```bash
   git commit -m "Add: your feature description"
   ```

5. Push your branch:

   ```bash
   git push origin feature/your-feature-name
   ```

6. Open a Pull Request.

## 👨‍💻 Developer

**Devansh**

- GitHub: [@devanshcodex](https://github.com/devanshcodex)
- Repository: [Cultre Boat](https://github.com/devanshcodex/cultre-boat)
- Live Website: [cultreboaat.netlify.app](https://cultreboaat.netlify.app/)

---

\<p align="center">   \<strong>Made with creativity, passion, and code. ❤️\</strong>   \<br />   © Cultre Boat. All rights reserved to their respective owners. \</p>
