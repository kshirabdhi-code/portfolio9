# Kshirabdhi Tanaya Sahu's Portfolio

A "Vintage Disney / Princess Diaries" themed personal portfolio that features a Groq-powered AI Royal Advisor.

## Features
- **Magical Theming**: Ornate fonts, parchment backgrounds, scroll-reveal animations, and moving sparkles.
- **Interactive AI Chatbot**: A custom Groq-powered minimizable chatbot that answers questions based on the resume.

## Local Setup
1. Make sure you have [Node.js](https://nodejs.org/) installed.
2. Clone this repository and open the folder in your terminal.
3. Run `npm install` to install backend dependencies.
4. Create a `.env` file in the root folder and add your Groq API key:
   ```env
   GROQ_API_KEY=your_api_key_here
   ```
5. Run `npm start`.
6. Go to `http://localhost:3000` in your web browser.

## Deployment on Render
This project is configured to be an easily deployable "Web Service" on [Render](https://render.com/).

1. Push your code to GitHub. Make sure you don't commit your `.env` file (it is ignored via `.gitignore`).
2. Go to Render Dashboard.
3. Click "New" -> "Web Service".
4. Connect this GitHub repository.
5. Set the **Build Command** to: `npm install`
6. Set the **Start Command** to: `npm start`
7. In the **Environment Variables** section, add `GROQ_API_KEY` and set the value to your Groq API key.
8. Click "Create Web Service".

Once deployed, the backend Node.js server will serve both your static HTML files and securely connect your frontend to the Groq API!
