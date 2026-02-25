# MLOps AI Chatbot — Trainer Rajinikanth Vadla

AI-powered chatbot covering **MLOps**, **AIOps**, **LLMOps**, and **AI Agents**.
Built with Node.js + Express + Google Gemini API. Deployed via Azure Pipelines to Azure App Service.

---

## Project Structure

```
├── server.js              # Express API server (Gemini integration)
├── package.json
├── public/
│   └── index.html         # Chat UI (served as static files)
├── azure-pipelines.yml    # CI/CD pipeline definition
├── web.config             # IISNode config (Windows App Service only)
└── .gitignore
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Set your Gemini API key
export GEMINI_API_KEY=your_key_here   # Linux/Mac
set GEMINI_API_KEY=your_key_here      # Windows CMD

# 3. Start the server
npm start                # production
npm run dev              # development (auto-reload)
```

Open `http://localhost:3000` in your browser.

---

## Azure Deployment Setup

### Step 1 — Create Azure App Service

In the Azure Portal:
- Create a **Web App** (App Service)
- Runtime: **Node 20 LTS**, OS: **Linux** (recommended)
- Note the app name, e.g. `mlops-chatbot-raj`

### Step 2 — Set Gemini API Key in App Service

App Service → **Configuration → Application settings → New application setting**:
- Name: `GEMINI_API_KEY`
- Value: your Gemini API key

### Step 3 — Create Azure DevOps Service Connection

Azure DevOps → **Project Settings → Service connections → New**:
- Type: Azure Resource Manager
- Name it exactly: `AzureServiceConnection`

### Step 4 — Configure the Pipeline

In `azure-pipelines.yml`, update:
```yaml
webAppName: '<YOUR-APP-SERVICE-NAME>'   # replace with your app name
```

### Step 5 — Create Pipeline in Azure DevOps

1. Go to **Pipelines → New pipeline**
2. Connect to your Git repo
3. Select **Existing Azure Pipelines YAML file**
4. Choose `/azure-pipelines.yml`
5. Run the pipeline

The pipeline will build and deploy on every push to `main`.

---

## API Endpoints

| Endpoint     | Method | Description                     |
|-------------|--------|---------------------------------|
| `/`          | GET    | Serves the chat UI              |
| `/api/chat`  | POST   | Sends a message to Gemini       |
| `/health`    | GET    | Health check for App Service    |

### `/api/chat` Request Body

```json
{
  "message": "What is MLOps?",
  "history": [
    { "role": "user",  "content": "Hello" },
    { "role": "model", "content": "Hi! ..." }
  ]
}
```

---

*Created by Trainer Rajinikanth Vadla*
