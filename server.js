import express from 'express';
import dotenv from 'dotenv';
import OpenAI from 'openai';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const model = process.env.MODEL || 'gpt-5-mini';

if (!process.env.OPENAI_API_KEY) {
  console.warn('OPENAI_API_KEY is not set. Create a .env file before starting the server.');
}

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/chat', async (req, res) => {
  try {
    const message = req.body?.message?.trim();

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ error: 'OPENAI_API_KEY is not configured on the server.' });
    }

    if (!message) {
      return res.status(400).json({ error: 'Message is required.' });
    }

    const response = await client.responses.create({
      model,
      input: [
        {
          role: 'system',
          content: 'You are a helpful assistant. Answer clearly and briefly.'
        },
        {
          role: 'user',
          content: message
        }
      ]
    });

    res.json({
      reply: response.output_text || 'Empty response from model.'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: error?.message || 'Unknown server error.'
    });
  }
});

app.get('/health', (_req, res) => {
  res.json({ ok: true, model });
});

app.listen(port, () => {
  console.log(`Server started: http://localhost:${port}`);
});
