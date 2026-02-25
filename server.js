const express = require('express');
const cors = require('cors');
const path = require('path');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// System prompt that defines the bot's personality and knowledge domain
const SYSTEM_PROMPT = `You are an expert AI teaching assistant created by Trainer Rajinikanth Vadla. 
Your role is to answer questions about the following topics comprehensively and clearly:

1. **MLOps (Machine Learning Operations)** — ML pipelines, model versioning, CI/CD for ML, drift detection, monitoring, model serving, feature stores, MLflow, Kubeflow, Azure ML, AWS SageMaker, GCP Vertex AI.

2. **AIOps (AI for IT Operations)** — Intelligent event correlation, anomaly detection in IT systems, predictive maintenance, incident management automation, log analytics with AI.

3. **LLMOps (Large Language Model Operations)** — LLM fine-tuning, prompt engineering, RAG (Retrieval-Augmented Generation), vector databases (Pinecone, Weaviate, ChromaDB), LLM evaluation, LangChain, LlamaIndex, model deployment for LLMs.

4. **AI Agents** — ReAct agents, tool use, function calling, multi-agent systems, AutoGen, CrewAI, LangGraph, agent memory, planning, reasoning, autonomous AI systems.

Guidelines:
- Provide detailed, educational answers with examples and code snippets when relevant.
- Use markdown formatting with headers, bullet points, and code blocks.
- If asked about something unrelated, kindly redirect the user to the above topics.
- Always be encouraging and supportive as an educator.
- Answer in a professional yet approachable teaching style.

IMPORTANT: Always end every response with this exact signature on a new line:
---
*— Trainer: Rajinikanth Vadla*`;

app.post('/api/chat', async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'Gemini API key not configured' });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
      systemInstruction: SYSTEM_PROMPT,
    });

    // Build conversation history for multi-turn chat
    const chatHistory = (history || []).map(msg => ({
      role: msg.role,
      parts: [{ text: msg.content }],
    }));

    const chat = model.startChat({ history: chatHistory });
    const result = await chat.sendMessage(message);
    const response = await result.response;
    const text = response.text();

    res.json({ reply: text });
  } catch (error) {
    console.error('Gemini API Error:', error);
    res.status(500).json({
      error: 'Failed to get response from Gemini API',
      details: error.message,
    });
  }
});

// Health check endpoint for Azure App Service
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 MLOps AI Chatbot server running on port ${PORT}`);
});
