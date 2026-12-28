APP DOCUMENTATION

1. Frontend

- Programming Language: TypeScript
  A programming language that adds data types to JavaScript
- Framework: Next.js
  A framework for building web interfaces, built on top of React
- Library: React
  A library for building user interfaces from components
- CSS Framework: Tailwind CSS
  A CSS framework for styling with utility classes

2. Backend

- Programming Language: TypeScript
  A programming language that adds data types to JavaScript
- Framework: NestJS
  A framework for building APIs and server logic
- Runtime: Node.js
  A runtime that runs JavaScript/TypeScript on the server

3. Database

- Database: PostgreSQL
  A relational database for storing data
- ORM: Prisma
  A tool that connects code to database tables
- Platform: Docker
  A platform for running PostgreSQL in a container

4. Authentication

- Token: JWT
  An identity token for a logged-in user, created by NestJS
- Bearer Token: Authorization scheme
  A way to send the token in the `Authorization` header
- Cookie (httpOnly): Storage mechanism
  A way to store the token in the browser so JavaScript cannot read it, handled by Next.js

Tahap Isi Status
0 Setup proyek, Docker, Git Selesai
1 Prisma dan tabel database Selesai
2 Autentikasi (register, login, JWT) Sedang dikerjakan
3 CRUD wallet dan category Berikutnya
4 Transaksi, budget, dan laporan Setelahnya
5 Tampilan frontend Setelahnya
6 Tes, CI/CD, deploy Terakhir

1. RUN FE : npm run dev
2. RUN BE : npm run start:dev
3. RUN DB : docker compose ps
4. UI DB TABLE : npx prisma studio
