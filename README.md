# 🚀 Cultre Boat

### Everybody loves a good story, and we love to build them.

\<p align="center">   A creative studio experience for Design, Communication & Marketing. \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge\&logo=html5\&logoColor=white)" alt="HTML5" />   \<img src="[https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge\&logo=css3\&logoColor=white)" alt="CSS3" />   \<img src="[https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)" alt="JavaScript" />   \<img src="[https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white](https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge\&logo=netlify\&logoColor=white)" alt="Netlify" /> \</p>

---

## 📖 About The Project

**Cultre Boat** is a creative studio website based in Delhi, India, designed to bring ideas, storytelling, creativity, and digital experiences together.

The website represents the studio's creative identity through a modern, interactive, and visually engaging experience.

Built using HTML, CSS, and Vanilla JavaScript, the project focuses on clean architecture, responsive layouts, engaging interactions, and a distinctive visual identity.

It also features **Ride**, an AI-powered conversational assistant that allows visitors to interact with the studio.

## 📸 Website Screenshots

Explore the visual experience of Cultre Boat.

### 🏠 Homepage



### 👥 About Us



---

## ✨ Key Features

- **Modern UI/UX:** Unique visual identity with bold typography, creative layouts, and interactive elements.
- **Responsive Design:** Optimized experience across desktop, tablet, and mobile devices.
- **Creative Portfolio:** Showcase projects and creative work through an Instagram-inspired portfolio.
- **Interactive Lightbox:** View portfolio images in an expanded image viewer.
- **Moodboard:** Save and revisit creative inspiration through an interactive moodboard.
- **Ride AI Assistant:** AI-powered conversational assistant for engaging with website visitors.
- **About Section:** Dedicated sections introducing the founder and creative team.
- **Client Collaborations:** Showcase recent projects and collaborations.
- **Instagram Integration:** Display Instagram reels and creative content.
- **Contact Section:** Make it easy for visitors to connect and start a project.
- **Performance Focused:** Lightweight frontend architecture and optimized visual assets.

## 🛠️ Tech Stack

| Technology         | Purpose                                |
| ------------------ | -------------------------------------- |
| HTML5              | Website structure                      |
| CSS3               | Styling, layouts and responsive design |
| Vanilla JavaScript | Interactive functionality              |
| Node.js            | Development environment and testing    |
| Netlify Functions  | Serverless backend                     |
| Anthropic API      | AI-powered Ride assistant              |
| Netlify            | Hosting and deployment                 |
| Git & GitHub       | Version control                        |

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
│   ├── css/
│   ├── js/
│   │   ├── main.js
│   │   ├── about.js
│   │   ├── config.js
│   │   ├── store.js
│   │   ├── data/
│   │   ├── features/
│   │   └── lib/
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

### 2. Navigate to the Project Directory

```bash
cd cultre-boat
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

**Windows:**

```bash
copy .env.example .env
```

**macOS / Linux:**

```bash
cp .env.example .env
```

Add your API credentials to the `.env` file:

```env
ANTHROPIC_API_KEY=your_api_key_here
```

Keep your API keys private. Never expose credentials in frontend JavaScript or commit your `.env` file to GitHub.

### 5. Install Netlify CLI

```bash
npm install -g netlify-cli
```

### 6. Run the Development Server

```bash
netlify dev
```

Open the local development URL:

```text
http://localhost:8888
```

**Note:** Use Netlify CLI to run the project locally so that Netlify Functions, including the Ride assistant, work correctly.

## 🧪 Testing

Run the available test suite:

```bash
npm test
```

The Ride assistant tests are designed to use mocked API responses rather than paid API requests.

## 🚀 Deployment

Cultre Boat can be deployed using Netlify.

### Deploy Using GitHub and Netlify

1. Visit [Netlify](https://www.netlify.com/).
2. Sign in or create an account.
3. Connect your GitHub account.
4. Select the `cultre-boat` repository.
5. Configure the deployment settings according to your `netlify.toml` file.

For a setup where the static site is served from `public` and functions are in `netlify/functions`, the settings are:

| Setting             | Value                               |
| ------------------- | ----------------------------------- |
| Build command       | Leave empty if no build is required |
| Publish directory   | `public`                            |
| Functions directory | `netlify/functions`                 |

6. Add your required API key under Netlify environment variables:

```env
ANTHROPIC_API_KEY=your_api_key_here
```

7. Click **Deploy Site**.

Your website will be published with a Netlify URL.

For additional configuration details, refer to [`docs/SETUP.md`](docs/SETUP.md).

## 🎨 Customization

The project is organized into separate files to make customization easier.

| Customization         | Location                     |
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
- Never expose private API keys in frontend code.
- Keep `.env` excluded from version control.
- Configure production secrets through Netlify environment variables.
- Only use images and assets that you have permission to publish.

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome!

1. Fork the repository.

2. Create a feature branch:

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

## 🔮 Future Improvements

- Enhance AI assistant capabilities.
- Introduce advanced portfolio filtering.
- Add more interactive creative experiences.
- Improve accessibility and performance.
- Expand contact and project inquiry functionality.

## 👨‍💻 Developer

**Devansh**

- GitHub: [@devanshcodex](https://github.com/devanshcodex)
- Repository: [Cultre Boat](https://github.com/devanshcodex/cultre-boat)

---

\<p align="center">
&#x20; \<strong>Made with creativity, passion, and code. ❤️\</strong>
&#x20; \<br />
&#x20; \<sub>© Cultre Boat. All rights reserved to their respective owners.\</sub>
\</p>
