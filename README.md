🚀 CipherSQLStudio

A full-stack SQL practice platform where users can solve SQL assignments, execute queries, and get AI-generated hints for better understanding.

📌 Features

📄 Multiple SQL assignments (Easy / Medium / Hard)

🧠 AI-based hint generation (Gemini API)

🧾 SQL query editor

📊 Sample tables & expected output

🔐 User authentication

📱 Responsive UI

⚡ Real-time query execution

🗂️ Clean modular backend structure


///////////////////////////////////////////


🧰 Tech Stack
Frontend

React.js

Tailwind CSS

Axios

Backend

Node.js

Express.js

MongoDB (Mongoose)

PostgreSQL

Gemini API (for hints)


///////////////////////////////////////////


📁 Folder Structure

CipherSQLStudio/
│
├── client/               # React frontend
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/               # Backend
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── config/
│   ├── server.js
│   └── .env.example
│
├── README.md
└── package.json


///////////////////////////////////////////


🔐 Environment Variables

PORT=5000
MONGO_URI=your_mongodb_connection_string
POSTGRES_URI=your_postgres_connection_string
JWT_SECRET=your_secret_key
GEMINI_API_KEY=your_gemini_api_key


///////////////////////////////////////////


⚙️ Installation & Setup

1️⃣ Clone Repository
git clone <your-repo-url>
cd CipherSQLStudio

2️⃣ Install Backend Dependencies
cd server
npm install

3️⃣ Install Frontend Dependencies
cd ../client
npm install

4️⃣ Run Backend
cd server
node server.js

5️⃣ Run Frontend
cd client
npm start

///////////////////////////////////////////


🧠 How Hint System Works

User selects a question

Clicks Get Hint

Backend sends prompt to Gemini API

Gemini returns conceptual hint

Hint displayed (no direct SQL answer)

✔ Prevents cheating
✔ Encourages logical thinking


///////////////////////////////////////////


🔁 Data Flow Diagram (Textual)
User → React UI
     → API Request
     → Express Server
     → MongoDB (Question Data)
     → Gemini API (Hint)
     → Response to UI
