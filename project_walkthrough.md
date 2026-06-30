# Online Quiz Application - Project Walkthrough

This document provides a comprehensive overview of the Online Quiz Application, detailing the project structure, folder purposes, key files, and instructions on how to run and test both the frontend and backend.

---

## 🛠️ Technology Stack

1. **Backend**: 
   * **Spring Boot 3 (Java 21)**: Rest API framework.
   * **Spring Data JPA & Hibernate**: Object-relational database mapping.
   * **H2 Database (Persistent File Mode)**: Embedded relational database.
   * **Spring Security & JWT (JSON Web Tokens)**: Secure token-based authentication and role-based route protection.
2. **Frontend**:
   * **React + Vite**: Fast, modern frontend framework.
   * **Tailwind CSS**: Utility-first CSS styling framework.
   * **Axios**: HTTP client for API communication.
   * **React Router v6**: Single Page Application (SPA) routing.

---

## 📂 Project Structure & Folder Walkthrough

```
📂 innobyte services
 ┣ 📂 backend                 <-- Spring Boot Java Project
 ┃ ┣ 📂 src
 ┃ ┃ ┗ 📂 main
 ┃ ┃   ┣ 📂 java              <-- Java Code base
 ┃ ┃   ┗ 📂 resources         <-- Configurations & Database Seeds
 ┃ ┗ 📜 pom.xml               <-- Maven Dependencies Config
 ┣ 📂 src                     <-- React Frontend Code base
 ┃ ┣ 📂 components            <-- Reusable UI components & Routes
 ┃ ┣ 📂 context               <-- Global Auth State & Token Handler
 ┃ ┣ 📂 hooks                 <-- Custom React Hooks
 ┃ ┣ 📂 pages                 <-- Page Layouts (Home, Quiz, Login, etc.)
 ┃ ┗ 📂 services              <-- Axios API request triggers
 ┣ 📜 package.json            <-- Frontend NPM Dependencies Config
 ┣ 📜 run-backend.bat         <-- Automatic Script to boot up Backend
 ┗ 📜 tailwind.config.cjs     <-- Tailwind styling setups
```

### 1. Frontend Structure (`src/`)

