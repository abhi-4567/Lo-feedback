# Lo-Feedback 💬

### Anonymous messages. Honest feedback. Your identity stays private.

Lo-Feedback is an anonymous feedback platform where users can create a personal profile and receive messages without the sender revealing their identity.

Visitors can send a message from a public profile without creating an account. Profile owners can manage received messages and use AI-generated prompts to help get conversations started.

<p align="center">
  <a href="https://lofeedback.vercel.app/"><strong>🚀 Visit Live Application</strong></a>
  &nbsp; · &nbsp;
  <a href="https://github.com/abhi-4567/Lo-feedback"><strong>GitHub Repository</strong></a>
</p>

---

## 📑 Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [How It Works](#how-it-works)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Available Scripts](#available-scripts)
- [Deployment](#deployment)
- [Security & Privacy](#security--privacy)
- [Author](#author)

---

## ✨ Features

- **Anonymous messaging:** Receive messages through your public profile without exposing the sender in the messaging interface.
- **Personal profiles:** Share a unique profile link so others can send you a message.
- **Account security:** Register and sign in with email verification and password hashing.
- **Message management:** View and delete messages from your dashboard.
- **Message controls:** Pause or resume accepting new messages at any time.
- **AI-generated prompts:** Get conversation starters to make it easier for visitors to send a message.
- **Username availability:** Check whether a username is available during registration.
- **Responsive interface:** Use the application on desktop and mobile screens.

---

## 🛠️ Tech Stack

| Technology | Purpose |
| --- | --- |
| Next.js 16 (App Router) | Application framework, pages, and API routes |
| React 19 and TypeScript | User interface and type safety |
| Tailwind CSS, Base UI, and shadcn | Styling and interface components |
| MongoDB and Mongoose | Data storage and object modeling |
| NextAuth.js | Authentication and session management |
| Resend | Verification email delivery |
| OpenAI API and Vercel AI SDK | Streaming AI-generated message suggestions |
| Zod and React Hook Form | Form handling and input validation |
| Axios | HTTP requests |
| Lucide React | Icons |

---

## ⚙️ How It Works

### 1. Create an account

Register using your details and choose a unique username. Verify your email address to activate your account.

### 2. Share your profile

Once logged in, you get a personalized profile link that you can share with friends, colleagues, or anyone from whom you want feedback.

### 3. Receive anonymous messages

Visitors can open your public profile and send you messages without creating an account or revealing their identity.

### 4. Manage your messages

View the messages you receive from your dashboard. You can also control whether your profile accepts new messages.

### 5. Generate AI suggestions

Use AI-powered suggestions to generate interesting questions and prompts that make it easier for others to start a conversation.

---

## 🚀 Getting Started

Follow these steps to run Lo-Feedback locally.

### Prerequisites

Make sure you have the following available:

- [Node.js 20.9 or later](https://nodejs.org/) and npm
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) database or a local MongoDB instance
- A [Resend](https://resend.com/) account and API key
- An [OpenAI API](https://platform.openai.com/) API key

### 1. Clone the repository

```bash
git clone https://github.com/abhi-4567/Lo-feedback.git
```

### 2. Navigate to the project directory

```bash
cd Lo-feedback
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Set the following environment variables in your local development environment:

```env
MONGODB_URI="your_mongodb_connection_string"
NEXTAUTH_SECRET="your_generated_secret"
NEXTAUTH_URL="http://localhost:3000"
RESEND_API_KEY="your_resend_api_key"
OPENAI_API_KEY="your_openai_api_key"
```

| Variable | Used for |
| --- | --- |
| `MONGODB_URI` | Connecting to your MongoDB database |
| `NEXTAUTH_SECRET` | Signing and encrypting authentication tokens |
| `NEXTAUTH_URL` | The base URL of the app (`http://localhost:3000` for local development) |
| `RESEND_API_KEY` | Sending account verification emails |
| `OPENAI_API_KEY` | Generating message suggestions |

Replace each placeholder with your own value. You can generate a secret with Node.js:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

**Important:**

- Keep these values private and do not commit credentials to source control.
- Add the same variables to your deployment provider's environment settings. Use the deployed app's URL for `NEXTAUTH_URL` in production.

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The application should now be available at `http://localhost:3000`.

---

## 📁 Project Structure

The application follows the Next.js App Router architecture.

```text
Lo-feedback/
├── emails/                 # Verification email template
├── public/                 # Static assets
├── src/
│   ├── app/                # App Router pages and API routes
│   │   ├── (app)/          # Home and authenticated dashboard
│   │   ├── (auth)/         # Sign-in, sign-up, and verification pages
│   │   ├── api/            # Authentication and messaging endpoints
│   │   └── u/[username]/   # Public profile and message form
│   ├── messages.json       # Sample messages shown on the home page
│   ├── middleware.ts       # Route middleware
│   ├── components/         # Shared interface components
│   ├── context/            # React context providers
│   ├── helpers/            # Email and application helpers
│   ├── lib/                # Database, email, and utility modules
│   ├── model/              # Mongoose models
│   ├── schemas/            # Zod validation schemas
│   └── types/              # Shared TypeScript types
├── .gitignore
├── README.md
├── components.json         # UI component configuration
├── package.json            # Dependencies and npm scripts
└── next.config.ts          # Next.js configuration
```

---

## 📦 Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run lint` | Runs ESLint |
| `npm run build` | Creates a production build |
| `npm run start` | Starts the production server (run after `npm run build`) |

---

## 🌐 Deployment

Lo-Feedback is deployed on **Vercel**.

Live Application: [https://lofeedback.vercel.app/](https://lofeedback.vercel.app/)

To deploy your own instance:

1. Fork or clone this repository.
2. Import the repository into [Vercel](https://vercel.com/).
3. Add the environment variables listed above in your Vercel project settings. Set `NEXTAUTH_URL` to your production URL.
4. Deploy the application.

Vercel builds and deploys updates whenever changes are pushed to the connected GitHub repository.

---

## 🔐 Security & Privacy

- Authentication and session management are handled using NextAuth.js.
- Passwords are hashed with bcrypt before storage.
- Request data is validated with Zod schemas.
- Keep database credentials and API keys in environment variables; never expose them in client-side code or commit them to the repository.
- Sender identity is not shown to recipients in the messaging interface. Avoid including identifying information in message content.

---

## 👨‍💻 Author

**Abhinav Sharma**

- GitHub: [@abhi-4567](https://github.com/abhi-4567)
- Project: [Lo-Feedback](https://github.com/abhi-4567/Lo-feedback)
- Live Demo: [lofeedback.vercel.app](https://lofeedback.vercel.app/)

---

<p align="center">
  ⭐⭐⭐
</p>
