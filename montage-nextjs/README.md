# Montage - Photo Montage Creator (Next.js)

A beautiful web application for creating photo montages with music using Next.js, TypeScript, and modern web technologies.

## Features

### 🖼️ Photo Upload
- Drag-and-drop interface for easy photo upload
- Support for multiple image formats (JPG, PNG, WEBP, GIF)
- Real-time upload progress with visual feedback
- Thumbnail preview with remove functionality
- File size and format validation

### 🎵 Music Selection
- Curated recommended tracks based on mood
- Spotify API integration for music search
- Audio preview functionality
- Genre and mood-based filtering

### 🎬 Montage Generation
- Client-side video processing with FFmpeg.wasm
- Multiple transition effects (fade, slide, zoom)
- Automatic timing synchronization with music
- Real-time progress tracking

### 📱 Modern UI/UX
- Responsive design with Tailwind CSS
- Smooth animations with Framer Motion
- Intuitive step-by-step workflow
- Beautiful gradient backgrounds and modern styling

## Tech Stack

- **Frontend**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **File Upload**: React Dropzone
- **Video Processing**: FFmpeg.wasm
- **Music API**: Spotify Web API
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Spotify Developer Account (for music features)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd montage-nextjs
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` and add your Spotify API credentials:
```
SPOTIFY_CLIENT_ID=your_spotify_client_id
SPOTIFY_CLIENT_SECRET=your_spotify_client_secret
```

4. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

### Spotify API Setup

1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Create a new application
3. Add `http://localhost:3000` to the Redirect URIs
4. Copy the Client ID and Client Secret to your `.env.local` file

## Project Structure

```
src/
├── app/                 # Next.js App Router
│   └── page.tsx        # Main page component
├── components/          # React components
│   ├── UploadStep/     # Photo upload interface
│   ├── MusicStep/      # Music selection interface
│   ├── ProcessingStep/ # Video generation progress
│   └── ResultStep/     # Final video player and download
├── hooks/              # Custom React hooks
├── services/           # API and external services
├── utils/              # Utility functions and constants
└── types/              # TypeScript type definitions
```

## Usage

1. **Upload Photos**: Drag and drop your photos or click to browse
2. **Select Music**: Choose from recommended tracks or search for your own
3. **Generate Montage**: Watch the progress as your montage is created
4. **Download & Share**: Download your video in multiple qualities or share it

## Features in Detail

### Photo Upload
- Maximum 20 photos per montage
- File size limit: 10MB per photo
- Supported formats: JPG, PNG, WEBP, GIF
- Real-time validation and error handling

### Music Integration
- Spotify Web API for music search
- Preview clips for track selection
- Mood-based recommendations
- Artist and album information

### Video Processing
- Client-side processing with FFmpeg.wasm
- Multiple transition effects
- Automatic timing based on music duration
- Progress tracking with detailed status updates

### Download Options
- Multiple quality options (HD, SD, Mobile)
- MP4 format for maximum compatibility
- Direct download links
- Share functionality with social media integration

## Performance Optimizations

- Image compression before processing
- Lazy loading for music search results
- Web Workers for heavy processing tasks
- Efficient memory management with blob URLs
- Next.js App Router for optimal routing
- Server-side rendering capabilities

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Deployment

### Vercel (Recommended)
```bash
npm run build
vercel --prod
```

### Other Platforms
```bash
npm run build
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Acknowledgments

- [FFmpeg.wasm](https://github.com/ffmpegwasm/ffmpeg.wasm) for client-side video processing
- [Spotify Web API](https://developer.spotify.com/documentation/web-api/) for music integration
- [Framer Motion](https://www.framer.com/motion/) for smooth animations
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Next.js](https://nextjs.org/) for the React framework




