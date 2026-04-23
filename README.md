# Skyva Gym OS 🏋️‍♂️

Skyva Gym OS is a premium, high-performance gym management system built with a modern tech stack. It provides a seamless experience for trainers, members, and administrators to manage fitness operations efficiently.

## 🚀 Features

- **Premium UI/UX**: Dark-themed, high-end aesthetic design with smooth animations.
- **Member Management**: Track member registrations, attendance, and plans.
- **Trainer Portals**: Manage trainer specializations and asset assignments.
- **Attendance Telemetry**: Real-time logging of member check-ins.
- **Payment Processing**: Streamlined handling of member subscriptions.
- **Dual Architecture**: SQL (PostgreSQL/SQLite) and NoSQL (MongoDB) integration for robust data handling.

## 🛠 Tech Stack

- **Frontend**: [Next.js 15](https://nextjs.org/), [React 19](https://react.dev/), [Tailwind CSS 4](https://tailwindcss.com/)
- **Backend**: [Express.js](https://expressjs.com/), [Prisma ORM](https://www.prisma.io/)
- **Database**: PostgreSQL (Production) / SQLite (Local)
- **Styling**: Framer Motion for premium animations, Lucide React for iconography.

## 📁 Project Structure

```text
├── backend/          # Express server with Prisma ORM
│   ├── prisma/       # Database schema and migrations
│   ├── server.ts     # Main server entry point
│   └── seed.ts       # Database seeding scripts
├── frontend/         # Next.js 15 App Router application
│   ├── src/app/      # Main application pages and layouts
│   ├── src/lib/      # Utility functions and API clients
│   └── prisma/       # Client-side database configurations
└── .gitignore        # Root-level git exclusions
```

## 🛠 Getting Started

### Prerequisites

- Node.js (Latest LTS)
- npm or yarn
- Git

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/shubhammotewar59-hub/gym-management-system.git
   cd gym-management-system
   ```

2. **Backend Setup**:
   ```bash
   cd backend
   npm install
   npx prisma generate
   npm run dev
   ```

3. **Frontend Setup**:
   ```bash
   cd ../frontend
   npm install
   npx prisma generate
   npm run dev
   ```

## 📜 License

This project is licensed under the MIT License.

---
*Built with passion for high-performance fitness management.*
