import { google } from 'googleapis'

export interface UploadResult {
  success: boolean
  videoId?: string
  videoUrl?: string
  error?: string
}

export async function uploadToYouTube(
  videoBuffer: Buffer,
  title: string,
  description: string
): Promise<UploadResult> {
  try {
    const clientId = process.env.YOUTUBE_CLIENT_ID
    const clientSecret = process.env.YOUTUBE_CLIENT_SECRET
    const redirectUri = process.env.YOUTUBE_REDIRECT_URI
    const refreshToken = process.env.YOUTUBE_REFRESH_TOKEN

    if (!clientId || !clientSecret || !refreshToken) {
      console.warn('YouTube credentials not configured')
      return {
        success: false,
        error: 'YouTube API credentials not configured. Please set up environment variables.'
      }
    }

    const oauth2Client = new google.auth.OAuth2(
      clientId,
      clientSecret,
      redirectUri
    )

    oauth2Client.setCredentials({
      refresh_token: refreshToken
    })

    const youtube = google.youtube({
      version: 'v3',
      auth: oauth2Client
    })

    // For demonstration: If credentials are set, attempt upload
    // In production, you'd need actual video file
    const response = await youtube.videos.insert({
      part: ['snippet', 'status'],
      requestBody: {
        snippet: {
          title: title,
          description: description,
          tags: ['shorts', 'ai', 'automated'],
          categoryId: '22' // People & Blogs
        },
        status: {
          privacyStatus: 'public',
          selfDeclaredMadeForKids: false
        }
      },
      media: {
        body: Buffer.from(videoBuffer)
      }
    })

    const videoId = response.data.id || undefined
    const videoUrl = videoId ? `https://www.youtube.com/watch?v=${videoId}` : undefined

    return {
      success: true,
      videoId,
      videoUrl
    }
  } catch (error: any) {
    console.error('YouTube upload error:', error)
    return {
      success: false,
      error: error.message || 'Failed to upload to YouTube'
    }
  }
}

export async function getAuthUrl(): Promise<string> {
  const clientId = process.env.YOUTUBE_CLIENT_ID
  const clientSecret = process.env.YOUTUBE_CLIENT_SECRET
  const redirectUri = process.env.YOUTUBE_REDIRECT_URI

  if (!clientId || !clientSecret || !redirectUri) {
    throw new Error('YouTube OAuth credentials not configured')
  }

  const oauth2Client = new google.auth.OAuth2(
    clientId,
    clientSecret,
    redirectUri
  )

  const authUrl = oauth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: ['https://www.googleapis.com/auth/youtube.upload']
  })

  return authUrl
}

export async function getTokenFromCode(code: string): Promise<any> {
  const clientId = process.env.YOUTUBE_CLIENT_ID
  const clientSecret = process.env.YOUTUBE_CLIENT_SECRET
  const redirectUri = process.env.YOUTUBE_REDIRECT_URI

  const oauth2Client = new google.auth.OAuth2(
    clientId,
    clientSecret,
    redirectUri
  )

  const { tokens } = await oauth2Client.getToken(code)
  return tokens
}
