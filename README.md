# **Personal Blog Platform** ✍️📚

[![My Skills](https://skillicons.dev/icons?i=java,spring,angular,ts,scss,bootstrap,mongodb,elasticsearch,kafka,docker,git,github,githubactions,npm,postman,idea,vscode)](https://skillicons.dev)

A **full-stack personal blog and learning platform** built with **Angular 21** and **Spring Boot 4**, designed to help writers publish technical articles and structured lessons while giving readers a clean way to discover, search, and learn from content.

The platform combines a responsive Angular experience with a Java REST API, MongoDB persistence, Elasticsearch search capabilities, JWT-based security, Kafka integration, and real-time communication.

---

## ✨ **Key Features**

### **For Writers**
✅ **Article & Learning Content Management**
- Create, edit, and publish articles and technical lessons
- Organize content with keywords, skills, and topic tags
- Use a rich content-editing experience to structure explanations
- Maintain and manage published content

✅ **Account & Access Management**
- Register and sign in securely
- JWT-based authentication
- Role-based access for writers and readers
- Password recovery through email configuration

✅ **Account Security**
- Track login sessions with browser and operating-system information
- Review session history
- Receive alerts for suspicious login activity

### **For Readers**
✅ **Discover & Read**
- Browse articles and structured lessons
- Search and filter content by topics, skills, and tags
- Read technical explanations and summaries through a responsive interface

✅ **Personalized Learning**
- Discover related articles through recommendation capabilities
- Explore content organized around skills and keywords
- Use a reader-focused interface for navigating learning material

### **Platform & Backend**
✅ **Search & Data**
- MongoDB for application data
- Elasticsearch integration for search-oriented capabilities
- Kafka integration for asynchronous application workflows

✅ **Communication & Reliability**
- REST API built with Spring Boot
- WebSocket support using STOMP
- Input validation and Spring Security
- GitHub Actions CI workflow with backend/frontend build and quality-analysis jobs

---

## 🏗️ **Architecture Overview**

The project is organized into two main applications:

```mermaid
flowchart LR
    Reader[Reader / Writer] --> UI[Angular 21 Frontend]
    UI -->|HTTP REST + JWT| API[Spring Boot 4 API]
    UI <-->|STOMP / WebSocket| API
    API --> Mongo[(MongoDB)]
    API --> ES[(Elasticsearch)]
    API <--> Kafka[(Apache Kafka)]
    API --> Mail[SMTP Email Provider]
```

**Main responsibilities**
- **Angular frontend**: user interface, navigation, content workflows, authentication-aware views, and real-time client communication.
- **Spring Boot backend**: REST endpoints, business logic, validation, authentication/authorization, persistence, search integration, email, and messaging.
- **MongoDB**: primary document-oriented application datastore.
- **Elasticsearch**: search and indexing capabilities.
- **Kafka**: asynchronous messaging integration.
- **SMTP**: account-related email delivery, including password recovery.

---

## 📁 **Repository Structure**

```text
personal-blog/
├── blog-backend/             # Spring Boot REST API
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/         # Backend source code
│   │   │   └── resources/    # Application configuration
│   │   └── test/             # Backend tests
│   └── pom.xml               # Maven dependencies and build
│
├── blog-frontend/            # Angular application
│   ├── src/
│   │   ├── app/              # Components, services, routes
│   │   ├── assets/           # Static assets
│   │   └── styles.scss       # Global styles
│   ├── angular.json
│   └── package.json
│
└── .github/
    └── workflows/
        └── ci.yml            # Build and quality-analysis workflow
```

---

## 🛠️ **Tech Stack**

### **Frontend**
- **Framework**: Angular 21
- **Language**: TypeScript 5.9
- **Styling**: SCSS, Bootstrap 5
- **UI Components**: Angular Material, Bootstrap Icons
- **Reactive Programming**: RxJS
- **Notifications**: ngx-toastr
- **Authentication Utilities**: jwt-decode
- **Real-Time Communication**: STOMP.js

### **Backend**
- **Framework**: Spring Boot 4.0.0
- **Language**: Java 21
- **Build Tool**: Maven
- **Data Storage**: Spring Data MongoDB
- **Search**: Spring Data Elasticsearch
- **Security**: Spring Security, JWT
- **Messaging**: Spring Kafka
- **Communication**: Spring Web MVC, WebSocket
- **Validation**: Spring Validation
- **Email**: Spring Boot Mail
- **Utilities**: Lombok

### **DevOps & Developer Tools**
- **CI/CD**: GitHub Actions
- **Containerization**: Docker (project setup/support)
- **IDE**: IntelliJ IDEA / Visual Studio Code
- **Package Manager**: npm
- **API Testing**: Postman
- **Code Quality**: SonarCloud workflow integration

---

## 📦 **Installation**

### **Prerequisites**

Install the following tools before starting:

- **Java JDK 21** ([Download](https://adoptium.net/temurin/releases/?version=21))
- **Maven 3.9+** ([Download](https://maven.apache.org/download.cgi)) — or use the included Maven Wrapper if present
- **Node.js** compatible with Angular 21 ([Download](https://nodejs.org/))
- **npm** (included with Node.js)
- **Angular CLI 21** (optional when using npm scripts)
- **MongoDB** ([Download](https://www.mongodb.com/try/download/community))
- **Elasticsearch** ([Download](https://www.elastic.co/downloads/elasticsearch))
- **Apache Kafka** ([Download](https://kafka.apache.org/download/))

---

### **Quick Start**

#### **1. Clone the Repository**

```bash
git clone https://github.com/kerfaiyass54/personal-blog.git
cd personal-blog
```

#### **2. Configure the Backend**

The backend configuration is in `blog-backend/src/main/resources/application.properties`. It supports environment-variable overrides.

Set the required JWT secret and configure the services you intend to run:

**Linux / macOS**
```bash
export JWT_SECRET="replace-with-a-long-random-secret"
export MONGODB_URI="mongodb://localhost:27020/blog_database"
export KAFKA_BOOTSTRAP_SERVERS="localhost:9092"
export CORS_ALLOWED_ORIGINS="http://localhost:4200"
```

**PowerShell**
```powershell
$env:JWT_SECRET = "replace-with-a-long-random-secret"
$env:MONGODB_URI = "mongodb://localhost:27020/blog_database"
$env:KAFKA_BOOTSTRAP_SERVERS = "localhost:9092"
$env:CORS_ALLOWED_ORIGINS = "http://localhost:4200"
```

For email-based features, configure `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME`, `MAIL_PASSWORD`, and `MAIL_FROM`.

> **Security:** Use a cryptographically secure JWT secret of at least 32 bytes. Keep credentials in environment variables or a local, untracked secrets file. Never commit real passwords, tokens, or production secrets.

#### **3. Start the Backend**

```bash
cd blog-backend

# If the Maven Wrapper is available:
./mvnw spring-boot:run

# Windows:
mvnw.cmd spring-boot:run

# Otherwise:
mvn spring-boot:run
```

The backend is configured to start at:

```text
http://localhost:8083
```

Make sure MongoDB is reachable at the URI configured in `MONGODB_URI`. Start Elasticsearch and Kafka as well when running features that depend on them.

#### **4. Start the Frontend**

Open a second terminal:

```bash
cd blog-frontend
npm install
npm start
```

The Angular development server is available at:

```text
http://localhost:4200
```

---

## ⚙️ **Configuration Reference**

The backend reads the following environment variables:

| Variable | Purpose | Default / Requirement |
|---|---|---|
| `SERVER_PORT` | Backend HTTP port | `8083` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27020/blog_database` |
| `JWT_SECRET` | JWT signing secret | **Required** |
| `JWT_EXPIRATION_MS` | JWT lifetime in milliseconds | `900000` |
| `CORS_ALLOWED_ORIGINS` | Allowed frontend origins | `http://localhost:4200` |
| `KAFKA_BOOTSTRAP_SERVERS` | Kafka bootstrap servers | `localhost:9092` |
| `MAIL_HOST` | SMTP server hostname | `smtp.gmail.com` |
| `MAIL_PORT` | SMTP server port | `587` |
| `MAIL_USERNAME` | SMTP account username | Empty by default |
| `MAIL_PASSWORD` | SMTP account password / app password | Empty by default |
| `MAIL_FROM` | Sender email address | `noreply@blogproject.com` |

The MongoDB default port is **27020** in the current backend configuration. Change `MONGODB_URI` if your local MongoDB instance uses another port.

---

## 🧪 **Build & Testing**

### **Backend**

```bash
cd blog-backend
mvn test
mvn clean package
```

If the repository includes a Maven Wrapper, you can replace `mvn` with `./mvnw` (or `mvnw.cmd` on Windows).

### **Frontend**

```bash
cd blog-frontend
npm install
npm test
npm run build
npm run format:check
```

The repository's GitHub Actions workflow runs backend and frontend build jobs, followed by SonarCloud quality-analysis jobs. Configure the `SONAR_TOKEN` repository secret to enable authenticated SonarCloud scans.

---

## 🔐 **Security Notes**

- JWT authentication is integrated with Spring Security.
- Keep the JWT signing secret outside source control.
- Configure CORS with the exact frontend origins required by your environment.
- Use dedicated credentials for MongoDB, SMTP, and other external services.
- Avoid exposing database, message-broker, or search-engine ports publicly in production.
- Use HTTPS and secure deployment secrets outside local development.

---

## 🤝 **Contributing**

Contributions, suggestions, and improvements are welcome!

### **Development Workflow**

1. Fork the repository.
2. Create a feature branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. Make focused changes and add or update tests.
4. Run the relevant backend/frontend checks.
5. Commit with a clear message:
   ```bash
   git commit -m "feat: describe your change"
   ```
6. Push your branch and open a Pull Request against `main`.

### **Code Style Guidelines**

- **Angular / TypeScript**: prefer clear component and service responsibilities, typed models, and consistent RxJS patterns.
- **SCSS**: keep styles maintainable and scoped to the relevant UI.
- **Java**: follow Spring conventions and keep controllers, services, and persistence responsibilities separated.
- **Security**: never commit secrets or weaken authentication and authorization checks.
- **Testing**: add tests for new behavior and regression cases.

---

## 💡 **Ideas for Future Improvements**

- Expand article discovery with richer search filters.
- Improve recommendation explainability and personalization controls.
- Add more automated integration tests for MongoDB, Elasticsearch, and Kafka workflows.
- Add deployment examples for local development and production environments.
- Improve observability with structured logs, metrics, and health checks.

---

## 🚀 **Get Started Today!**

Explore the project, publish technical knowledge, and build a better learning experience for developers.

If you find the project useful, consider giving the repository a ⭐ and sharing feedback.

**Happy coding!** 💻📖
