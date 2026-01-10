
# SignalFlow

Transform ideas into multi-platform content with AI-powered brand voices.

## What It Does

SignalFlow generates on-brand content across different platforms by combining:
- **Your Topic**: What you want to write about
- **Your Audience**: Who you're writing for
- **Tone Selection**: Professional, Casual, Authoritative, or Conversational
- **Voice Profile**: Choose from 11 pre-built creator personas

Enter your topic, select your audience and tone, pick a voice profile, and generate content that matches your brand.

## Preview

### Input Form
<img width="758" height="770" alt="Signalflow-ui" src="https://github.com/user-attachments/assets/79c25eee-a5bc-4eda-be10-4fbcf95df344" />

### Generated Content
And this is [what you get](https://github.com/user-attachments/assets/9c064b0c-7ca8-42f6-bba8-d6b561647293).

## Quick Start

```bash
# Install dependencies
npm install

# Set up your API key
cp .env.example .env
# Add your ANTHROPIC_API_KEY or OPENAI_API_KEY

# Run the app
npm run dev
```

## How to Use

1. **Enter your topic** - "The future of remote work..."
2. **Define your audience** - "Tech Founders, Marketing Managers..."
3. **Select tone** - Professional, Casual, Authoritative, or Conversational
4. **Choose voice profile** - Pick from 11 creator personas
5. **Generate Content** - Get platform-optimized content instantly

## Available Voice Profiles

| Profile | Best For | Tone |
|---------|----------|------|
| **Indie SaaS Founder** | Startup content, builder insights | Casual, direct, no-BS |
| **Enterprise Insurance** | B2B, regulated industries | Professional, authoritative |
| **Epiphany Content** | Coaches, transformational content | Bold, insight-driven |
| **Technical Thought Leader** | Engineering, architecture posts | Analytical, experienced |
| **LinkedIn Influencer** | Career content, networking | Inspirational, relatable |
| **Newsletter Curator** | Industry digests, trend analysis | Sharp, opinionated |
| **Educational YouTuber** | Teaching, tutorials | Enthusiastic, clear |
| **Twitter Micro-Creator** | Threads, viral insights | Punchy, quotable |
| **Community Builder** | Member engagement | Inclusive, welcoming |
| **Contrarian Analyst** | Research, hot takes | Provocative, rigorous |
| **Lifestyle Personal Brand** | Journey sharing, authenticity | Vulnerable, aspirational |

## Tech Stack

- **TypeScript** - Type-safe code
- **Zod** - Schema validation
- **Next.js** - React framework
- **Anthropic Claude / OpenAI** - AI generation

## Project Structure

```
├── lib/schemas/types.ts       # Type definitions
├── profiles/
│   └── client-profiles.tsx    # 11 voice profiles
├── app/                       # Next.js app
└── components/                # UI components
```

## Creating Custom Profiles

Add your own voice profile in `profiles/client-profiles.tsx`:

```typescript
export const myProfile: ClientProfile = {
  id: 'my-profile',
  name: 'My Brand Voice',
  brandVoice: {
    tone: 'friendly and helpful',
    personality: ['approachable', 'knowledgeable'],
    do: ['Use clear language', 'Share examples'],
    dont: ['Use jargon', 'Overpromise'],
  },
  audience: {
    roles: ['founders', 'marketers'],
  },
  contentRules: {
    emoji: true,
    hashtagStyle: 'light',
    ctaStyle: 'soft',
    formality: 'casual',
    useFirstPerson: true,
  },
};
```

## Environment Variables
```env
# AI Provider (required)
OPENAI_API_KEY=your_openai_key_here

# Web Search (required)
TAVILY_API_KEY=your_tavily_key_here
```

### Getting API Keys

**OpenAI**: Sign up at [platform.openai.com](https://platform.openai.com)

**Tavily**: Get your API key at [tavily.com](https://tavily.com) - Used for web research to enhance content with current data and insights

## License

MIT

---

**Built for content creators who want consistent, on-brand content across platforms.**