* **`src/context/`**:
  * [AuthContext.jsx](file:///d:/Antigravity/innobyte%20services/innobyte%20services/src/context/AuthContext.jsx): Sets up the React Context Provider for Authentication. It saves and loads the logged-in user details and JWT token in `localStorage`, and normalizes backend user roles to lowercase for frontend mapping.
* **`src/services/`**:
  * [api.js](file:///d:/Antigravity/innobyte%20services/innobyte%20services/src/services/api.js): Configures Axios with a base URL of `http://localhost:8080/api` and inserts an interceptor to automatically attach the Bearer token to all outgoing API requests.
  * [authService.js](file:///d:/Antigravity/innobyte%20services/innobyte%20services/src/services/authService.js), [quizService.js](file:///d:/Antigravity/innobyte%20services/innobyte%20services/src/services/quizService.js), [attemptService.js](file:///d:/Antigravity/innobyte%20services/innobyte%20services/src/services/attemptService.js): Simple Javascript wrappers for auth, quiz, and attempt endpoints, mapping JSON payloads back and forth between backend models and frontend view states.
* **`src/pages/`**:
  * [LoginPage.jsx](file:///d:/Antigravity/innobyte%20services/innobyte%20services/src/pages/LoginPage.jsx) & [RegisterPage.jsx](file:///d:/Antigravity/innobyte%20services/innobyte%20services/src/pages/RegisterPage.jsx): Collect credentials and call auth endpoints.
  * [HomePage.jsx](file:///d:/Antigravity/innobyte%20services/innobyte%20services/src/pages/HomePage.jsx): The user dashboard, displaying available quizzes to take, and listing your past attempts and scores.
  * [QuizPage.jsx](file:///d:/Antigravity/innobyte%20services/innobyte%20services/src/pages/QuizPage.jsx): Quiz-taking engine. Renders one question at a time, displays green selection cues, grades responses immediately upon click, and forwards your submission answers to the backend.
  * [ResultsPage.jsx](file:///d:/Antigravity/innobyte%20services/innobyte%20services/src/pages/ResultsPage.jsx): Analyzes the graded response and displays a breakdown review list highlighting correct answers (green) and incorrect selections (red).
  * [LeaderboardPage.jsx](file:///d:/Antigravity/innobyte%20services/innobyte%20services/src/pages/LeaderboardPage.jsx): Pulls high scores from the backend and lists top-ranking users.
  * [AdminPanel.jsx](file:///d:/Antigravity/innobyte%20services/innobyte%20services/src/pages/AdminPanel.jsx): Form editor allowing administrators to create, edit, update, or delete quizzes and multiple-choice questions.
* **`src/components/`**:
  * Contains protected route controllers:
    * `ProtectedRoute.jsx`: Redirects unauthenticated users to `/login`.
    * `AdminRoute.jsx`: Restricts `/admin` URL access to users with the role `admin`.

---

### 2. Backend Structure (`backend/`)

* **`src/main/resources/`**:
  * `application.properties`: Configures Spring Boot to save data to a persistent database file (`./data/quizdb`), registers H2 console, and holds JWT expiration configurations.
  * `data.sql`: Automatically seeds H2 on startup with default quizzes, questions, and users (`admin` and `alice`).
* **`src/main/java/com/example/quiz/`**:
  * **`entity/`**: Database tables representing the schema:
    * `User.java`: Stores credentials (bcrypt hashed).
    * `Quiz.java`: Mapped `@OneToMany` to Questions.
    * `Question.java`: Mapped to Options.
    * `Option.java`: Has `@JsonProperty("correct")` to map the boolean value successfully.
    * `QuizAttempt.java` & `AttemptAnswer.java`: Records student attempts and selected answers.
  * **`repository/`**: Interfaces extending `JpaRepository` to perform CRUD queries automatically.
  * **`service/`**: Core logic layer:
    * `AuthService.java`: Encodes registration passwords and issues signed JWT tokens.
    * `QuizService.java`: Merges edits safely (updates existing fields in-place, saves new records, deletes orphaned ones).
    * `AttemptService.java`: Grades attempts robustly, managing duplicate answers or empty submissions without crashing.
  * **`controller/`**: Rest controllers exposing REST endpoints.
  * **`security/`**:
    * `SecurityConfig.java`: Protects endpoints, configures CORS, and adds the JWT request filter.
    * `JwtFilter.java` & `JwtUtil.java`: Parse headers and validate Bearer tokens.

---

## 🚀 How to Run and Test

### 1. Compile and Run the Backend
Go to your project directory and run the helper script in a PowerShell window:
```powershell
.\run-backend.bat
```
*(This sets up your local JDK, adds Java compiler to your session path, compiles files, and runs Spring Boot on port `8080`)*

### 2. Run the Frontend
Open a separate PowerShell terminal window in your project directory and run:
```powershell
npm run dev
```
*(This starts the Vite web client on `http://localhost:5173/`)*

### 3. Step-by-Step Test Scenarios

#### Test Scenario A: Register & Login (User Flow)
1. Open a browser window to `http://localhost:5173/login`.
2. Click **Register** and create a new account (e.g., Email: `test@example.com`, Username: `test`, Password: `password`).
3. Log in with **Email**: `test@example.com` and **Password**: `password` (typing your username instead of email will fail validation).
4. Take a quiz (e.g. *General Knowledge I*). Select multiple answers for the multiple-answer questions, and complete the quiz.
5. Review the **ResultsPage** to see the score, correct answers in green, and wrong selections in red.

#### Test Scenario B: Admin Panel & CRUD
1. Open a **normal browser tab** (or log out and log back in).
2. Log in as: **Email**: `admin@example.com` / **Password**: `admin123`.
3. Click the **Admin** link in the navigation bar.
4. Click **Edit** on any quiz. Modify question text, check different correct checkboxes, and click **Save**.
5. Log in as a user in an **Incognito Window** to take the edited quiz and verify that your changes are loaded and graded correctly!
