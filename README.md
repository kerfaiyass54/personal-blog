# **Personal Blog & AI-Powered Learning Platform** ✍️📚🤖

[![My Skills](https://skillicons.dev/icons?i=java,spring,angular,ts,scss,bootstrap,python,fastapi,pytorch,sklearn,mongodb,elasticsearch,kafka,docker,nodejs,git,github,githubactions,npm,postman,idea,vscode)](https://skillicons.dev)

A **full-stack personal blog and AI-powered learning platform** built around **Angular 21**, **Spring Boot 4**, and a collection of **Python AI/ML services**. The platform enables writers to publish technical articles and structured lessons, while readers can discover content, build skills, practice with AI-generated learning material, and receive personalized recommendations.

The repository is a multi-application system: an Angular frontend, a Java backend, seven Python AI/ML projects, a Node.js notification service, MongoDB initialization and seed scripts, and a Docker Compose development environment. The applications use REST APIs and Kafka-based asynchronous workflows, with MongoDB and Elasticsearch for persistence and search-oriented data.

---

## ✨ **Platform Capabilities**

### **Writing & Content Management**
- Create, update, publish, and manage technical articles and lessons.
- Organize content with skills, keywords, topics, and explanations.
- Review and improve article content with an AI-powered correction service.
- Manage reader profiles, interests, favorites, saved content, and playlists.

### **Learning & Personal Development**
- Generate flashcards and quizzes from learning content.
- Track lesson reading and learning progress.
- Build learning plans and explore skill recommendations.
- Extract skill-related keywords through an agent-based processing workflow.
- Discover relevant articles and learning resources.

### **Personalized Media**
- Manage soundtracks and playlists.
- Generate soundtrack recommendations using a Python recommendation service.
- Estimate soundtrack ratings through a separate machine-learning pipeline.

### **Accounts & Platform**
- JWT-based authentication and role-aware access.
- Session history and account-related security features.
- REST APIs and STOMP/WebSocket communication.
- Kafka integration for asynchronous AI and recommendation workflows.
- Node.js notification service.
- MongoDB, Elasticsearch, and a local Docker Compose environment.

---

## 🧠 **AI & Python Projects**

The Python applications are separate projects under `blog-ai/`. They are not just libraries inside the Spring Boot application: they have their own dependencies, entry points, configuration, and integration responsibilities.

| Python project | Main responsibility | Main technologies / integration |
|---|---|---|
| **AI Planner** | Provides an AI planning API using an Ollama-backed model service. | FastAPI, Ollama, HTTPX, Pydantic Settings |
| **Article Corrector** | Reviews and corrects article content through an Ollama-backed service. | FastAPI, Ollama, Requests, Pydantic |
| **Flashcard Generator** | Generates flashcards from learning material and publishes/handles asynchronous workflows. | FastAPI, Google Gemini, OpenAI SDK dependency, Kafka |
| **Music AI Service** | Processes soundtrack events and produces personalized soundtrack recommendations. | Python, pandas, NumPy, scikit-learn, Kafka, MongoDB |
| **Quiz Generator** | Generates quizzes using Google Gemini and integrates with Kafka. | FastAPI, Google Gemini, Kafka, Pydantic |
| **Skill Keywords** | Runs an agent pipeline to consume skill messages, preprocess skill text, extract keywords, and publish results; includes an MCP tool server. | Python agents, Kafka, pandas, MCP server |
| **Soundtrack Rating** | Preprocesses soundtrack data, engineers features, trains/evaluates rating-regression models, and integrates with Kafka and Elasticsearch. | pandas, NumPy, scikit-learn, XGBoost usage in training code, Kafka, Elasticsearch, yt-dlp |

### **AI service organization**

```text
blog-ai/
├── ai-planner/             # Ollama-backed planning API
├── article-corrector/      # Ollama-backed article review API
├── flashcard-generator/    # AI flashcard generation API + Kafka
├── music-ai-service/       # Kafka consumer/producer + recommendation pipeline
├── quiz-generator/         # Gemini quiz generation API + Kafka
├── skill-keywords/         # Agent-based skill keyword extraction + MCP
└── soundtrack_rating/      # Rating ML pipeline + Kafka + Elasticsearch
```

### **AI configuration notes**
- The planner reads `OLLAMA_MODEL`.
- The article corrector reads `OLLAMA_URL` and `OLLAMA_MODEL`.
- The flashcard generator reads `GEMINI_API_KEY`, optional `GEMINI_MODEL` (default: `gemini-2.5-flash`), `KAFKA_BOOTSTRAP_SERVERS`, and `KAFKA_TOPIC`.
- The quiz generator reads `GEMINI_API_KEY`.
- The music recommendation worker currently declares Kafka topics `soundtrack-events` and `soundtrack-recommendations`.
- The soundtrack-rating pipeline declares Kafka topics `soundtrack-input` and `soundtrack-rated`, and Elasticsearch index `soundtracks`.

Create local environment files from the variables each service expects. Do not commit API keys, passwords, or private configuration. The repository currently contains a tracked local `.env` file under the planner project; verify that it contains no credentials and move secrets to an untracked local file or a secret manager.

> **Dependency note:** `soundtrack_rating/pipeline/train.py` imports `XGBRegressor`, but `xgboost` is not currently listed in that project's `requirements.txt`. Install and pin a compatible XGBoost version before running the full model-comparison training script.

---

## 🏗️ **Architecture Overview**

The system is composed of independently runnable applications and supporting infrastructure.

```mermaid
flowchart TB
    User[Reader / Writer] --> UI[Angular 21 Frontend]
    UI -->|REST + JWT| BE[Spring Boot 4 Backend]
    UI <-->|STOMP / WebSocket| BE

    BE --> Mongo[(MongoDB)]
    BE --> ES[(Elasticsearch)]
    BE <--> Kafka[(Apache Kafka)]
    BE --> Notify[Node.js Notification Service]
    BE --> Mail[SMTP Provider]

    subgraph PythonAI[Python AI / ML Projects]
      Planner[AI Planner - Ollama]
      Corrector[Article Corrector - Ollama]
      Flashcards[Flashcard Generator - Gemini]
      Quiz[Quiz Generator - Gemini]
      Keywords[Skill Keywords Agents + MCP]
      Music[Music Recommendation Worker]
      Rating[Soundtrack Rating ML Pipeline]
    end

    BE -->|HTTP integration| Planner
    BE -->|HTTP integration| Corrector
    BE <--> |Kafka workflows| Flashcards
    BE <--> |Kafka workflows| Quiz
    BE <--> |Kafka skill events| Keywords
    BE <--> |Soundtrack events| Music
    BE <--> |Rating events| Rating
    Music --> Mongo
    Rating --> ES
    Rating <--> Kafka
```

**Important:** this diagram describes the repository's application boundaries and the integrations visible in the source tree. Not every Python project is launched by the Docker Compose file. The Compose environment provisions infrastructure; run the Python APIs and workers separately unless you add them to Compose.

---

## 📁 **Repository Structure**

```text
personal-blog/
├── blog-frontend/                 # Angular 21 user interface
│   ├── src/app/                   # Reader and writer features
│   ├── src/assets/
│   └── package.json
│
├── blog-backend/                  # Spring Boot 4 REST backend
│   ├── src/main/java/             # Controllers, services, repositories,
│   │                               # entities, security, and Kafka adapters
│   ├── src/main/resources/
│   └── pom.xml
│
├── blog-ai/                       # Independent Python AI / ML projects
│   ├── ai-planner/
│   ├── article-corrector/
│   ├── flashcard-generator/
│   ├── music-ai-service/
│   ├── quiz-generator/
│   ├── skill-keywords/
│   └── soundtrack_rating/
│
├── notification-service/          # Node.js notification API
├── blog-database/                 # MongoDB collection/index and seed scripts
│   ├── init/
│   ├── data/
│   └── run-mongodb.ps1
│
├── blog-environment/              # Docker Compose infrastructure
│   └── docker-compose.yaml
│
├── diagrams/                      # Project and use-case diagrams
├── SECURITY.md
└── .github/workflows/              # CI workflow
```

---

## 🧰 **Technology Stack**

### **Frontend**
- Angular 21, TypeScript 5.9
- SCSS, Bootstrap 5, Angular Material, Bootstrap Icons
- RxJS, ngx-toastr
- STOMP.js for WebSocket communication
- jwt-decode

### **Java Backend**
- Java 21, Spring Boot 4.0.0, Maven
- Spring Web MVC, Spring Security, JWT
- Spring Data MongoDB and Spring Data Elasticsearch
- Spring Kafka
- WebSocket, validation, Spring Mail, Lombok

### **Python AI / ML**
- FastAPI, Uvicorn, Pydantic / Pydantic Settings
- Ollama-backed LLM services
- Google Gemini and OpenAI SDK dependencies
- pandas, NumPy, scikit-learn, joblib
- Kafka clients, PyMongo
- Elasticsearch client, Requests, BeautifulSoup, yt-dlp
- MCP server/tool integration in the skill-keywords project

### **Notification & Infrastructure**
- Node.js notification service
- MongoDB 7
- Apache Kafka with Zookeeper
- Elasticsearch 8.11.x and Kibana
- Docker Compose
- GitHub Actions and SonarCloud workflow integration

---

## 📦 **Prerequisites**

Install the tools needed for the parts you intend to run:

- Java JDK 21 and Maven 3.9+
- Node.js and npm compatible with Angular 21
- Python 3.10+ recommended for the Python services (check individual dependency compatibility)
- Docker Desktop / Docker Engine with Docker Compose
- Git
- Ollama for the planner and article-correction projects
- A Google Gemini API key for the Gemini-backed generators
- Elasticsearch / Kafka / MongoDB when running dependent workflows outside the supplied Compose environment

---

## 🚀 **Getting Started**

### **1. Clone the repository**

```bash
git clone https://github.com/kerfaiyass54/personal-blog.git
cd personal-blog
```

### **2. Start infrastructure**

The Compose file is located in `blog-environment/` and provisions MongoDB, Mongo Express, Zookeeper, Kafka, Kafka UI, Elasticsearch, and Kibana.

```bash
cd blog-environment
docker compose up -d
docker compose ps
```

Local development endpoints configured by the Compose file:

| Component | Local URL / address |
|---|---|
| MongoDB | `localhost:27020` |
| Mongo Express | `http://localhost:8120` |
| Kafka (host listener) | `localhost:9092` |
| Kafka UI | `http://localhost:8090` |
| Elasticsearch | `http://localhost:9205` |
| Kibana | `http://localhost:5605` |

The Compose file does not currently start the Angular app, Spring Boot backend, Node.js notification service, or Python AI services.

### **3. Initialize MongoDB**

From the repository root, after MongoDB is running:

**PowerShell**
```powershell
.\blog-database\run-mongodb.ps1
```

Or:
```powershell
.\blog-database\run-mongodb.cmd
```

The scripts create collections and indexes, then upsert seed data in filename order. The default database is `blog_database`. See [blog-database/README.md](blog-database/README.md) for options.

### **4. Configure and run the Spring Boot backend**

Set the required environment variables before starting the backend.

**PowerShell**
```powershell
$env:JWT_SECRET = "replace-with-a-long-random-secret"
$env:MONGODB_URI = "mongodb://localhost:27020/blog_database"
$env:KAFKA_BOOTSTRAP_SERVERS = "localhost:9092"
$env:CORS_ALLOWED_ORIGINS = "http://localhost:4200"
```

**Linux / macOS**
```bash
export JWT_SECRET="replace-with-a-long-random-secret"
export MONGODB_URI="mongodb://localhost:27020/blog_database"
export KAFKA_BOOTSTRAP_SERVERS="localhost:9092"
export CORS_ALLOWED_ORIGINS="http://localhost:4200"
```

For email features, configure `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME`, `MAIL_PASSWORD`, and `MAIL_FROM`.

Start the backend:

```bash
cd blog-backend
mvn spring-boot:run
```

Backend URL: `http://localhost:8083`.

### **5. Run the Angular frontend**

In another terminal:

```bash
cd blog-frontend
npm install
npm start
```

Frontend URL: `http://localhost:4200`.

### **6. Run the Python AI projects**

Each project has its own `requirements.txt` and must be installed and launched from its own directory. Use a separate virtual environment per service to avoid dependency conflicts.

Example for a FastAPI project (planner):

```bash
cd blog-ai/ai-planner
python -m venv .venv
# Windows PowerShell:
.venv\\Scripts\\Activate.ps1
# Linux / macOS:
# source .venv/bin/activate
pip install -r requirements.txt
# Configure OLLAMA_MODEL in a local .env file.
uvicorn app.main:app --reload --port 8001
```

Other FastAPI entry points:

| Project | Start command (run from project directory) |
|---|---|
| Article Corrector | `uvicorn app.main:app --reload --port 8002` |
| Flashcard Generator | `uvicorn app.main:app --reload --port 8003` |
| Quiz Generator | `uvicorn main:app --reload --port 8004` |

The port values above are suggested local development ports, not repository-defined service ports. Configure the Angular/backend service URLs to match the ports you choose.

Worker / pipeline entry points:

| Project | Start command |
|---|---|
| Music AI Service | `python app.py` |
| Skill Keywords | `python main.py` |
| Soundtrack Rating model comparison | `python -m pipeline.train` |

Run worker commands from their respective project directories. Configure Kafka, MongoDB, Elasticsearch, model providers, and any required datasets before starting them. The soundtrack-rating training pipeline expects its configured CSV dataset under `data/Song.csv`.

### **7. Run the notification service**

```bash
cd notification-service
npm install
```

Configure the values described in `notification-service/.env.example`, then use the scripts declared in its `package.json` to start the service.

---

## ⚙️ **Configuration Reference**

### **Spring Boot**
| Variable | Purpose | Default / Requirement |
|---|---|---|
| `SERVER_PORT` | Backend HTTP port | `8083` |
| `MONGODB_URI` | MongoDB connection | `mongodb://localhost:27020/blog_database` |
| `JWT_SECRET` | JWT signing secret | Required |
| `JWT_EXPIRATION_MS` | JWT lifetime | `900000` |
| `CORS_ALLOWED_ORIGINS` | Allowed frontend origins | `http://localhost:4200` |
| `KAFKA_BOOTSTRAP_SERVERS` | Kafka bootstrap servers | `localhost:9092` |
| `MAIL_HOST` / `MAIL_PORT` | SMTP connection | Provider-specific |
| `MAIL_USERNAME` / `MAIL_PASSWORD` | SMTP credentials | Configure for email |
| `MAIL_FROM` | Sender address | `noreply@blogproject.com` |

### **Python services**
Use the environment variables listed in each service's configuration:
- Planner: `OLLAMA_MODEL`
- Article Corrector: `OLLAMA_URL`, `OLLAMA_MODEL`
- Flashcard Generator: `GEMINI_API_KEY`, `GEMINI_MODEL`, `KAFKA_BOOTSTRAP_SERVERS`, `KAFKA_TOPIC`
- Quiz Generator: `GEMINI_API_KEY`
- Music AI Service: Kafka broker and topic settings in `config/kafka_config.py`; MongoDB settings in `config/mongo_config.py`
- Soundtrack Rating: Kafka and Elasticsearch settings in `pipeline/config.py`

Do not commit real provider keys, passwords, or private connection strings.

---

## 🧪 **Build & Testing**

### **Backend**
```bash
cd blog-backend
mvn test
mvn clean package
```

### **Frontend**
```bash
cd blog-frontend
npm install
npm test
npm run build
npm run format:check
```

### **Python**
For each Python project, create its own virtual environment, install its requirements, and run its tests or documented entry point. Add service-specific test commands as test suites are introduced.

### **CI**
The GitHub Actions workflow is located at `.github/workflows/ci.yml`. It includes backend/frontend build and quality-analysis jobs. Configure the `SONAR_TOKEN` repository secret for authenticated SonarCloud analysis. The current workflow should not be interpreted as validating all seven Python projects unless Python jobs are added to it.

---

## 🔐 **Security & Operational Notes**

- Use a strong, unique JWT secret and keep it outside source control.
- Keep Gemini/OpenAI credentials, SMTP passwords, and database credentials in environment variables or a secret manager.
- Review tracked `.env` files before publishing or deploying the repository; local secrets should never be committed.
- Restrict CORS to trusted origins. Avoid wildcard origins when credentials are enabled in production.
- Secure Kafka, MongoDB, and Elasticsearch in production; the supplied Compose configuration is intended for local development.
- Pin and audit Python dependencies for each AI service.
- Add authentication between the backend and internal AI/notification services before exposing those services outside a trusted network.
- Use HTTPS and secure deployment secrets in production.

---

## 🤝 **Contributing**

1. Fork the repository.
2. Create a focused feature branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. Keep changes scoped to the relevant application or service.
4. Add or update tests and documentation.
5. Run the checks for the affected stack.
6. Commit with a clear message and open a Pull Request against `main`.

**Code organization guidelines**
- Angular: keep components, services, models, and route responsibilities focused.
- Spring Boot: separate controllers, business services, repositories, DTOs, and messaging adapters.
- Python: keep API routes, schemas, prompts, agents, and integrations separated by responsibility.
- Kafka: document topic names, message contracts, and consumer groups when changing event workflows.
- Never commit secrets, local virtual environments, generated model artifacts, or private datasets.

---

## 📌 **Potential Next Improvements**

- Add a central local-development guide and a service registry for all Python API/worker endpoints.
- Add Python linting, formatting, dependency auditing, and tests to GitHub Actions for all seven AI projects.
- Add health checks and container definitions for the AI APIs and workers.
- Centralize Kafka topic names and message schemas shared by Java and Python services.
- Add end-to-end tests for AI request/response and Kafka event flows.
- Document model training datasets, evaluation metrics, and artifact versioning.
- Add observability and structured logging across Java, Python, and Node.js services.

---

## ⭐ **Explore the Project**

Explore the applications, experiment with the AI-powered learning workflows, and contribute improvements.

If you find the project useful, consider giving the repository a ⭐.

**Happy coding!** 💻📖
