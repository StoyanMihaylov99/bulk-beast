<h1 align="center">Full-Stack Cal AI Clone</h1>

![Demo App](/assets/images/screenshot-for-readme.png)

✨ **Highlights:**

- 📱 Build and Launch a Real AI Calorie Tracker App
- 📸 Analyze Meals from Photos with OpenAI
- ⚛️ React Native and Expo for iOS and Android
- 🔐 Google and Apple Sign-In with Clerk
- 🗄️ PostgreSQL Database with Neon
- ⚡ Background AI Jobs and Automatic Retries with Trigger.dev
- 🔄 Real-Time Calorie and Macro Updates
- 🖼️ Image Storage and Optimization with ImageKit
- 🐞 Error Tracking and AI Code Reviews with Sentry
- 🎨 Generate App Designs, Mockups, and a Landing Page with AI
- 🌐 Create Privacy Policy, Terms, and Support Pages
- 🍎 Prepare and Publish the App to the App Store
- 🤖 Create AI Influencers for TikTok and Instagram Marketing
- ✅ Follow a Structured AI Workflow

---

# 🧪 `.env` Setup

Create a `.env` file in the **root of the project** and add the following variables:

```bash
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
CLERK_WEBHOOK_SIGNING_SECRET=
DATABASE_URL=
TRIGGER_SECRET_KEY=
OPENAI_API_KEY=
IMAGEKIT_PUBLIC_KEY=
IMAGEKIT_SECRET_KEY=
IMAGEKIT_URL_ENDPOINT=
SENTRY_AUTH_TOKEN=
```

---

## 🔧 Run the App

```bash
npm install
npx expo run:ios
```

or

```bash
npx expo run:android
```

## 📱 Features Overview

### 🔐 Authentication

Users must sign in before using the app.

Supported authentication options:

- Google Sign-In
- Apple Sign-In

Authentication is handled using Clerk, making the login flow production-ready and easy to extend later.

### 🏠 Home Screen

The Home screen includes:

- Get Started button to generate a new trip
- Latest generated trip
- Popular destinations
- Beautiful mobile-first layout
- Native tab navigation with iOS Liquid Glass effect

### 🤖 AI Trip Generation

Users can generate a personalized trip by entering:

- Destination
- Travel dates
- Budget
- Number of travelers
- Interests
- Travel pace

OpenAI generates a complete trip plan in the background.

### 🗺️ Trip Details Screen

After generation, users are redirected to the Trip Details screen.

This screen includes:

- Full trip overview
- Day-by-day itinerary
- Places to visit
- Things to do
- Map with all trip locations

### 💬 AI Assistant

The AI Assistant lets users chat with AI and modify their trips using natural language.

Example requests:

- Make the trip more relaxed
- Add more local food spots
- Lower the budget
- Add more sightseeing
- Change the travel pace
- Customize the itinerary

### 🧳 Trips Screen

Users can view every trip they have generated in one place.

### 👤 Profile Screen

The Profile tab includes:

- User account details
- Logout button
- Delete account option
- Full database cleanup when account is deleted
- Rate App button

### 🌐 Web Pages

The project also includes App Store-ready web pages:

- Landing page
- Privacy policy
- Terms of service
- Support page with contact email

## 🛠️ Tech Stack

- React Native
- Expo
- TypeScript
- OpenAI
- Clerk
- PostgreSQL
- Neon
- Inngest
- Unsplash
- ImageKit
- Sentry
- CodeRabbit
- Expo Native Tabs

## 🚀 Deployment Ready

This project is built with a real production workflow in mind.

You can:

- Run it on your physical phone
- Share it with friends
- Test real AI trip generation
- Connect it to a production database
- Add App Store required pages
- Prepare it for publishing
- Use it as a real product

## 📂 Source Code

Full source code is included with the tutorial.
