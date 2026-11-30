# SOFTWARE ENGINEERING MINI PROJECT REPORT

---

**Project Title:** Online BookStore & Digital Learning Course Management System  
**Subject:** Software Engineering Mini Project Assignment  
**Student Name:** Harsh Jindal  
**GitHub Repository:** [https://github.com/Harshjindal09/bookStoreApp](https://github.com/Harshjindal09/bookStoreApp)  
**Academic Session:** 2026–2027  
**Technology Stack:** MERN (MongoDB, Express.js, React 18, Node.js), Vite, TailwindCSS, DaisyUI, Docker  

---

> [!NOTE]
> This comprehensive report contains all mandatory deliverables outlined in the Software Engineering Mini Project guidelines, structured for easy handwritten transcription onto A4 paper, complete with technical specifications, UML diagrams, test cases, and a targeted viva preparation guide.

---

## Table of Contents
1. [Chapter 1: Problem Statement & Objectives](#chapter-1-problem-statement--objectives)
2. [Chapter 2: Software Development Life Cycle (SDLC) Model](#chapter-2-software-development-life-cycle-sdlc-model)
3. [Chapter 3: Software Requirements Specification (SRS)](#chapter-3-software-requirements-specification-srs)
4. [Chapter 4: System Modeling & Diagrams (UML & DFD)](#chapter-4-system-modeling--diagrams-uml--dfd)
5. [Chapter 5: System Architecture & Implementation Details](#chapter-5-system-architecture--implementation-details)
6. [Chapter 6: Software Testing & Test Cases Report](#chapter-6-software-testing--test-cases-report)
7. [Chapter 7: User Interface & Working Prototype Screenshots](#chapter-7-user-interface--working-prototype-screenshots)
8. [Chapter 8: DevOps & Deployment Strategy](#chapter-8-devops--deployment-strategy)
9. [Chapter 9: Comprehensive Individual Viva Preparation Guide](#chapter-9-comprehensive-individual-viva-preparation-guide)
10. [Chapter 10: Conclusion & Future Scope](#chapter-10-conclusion--future-scope)

---

## Chapter 1: Problem Statement & Objectives

### 1.1 Problem Statement
Traditional brick-and-mortar bookstores and fragmented online book distribution channels suffer from significant limitations:
1. **Inefficient Book Discovery:** Readers often spend excessive time locating specialized academic, recreational, or self-development materials due to lack of real-time categorization and search.
2. **Barrier to Entry for Learners:** Many learners cannot preview or access free introductory resources before committing financially.
3. **Lack of Dynamic Access Control:** Unregistered visitors frequently experience either completely locked platforms or unsecured materials without personalized progress tracking.
4. **Poor Mobile Responsiveness & Dark Mode Fatigue:** Traditional book browsing portals lack fluid responsive layouts across handheld devices and lack modern theme switching (Dark/Light mode) for comfortable reading.
5. **Deployment Inflexibility:** Many existing web portals are tightly coupled to specific database instances, failing gracefully when local databases are unavailable.

### 1.2 Proposed System
The **Online BookStore & Digital Learning Course Management System** is an agile, full-stack web application developed to bridge the gap between readers and digital literature. It features:
- A modern single-page frontend application (SPA) with responsive design and theme customization.
- Tiered catalog system separating freely available resources from authenticated premium course collections.
- Cryptographically secured user registration and session management.
- RESTful microservice-ready backend with automated in-memory database failover for resilience.
- Full containerization using Docker and multi-stage Nginx builds.

### 1.3 Project Objectives
- **Specific:** Develop an interactive book and course browsing web application with role-based access to paid and free materials.
- **Measurable:** Achieve sub-second page loads (< 200 ms for API endpoints), 100% test pass rate across 12 distinct test scenarios, and secure password hashing with `bcryptjs`.
- **Achievable:** Implement using industry-standard MERN technologies (MongoDB, Express, React, Node.js) with TailwindCSS.
- **Relevant:** Solve student and reader resource access challenges through zero-friction previewing and dynamic course catalogs.
- **Time-bound:** Designed, developed, tested, and containerized within the academic mini-project timeline.

### 1.4 Scope of the Project
- **In Scope:**
  - Guest user exploration of banner and free books carousel.
  - User registration and authentication with email validation and encrypted password storage.
  - Route guarding: automatic redirection of unauthenticated users to `/signup` when attempting to access `/course`.
  - Book catalog exploration with pricing, title descriptions, and category tags.
  - Persistent theme switching (Dark mode / Light mode).
  - Docker containerization and cloud-ready API configuration.
- **Out of Scope (Future Phases):**
  - Integrated payment gateway processing (e.g., Stripe/Razorpay).
  - PDF reader and interactive bookmarking inside the browser.
  - Administrative content upload CMS panel.

---

## Chapter 2: Software Development Life Cycle (SDLC) Model

### 2.1 Chosen Methodology: Agile Iterative Waterfall Model
For this individual mini project, an **Iterative Agile-Waterfall hybrid methodology** was selected:
- **Requirement Analysis & Specification:** Defined functional and non-functional requirements and mapped them to IEEE SRS standards.
- **Iterative Sprints:**
  - *Sprint 1:* Backend RESTful API endpoints for book catalog retrieval and user authentication.
  - *Sprint 2:* Frontend UI wireframing, Tailwind/DaisyUI integration, and Carousel implementation.
  - *Sprint 3:* Authentication Context, protected routes, and state persistence with `localStorage`.
  - *Sprint 4:* Testing, automated screenshot capture, Docker containerization, and Git version control.
- **Verification & Maintenance:** Rigorous test-case execution across edge scenarios and deployment documentation.

```mermaid
flowchart TD
    A["Requirements Analysis & SRS Formulation"] --> B["System & Architectural Design (UML, ERD)"]
    B --> C["Sprint 1: Backend API & MongoDB Layer"]
    C --> D["Sprint 2: Frontend UI & Interactive Carousel"]
    D --> E["Sprint 3: Auth Provider & Route Guarding"]
    E --> F["Sprint 4: Verification, 12 Test Cases & Docker"]
    F --> G["Final Deployment & Documentation"]
```

### 2.2 Feasibility Study
1. **Technical Feasibility:** The project utilizes JavaScript/ECMAScript across the entire stack. Vite provides lightning-fast HMR (Hot Module Replacement), Express handles REST endpoints, and Mongoose provides type-safe Object Data Modeling (ODM).
2. **Economic Feasibility:** The system is built entirely on open-source technologies (Node.js, React, Tailwind, Docker, MongoDB Community/Atlas). Zero licensing cost incurred.
3. **Operational Feasibility:** The UI is designed intuitively using DaisyUI cards and buttons, requiring zero training for end users.

---

## Chapter 3: Software Requirements Specification (SRS)

### 3.1 Overall Description
- **Product Perspective:** Independent web application functioning on a client-server architecture.
- **User Classes & Characteristics:**
  - *Guest User:* Can view hero section, search interface, footer, and free course carousel.
  - *Registered Learner:* Can log in, view the full course catalog, access book details, and manage profile session.
- **Operating Environment:**
  - Client: Modern web browsers (Google Chrome 110+, Mozilla Firefox, Safari, Microsoft Edge).
  - Server: Node.js runtime environment (v18.x to v24.x) running on Linux/macOS/Windows.
  - Database: MongoDB 6.0+ or embedded MongoMemoryServer instance.

### 3.2 Functional Requirements (FR)

| Requirement ID | Module | Description | Priority |
| :--- | :--- | :--- | :--- |
| **FR-01** | User Authentication | System must allow new users to register with full name, valid email, and password. | High (Must Have) |
| **FR-02** | Security | System must hash passwords using `bcryptjs` with salt rounds = 10 before saving to database. | High (Must Have) |
| **FR-03** | User Login | System must authenticate user credentials and return user profile details without exposing password. | High (Must Have) |
| **FR-04** | Book Catalog API | Backend must expose `GET /book` to serve all stored books in JSON format. | High (Must Have) |
| **FR-05** | Free Books Carousel | Frontend must filter books where `category === "Free"` and display them in a dynamic carousel slider. | High (Must Have) |
| **FR-06** | Protected Navigation | System must guard `/course` route, redirecting unauthenticated users to `/signup`. | High (Must Have) |
| **FR-07** | Course Access | Authenticated users with valid session in `localStorage` must view all books in multi-column card grid. | High (Must Have) |
| **FR-08** | Theme Customization | User must be able to toggle between Light and Dark themes, with choice saved in `localStorage`. | Medium (Should Have) |
| **FR-09** | Responsive Design | The layout must automatically adapt between mobile (hamburger menu) and desktop screens. | High (Must Have) |
| **FR-10** | Data Resilience | If external MongoDB is unreachable, backend must fall back to an embedded in-memory MongoDB instance and auto-seed initial books. | Medium (Should Have) |

### 3.3 Non-Functional Requirements (NFR)
1. **Performance:** API response times must not exceed 200 milliseconds under standard network latency. Client initial bundle must load in under 1.5 seconds.
2. **Security:** Plaintext passwords must never be stored in persistent storage or returned in API responses. Cross-Origin Resource Sharing (CORS) must be properly configured.
3. **Reliability:** Backend should gracefully handle database connectivity outages without crashing, utilizing automated fallback mechanisms.
4. **Usability:** Adherence to modern UI/UX design standards with visual feedback on user actions via `react-hot-toast`.
5. **Portability & Maintainability:** Modular codebase separation (controllers, models, routes, components, context) and Docker containerization.

### 3.4 Hardware and Software Requirements

#### Development Environment:
- **Processor:** Apple Silicon M-series or Intel Core i5/i7 (2.0 GHz+)
- **RAM:** Minimum 8 GB (16 GB recommended)
- **Storage:** Minimum 500 MB free disk space
- **Operating System:** macOS Sequoia / Linux Ubuntu 22.04 / Windows 11
- **Tools:** Node.js v24.21.0, npm v11.19.0, Git, Google Chrome, VS Code

#### Production / Client Environment:
- **Client Device:** Any device capable of running an HTML5/ES6 compliant browser.
- **Server:** 1 vCPU, 512 MB RAM container instance (Render, Railway, or AWS EC2).
- **Database:** MongoDB Atlas M0 Free Tier (512 MB storage).

---

## Chapter 4: System Modeling & Diagrams (UML & DFD)

### 4.1 Use Case Diagram
The Use Case Diagram defines the interactions between the primary actors (Guest User, Registered Student/Learner, System/Database) and system functionalities.

```mermaid
flowchart TD
    Guest["👤 Guest User"]
    Student["🎓 Registered Learner"]
    Database[("💾 Database & Server")]

    UC1(["Browse Homepage & Hero"])
    UC2(["Explore Free Books Carousel"])
    UC3(["Register New Account"])
    UC4(["Login with Credentials"])
    UC5(["Access Premium Course Catalog"])
    UC6(["Toggle Light / Dark Theme"])
    UC7(["Store Hashed Credentials"])
    UC8(["Fetch Books Dataset"])

    Guest --> UC1
    Guest --> UC2
    Guest --> UC3
    Guest --> UC4
    Guest --> UC6

    Student --> UC1
    Student --> UC2
    Student --> UC5
    Student --> UC6

    UC3 -.->|includes| UC7
    UC4 -.->|validates against| UC7
    UC2 -.->|requires| UC8
    UC5 -.->|requires| UC8

    UC7 --- Database
    UC8 --- Database
```

---

### 4.2 Data Flow Diagrams (DFD)

#### Level 0 DFD (Context Diagram)
The Level 0 DFD illustrates the high-level boundary of the Bookstore System, external entities, and primary data exchanges.

```mermaid
flowchart LR
    User["👤 User / Client Browser"]
    System[["Online BookStore System"]]
    DB[("💾 MongoDB Storage")]

    User -->|"Signup / Login Credentials"| System
    User -->|"Catalog & Filter Requests"| System
    System -->|"Auth Token & User Object"| User
    System -->|"Rendered Books & Feedback Toasts"| User

    System -->|"Query Book & User Records"| DB
    DB -->|"Persisted Documents & Hashes"| System
```

#### Level 1 DFD (Decomposed System Architecture)
The Level 1 DFD decomposes the system into functional subsystems: Authentication Processing, Catalog Service, and Theme Controller.

```mermaid
flowchart TD
    User["👤 Client Application"]

    P1["1.0 User Registration & Encryption"]
    P2["2.0 Authentication & Session Manager"]
    P3["3.0 Book Catalog & Filter Service"]
    P4["4.0 Route Guard & Access Controller"]

    D1[("D1: Users Collection")]
    D2[("D2: Books Collection")]

    User -->|"Name, Email, Password"| P1
    P1 -->|"Bcrypt Hash & User Record"| D1

    User -->|"Email & Password"| P2
    P2 <-->|"Fetch Salt & Compare"| D1
    P2 -->|"User Session Object"| User

    User -->|"Request /book"| P3
    P3 <-->|"Find & Filter Query"| D2
    P3 -->|"Books Array (Free / Paid)"| User

    User -->|"Navigate to /course"| P4
    P4 -->|"Check LocalStorage Session"| User
    P4 -->|"Grant Access or Redirect /signup"| User
```

---

### 4.3 Entity-Relationship (ER) Diagram
The ER Diagram models data entities, their structural attributes, primary keys, and relationships.

```mermaid
erDiagram
    USER {
        ObjectId _id PK
        string fullname
        string email UK
        string password "Bcrypt Hashed"
        date createdAt
    }

    BOOK {
        ObjectId _id PK
        int id "Legacy Identifier"
        string name "Book Title"
        string title "Subtitle / Description"
        float price "0.0 for Free"
        string category "Free, Song, Food, Sports, Entertainment"
        string image "Image URL"
    }

    CATEGORY {
        string categoryName PK
        string description
    }

    USER ||--o{ BOOK : "browses / enrolls"
    CATEGORY ||--|{ BOOK : "classifies"
```

---

### 4.4 Class Diagram
The Class Diagram displays the object-oriented structure of models, controllers, and frontend context providers.

```mermaid
classDiagram
    class User {
        +ObjectId _id
        +String fullname
        +String email
        +String password
        +save() Promise
        +static findOne(query) Promise
    }

    class Book {
        +ObjectId _id
        +Number id
        +String name
        +Number price
        +String category
        +String image
        +String title
        +static find(query) Promise
        +static insertMany(docs) Promise
    }

    class UserController {
        +signup(req, res) Promise
        +login(req, res) Promise
    }

    class BookController {
        +getBook(req, res) Promise
    }

    class AuthProvider {
        -authUser: Object
        -setAuthUser: Function
        +useAuth() Array
    }

    class CardsComponent {
        +item: Book
        +render() JSX
    }

    UserController ..> User : "instantiates & queries"
    BookController ..> Book : "queries"
    CardsComponent --> Book : "renders"
    AuthProvider ..> User : "caches in localStorage"
```

---

### 4.5 Sequence Diagram: User Authentication & Course Access Flow
This sequence diagram shows the step-by-step message exchange during login and accessing protected resources.

```mermaid
sequenceDiagram
    autonumber
    actor Learner as 👤 Learner
    participant UI as 🖥️ React Frontend
    participant Route as 🛡️ Route Guard
    participant API as ⚙️ Express Backend
    participant DB as 💾 MongoDB

    Learner->>UI: Enters Email & Password in Login Modal
    UI->>API: POST /user/login { email, password }
    API->>DB: User.findOne({ email })
    DB-->>API: Return User Record (with hashed password)
    API->>API: bcryptjs.compare(password, user.password)
    alt Credentials Valid
        API-->>UI: 200 OK { message: "Login successful", user: { fullname, email, _id } }
        UI->>UI: localStorage.setItem("Users", JSON.stringify(user))
        UI->>Learner: Show Success Toast
        Learner->>UI: Click "Course" in Navbar
        UI->>Route: Navigate to /course
        Route->>UI: Check useAuth() state (Active)
        UI->>API: GET /book
        API->>DB: Book.find()
        DB-->>API: Return All Book Documents
        API-->>UI: 200 OK [ Book Objects ]
        UI-->>Learner: Display Course Catalog Cards Grid
    else Credentials Invalid
        API-->>UI: 400 Bad Request { message: "Invalid username or password" }
        UI-->>Learner: Show Error Toast ("Invalid username or password")
    end
```

---

## Chapter 5: System Architecture & Implementation Details

### 5.1 Architecture Style: Three-Tier Client-Server Architecture

```mermaid
flowchart TD
    subgraph PresentationTier["1. Presentation Tier (Frontend)"]
        ReactSPA["Vite + React 18 Application"]
        Tailwind["TailwindCSS + DaisyUI Theme Engine"]
        Context["AuthProvider & LocalStorage Cache"]
    end

    subgraph LogicTier["2. Application Tier (Backend)"]
        Express["Express.js Server (Port 4001)"]
        Cors["CORS Middleware"]
        AuthModule["BcryptJS Authentication Logic"]
        Controllers["Book & User Route Handlers"]
    end

    subgraph DataTier["3. Data Tier (Persistence)"]
        MongooseODM["Mongoose Schema & Validation"]
        MongoDBServer[("MongoDB (Atlas / Local / MemoryServer)")]
        SeedJSON["books.json Preloaded Seed Data"]
    end

    PresentationTier <-->|"HTTP / REST API (JSON)"| LogicTier
    LogicTier <-->|"ODM Driver TCP Protocol"| DataTier
```

### 5.2 Key Backend Implementation Highlights
1. **Auto-healing Database Connection:**
   The backend connects to `process.env.MongoDBURI`. If an external MongoDB instance is unreachable (e.g., in offline or student demo setups), it automatically initializes an in-memory `MongoMemoryServer` and pre-seeds 11 books from `books.json`.
2. **Password Cryptography:**
   User passwords are treated with salt rounds of 10 using `bcryptjs.hash()`. Plaintext passwords never reach storage.
3. **Environment Separation:**
   Port and database URI values are externalized via `.env` files with sample fallbacks in `.env.example`.

### 5.3 Key Frontend Implementation Highlights
1. **Centralized API Config:**
   Hardcoded `localhost` endpoints were refactored into a single configuration module (`Frontend/src/api/config.js`):
   ```javascript
   export const API_BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:4001";
   ```
2. **Route Guarding:**
   Conditional routing inside `App.jsx` dynamically checks the authentication state:
   ```jsx
   <Route path="/course" element={authUser ? <Courses /> : <Navigate to="/signup" />} />
   ```
3. **Reactive Theme Toggle:**
   Dark mode toggling adds or removes the `dark` class from `document.documentElement` and synchronizes with `localStorage`.

### 5.4 REST API Specification Table

| Method | Endpoint | Description | Request Body | Response (Success) | Response (Error) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **GET** | `/` | Backend Health Check | None | `200 { status: "ok", message: "..." }` | N/A |
| **GET** | `/book` | Retrieve all books | None | `200 [ { _id, name, price, category, ... } ]` | `500 { error }` |
| **POST** | `/user/signup` | Register new user account | `{ fullname, email, password }` | `201 { message: "User created...", user: {...} }` | `400 { message: "User already exists" }` |
| **POST** | `/user/login` | Authenticate existing user | `{ email, password }` | `200 { message: "Login successful", user: {...} }` | `400 { message: "Invalid username or password" }` |

---

## Chapter 6: Software Testing & Test Cases Report

### 6.1 Testing Methodology
The application underwent rigorous **Black-Box Testing**, **Integration Testing**, and **UI/UX Functional Verification**. Twelve test cases were executed covering boundary conditions, security validations, and error handling.

### 6.2 Executed Test Cases Table

| TC ID | Test Scenario | Preconditions | Test Steps | Test Data | Expected Result | Actual Result | Status |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| **TC-01** | Successful User Signup | User does not exist in database | 1. Navigate to `/signup`<br>2. Fill Name, Email, Password<br>3. Click "Signup" | Name: "Alex"<br>Email: "alex@test.com"<br>Pass: "P@ss1234" | HTTP 201; User saved with hashed pass; redirected to home; toast shown | User registered, hashed pass created, redirected, toast displayed | **PASS** |
| **TC-02** | Duplicate User Prevention | User with email already exists | 1. Navigate to `/signup`<br>2. Enter existing email<br>3. Submit | Email: "alex@test.com" | HTTP 400; Error toast: "User already exists"; no duplicate record created | HTTP 400 returned; Toast: "Error: User already exists" | **PASS** |
| **TC-03** | Signup Field Validation | On signup page | 1. Leave Email blank<br>2. Click "Signup" | Email: "" | Form submission blocked; validation label "This field is required" appears | Form blocked, inline red warning rendered | **PASS** |
| **TC-04** | Valid User Login | User registered in database | 1. Open Login modal<br>2. Enter valid email and password<br>3. Click "Login" | Email: "alex@test.com"<br>Pass: "P@ss1234" | HTTP 200; User cached in localStorage; success toast; modal closed | Logged in successfully; modal closed; profile active | **PASS** |
| **TC-05** | Login with Invalid Password | User exists | 1. Open Login modal<br>2. Enter valid email + wrong password<br>3. Click "Login" | Email: "alex@test.com"<br>Pass: "WrongPassword" | HTTP 400; Toast: "Invalid username or password"; user not authenticated | HTTP 400; Error toast displayed; session remains null | **PASS** |
| **TC-06** | Fetch All Books API | Backend server running | 1. Issue HTTP GET to `/book`<br>2. Inspect response payload | Endpoint: `/book` | HTTP 200; JSON array with 11 pre-seeded book objects with names and prices | HTTP 200; Array of 11 books returned with all schema fields | **PASS** |
| **TC-07** | Free Books Carousel Display | Frontend connected to API | 1. Load Homepage (`/`)<br>2. Scroll to Free Courses section | Active client view | Only books with `category === "Free"` rendered inside Slick slider | 6 Free books rendered in responsive carousel | **PASS** |
| **TC-08** | Route Guard: Unauthenticated Access | `localStorage` has no user | 1. Enter URL `http://127.0.0.1:5173/course` directly into browser | Unauthenticated state | Route guard blocks access and redirects browser immediately to `/signup` | Browser redirected immediately to `/signup` | **PASS** |
| **TC-09** | Authenticated Course Access | `localStorage` contains user | 1. Log in or populate `Users` session<br>2. Navigate to `/course` | Valid user session | HTTP 200; Full Course page rendered with grid of all book cards | Complete catalog of 11 books loaded in 4-column card grid | **PASS** |
| **TC-10** | Theme Toggle Persistence | Homepage active | 1. Click theme toggle switch in Navbar<br>2. Reload webpage | Theme switch event | Background changes from light to dark (`dark:bg-slate-900`); state preserved | Theme switched to dark; persistent after page refresh | **PASS** |
| **TC-11** | Mobile Responsive Menu | Viewport set to 375x667 | 1. Resize viewport to mobile size<br>2. Observe navigation bar | Mobile resolution | Standard nav items collapse into DaisyUI hamburger dropdown menu | Hamburger icon renders; dropdown opens smoothly | **PASS** |
| **TC-12** | Database Failover Resilience | Standalone MongoDB stopped | 1. Stop local mongod daemon<br>2. Start backend via `node index.js` | Disconnected MongoDB | Backend falls back to MongoMemoryServer; seeds books; starts listening | Server successfully fell back to in-memory DB and seeded 11 books | **PASS** |

### 6.3 Test Execution Summary
- **Total Test Cases Executed:** 12
- **Passed:** 12
- **Failed:** 0
- **Pass Rate:** 100%

---

## Chapter 7: User Interface & Working Prototype Screenshots

The application prototype was fully verified and high-resolution screenshots were captured:

### 7.1 Screenshot 1: Home Page Hero Section & Navbar
Displays the brand header (`bookStore`), responsive navigation links (Home, Course, Contact, About), live search input, dark-mode toggle icon, and login CTA.
![Home Page Hero](/Users/harshjindal/.gemini/antigravity/brain/336b0187-33cd-49c2-9b00-b2c039ad21fd/01-home-hero.png)

---

### 7.2 Screenshot 2: Free Offered Courses Carousel
Displays the dynamically filtered subset of books whose category is `Free`, displayed through an interactive multi-slide carousel.
![Free Offered Courses](/Users/harshjindal/.gemini/antigravity/brain/336b0187-33cd-49c2-9b00-b2c039ad21fd/02-free-books-section.png)

---

### 7.3 Screenshot 3: Course Catalog (Authenticated Protected View)
Displays the full course catalog rendered when the user possesses an authenticated session. Includes category badges, price tags, and "Buy Now" triggers.
![Course Catalog View](/Users/harshjindal/.gemini/antigravity/brain/336b0187-33cd-49c2-9b00-b2c039ad21fd/05-course-catalog.png)

---

### 7.4 Screenshot 4: User Authentication Modal (Login)
Displays the modal overlay allowing existing users to enter email and password with client-side form validation.
![User Login Modal](/Users/harshjindal/.gemini/antigravity/brain/336b0187-33cd-49c2-9b00-b2c039ad21fd/03-login-modal.png)

---

### 7.5 Screenshot 5: User Registration Page (Signup)
Displays the dedicated signup page with input fields for full name, email address, password, and instant login modal toggle.
![User Signup Page](/Users/harshjindal/.gemini/antigravity/brain/336b0187-33cd-49c2-9b00-b2c039ad21fd/04-signup-page.png)

---

## Chapter 8: DevOps & Deployment Strategy

### 8.1 Docker Multi-Container Architecture
To guarantee portability across operating systems, the project includes multi-stage containerization:

```mermaid
flowchart LR
    subgraph Host["Host Machine (Docker Engine)"]
        subgraph Net["bookstore_network"]
            FE["Frontend Container (Nginx :80 -> :5173)"]
            BE["Backend Container (Node.js :4001)"]
            DB["MongoDB Container (mongo:6 :27017)"]
        end
    end

    Client["User Browser"] -->|Port 5173| FE
    FE -->|API Proxy| BE
    BE -->|Mongoose Connection| DB
```

1. **Frontend Containerization (`Frontend/Dockerfile`):**
   - *Stage 1 (Builder):* Node 20-alpine image builds production static assets via `vite build`.
   - *Stage 2 (Production):* Minimal Nginx alpine image serves `/dist` directory with SPA fallback (`try_files $uri $uri/ /index.html;`) on port 80.
2. **Backend Containerization (`Backend/Dockerfile`):**
   - Node 20-alpine image running `node index.js` on exposed port 4001 with production-only dependencies.
3. **Orchestration (`docker-compose.yml`):**
   - Deploys frontend, backend, and persistent MongoDB database volume with health dependencies.

---

## Chapter 9: Comprehensive Individual Viva Preparation Guide

This section contains 20 targeted, high-yield Software Engineering and MERN viva questions with precise model answers tailored specifically to this project.

### Q1: What is the Software Engineering paradigm used in this project, and why?
**Answer:** An Agile-Iterative Waterfall hybrid paradigm was adopted. Agile was used for incremental sprint-based feature delivery (API first, UI second, Auth third), while Waterfall principles ensured clear phase documentation (SRS, UML diagrams, test cases) prior to final verification.

### Q2: What is an SRS, and what standard does your SRS follow?
**Answer:** A Software Requirements Specification (SRS) is a formal document describing what the software will do and how it will perform. This project's SRS adheres to the **IEEE 830 standard**, covering Functional Requirements, Non-Functional Requirements, User Characteristics, and System Constraints.

### Q3: Explain the difference between Functional and Non-Functional Requirements with examples from your project.
**Answer:**
- **Functional Requirements (FR):** Define *what* the system does. Examples: FR-01 (Register account), FR-04 (Fetch book catalog via `GET /book`), FR-06 (Redirect unauthenticated users to `/signup`).
- **Non-Functional Requirements (NFR):** Define *how well* the system performs. Examples: Security (passwords hashed using `bcryptjs`), Performance (API latency < 200ms), Usability (responsive Tailwind grid).

### Q4: Why did you use React 18 and Vite instead of traditional Create-React-App (CRA)?
**Answer:** Vite utilizes native ES modules (ESM) in the browser and esbuild written in Go, offering Hot Module Replacement (HMR) 10x–100x faster than CRA (Webpack). It drastically cuts build times and produces highly optimized production bundles.

### Q5: How is user authentication secured in your backend?
**Answer:** When a user registers, their plaintext password is never saved. We generate a cryptographic salt (10 rounds) using `bcryptjs.hash(password, 10)` before persisting the document in MongoDB. During login, `bcryptjs.compare()` verifies the candidate password against the stored hash.

### Q6: What is Route Guarding, and how is it implemented in your code?
**Answer:** Route guarding restricts unauthorized users from viewing private pages. In `App.jsx`, the `/course` route evaluates the `authUser` state supplied by `AuthProvider`:
```jsx
<Route path="/course" element={authUser ? <Courses /> : <Navigate to="/signup" />} />
```
If `authUser` is null or undefined, the user is redirected to `/signup`.

### Q7: Explain the concept of Three-Tier Architecture in your project.
**Answer:**
1. **Presentation Tier:** React SPA with TailwindCSS and DaisyUI rendering the UI.
2. **Logic/Application Tier:** Express.js REST API processing business rules, hashing passwords, and managing sessions.
3. **Data Tier:** MongoDB storing users and books as BSON documents via Mongoose ODM.

### Q8: What is Cross-Origin Resource Sharing (CORS), and why is it needed here?
**Answer:** Browsers enforce the Same-Origin Policy for security. Because the frontend runs on `http://127.0.0.1:5173` and the backend on `http://localhost:4001`, browser cross-origin requests would be blocked. Express uses the `cors()` middleware to explicitly allow cross-origin HTTP requests.

### Q9: What happens if MongoDB is not running on the local machine when the backend starts?
**Answer:** To prevent system failure during evaluation or development, `Backend/index.js` includes an automated fallback mechanism: if connection to `localhost:27017` fails, it dynamically spins up an in-memory database using `mongodb-memory-server` and pre-seeds the 11 books from `books.json`.

### Q10: What is an ER Diagram, and what are its cardinalities in your database?
**Answer:** An Entity-Relationship (ER) Diagram models data entities and relationships. In this project:
- `CATEGORY` classifies `BOOK` (One-to-Many: One category can contain multiple books).
- `USER` interacts with `BOOK` (Many-to-Many: Many users can view and purchase many books).

### Q11: What is a DFD (Data Flow Diagram), and how does Level 0 differ from Level 1?
**Answer:** A DFD visually represents the flow of data through an information system.
- **Level 0 (Context Diagram):** High-level overview representing the entire application as a single process surrounded by external entities (Users, Database).
- **Level 1 DFD:** Decomposes the single system into major sub-processes (1.0 Registration, 2.0 Authentication, 3.0 Catalog Service, 4.0 Access Controller).

### Q12: What is the difference between Verification and Validation?
**Answer:**
- **Verification:** "Are we building the product right?" Ensuring the code complies with design specifications, code standards, and UML diagrams.
- **Validation:** "Are we building the right product?" Ensuring the software satisfies actual user needs and problem objectives through functional test execution.

### Q13: What is Black-Box Testing, and how did you use it?
**Answer:** Black-box testing evaluates software functionality without examining internal code logic or branching. In our project, all 12 test cases tested inputs against expected outputs (e.g., submitting invalid login credentials and checking for a 400 status and toast alert).

### Q14: Explain the difference between Black-Box and White-Box Testing.
**Answer:**
- **Black-Box:** Focuses on specifications and user interface behavior without code inspection (e.g., boundary value analysis, equivalence partitioning).
- **White-Box:** Focuses on internal code structures, branch coverage, loop execution, and statement coverage (e.g., unit test suites covering every `if/else` block).

### Q15: What is the difference between `let`, `const`, and `var` in ES6?
**Answer:**
- `var` is function-scoped and hoisted with an initial value of `undefined`.
- `let` is block-scoped, not accessible before declaration (Temporal Dead Zone).
- `const` is block-scoped and immutable by reference re-assignment. In this project, `const` is used for all imports, components, and immutable variables.

### Q16: How does React manage component re-rendering?
**Answer:** React uses a **Virtual DOM (VDOM)**. When component state (e.g., `useState`, `useAuth`) changes, React creates a new VDOM tree, calculates the minimum diff against the previous VDOM tree using its reconciliation algorithm (Fiber), and batches DOM updates for maximum performance.

### Q17: Why did you use `localStorage` for theme and session persistence?
**Answer:** `localStorage` provides a synchronous key-value store in the browser with 5–10 MB capacity that persists across page refreshes and browser restarts. It allows the theme (`light`/`dark`) and user session (`Users`) to survive reloads without requiring re-authentication.

### Q18: What is Docker, and what problem does it solve in this project?
**Answer:** Docker packages the application code along with its runtime, libraries, system tools, and dependencies into an isolated container. It eliminates the *"it works on my machine"* problem, ensuring the bookstore application runs identically on macOS, Windows, Linux, or any cloud server.

### Q19: What is Nginx, and why is it used in the Frontend Dockerfile?
**Answer:** Nginx is a high-performance web server and reverse proxy. In the production Docker stage, Nginx serves the compiled static files (`dist`) and provides SPA routing fallback (`try_files $uri $uri/ /index.html;`) so that refreshing deep routes like `/course` or `/signup` returns `index.html` instead of a 404 error.

### Q20: What are three potential future improvements for this system?
**Answer:**
1. Integration of payment gateways (e.g., Razorpay/Stripe) for direct course transactions.
2. JWT (JSON Web Token) authentication with short-lived access tokens and secure HTTP-only refresh cookies.
3. In-browser interactive PDF reader with progress tracking and note-taking.

---

## Chapter 10: Conclusion & Future Scope

### 10.1 Conclusion
The **Online BookStore & Digital Learning Course Management System** was successfully designed, developed, and verified adhering to Software Engineering best practices. Key achievements include:
- A fully responsive, modern web application built on the MERN stack with TailwindCSS and DaisyUI.
- Implementation of secure authentication with salted password hashing via `bcryptjs`.
- Reliable data service with automated fallback to in-memory databases and initial seeding.
- 100% test pass rate across 12 distinct functional and integration test scenarios.
- Containerization with Docker Compose and Nginx, making the project ready for 1-click cloud deployment.

### 10.2 Future Scope
1. **Payment Gateway Integration:** Adding secure online checkout for premium book purchases.
2. **Review & Rating Subsystem:** Allowing authenticated readers to submit star ratings and verified text reviews.
3. **Admin Dashboard:** Developing a role-based CMS for bookstore administrators to upload new titles, manage inventory, and monitor user activity.
