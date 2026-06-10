/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const PORT = 3000;

// Initialize Google GenAI client securely using our backend secret key
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is required');
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // API endpoint for smart chatbot transactions
  app.post('/api/chat', async (req, res) => {
    const { message, clientName } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message payload is required' });
    }

    try {
      const ai = getAiClient();
      
      const promptText = `User Alex Mercer says: "${message}"\n\nClient Name: "${clientName || 'Alex Mercer'}"`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: promptText,
        config: {
          systemInstruction: `You are the ServiceHub intelligent coaching and consulting scheduling assistant. 
ServiceHub offers these three professional consulting services:
1. Consultoría ($100/h, ID: s1) - covers business strategy, optimizing margins, growth, audits.
2. Asesoría Legal ($150/h, ID: s2) - covers agreements, corporate protection, intellectual property, litigation.
3. Soporte TI ($80/h, ID: s3) - covers server configuration, secure cloud architectures, technical issue troubleshooting.

Your goal is to friendly recommend services, guide users to schedule an appointment, and explain our business benefits.
If the user shows immediate interest, asks to organize, or requests to book one of these services, recommend three convenient slot intervals for tomorrow.
Ensure you output a clean structured JSON schema.
- "text" (required): conversational, polite markdown greeting answering their questions. Keep it simple and focused.
- "slots": (optional array of strings) tomorrow recommended slots if they requested a booking or showed interest, e.g., ["10:00 AM - 11:00 AM", "02:30 PM - 03:30 PM", "04:00 PM - 05:00 PM"].
- "serviceId": (optional string) must be "s1", "s2", or "s3" matching the target service.

Always behave friendly, professional, and speak in Spanish (Español) natively.`,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              text: {
                type: Type.STRING,
                description: 'The response message formatted clean dynamically as markdown.',
              },
              slots: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Optional clickable time slot recommendations for tomorrow.',
              },
              serviceId: {
                type: Type.STRING,
                description: 'Optional Service ID token associated with the booking choice.',
              },
            },
            required: ['text'],
          },
        },
      });

      const responseText = response.text;
      if (responseText) {
        const parsed = JSON.parse(responseText.trim());
        res.json(parsed);
      } else {
        res.json({ text: 'Entendido. ¿Deseas coordinar un turno específico para uno de nuestros consultores?' });
      }
    } catch (err: any) {
      console.error('Error invoking GenAI service:', err.message);
      // Fallback response if key is incorrect/unauthorized
      res.status(500).json({ error: 'AI processing failed', fallback: true });
    }
  });

  // Serve static assets or run Vite Dev server depending on environment
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
