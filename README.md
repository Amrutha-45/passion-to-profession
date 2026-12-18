# 🎯 Passion to Profession (P2P)

### Discover Your Passion. Explore Your Career.

Passion to Profession (P2P) is a career-discovery web application designed to help students and unemployed individuals identify their passions through an interactive assessment and explore job opportunities related to their interests.

The platform connects users' passion test results with relevant career opportunities, helping them take a step toward their professional journey.

---

## 🚀 Features

- **Student Authentication** – Secure Sign Up and Sign In using email and password with Supabase Authentication.
- **Student Dashboard** – Personalized dashboard to access passion discovery and job opportunities.
- **Know Your Passion** – Interactive passion assessment with 7 questions and visual answer options.
- **Passion Analysis** – Identifies the user's passion category based on their assessment responses.
- **Passion-Based Job Portal** – Displays job opportunities related to the user's identified passion.
- **Job Search & Filters** – Search and filter job listings based on relevant criteria.
- **My Profile** – View and manage student profile information.
- **Database Integration** – Stores user profiles, passion test responses, and relevant results using Supabase.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Development server and build tool |
| JavaScript | Application functionality |
| HTML5 | Web page structure |
| CSS3 | Styling and responsive UI |
| Supabase Auth | User authentication |
| PostgreSQL | Database |
| Row Level Security (RLS) | Data access protection |
| Git & GitHub | Version control and collaboration |
| Vercel | Deployment |

---

## 🔄 Project Workflow

1. User registers or logs into the platform.
2. User accesses the dashboard.
3. User takes the interactive Passion Test.
4. The system analyzes the user's responses.
5. The user's passion category is identified.
6. Relevant job opportunities are displayed in the Job Portal.
7. User explores jobs matching their passion.

---

## 🗄️ Database

The project uses Supabase and PostgreSQL for data storage.

Key database tables:

- `profiles` – Student profile information.
- `passion_test_responses` – Stores passion test answers.
- `passion_results` – Stores identified passion results.
- `job_matches` – Stores job matches and user job-related activity.

Row Level Security (RLS) is used to help protect user data.

---

## ⚙️ Getting Started

### Prerequisites

- Node.js
- npm
- Supabase account

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/Amrutha-45/passion-to-profession.git
```

**2. Navigate to the project directory**

```bash
cd passion-to-profession
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env` file in the root directory using `.env.example`.

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-public-anon-key
```


**5. Configure Supabase Database**

- Create a Supabase project.
- Open the SQL Editor.
- Run the SQL script from `supabase/schema.sql`.
- Configure Email Authentication according to your application settings.

**6. Start the development server**

```bash
npm run dev
```

**7. Build for production**

```bash
npm run build
```

---

## 🎯 Project Objective

The main objective of Passion to Profession is to help students discover their interests and explore suitable job opportunities through a passion-based career discovery platform.

---

## 👩‍💻 Developed By

**Amrutha Bandi**

B.Tech – Artificial Intelligence & Machine Learning

Passion to Profession (P2P)

---

## 💡 Future Scope

- Enhanced passion assessment
- Expanded job opportunities
- Improved user experience
- More personalized job recommendations

---

⭐ If you find this project interesting, consider giving the repository a star!
