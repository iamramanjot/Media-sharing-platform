# Eyevinn Media Platform

Internal video and content sharing platform for Eyevinn company.

## Features

- **Video Upload**: Upload and share videos with your team
- **Seminars**: Post educational seminars and presentations
- **Posts**: Share text-based updates and announcements
- **Feed**: View all shared content in a chronological feed
- **Likes**: Engage with content through likes
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Storage**: AWS S3 / OSC Minio for video storage
- **Database**: In-memory (demo) / PostgreSQL (production)
- **Video Processing**: Compatible with Eyevinn media services

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- OSC account (for production storage)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy the environment example and configure:
   ```bash
   cp .env.local.example .env.local
   ```

4. Edit `.env.local` with your OSC Minio credentials

### Running the Application

Development mode:
```bash
npm run dev
```

Production build:
```bash
npm run build
npm start
```

The application will be available at `http://localhost:3000`

## OSC Integration

To set up storage with OSC:

1. Create a Minio instance:
   ```bash
   /mcp
   # Use OSC tools to create minio instance
   ```

2. Update `.env.local` with your Minio credentials

3. Create the bucket named `eyevinn-media`

## Project Structure

```
app/
├── api/              # API routes
│   ├── upload/      # Video upload endpoints
│   └── posts/       # Post CRUD endpoints
├── components/      # React components
│   ├── Header.tsx
│   └── PostCard.tsx
├── lib/            # Utilities
│   ├── db.ts       # Database layer
│   ├── s3.ts       # S3/Minio integration
│   └── auth.ts     # Authentication
├── upload/         # Upload page
└── page.tsx        # Home feed
```

## Usage

1. **Upload Content**: Click "Upload" in the header
2. **Select Type**: Choose Video, Seminar, or Post
3. **Fill Details**: Add title, description, and content
4. **Upload Video**: For videos/seminars, select a video file
5. **Post**: Click "Post" to share with your team

## Future Enhancements

- Real authentication (OAuth, SSO)
- PostgreSQL database integration
- Comments and discussions
- User profiles
- Video transcoding with Eyevinn Encore
- HLS streaming with Eyevinn Channel Engine
- Search and filters
- Notifications

## License

Internal use only - Eyevinn Technology AB
