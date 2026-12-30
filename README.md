# ✨ NextStep AI – AI Content Generator

**Your ideas. Your next step.**

NextStep AI is an AI-powered content generation web application that helps users create high-quality content using Large Language Models (LLMs).

Users can generate blogs, Instagram captions, social media posts, and emails by selecting their preferred writing tone, content length, and language.

## 🚀 Features

- AI-powered content generation using Groq API.
- Multiple content types:
  - Blog
  - Instagram Caption
  - Social Media Post
  - Email
- Multiple writing tones:
  - Professional
  - Casual
  - Friendly
  - Creative
  - Formal
- Adjustable content length.
- English, Hindi and Hinglish language support.
- Copy generated content.
- Generation history.
- View and delete previously generated content.
- Dark and Light mode with theme persistence.
- Responsive user interface.

## 🛠️ Tech Stack

| Technology      | Purpose                |
| --------------- | ---------------------- |
| Python 3.11     | Backend programming    |
| FastAPI         | Backend API            |
| Groq API        | AI content generation  |
| Open-source LLM | Language generation    |
| PostgreSQL      | Database               |
| SQLAlchemy      | Database ORM           |
| HTML            | Frontend structure     |
| CSS             | Frontend styling       |
| JavaScript      | Frontend functionality |
| Git & GitHub    | Version control        |

## 📁 Project Structure

```text
pr1/
│
├── app/
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   └── schemas.py
│
├── static/
│   ├── style.css
│   └── script.js
│
├── templates/
│   └── index.html
│
├── .env
├── .gitignore
├── requirements.txt
├── test_ai.py
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd pr1
```

### 2. Create virtual environment

```bash
python -m venv venv
```

### 3. Activate virtual environment

Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

### 4. Install dependencies

```bash
pip install -r requirements.txt
```

### 5. Configure environment variables

Create a `.env` file in the project root directory.

```env
GROQ_API_KEY=your_groq_api_key
DATABASE_URL=your_postgresql_database_url
```

Replace the placeholder values with your own credentials.

**Important:** Never upload your `.env` file or API keys to GitHub.

### 6. Run the application

```bash
uvicorn app.main:app --reload
```

Open your browser:

```text
http://127.0.0.1:8000/
```

## 🧠 How It Works

1. User enters a topic.
2. User selects content type, writing tone, length and language.
3. Frontend sends the request to FastAPI.
4. FastAPI processes the request and communicates with the Groq API.
5. The LLM generates the requested content.
6. Generated content is returned to the frontend.
7. Content is stored in PostgreSQL.
8. Users can view, copy and manage their generation history.

## 🔮 Future Improvements

- User authentication and registration.
- More AI writing templates.
- Export generated content as PDF.
- Multiple LLM model support.
- Improved prompt engineering.
- Deployment with Render.

## 👨‍💻 Author

**Ayush Pandey**

AI/ML Engineering Student | Aspiring AI Engineer

---

⭐ If you find this project interesting, consider giving it a star!

**NextStep AI – Take your ideas to the next step.**
