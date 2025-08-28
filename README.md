# Montage App 🎬✨

A modern, visually appealing photo montage application built with Next.js 14, featuring beautiful animations, drag-and-drop photo uploads, music selection, and a cinematic creation process.

## ✨ Features

### 🖼️ Photo Upload
- **Drag & Drop Interface**: Intuitive drag-and-drop for multiple photo uploads
- **Visual Feedback**: Hover effects and clear upload indicators
- **Photo Grid**: Display uploaded photos as removable thumbnails
- **File Validation**: Support for JPG, PNG, WEBP formats with size limits
- **Smart Previews**: Instant photo previews with file information

### 🎵 Music Selection
- **Two Options**: Get recommended music or browse your own
- **Curated Recommendations**: Hand-picked tracks for perfect montages
- **Music Browser**: Searchable library with genre filters
- **Music Previews**: 30-second preview clips for tracks
- **Genre Categories**: Pop, Hip-Hop, Electronic, Indie, Rock, R&B

### 🎬 Montage Creation
- **Animated Progress**: Beautiful circular progress indicator
- **Encouraging Messages**: Dynamic feedback during creation
- **Realistic Timing**: 8-12 second creation simulation
- **Smooth Animations**: Framer Motion powered transitions

### 🎉 Results & Sharing
- **Video Preview**: Placeholder video player with montage info
- **Download Options**: Save your creation locally
- **Social Sharing**: Share directly to social platforms
- **Create Another**: Start a new montage instantly

## 🚀 Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS with custom animations
- **Animations**: Framer Motion for smooth transitions
- **Icons**: Lucide React for beautiful UI elements
- **TypeScript**: Full type safety and IntelliSense
- **Responsive**: Mobile-first design approach

## 🎨 Design Features

- **Modern UI**: Instagram-inspired interface with glassmorphism
- **Gradient Accents**: Beautiful purple-to-pink color schemes
- **Micro-interactions**: Hover effects and smooth transitions
- **Dark Mode Ready**: Optimized for various color schemes
- **Mobile Optimized**: Touch-friendly interactions

## 📱 User Experience

- **Step-by-Step Flow**: Clear progression through the creation process
- **Visual Progress**: Navigation flow showing current step
- **Keyboard Shortcuts**: Power user features for efficiency
- **Error Handling**: Graceful fallbacks and user feedback
- **Loading States**: Beautiful loading animations and skeletons

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd montage-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
# or
yarn build
yarn start
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx          # Main application page
│   ├── layout.tsx        # Root layout component
│   └── globals.css       # Global styles and animations
├── components/            # React components
│   ├── PhotoUpload.tsx   # Photo upload interface
│   ├── MusicSelector.tsx # Music selection component
│   ├── ProgressCircle.tsx # Creation progress indicator
│   ├── MontagePreview.tsx # Results and sharing
│   └── NavigationFlow.tsx # Step navigation
├── hooks/                 # Custom React hooks
│   └── useMontageFlow.tsx # Application state management
├── lib/                   # Utility functions and data
│   └── mockData.ts       # Sample music library
└── types/                 # TypeScript type definitions
    └── index.ts          # Application types
```

## 🎯 Key Components

### `PhotoUpload`
- Drag-and-drop file handling
- Image preview generation
- File validation and error handling
- Responsive photo grid layout

### `MusicSelector`
- Tabbed interface for recommendations vs. browsing
- Search and genre filtering
- Music preview functionality
- Album art and track information

### `ProgressCircle`
- SVG-based circular progress
- Dynamic encouraging messages
- Smooth progress animations
- Mobile-responsive design

### `MontagePreview`
- Video player placeholder
- Action buttons (download, share, create another)
- Montage details and photo summary
- Celebration animations

## 🔧 Customization

### Adding New Music
Edit `src/lib/mockData.ts` to add new tracks:

```typescript
{
  id: 'unique-id',
  title: 'Song Title',
  artist: 'Artist Name',
  album: 'Album Name',
  genre: 'genre-id',
  duration: 180, // seconds
  albumArt: 'image-url',
  previewUrl: 'preview-url'
}
```

### Styling
- Modify `src/app/globals.css` for global styles
- Update Tailwind classes in components
- Customize color schemes in the theme

### Animations
- Adjust Framer Motion variants in components
- Modify transition timings and easing
- Add new animation sequences

## 🌟 Future Enhancements

- [ ] **Backend Integration**: Real video processing
- [ ] **User Accounts**: Save and manage montages
- [ ] **Advanced Editing**: Custom transitions and effects
- [ ] **Music Upload**: User-uploaded music support
- [ ] **Export Options**: Multiple video formats
- [ ] **Collaboration**: Share and edit with friends
- [ ] **AI Enhancement**: Smart photo selection and timing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Next.js Team** for the amazing framework
- **Framer Motion** for smooth animations
- **Tailwind CSS** for utility-first styling
- **Lucide** for beautiful icons
- **Unsplash** for sample images

---

**Made with ❤️ for creating beautiful memories**

For questions or support, please open an issue or reach out to the development team.
