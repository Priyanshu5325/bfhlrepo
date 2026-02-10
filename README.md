# BFHL API

REST API implementation for BFHL assignment with support for Fibonacci, Prime numbers, LCM, HCF, and AI integration.

## Features

- **POST /bfhl** - Handles multiple functional keys:
  - `fibonacci`: Generate Fibonacci series
  - `prime`: Filter prime numbers from array
  - `lcm`: Calculate Least Common Multiple
  - `hcf`: Calculate Highest Common Factor
  - `AI`: Get AI-powered single-word responses using Google Gemini

- **GET /health** - Health check endpoint

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Google Gemini API Key (for AI functionality)

## Setup

1. Clone the repository:
```bash
git clone <your-repo-url>
cd bfhl
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3000
```

4. Get your Google Gemini API Key:
   - Visit https://aistudio.google.com
   - Sign in with your Google account
   - Click "Get API Key"
   - Create API key in a new project
   - Copy the key and add it to your `.env` file

5. Update the official email in `src/config/constants.js`:
   - Replace `"your.email@chitkara.edu.in"` with your actual Chitkara email

6. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## API Endpoints

### POST /bfhl

**Request Examples:**

1. Fibonacci:
```json
{
  "fibonacci": 7
}
```

**Response:**
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": [0, 1, 1, 2, 3, 5, 8]
}
```

2. Prime Numbers:
```json
{
  "prime": [2, 4, 7, 9, 11]
}
```

**Response:**
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": [2, 7, 11]
}
```

3. LCM:
```json
{
  "lcm": [12, 18, 24]
}
```

**Response:**
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": 72
}
```

4. HCF:
```json
{
  "hcf": [24, 36, 60]
}
```

**Response:**
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": 12
}
```

5. AI:
```json
{
  "AI": "What is the capital city of Maharashtra?"
}
```

**Response:**
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": "Mumbai"
}
```

### GET /health

**Response:**
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in"
}
```

## Error Handling

All error responses follow this structure:
```json
{
  "is_success": false,
  "official_email": "your.email@chitkara.edu.in",
  "error": "Error message"
}
```

HTTP Status Codes:
- `200` - Success
- `400` - Bad Request (validation errors)
- `404` - Not Found
- `500` - Internal Server Error
- `503` - Service Unavailable (AI API errors)

## Deployment

### Vercel

1. Login to [Vercel](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Configure:
   - Framework Preset: Other
   - Build Command: (leave empty or `npm install`)
   - Output Directory: (leave empty)
   - Install Command: `npm install`
5. Add environment variable: `GEMINI_API_KEY`
6. Deploy and copy the public URL

### Railway

1. Login to [Railway](https://railway.app)
2. Click "New Project"
3. Select "Deploy from GitHub repo"
4. Select your repository
5. Add environment variable: `GEMINI_API_KEY`
6. Deploy and copy the public URL

### Render

1. Login to [Render](https://render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - Name: bfhl-api
   - Environment: Node
   - Build Command: `npm install`
   - Start Command: `npm start`
5. Add environment variable: `GEMINI_API_KEY`
6. Deploy and copy the public URL

### ngrok (For Local Testing)

1. Install ngrok: `npm install -g ngrok` or download from [ngrok.com](https://ngrok.com)
2. Start your server: `npm start`
3. In another terminal: `ngrok http 3000`
4. Copy the forwarding URL (expires when ngrok session ends)

## Testing

You can test the API using curl, Postman, or any HTTP client:

```bash
# Health check
curl https://your-deployed-url/health

# Fibonacci
curl -X POST https://your-deployed-url/bfhl \
  -H "Content-Type: application/json" \
  -d '{"fibonacci": 7}'

# Prime
curl -X POST https://your-deployed-url/bfhl \
  -H "Content-Type: application/json" \
  -d '{"prime": [2,4,7,9,11]}'

# LCM
curl -X POST https://your-deployed-url/bfhl \
  -H "Content-Type: application/json" \
  -d '{"lcm": [12,18,24]}'

# HCF
curl -X POST https://your-deployed-url/bfhl \
  -H "Content-Type: application/json" \
  -d '{"hcf": [24,36,60]}'

# AI
curl -X POST https://your-deployed-url/bfhl \
  -H "Content-Type: application/json" \
  -d '{"AI": "What is the capital city of Maharashtra?"}'
```

## Security Features

- Input validation for all request types
- Type checking and boundary condition handling
- Graceful error handling (no crashes)
- CORS enabled for public access
- Environment variable protection for API keys

## Project Structure

```
bfhl/
├── server.js                    # Server entry point
├── package.json                 # Dependencies
├── .env                         # Environment variables (not in git)
├── .gitignore                   # Git ignore file
├── README.md                    # This file
└── src/
    ├── app.js                   # Express app configuration
    ├── config/
    │   └── constants.js         # Configuration constants (email)
    ├── routes/
    │   ├── bfhl.js             # POST /bfhl route handler
    │   └── health.js           # GET /health route handler
    ├── middleware/
    │   ├── validation.js       # Input validation middleware
    │   └── errorHandler.js     # Error handling middleware
    └── utils/
        ├── mathUtils.js        # Math functions (fibonacci, prime, lcm, hcf)
        └── aiUtils.js          # AI integration utilities
```

## License

ISC
