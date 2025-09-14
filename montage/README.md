# Montage - Photo Montage App

A beautiful web application for creating photo montages with music, built with React and Next.js.

## 🎬 Features

- **Photo Upload**: Drag and drop interface for uploading multiple photos
- **Music Selection**: Choose from recommended tracks or search for specific songs
- **Montage Generation**: Create beautiful video montages with smooth transitions
- **Download & Share**: Download your montages in HD or share them with friends

## 🚀 Tech Stack

### React Version (`montage-app/`)
- React 18 with TypeScript
- Tailwind CSS for styling
- Framer Motion for animations
- React Dropzone for file uploads
- Lucide React for icons

### Next.js Version (`montage-nextjs/`)
- Next.js 15 with App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- React Dropzone
- Lucide React

## 📁 Project Structure

```
Montage/
├── montage-app/          # React version
│   ├── src/
│   │   ├── components/   # UI components
│   │   ├── hooks/        # Custom React hooks
│   │   ├── services/     # API services
│   │   ├── types/        # TypeScript types
│   │   └── utils/        # Utility functions
│   └── package.json
├── montage-nextjs/       # Next.js version
│   ├── src/
│   │   ├── app/          # Next.js App Router
│   │   ├── components/   # UI components
│   │   ├── hooks/        # Custom React hooks
│   │   ├── services/     # API services
│   │   ├── types/        # TypeScript types
│   │   └── utils/        # Utility functions
│   └── package.json
└── README.md
```

## 🛠️ Getting Started

### React Version
```bash
cd montage-app
npm install
npm start
```

### Next.js Version
```bash
cd montage-nextjs
npm install
npm run dev
```

## 🎨 UI/UX Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Smooth Animations**: Framer Motion powered transitions
- **Modern UI**: Clean, intuitive interface with Tailwind CSS
- **Progress Tracking**: Visual progress indicators for each step
- **Error Handling**: User-friendly error messages and validation

## 🔧 Configuration

1. **Spotify API**: Add your Spotify API credentials to `.env.local`
2. **Video Processing**: Currently uses mock video generation (can be extended with FFmpeg)

## 📱 Usage

1. **Upload Photos**: Drag and drop up to 10 photos
2. **Select Music**: Choose from recommended tracks or search
3. **Generate Montage**: Watch the processing animation
4. **Download/Share**: Get your finished video montage

## 🚀 Deployment

### React App
- Deploy to Vercel, Netlify, or any static hosting service
- Build command: `npm run build`

### Next.js App
- Deploy to Vercel (recommended)
- Build command: `npm run build`

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help, please open an issue on GitHub.
