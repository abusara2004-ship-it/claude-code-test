const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Anthropic = require('@anthropic-ai/sdk');

const app = express();
const PORT = process.env.PORT || 3000;

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const upload = multer({
  dest: 'uploads/',
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'application/pdf', 'text/plain', 'text/csv'];
    if (allowed.includes(file.mimetype)) cb(null, true);
    else cb(new Error('Unsupported file type. Upload an image, PDF, or text file.'));
  }
});

app.use(express.json());
app.use(express.static('public'));

const EXTRACT_PROMPT = `You are an expert at reading cafe daily OC (Operations Check) reports.
Extract ALL information from this report and return a structured JSON object with the following fields (use null for missing fields):

{
  "reportDate": "date string",
  "shift": "morning/afternoon/evening/full-day",
  "supervisor": "name",
  "staffOnDuty": ["list of staff names"],
  "sales": {
    "totalRevenue": number or null,
    "currency": "currency symbol or code",
    "transactions": number or null,
    "averageTransactionValue": number or null,
    "cashSales": number or null,
    "cardSales": number or null,
    "onlineSales": number or null
  },
  "topSellingItems": [
    { "item": "name", "quantity": number, "revenue": number or null }
  ],
  "inventory": {
    "lowStockItems": ["list"],
    "outOfStockItems": ["list"],
    "wasteItems": ["list with quantities if available"],
    "notes": "any inventory notes"
  },
  "cash": {
    "openingFloat": number or null,
    "closingFloat": number or null,
    "variance": number or null
  },
  "customerCount": number or null,
  "incidents": ["list of any issues, complaints, or incidents"],
  "maintenanceIssues": ["list of equipment or facility issues"],
  "supervisorNotes": "general notes or comments from supervisor",
  "actionItems": ["list of follow-up tasks or action items"],
  "overallRating": "good/average/poor or null if not mentioned",
  "rawHighlights": ["3-5 most important takeaways from this report"]
}

Return ONLY valid JSON. No markdown code blocks, no explanation.`;

async function extractFromText(text) {
  const response = await client.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 2000,
    messages: [{
      role: 'user',
      content: `${EXTRACT_PROMPT}\n\n--- REPORT CONTENT ---\n${text}`
    }]
  });
  return response.content[0].text;
}

async function extractFromImage(filePath, mimeType) {
  const imageData = fs.readFileSync(filePath).toString('base64');
  const response = await client.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 2000,
    messages: [{
      role: 'user',
      content: [
        {
          type: 'image',
          source: { type: 'base64', media_type: mimeType, data: imageData }
        },
        { type: 'text', text: EXTRACT_PROMPT }
      ]
    }]
  });
  return response.content[0].text;
}

async function extractFromPdf(filePath) {
  const pdfParse = require('pdf-parse');
  const buffer = fs.readFileSync(filePath);
  const data = await pdfParse(buffer);
  return extractFromText(data.text);
}

app.post('/api/extract', upload.single('report'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded.' });
  }

  const filePath = req.file.path;
  const mimeType = req.file.mimetype;

  try {
    let rawJson;

    if (mimeType === 'application/pdf') {
      rawJson = await extractFromPdf(filePath);
    } else if (mimeType.startsWith('image/')) {
      rawJson = await extractFromImage(filePath, mimeType);
    } else {
      const text = fs.readFileSync(filePath, 'utf8');
      rawJson = await extractFromText(text);
    }

    const data = JSON.parse(rawJson);
    res.json({ success: true, data });
  } catch (err) {
    console.error('Extraction error:', err);
    res.status(500).json({ error: err.message || 'Failed to extract report data.' });
  } finally {
    fs.unlink(filePath, () => {});
  }
});

app.post('/api/extract-text', express.json({ limit: '2mb' }), async (req, res) => {
  const { text } = req.body;
  if (!text || text.trim().length < 10) {
    return res.status(400).json({ error: 'Please provide report text.' });
  }
  try {
    const rawJson = await extractFromText(text);
    const data = JSON.parse(rawJson);
    res.json({ success: true, data });
  } catch (err) {
    console.error('Text extraction error:', err);
    res.status(500).json({ error: err.message || 'Failed to extract report data.' });
  }
});

if (!fs.existsSync('uploads')) fs.mkdirSync('uploads');

app.listen(PORT, () => console.log(`Cafe OC Report Extractor running on http://localhost:${PORT}`));
