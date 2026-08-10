import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', store: 'আমার দোকান (AmarDokan)' });
  });

  // Bengali AI Assistant Endpoint
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: 'Message is required' });
      }

      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        // Fallback response engine if no API key set
        const lowerMsg = message.toLowerCase();
        let reply = 'ধন্যবাদ যোগাযোগের জন্য! "আমার দোকান"-এ আপনাকে স্বাগতম। কীভাবে সাহায্য করতে পারি?';
        if (lowerMsg.includes('ডেলিভারি') || lowerMsg.includes('শিপিং') || lowerMsg.includes('চার্জ')) {
          reply = 'আমাদের ডেলিভারি চার্জ: ঢাকার ভিতরে ৳৬০ এবং ঢাকার বাইরে ৳১২০। এক্সপ্রেস ডেলিভারি ৳১৫০। ৳১০০০+ টাকার কেনাকাটায় ঢাকার ভেতরে ডেলিভারি ফ্রি!';
        } else if (lowerMsg.includes('পেমেন্ট') || lowerMsg.includes('বিকাশ') || lowerMsg.includes('নগদ') || lowerMsg.includes('ক্যাশ')) {
          reply = 'আমরা বিকাশ, নগদ, রকেট, ডেবিট/ক্রেডিট কার্ড এবং ক্যাশ অন ডেলিভারি (COD) পেমেন্ট গ্রহণ করি।';
        } else if (lowerMsg.includes('অর্ডার') || lowerMsg.includes('ট্র্যাক')) {
          reply = 'আপনার অ্যাকাউন্ট অপশনে গিয়ে "অর্ডার হিস্ট্রি" থেকে লাইভ ট্র্যাকিং দেখতে পারেন।';
        } else if (lowerMsg.includes('রিটার্ন') || lowerMsg.includes('ফেরত')) {
          reply = 'আমাদের রয়েছে ৭ দিনের সহজ রিটার্ন পলিসি। পণ্য ডেলিভারির ৭ দিনের মধ্যে পছন্দ না হলে বা সমস্যা থাকলে পরিবর্তন বা রিফান্ড নিতে পারেন।';
        }
        return res.json({ reply });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const systemInstruction = `
You are 'আমার দোকান' (AmarDokan) Assistant, a polite, helpful, and energetic customer support chatbot for an e-commerce marketplace in Bangladesh.
Answer in clear, natural Bengali.
Store Details:
- Store Name: আমার দোকান (AmarDokan)
- Slogan: বাংলাদেশের বিশ্বস্ত অনলাইন শপিং প্ল্যাটফর্ম
- Delivery Charges: Inside Dhaka ৳60, Outside Dhaka ৳120, Express Delivery ৳150. Free delivery for orders over ৳1000 in Dhaka.
- Delivery Time: Dhaka 1-2 days, Outside Dhaka 2-4 days.
- Payment Methods: bKash (বিকাশ), Nagad (নগদ), Rocket (রকেট), Cards, and Cash on Delivery (ক্যাশ অন ডেলিভারি).
- Return Policy: 7-day easy return policy for damaged or incorrect items.
- Contact Hotline: 16247 or 01900-000000, Email: support@amardokan.com.bd, Address: Dhanmondi 27, Dhaka-1209.
Provide short, friendly, and structured responses in Bengali.
      `;

      const contents = [];
      if (Array.isArray(history)) {
        for (const msg of history) {
          contents.push({
            role: msg.role === 'user' ? 'user' : 'model',
            parts: [{ text: msg.text }],
          });
        }
      }
      contents.push({ role: 'user', parts: [{ text: message }] });

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const reply = response.text || 'দুঃখিত, উত্তর তৈরি করতে পারিনি। আমাদের হেল্পলাইনে যোগাযোগ করুন।';
      res.json({ reply });
    } catch (err: any) {
      console.error('Chat error:', err);
      res.status(500).json({
        reply: 'দুঃখিত, সার্ভারে কিছুটা সমস্যা হচ্ছে। অনুগ্রহ করে একটু পর আবার চেষ্টা করুন অথবা ক্যাশ অন ডেলিভারিতে অর্ডার করুন।',
      });
    }
  });

  // Vite Middleware or Production Static Serve
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[AmarDokan Server] Running on http://localhost:${PORT}`);
  });
}

startServer();
