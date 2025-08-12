# Rando 🚀

**Rando** is a fully AI-powered, no-prebuilt-page UI builder that takes *any* URL and spits out a fully styled, ready-to-run web app — from scratch.  
No templates. No limits. Just drop in a URL, and let AI cook. 🍳

---

## ✨ Features
- **Zero Templates** – Every app is built fresh, no pre-made layouts.
- **AI-Generated UI** – HTML + Tailwind CSS + optional JavaScript.
- **Dynamic Prompting** – Converts URLs into intelligent build prompts.
- **Auto Icons** – FontAwesome integration for crisp, ready-to-go icons.
- **Smart Layouts** – Centered, responsive, and never hugging the edges.
- **Random Placeholders** – Automatic avatar, building, and object placeholders from [RandomUser API](https://randomuser.me) and other sources.
- **Works Anywhere** – Drop generated HTML & JS into any React app using `dangerouslySetInnerHTML`.

---

## 📦 Tech Stack
- **Next.js 15** (App Router)
- **Tailwind CSS**
- **FontAwesome Icons**
- **Google Generative AI (Gemini 2.0)**
- **TypeScript**
- **Zod**

---

## 🔥 Quick Start

1. **Clone the repo**
   ```bash
   git clone https://github.com/ramo-dev/rando.git
   cd rando
    ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file:

   ```env
   GOOGLE_GENERATIVE_AI_API_KEY=your_api_key_here
   ```

4. **Run the dev server**

   ```bash
   npm run dev
   ```

5. **Open in browser**

   ```
   http://localhost:3000
   ```

---

## 🎯 Usage

1. Go to `http://localhost:3000/[your-url-here]`
2. Watch as Rando:

   * Converts your URL into an AI prompt.
   * Generates a **brand new UI**.
   * Injects the content directly into your app.

---

## 🛠 Example

* Input: `http://localhost:3000/Pomodoro_Technique`
* Output: Fully styled Pomodoro timer app with centered layout, smooth typography, and interactive JavaScript.

---

## 📷 Placeholder Sources

* **Avatars:** [RandomUser API](https://randomuser.me)
* **Buildings:** [Unsplash Buildings Collection](https://unsplash.com/collections)
* **Objects:** [Unsplash Objects Collection](https://unsplash.com/collections)

---

## 📄 License

MIT License — Feel free to fork, hack, and make it your own.

