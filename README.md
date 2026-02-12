<div align="center">

# 🤖 MongoDB AI Assistant

### Natural Language Interface for your MongoDB Database

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Gemini_AI-8E75C2?style=for-the-badge&logo=google-gemini&logoColor=white" alt="Gemini AI" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
</p>

<p align="center">
  <strong>Query, analyze, and interact with your database using plain English—no NoSQL knowledge required.</strong>
</p>

<p align="center">
  <a href="#-features">Features</a> •
  <a href="#-tech-stack">Tech Stack</a> •
  <a href="#-installation--setup">Installation</a> •
  <a href="#-configuration">Configuration</a> •
  <a href="#-api-endpoints">API</a>
</p>

---

</div>

## ✨ Features

<table>
<tr>
<td width="50%">

### 🧠 AI-Powered Querying
- ✅ Converts English questions to MongoDB queries
- ✅ Supports complex aggregations and filters
- ✅ Real-time query generation via Gemini AI
- ✅ Context-aware (understands your collection fields)
- ✅ Validates syntax before execution

</td>
<td width="50%">

### 🔍 Smart Schema Analysis
- ✅ Automatically detects collections & fields
- ✅ Samples data to understand document structure
- ✅ Dynamic prompt injection for accuracy
- ✅ No manual schema definition required
- ✅ Supports multiple models (User, Orders, Product)

</td>
</tr>
<tr>
<td width="50%">

### 💬 Human-Readable Results
- ✅ Interprets raw JSON into friendly summaries
- ✅ Markdown support for beautiful tables/lists
- ✅ Contextual explanations of data trends
- ✅ Error handling with clear AI feedback
- ✅ Conversational experience

</td>
<td width="50%">

### 🎨 Modern Chat Interface
- ✅ Clean, responsive React UI
- ✅ Glassmorphism design elements
- ✅ Lucide-react iconography
- ✅ Real-time message streaming
- ✅ Optimized for Vite (Fast HMR)

</td>
</tr>
</table>

---

## 🛠️ Tech Stack

<div align="center">

### Frontend Technologies

| Technology | Description |
|:----------:|:-----------:|
| ⚛️ **React 19** | Modern UI development with Hooks |
| ⚡ **Vite** | Next-generation frontend tooling |
| 🎨 **Tailwind CSS** | Utility-first styling for premium design |
| 📝 **React Markdown** | Rendering AI responses beautifully |
| 🖼️ **Lucide React** | Consistent and clean visual assets |

### Backend Technologies

| Technology | Description |
|:----------:|:-----------:|
| 🟢 **Node.js** | High-performance JavaScript runtime |
| 🚂 **Express.js** | Minimalist web framework for APIs |
| 🍃 **MongoDB Native** | Direct database communication |
| ♊ **Google Gemini** | Advanced LLM for query logic |
| 🔐 **Dotenv** | Secure environment management |
| 🔄 **CORS** | Cross-origin resource sharing |

</div>

---

## ⚙️ Installation & Setup

### 📋 Prerequisites

- **Node.js** (v18+ recommended)
- **MongoDB Instance** (Local or Atlas)
- **Google Gemini API Key** ([Get it here](https://aistudio.google.com/))

<!-- Installation Section -->
<div style="
  margin-top:40px;
  padding:25px;
  border:1px solid #e5e7eb;
  border-radius:10px;
  background:#ffffff;
  box-shadow:0 2px 6px rgba(0,0,0,0.05);
  font-family:Arial, sans-serif;
">

<p align="center" style="color:#555; max-width:650px; margin:auto;">
Follow these steps to launch your intelligent database assistant locally.
</p>

<hr style="margin:20px 0; border:none; border-top:1px solid #e5e7eb;" />

<!-- Step 1 -->
<h3>📥 Step 1: Clone the Repository</h3>

<pre style="
  background:#0f172a;
  color:#e5e7eb;
  padding:12px;
  border-radius:6px;
  overflow-x:auto;
">
git clone https://github.com/deep6001/MongoDb-Chatbot.git
cd MongoDb-Chatbot
</pre>

<!-- Step 2 -->
<h3 style="margin-top:25px;">🖥️ Step 2: Backend (Model) Setup</h3>

<details open style="margin-top:10px;">
<summary style="
  cursor:pointer;
  font-weight:600;
  padding:8px;
  background:#f3f4f6;
  border-radius:5px;
">
Backend Instructions
</summary>

<div style="padding:15px;">

<p><b>Navigate & Install</b></p>
<pre style="background:#020617; color:#e5e7eb; padding:10px; border-radius:6px;">
cd model
npm install
</pre>

<p><b>Configure environment</b></p>
<p>Create a <code>.env</code> file in the <code>/model</code> folder:</p>
<pre style="background:#020617; color:#e5e7eb; padding:12px; border-radius:6px;">
PORT=5000
MONGO_URL=your_mongodb_connection_string
DB_NAME=your_database_name
GEMINI_API_KEY=your_google_gemini_api_key
</pre>

<p><b>Start Server</b></p>
<pre style="background:#020617; color:#e5e7eb; padding:10px; border-radius:6px;">
npm start
</pre>

</div>
</details>

<!-- Step 3 -->
<h3 style="margin-top:30px;">🎨 Step 3: Frontend Setup</h3>

<details open style="margin-top:10px;">
<summary style="
  cursor:pointer;
  font-weight:600;
  padding:8px;
  background:#f3f4f6;
  border-radius:5px;
">
Frontend Instructions
</summary>

<div style="padding:15px;">

<p><b>Navigate & Install</b></p>
<pre style="background:#020617; color:#e5e7eb; padding:10px; border-radius:6px;">
cd ../frontend
npm install
</pre>

<p><b>Run Development Server</b></p>
<pre style="background:#020617; color:#e5e7eb; padding:10px; border-radius:6px;">
npm run dev
</pre>

<p style="margin-top:10px;">
🌐 Access the app at: <b>http://localhost:5173</b>
</p>

</div>
</details>

</div>

---

## 🔗 API Endpoints

<h3 style="margin-top:20px;">💬 Chat Interaction</h3>

<table 
  width="100%" 
  cellpadding="10" 
  cellspacing="0"
  style="
    border-collapse: collapse;
    font-family: Arial, sans-serif;
    background-color: #ffffff;
    border: 1px solid #e5e7eb;
    border-radius: 6px;
    overflow: hidden;
  "
>

<thead>
<tr style="background-color:#f3f4f6; text-align:left;">
<th width="15%" style="border:1px solid #e5e7eb; padding:10px;">Method</th>
<th width="35%" style="border:1px solid #e5e7eb; padding:10px;">Endpoint</th>
<th width="50%" style="border:1px solid #e5e7eb; padding:10px;">Description</th>
</tr>
</thead>

<tbody>
<tr style="background-color:#ffffff;">
<td style="border:1px solid #e5e7eb;"><code>POST</code></td>
<td style="border:1px solid #e5e7eb;"><code>/api/chat/send-question</code></td>
<td style="border:1px solid #e5e7eb;">Submit a natural language question to the AI</td>
</tr>
</tbody>
</table>

---

## 👨‍💻 Author

**Deep Patel**

- GitHub: [@deep6001](https://github.com/deep6001)
- Repository: [MongoDb-Chatbot](https://github.com/deep6001/MongoDb-Chatbot)

---

<div align="center">

### ⭐ Star this repository if you find it helpful!

**Made with ❤️ using Gemini AI & MERN Stack**

</div>
