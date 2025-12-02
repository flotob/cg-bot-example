/**
 * Example Echo Bot for Common Ground
 * 
 * When mentioned, this bot echoes back whatever you said.
 * 
 * Usage: @EchoBot hello world → "🔊 hello world"
 */

import 'dotenv/config';
import express from 'express';
import { 
  BotClient, 
  webhookMiddleware, 
  WebhookEvent 
} from '@anthropic-internal/cg-bot-sdk';

const app = express();
const bot = new BotClient();

const PORT = process.env.PORT || 3001;

// Capture raw body for webhook signature verification
app.use(express.json({
  verify: (req: any, _res, buf) => {
    req.rawBody = buf.toString();
  }
}));

// Health check endpoint
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', bot: 'EchoBot' });
});

// Webhook endpoint
app.post('/webhook', 
  webhookMiddleware(),
  async (req, res) => {
    const event: WebhookEvent = req.body;
    
    console.log(`[${new Date().toISOString()}] Received ${event.event} from ${event.sender.displayName}`);
    
    if (event.event === 'BOT_MENTIONED') {
      // Extract text from the message
      const textParts = event.message.body.content
        .filter(item => item.type === 'text')
        .map(item => (item as { type: 'text'; value: string }).value);
      
      const messageText = textParts.join('').trim();
      
      // Don't echo empty messages
      if (!messageText) {
        console.log('  → Empty message, skipping');
        return res.json({ ok: true });
      }
      
      console.log(`  → Echoing: "${messageText}"`);
      
      try {
        await bot.sendMessage({
          communityId: event.community.id,
          channelId: event.channel.id,
          text: `🔊 ${messageText}`,
          replyTo: event.message.id,
        });
        console.log('  → Message sent!');
      } catch (error) {
        console.error('  → Error sending message:', error);
      }
    }
    
    res.json({ ok: true });
  }
);

// Start server
app.listen(PORT, () => {
  console.log('');
  console.log('🤖 EchoBot is running!');
  console.log(`   Webhook URL: http://localhost:${PORT}/webhook`);
  console.log(`   Health check: http://localhost:${PORT}/health`);
  console.log('');
  console.log('   Waiting for mentions...');
  console.log('');
});

