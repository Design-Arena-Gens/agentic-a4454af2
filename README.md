# 🎬 AI Video Generator Workflow

Automated short-form video generation and YouTube upload system that runs on a schedule.

## 🚀 Features

- **Automated Scheduling**: Generates and uploads videos at 6:00 PM, 6:20 PM, 6:40 PM, and 7:00 PM daily
- **Free AI Tools**: Uses template-based content generation (no API costs)
- **YouTube Integration**: Automatic upload to YouTube with proper metadata
- **Activity Dashboard**: Real-time monitoring of video generation and upload status
- **Manual Trigger**: Option to manually trigger video generation
- **Beautiful UI**: Modern, responsive interface with Tailwind CSS

## 🛠️ Setup Instructions

### 1. Google Cloud Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable YouTube Data API v3
4. Create OAuth 2.0 credentials
5. Note down your Client ID and Client Secret

### 2. Environment Variables

Add these to Vercel:

```
YOUTUBE_CLIENT_ID=your_client_id_here
YOUTUBE_CLIENT_SECRET=your_client_secret_here
YOUTUBE_REDIRECT_URI=https://your-domain.vercel.app/api/auth/youtube/callback
YOUTUBE_REFRESH_TOKEN=your_refresh_token_here
CRON_SECRET=your_secure_random_string_here
```

### 3. Deploy to Vercel

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-a4454af2
```

## 📅 Schedule

Videos are automatically generated at:
- 6:00 PM (18:00 UTC)
- 6:20 PM (18:20 UTC)
- 6:40 PM (18:40 UTC)
- 7:00 PM (19:00 UTC)
