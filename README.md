# My AI Platform

A comprehensive AI-powered quiz and learning platform built with React and Spring Boot.

## 🚀 Features

- User authentication and authorization
- Quiz creation and management
- Real-time quiz taking
- Performance analytics
- Responsive design

## 🛠️ Tech Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS
- **Backend**: Java 17, Spring Boot 3.x, Spring Security, JPA/Hibernate
- **Database**: PostgreSQL
- **Build Tools**: Maven, npm
- **Containerization**: Docker

## 📦 Prerequisites

- Java 17 or higher
- Node.js 18+ and npm 9+
- PostgreSQL 13+
- Maven 3.8+

## 🚀 Getting Started

### Backend Setup

1. **Configure Database**:
   ```bash
   # Create database
   createdb ai_platform
   
   # Update application.yml with your database credentials
   # src/main/resources/application.yml
   ```

2. **Run the application**:
   ```bash
   cd backend-java
   mvn spring-boot:run
   ```

### Frontend Setup

1. **Install dependencies**:
   ```bash
   cd frontend
   npm install
   ```

2. **Configure environment variables**:
   Create a `.env` file in the root directory:
   ```env
   VITE_API_BASE_URL=http://localhost:8080/api
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

## 🐳 Docker Deployment

1. **Build and run with Docker Compose**:
   ```bash
   docker-compose up --build
   ```

## 📚 API Documentation

API documentation is available at `http://localhost:8080/api/v3/api-docs` (Swagger UI)

## 🔒 Environment Variables

See `.env.example` for required environment variables.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Spring Boot](https://spring.io/projects/spring-boot)
- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
