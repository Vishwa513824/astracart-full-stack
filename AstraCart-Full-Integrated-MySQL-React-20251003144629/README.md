AstraCart - Full Project (Frontend + Backend + DB)

Contents:
 - frontend/   : React frontend (login, signup, products). Uses localStorage token.
 - backend/    : Spring Boot backend (Java) with JWT auth, H2 default DB config.
 - db/         : SQL schema and sample data (astracart_dbms.sql)

Quick start (backend):
 1. cd backend
 2. mvn spring-boot:run
    - Or build: mvn package && java -jar target/astracart-backend-1.0.0.jar
 3. Backend runs at http://localhost:8080

Quick start (frontend):
 1. cd frontend
 2. npm install
 3. npm start
 4. Frontend runs at http://localhost:3000

Notes:
 - The backend by default uses H2 in-memory DB. To use MySQL, edit backend/src/main/resources/application.properties.
 - Default demo users are in db/astracart_dbms.sql (replace password hashes as needed).
 - The frontend requires the backend to be running for API calls (login, products).

## MySQL configuration (added)

This project has been modified to support **MySQL**. A MySQL-ready SQL file has been added at `db/astracart_mysql.sql`.

To use MySQL:
1. Install MySQL and create a database named `astracart` (or change the `spring.datasource.url` accordingly).
2. Import `db/astracart_mysql.sql` into MySQL, or let Hibernate auto-create tables (property `spring.jpa.hibernate.ddl-auto=update` is set).
3. Edit `backend/src/main/resources/application.properties` and set your MySQL username and password.
4. Start backend: `cd backend && mvn spring-boot:run`
5. Start frontend separately: `cd frontend && npm install && npm start`
