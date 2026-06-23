# Alumni Management System

A modern, full-stack Alumni Management System designed to bridge the gap between alumni and current students. The platform enables professional networking, mentorship matching, job search/referrals, interactive community spaces, and real-time communication.

---

## 🚀 Key Features

*   **Secure Authentication & Role-based Access:** Custom authentication powered by Spring Security and JWT. Supports distinct dashboards and permissions for **Students**, **Alumni**, and **Admins**.
*   **Alumni & Student Directory:** Connect with alumni and students using powerful search and filter functionalities.
*   **Mentorship Matching:** Built-in portal for students to request career mentorship from registered alumni.
*   **Job & Referral Board:** Job postings specifically targeted at the campus community, along with a structured referral request flow.
*   **Community Forums & Groups:** Dynamic discussion threads where users can share industry insights, ask questions, and interact with posts.
*   **Real-time Communication:** Direct instant messaging interface backed by WebSockets for seamless student-alumni communication.
*   **Events Management:** Create, manage, and register for campus events, reunions, and webinars.
*   **Smart Notifications:** Real-time in-app alerts for message receipts, connection/mentorship requests, and updates.

---

## 🛠️ Technology Stack

### Backend
*   **Language & Runtime:** Java 21
*   **Framework:** Spring Boot 4.1.0
*   **Security:** Spring Security, JWT (JSON Web Tokens)
*   **Database & ORM:** MySQL (Production), H2 Database (In-Memory/Testing), Spring Data JPA
*   **Real-time Communication:** Spring WebSocket
*   **Mailing:** Spring Boot Starter Mail
*   **Utilities:** Project Lombok, Jackson Databind

### Frontend
*   **Library/Framework:** React 19 (Vite-powered)
*   **Styling:** Tailwind CSS v4
*   **State Management:** Redux Toolkit (React Redux)
*   **Routing:** React Router DOM
*   **Animations:** Framer Motion
*   **Data Visualization:** Recharts
*   **Real-time Client:** Socket.io-client
*   **HTTP Client:** Axios
*   **Icons & Toasts:** React Icons, React Hot Toast

---

## 📂 Project Structure

```text
Alumini Management System/
├── backend/
│   └── management/
│       └── management/
│           ├── src/            # Spring Boot backend source code
│           └── pom.xml         # Maven configuration
├── frontend/
│   └── alumini/
│       ├── src/                # React frontend components and state
│       ├── package.json        # NPM dependencies and scripts
│       └── vite.config.js      # Vite build tool configuration
└── README.md                   # Project documentation
```

---

## ⚙️ Getting Started

### Prerequisites
*   **JDK 21** installed.
*   **Node.js (v18+)** and **npm** installed.
*   **MySQL Server** running.

### 1. Database Setup
Create a database named `alumni_db` in your MySQL server:
```sql
CREATE DATABASE alumni_db;
```

### 2. Backend Setup
1.  Navigate to the backend directory:
    ```bash
    cd backend/management/management
    ```
2.  Open `src/main/resources/application.properties` and configure your database credentials and JWT secret:
    ```properties
    spring.datasource.url=jdbc:mysql://localhost:3306/alumni_db?useSSL=false&serverTimezone=UTC
    spring.datasource.username=YOUR_MYSQL_USERNAME
    spring.datasource.password=YOUR_MYSQL_PASSWORD
    
    # JWT Secrets
    jwt.secret=YOUR_SUPER_SECRET_JWT_KEY_MIN_256_BITS
    jwt.expiration=86400000
    ```
3.  Run the application:
    *   Using Maven:
        ```bash
        mvn spring-boot:run
        ```

### 3. Frontend Setup
1.  Navigate to the frontend directory:
    ```bash
    cd frontend/alumini
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in `frontend/alumini` if you need custom API URLs:
    ```env
    VITE_API_URL=http://localhost:8080/api
    VITE_WS_URL=http://localhost:8080/ws
    ```
4.  Start the development server:
    ```bash
    npm run dev
    ```

---

## 🛡️ License

This project is licensed under the MIT License.