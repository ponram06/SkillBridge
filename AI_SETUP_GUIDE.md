# 🤖 AI Integration Setup Guide

This guide will help you integrate **real AI** into SkillBridge using OpenAI GPT, Google Gemini, or other AI providers.

---

## 📋 Table of Contents

1. [Quick Start](#quick-start)
2. [Option 1: OpenAI GPT (Recommended)](#option-1-openai-gpt)
3. [Option 2: Google Gemini (Free)](#option-2-google-gemini)
4. [Option 3: Anthropic Claude](#option-3-anthropic-claude)
5. [Testing Your Setup](#testing-your-setup)
6. [Troubleshooting](#troubleshooting)
7. [Cost Considerations](#cost-considerations)

---

## 🚀 Quick Start

### Step 1: Copy Environment File

```bash
cp .env.example .env.local
```

### Step 2: Choose Your AI Provider

Pick one of the options below and follow the setup instructions.

---

## Option 1: OpenAI GPT (Recommended)

**Best for:** Production-quality responses, wide knowledge base

### 1. Get Your API Key

1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign up or log in
3. Click **"Create new secret key"**
4. Copy the key (starts with `sk-proj-...`)

### 2. Add to Environment File

Open `.env.local` and add:

```env
VITE_OPENAI_API_KEY=sk-proj-your-actual-key-here
```

### 3. Enable OpenAI in Code

Open `src/services/aiService.js` and find this section (around line 90):

```javascript
// OPTION 1: Use OpenAI
/*
if (AI_CONFIG.provider === 'openai' && AI_CONFIG.apiKey) {
  try {
    const messages = [
      { role: 'system', content: 'You are an AI career mentor helping students prepare for jobs. Provide concise, actionable advice.' },
      ...conversationHistory,
      { role: 'user', content: userMessage }
    ];
    return await callOpenAI(messages);
  } catch (error) {
    console.error('Falling back to mock response:', error);
    return getMockResponse(userMessage);
  }
}
*/
```

**Remove the `/*` and `*/` to uncomment this block.**

### 4. Update Configuration

At the top of `aiService.js`, update:

```javascript
const AI_CONFIG = {
  provider: 'openai', // Changed from 'mock'
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || '',
  model: 'gpt-3.5-turbo', // or 'gpt-4' for better quality
  maxTokens: 500,
};
```

### 5. Restart Your Dev Server

```bash
npm run dev
```

✅ **Done!** Your AI Mentor now uses real OpenAI responses!

---

## Option 2: Google Gemini (Free)

**Best for:** Free tier, good quality, no credit card required initially

### 1. Get Your API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy the key (starts with `AIza...`)

### 2. Add to Environment File

Open `.env.local` and add:

```env
VITE_GEMINI_API_KEY=AIzaSy-your-actual-key-here
```

### 3. Enable Gemini in Code

Open `src/services/aiService.js` and find this section (around line 108):

```javascript
// OPTION 2: Use Google Gemini
/*
if (AI_CONFIG.provider === 'gemini' && AI_CONFIG.geminiApiKey) {
  try {
    const prompt = `You are an AI career mentor. User asks: ${userMessage}\n\nProvide helpful, concise career guidance:`;
    return await callGemini(prompt);
  } catch (error) {
    console.error('Falling back to mock response:', error);
    return getMockResponse(userMessage);
  }
}
*/
```

**Remove the `/*` and `*/` to uncomment this block.**

### 4. Update Configuration

```javascript
const AI_CONFIG = {
  provider: 'gemini', // Changed from 'mock'
  geminiApiKey: import.meta.env.VITE_GEMINI_API_KEY || '',
  model: 'gemini-pro',
  maxTokens: 500,
};
```

### 5. Restart Your Dev Server

```bash
npm run dev
```

✅ **Done!** Your AI Mentor now uses Google Gemini!

---

## Option 3: Anthropic Claude

**Best for:** Detailed, thoughtful responses

### 1. Get Your API Key

1. Go to [Anthropic Console](https://console.anthropic.com/)
2. Sign up and verify your email
3. Navigate to **API Keys**
4. Create a new key

### 2. Add Custom Integration

You'll need to add a `callClaude` function similar to the OpenAI implementation in `aiService.js`.

**Example:**

```javascript
async function callClaude(messages) {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': AI_CONFIG.claudeApiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-3-sonnet-20240229',
      max_tokens: AI_CONFIG.maxTokens,
      messages: messages,
    }),
  });
  
  const data = await response.json();
  return data.content[0].text;
}
```

---

## 🧪 Testing Your Setup

### 1. Check Environment Variables

In your browser console (F12), type:

```javascript
console.log(import.meta.env.VITE_OPENAI_API_KEY ? 'API Key Loaded' : 'No API Key');
```

### 2. Test the Chat Mentor

1. Navigate to **AI Chat Mentor** in the app
2. Ask: "What should I learn first?"
3. Wait for the response

**If using real AI:**
- Response should be unique and contextual
- May take 2-5 seconds (normal for API calls)

**If still using mock:**
- Response will be from predefined templates
- Instant (< 1 second)

### 3. Check Browser Console

Look for errors or success logs:

```javascript
// Success
"AI Response received"

// Error examples
"OpenAI API error: 401" // Invalid API key
"OpenAI API error: 429" // Rate limit exceeded
```

---

## 🔧 Troubleshooting

### Issue: "API Key not configured"

**Solution:**
- Ensure `.env.local` exists in the project root
- Check that the key starts with the correct prefix:
  - OpenAI: `sk-proj-...`
  - Gemini: `AIza...`
- Restart the dev server after adding keys

### Issue: 401 Unauthorized

**Solution:**
- API key is invalid or expired
- Generate a new key from the provider's dashboard
- Make sure you copied the entire key

### Issue: 429 Rate Limit

**Solution:**
- You've exceeded your API usage limits
- Wait a few minutes and try again
- Upgrade to a paid plan for higher limits

### Issue: Network Error / CORS

**Solution:**
- API calls from browser may face CORS issues
- Consider setting up a backend proxy:

```javascript
// Instead of calling API directly, call your backend
const response = await fetch('/api/chat', {
  method: 'POST',
  body: JSON.stringify({ message: userMessage })
});
```

### Issue: Still Getting Mock Responses

**Solution:**
1. Check that you uncommented the real AI code
2. Verify `AI_CONFIG.provider` is set correctly
3. Console.log to debug:
   ```javascript
   console.log('Provider:', AI_CONFIG.provider);
   console.log('Has Key:', !!AI_CONFIG.apiKey);
   ```

---

## 💰 Cost Considerations

### OpenAI Pricing (as of 2024)

| Model | Input (per 1M tokens) | Output (per 1M tokens) |
|-------|----------------------|------------------------|
| GPT-3.5-turbo | $0.50 | $1.50 |
| GPT-4 | $30.00 | $60.00 |
| GPT-4-turbo | $10.00 | $30.00 |

**Estimate:**
- Average chat message: ~200 tokens
- 100 messages ≈ $0.03 (GPT-3.5) or $0.60 (GPT-4)

### Google Gemini Pricing

- **Free tier:** 60 requests per minute
- **Paid:** $0.50 per 1M characters

### Tips to Reduce Costs

1. **Use GPT-3.5 for development**, GPT-4 for production
2. **Set `maxTokens` limit** (currently 500)
3. **Implement caching** for common questions
4. **Add rate limiting** on your backend
5. **Use mock responses** during development

---

## 🚀 Next Steps

### Production Deployment

For production, **never expose API keys in frontend**:

1. **Create a Backend API**
   ```javascript
   // backend/api/chat.js
   app.post('/api/chat', async (req, res) => {
     const { message } = req.body;
     const response = await openai.chat.completions.create({
       model: 'gpt-3.5-turbo',
       messages: [{ role: 'user', content: message }],
     });
     res.json({ reply: response.choices[0].message.content });
   });
   ```

2. **Update Frontend to Call Your Backend**
   ```javascript
   const response = await fetch('https://your-api.com/api/chat', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({ message: userMessage }),
   });
   ```

3. **Add Authentication**
   - Require user login
   - Rate limit per user
   - Monitor usage

### Advanced Features

- **Streaming Responses** for real-time typing effect
- **Function Calling** for structured outputs
- **Fine-tuning** for domain-specific responses
- **Embeddings** for semantic search
- **RAG (Retrieval Augmented Generation)** for factual accuracy

---

## 📚 Additional Resources

- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Google Gemini Documentation](https://ai.google.dev/docs)
- [Anthropic Claude Documentation](https://docs.anthropic.com/)
- [Best Practices for AI Safety](https://platform.openai.com/docs/guides/safety-best-practices)

---

## ✅ Checklist

- [ ] Created `.env.local` file
- [ ] Added API key from chosen provider
- [ ] Uncommented real AI code in `aiService.js`
- [ ] Updated `AI_CONFIG.provider`
- [ ] Restarted dev server
- [ ] Tested chat functionality
- [ ] Verified responses are from real AI (not mock)
- [ ] Checked browser console for errors
- [ ] Set up usage monitoring
- [ ] Planned for production backend (if deploying)

---

**Need Help?** Check the troubleshooting section or open an issue on GitHub.

**Happy Building! 🚀**
