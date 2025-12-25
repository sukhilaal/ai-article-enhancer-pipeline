# 🚀 AI Content Refiner & SEO Optimizer

An automated pipeline that bridges your **Laravel API** with **Google Gemini's** advanced reasoning and search capabilities. This tool fetches your latest content, researches high-ranking competitors on Google, and rewrites your articles for maximum SEO impact and engagement.

![UI Preview](https://img.shields.io/badge/UI-Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css)
![AI](https://img.shields.io/badge/AI-Gemini_3_Flash-4285F4?style=for-the-badge&logo=google-gemini)
![Backend](https://img.shields.io/badge/Source-Laravel_API-FF2D20?style=for-the-badge&logo=laravel)

## 🌟 Key Features

- **Automated Workflow**: One-click execution from fetching to re-publishing.
- **Google Search Grounding**: Uses Gemini's live search tools to identify top-performing articles for any given topic.
- **Competitor Analysis**: Automatically analyzes the tone, formatting, and depth of the top 2 Google results.
- **SEO Optimization**: Refines content with better subheadings, bullet points, and keyword synthesis without plagiarism.
- **Automatic Citations**: Extracts and appends grounding sources as references at the bottom of the refined article.
- **Real-time Pipeline Tracking**: A sleek, reactive UI to monitor every step of the AI's "thought process."

## 🛠️ Tech Stack

- **Frontend**: React (TypeScript)
- **Styling**: Tailwind CSS
- **AI Integration**: `@google/genai` (Gemini 3 Flash Preview)
- **Backend Communication**: Laravel API (simulated via `LaravelService`)

## 🔄 The Workflow

1.  **Fetch**: Queries the Laravel API for the most recent article marked for optimization.
2.  **Search**: Gemini performs a real-time Google Search based on the article title.
3.  **Synthesize**: The AI compares your original content with the top-ranking web results.
4.  **Rewrite**: A new version is generated, adopting the successful formatting patterns of high-ranking content.
5.  **Publish**: The refined, SEO-boosted content is sent back to the Laravel API.

## 🚀 Getting Started

## Prerequisites

- An API Key for Google Gemini.
- A Laravel backend with endpoints for fetching and updating articles.

## Installation

1. Clone the repository.
2. Ensure your environment has access to the `API_KEY` environment variable.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   
## live working link :-  https://ai.studio/apps/drive/1d541zcMVsf58rv783SANyAVBNFOE6Wyk
