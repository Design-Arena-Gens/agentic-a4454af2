export interface VideoContent {
  title: string
  description: string
  script: string[]
  topic: string
}

export async function generateVideoContent(): Promise<VideoContent> {
  const topics = [
    'motivational quotes',
    'interesting facts',
    'life tips',
    'productivity hacks',
    'mindfulness tips',
    'success principles',
    'health tips',
    'learning strategies'
  ]

  const topic = topics[Math.floor(Math.random() * topics.length)]

  // Generate content using free AI approach (template-based with variations)
  const content = await generateContentForTopic(topic)

  return content
}

async function generateContentForTopic(topic: string): Promise<VideoContent> {
  const templates: Record<string, any> = {
    'motivational quotes': {
      quotes: [
        { text: "Success is not final, failure is not fatal", author: "Winston Churchill" },
        { text: "The only way to do great work is to love what you do", author: "Steve Jobs" },
        { text: "Believe you can and you're halfway there", author: "Theodore Roosevelt" },
        { text: "Your time is limited, don't waste it living someone else's life", author: "Steve Jobs" },
        { text: "The future belongs to those who believe in their dreams", author: "Eleanor Roosevelt" }
      ]
    },
    'interesting facts': {
      facts: [
        "Honey never spoils. Archaeologists have found 3000-year-old honey in Egyptian tombs that's still edible!",
        "Octopuses have three hearts and blue blood!",
        "A day on Venus is longer than a year on Venus!",
        "Bananas are berries, but strawberries aren't!",
        "The human brain uses 20% of the body's energy!"
      ]
    },
    'life tips': {
      tips: [
        "Start your day with a glass of water to boost metabolism",
        "The 2-minute rule: If it takes less than 2 minutes, do it now",
        "Practice gratitude daily to improve mental health",
        "Read for 20 minutes before bed instead of scrolling",
        "Take a 5-minute walk every hour to stay energized"
      ]
    },
    'productivity hacks': {
      hacks: [
        "Use the Pomodoro Technique: 25 min work, 5 min break",
        "Batch similar tasks together to save mental energy",
        "Plan tomorrow tonight to start your day with clarity",
        "Turn off notifications during deep work sessions",
        "Use the 2-minute rule for quick tasks"
      ]
    },
    'mindfulness tips': {
      tips: [
        "Practice deep breathing: 4 counts in, 4 counts hold, 4 counts out",
        "Take 5 minutes daily for meditation",
        "Notice 5 things you can see, 4 you can touch, 3 you can hear",
        "Practice mindful eating: savor each bite",
        "Start your day with intention, not distraction"
      ]
    },
    'success principles': {
      principles: [
        "Consistency beats intensity every time",
        "Focus on progress, not perfection",
        "Your network is your net worth",
        "Fail fast, learn faster, improve fastest",
        "Action creates clarity, not the other way around"
      ]
    },
    'health tips': {
      tips: [
        "Walk 10,000 steps daily for optimal health",
        "Sleep 7-9 hours for better recovery",
        "Drink water equal to half your body weight in ounces",
        "Eat colorful vegetables for diverse nutrients",
        "Stretch for 10 minutes daily to improve flexibility"
      ]
    },
    'learning strategies': {
      strategies: [
        "Teach what you learn to retain 90% more",
        "Use spaced repetition for long-term memory",
        "Learn in 25-minute focused sessions",
        "Practice active recall instead of re-reading",
        "Connect new information to existing knowledge"
      ]
    }
  }

  const template = templates[topic]
  if (!template) {
    return generateDefaultContent(topic)
  }

  const key = Object.keys(template)[0]
  const items = template[key]
  const selectedItem = items[Math.floor(Math.random() * items.length)]

  let title: string
  let description: string
  let script: string[]

  if (topic === 'motivational quotes') {
    title = `${selectedItem.text.substring(0, 50)}... | ${selectedItem.author}`
    description = `Motivational quote by ${selectedItem.author}. Let this inspire your day! #motivation #quotes #inspiration`
    script = [
      selectedItem.text,
      `- ${selectedItem.author}`,
      "Let this inspire you today!"
    ]
  } else if (topic === 'interesting facts') {
    title = `Did You Know? ${selectedItem.substring(0, 50)}...`
    description = `Amazing fact that will blow your mind! #facts #knowledge #learning`
    script = [
      "DID YOU KNOW?",
      selectedItem,
      "Follow for more!"
    ]
  } else {
    title = `${topic.charAt(0).toUpperCase() + topic.slice(1)}: ${selectedItem.substring(0, 40)}...`
    description = `Quick ${topic} to improve your life! #${topic.replace(' ', '')} #lifestyle #selfimprovement`
    script = [
      topic.toUpperCase(),
      selectedItem,
      "Save this for later!"
    ]
  }

  return {
    title: title.substring(0, 100),
    description: description.substring(0, 5000),
    script,
    topic
  }
}

function generateDefaultContent(topic: string): VideoContent {
  return {
    title: `Amazing ${topic} You Need to Know!`,
    description: `Check out this incredible ${topic}! #viral #trending #shorts`,
    script: [
      topic.toUpperCase(),
      "Something amazing is happening!",
      "Follow for more content!"
    ],
    topic
  }
}

export async function createVideoFromContent(content: VideoContent): Promise<Buffer> {
  // This will create a simple video frame that can be rendered
  // In a real implementation, you'd use a video rendering library
  // For web deployment, we'll return a simple buffer

  const width = 1080
  const height = 1920 // 9:16 aspect ratio for shorts

  // Create a simple colored background with text
  // This is a placeholder - in production, you'd use canvas or video rendering
  const placeholderData = Buffer.from(JSON.stringify({
    width,
    height,
    content: content.script,
    title: content.title,
    timestamp: new Date().toISOString()
  }))

  return placeholderData
}
