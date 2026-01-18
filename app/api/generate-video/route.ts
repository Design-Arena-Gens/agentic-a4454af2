import { NextResponse } from 'next/server'
import { generateVideoContent, createVideoFromContent } from '@/lib/video-generator'
import { uploadToYouTube } from '@/lib/youtube-uploader'
import { addLog } from '@/lib/logger'

export async function POST(request: Request) {
  try {
    console.log('Starting video generation workflow...')

    // Step 1: Generate content
    const content = await generateVideoContent()
    console.log('Content generated:', content.title)

    // Step 2: Create video
    const videoBuffer = await createVideoFromContent(content)
    console.log('Video created')

    // Step 3: Upload to YouTube
    const uploadResult = await uploadToYouTube(
      videoBuffer,
      content.title,
      content.description
    )

    // Step 4: Log the result
    const log = {
      timestamp: new Date().toISOString(),
      title: content.title,
      description: content.description,
      status: uploadResult.success ? 'success' as const : 'failed' as const,
      videoUrl: uploadResult.videoUrl,
      error: uploadResult.error
    }

    addLog(log)

    if (uploadResult.success) {
      return NextResponse.json({
        success: true,
        message: 'Video generated and uploaded successfully!',
        videoUrl: uploadResult.videoUrl,
        title: content.title
      })
    } else {
      return NextResponse.json({
        success: false,
        message: `Video generated but upload failed: ${uploadResult.error}`,
        title: content.title
      }, { status: 500 })
    }
  } catch (error: any) {
    console.error('Error in video generation workflow:', error)

    addLog({
      timestamp: new Date().toISOString(),
      title: 'Workflow Error',
      description: error.message || 'Unknown error',
      status: 'failed',
      error: error.message
    })

    return NextResponse.json({
      success: false,
      message: 'Failed to generate video',
      error: error.message
    }, { status: 500 })
  }
}
