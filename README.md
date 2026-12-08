# Lo-Feedback 💬

### Share your thoughts. Receive honest feedback. Stay anonymous.

Lo-Feedback is an AI-powered anonymous feedback platform where users can create their own profiles and receive honest messages from others without revealing the sender's identity.

Whether you want to hear what people think, receive suggestions, or simply encourage open conversations, Lo-Feedback makes sharing feedback simple and accessible.

\<p align="center">   \<a href="[https://lofeedback.vercel.app/](https://lofeedback.vercel.app/)">\<strong>🚀 Visit Live Application\</strong>\</a>   \&nbsp; · \&nbsp;   \<a href="[https://github.com/abhi-4567/Lo-feedback](https://github.com/abhi-4567/Lo-feedback)">\<strong>GitHub Repository\</strong>\</a> \</p>

---

## ✨ Features

- **Anonymous Messaging:** Receive messages from people without revealing their identity.
- **Personalized Profiles:** Get a unique username and share your personal profile link with others.
- **User Authentication:** Secure registration and login functionality.
- **Email Verification:** Verify user accounts through email-based verification.
- **Message Management:** View and manage the anonymous messages you receive.
- **Message Controls:** Enable or disable the acceptance of new messages whenever you want.
- **AI-Powered Suggestions:** Generate interesting message suggestions using AI to make starting conversations easier.
- **Username Availability:** Check whether a username is available during registration.
- **Responsive Interface:** Access the platform through a clean, user-friendly interface.

---

## 🛠️ Tech Stack

| Technology       | Purpose                                |
| ---------------- | -------------------------------------- |
| Next.js 16       | Full-stack React framework             |
| React 19         | User interface                         |
| TypeScript       | Type safety                            |
| Tailwind CSS     | Styling                                |
| Base UI / shadcn | UI components                          |
| MongoDB          | Database                               |
| Mongoose         | MongoDB object modeling                |
| NextAuth.js      | Authentication and session management  |
| Resend           | Email delivery and verification        |
| OpenAI API       | AI-powered message suggestions         |
| Vercel AI SDK    | AI integration and streaming responses |
| Zod              | Schema validation                      |
| React Hook Form  | Form handling                          |
| Axios            | HTTP requests                          |
| Lucide React     | Icons                                  |

---

## ⚙️ How It Works

### 1. Create an Account

Register using your details and choose a unique username. Verify your email address to activate your account.

### 2. Share Your Profile

Once logged in, you get a personalized profile link that you can share with friends, colleagues, or anyone from whom you want feedback.

### 3. Receive Anonymous Messages

Visitors can open your public profile and send you messages without creating an account or revealing their identity.

### 4. Manage Your Messages

View the messages you receive from your dashboard. You can also control whether your profile accepts new messages.

### 5. Generate AI Suggestions

Use AI-powered suggestions to generate interesting questions and prompts that make it easier for others to start a conversation.

---

## 🚀 Getting Started

Follow these steps to run Lo-Feedback locally.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm (comes with Node.js)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account or a local MongoDB instance
- [Resend](https://resend.com/) account
- [OpenAI API](https://platform.openai.com/) API key

### 1. Clone the Repository

```bash
git clone https://github.com/abhi-4567/Lo-feedback.git
```

### 2. Navigate to the Project Directory

```bash
cd Lo-feedback
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory of the project.

Add the following environment variables:

```env
# MongoDB Connection
MONGODB_URI="your_mongodb_connection_string"

# NextAuth Configuration
NEXTAUTH_SECRET="your_nextauth_secret"
NEXTAUTH_URL="http://localhost:3000"

# Resend Email Service
RESEND_API_KEY="your_resend_api_key"

# OpenAI API
OPENAI_API_KEY="your_openai_api_key"
```

Replace the placeholder values with your actual credentials.

**Important:**

- Never commit your `.env.local` file to GitHub.
- Keep your API keys and database credentials private.
- Configure the corresponding environment variables in Vercel when deploying the application.

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The application should now be running locally.

---

## 📁 Project Structure

The application follows the Next.js App Router architecture.

```text
Lo-feedback/
│
├── public/                 # Static assets
│
├── emails/                 # Email templates
│
├── src/
│   ├── app/                # Application pages and API routes
│   ├── components/         # Reusable UI components
│   ├── lib/                # Utility functions and integrations
│   ├── model/              # Mongoose database models
│   └── schemas/            # Zod validation schemas
│
├── .env.local              # Environment variables (not committed)
├── .gitignore
├── components.json
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## 📦 Available Scripts

| Command         | Description                   |
| --------------- | ----------------------------- |
| `npm run dev`   | Starts the development server |
| `npm run build` | Creates a production build    |
| `npm run start` | Starts the production server  |
| `npm run lint`  | Runs ESLint                   |

---

## 🌐 Deployment

Lo-Feedback is deployed on **Vercel**.

Live Application: [https://lofeedback.vercel.app/](https://lofeedback.vercel.app/)

To deploy your own instance:

1. Fork or clone this repository.
2. Import the repository into [Vercel](https://vercel.com/).
3. Configure the required environment variables in your Vercel project settings.
4. Deploy the application.

Vercel automatically builds and deploys updates whenever changes are pushed to the connected GitHub repository.

---

## 🔐 Security & Privacy

- Authentication is handled using NextAuth.js.
- Password handling uses bcrypt-based hashing.
- Input validation is performed using Zod.
- Sensitive credentials are stored in environment variables rather than source code.
- Anonymous message senders are not identified to message recipients through the application's messaging interface.

---

## 👨‍💻 Author

**Abhi Sharma**

- GitHub: [@abhi-4567](https://github.com/abhi-4567)
- Project: [Lo-Feedback](https://github.com/abhi-4567/Lo-feedback)
- Live Demo: [lofeedback.vercel.app](https://lofeedback.vercel.app/)

---

\<p align="center">
&#x20; This project was build with the help of Chai-aur-Code yt channel, consider giving the repository a ⭐ on GitHub!
\</p>
