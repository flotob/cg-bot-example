# Echo Bot - Common Ground Example

A simple example bot that echoes back whatever you say when you mention it.

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Link the SDK (for local development)

```bash
npm link ../cg-bot-sdk
```

### 3. Configure environment

```bash
cp env.example .env
# Edit .env with your bot credentials
```

### 4. Build and run

```bash
npm run dev
```

## Usage

1. Add your bot to a Common Ground community
2. In any channel, mention your bot: `@EchoBot hello world`
3. The bot will reply: `🔊 hello world`

## Exposing for webhooks

For Common Ground to send webhooks to your local bot, you need to expose it publicly.

### Option A: ngrok

```bash
ngrok http 3001
```

Then set your bot's webhook URL to: `https://your-ngrok-url.ngrok.io/webhook`

### Option B: Local development with CG

If running CG locally, set `CG_BASE_URL=http://localhost:8000` in your `.env`

## Project Structure

```
cg-bot-example/
├── src/
│   └── index.ts      # Bot server
├── env.example       # Environment template
├── package.json
└── tsconfig.json
```

