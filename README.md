# SkillConnect - Empowering Blue Collar Workers

A comprehensive platform designed to empower blue collar workers through education, mentorship, and career opportunities.

## 🚀 Features

- **AI Career Advisor**: Get instant guidance and career advice
- **Micro Courses**: Learn new skills at your own pace
- **Mentor Network**: Connect with industry experts for guidance
- **Video Sessions**: Join live mentorship calls
- **Job Board**: Explore employment opportunities
- **Community**: Connect and network with peers

## 🛠️ Technologies

This project is built with:

- **Vite** - Fast build tool and dev server
- **React 18+** - UI framework
- **TypeScript** - Type-safe code
- **Tailwind CSS** - Utility-first styling
- **Shadcn/ui** - Beautiful component library
- **Firebase** - Authentication and database
- **Daily.co** - Video conferencing
- **OpenAI** - AI chatbot functionality

## 📋 Prerequisites

- Node.js 18+ and npm installed
- Firebase account and project setup
- OpenAI API key (for AI chatbot)

## 🔧 Installation

```sh
# Clone the repository
git clone https://github.com/hrideymarwah15/Team_Arayz.git

# Navigate to project directory
cd Team_Arayz

# Install dependencies
npm install

# Create .env file with your API keys
# See .env.example for required variables

# Start development server
npm run dev
```

## 🔑 Environment Variables

Create a `.env` file in the root directory:

```env
VITE_OPENAI_API_KEY=your-openai-api-key
```

Firebase configuration is in `src/lib/firebase.ts`.

## 🔥 Firebase Setup

1. Create a Firebase project at https://console.firebase.google.com/
2. Enable Authentication (Email/Password and Google providers)
3. Enable Firestore Database
4. Update security rules (see `firestore.rules`)
5. Update Firebase config in `src/lib/firebase.ts`

For detailed instructions, see [FIREBASE_SETUP.md](./FIREBASE_SETUP.md)

## 📁 Project Structure

```
src/
├── components/     # Reusable UI components
├── hooks/          # Custom React hooks
├── lib/            # Utilities and configurations
├── pages/          # Application pages/routes
└── App.tsx         # Main application component
```

## 🚢 Deployment

Build the project for production:

```sh
npm run build
```

The built files will be in the `dist/` directory.

Deploy to your preferred hosting platform:
- Vercel
- Netlify
- Firebase Hosting
- GitHub Pages

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Development

Developed with ❤️ using GitHub Copilot

---

For questions or support, please open an issue on GitHub.
