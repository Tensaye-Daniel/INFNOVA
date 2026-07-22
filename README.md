# INFNOVA Internship Applicant Management Dashboard

A modern, responsive applicant management dashboard built for the INFNOVA Technologies Frontend Internship Challenge.

The application allows administrators to manage internship applications efficiently through authentication, applicant tracking, filtering, searching, sorting, and status management.


## 🚀 Live Demo

Deployment URL:  
(Add your Vercel URL here)

## 📌 Project Overview

The INFNOVA Applicant Dashboard is a frontend application designed to help administrators review and manage internship applicants.

The system provides a clean interface for:

- Viewing applicants
- Reviewing applicant details
- Updating application status
- Monitoring application statistics
- Managing applicants efficiently across desktop and mobile devices

---

# ✨ Features

## Authentication
- Secure admin login using bearer token authentication
- Persistent user session handling
- Automatic logout when the session expires

## Dashboard
- Real-time applicant statistics
- Total applicants count
- Pending applications
- Accepted applications
- Rejected applications

## Applicant Management
- View applicant list
- Search applicants by name or email
- Filter applicants by application status
- Sort applicants alphabetically
- Paginated applicant records
- View detailed applicant information
- Update applicant status

## User Experience
- Fully responsive design
- Mobile sidebar navigation
- Loading states
- Empty states
- Error handling
- Clean and accessible UI

---

# 🛠️ Technology Stack

## Frontend
- React
- TypeScript
- Vite

## Styling
- Tailwind CSS

## Routing
- React Router

## API Communication
- Axios

## Icons
- Lucide React


🏗️ Project Architecture

The project follows a modular component-based architecture.

src │ ├── Components │   ├── dashboard │   │   └── StatsCard │   │ │   └── layout │       ├── DashboardLayout │       ├── Navbar │       └── Sidebar │ ├── pages │   ├── login │   │   └── Login.tsx │   │ │   ├── dashboard │   │   └── Dashboard.tsx │   │ │   └── applicants │       ├── Applicants.tsx │       └── ApplicantDetails.tsx │ ├── services │   ├── api.ts │   └── applicant services │ └── App.tsx


 🔌 API Integration

The application communicates with the INFNOVA API:

Base URL: https://infnova-intern.vercel.app/api

Authentication is handled using bearer tokens.

Axios interceptors are used to:

- Automatically attach authentication tokens
- Handle unauthorized requests
- Redirect users when sessions expire

---

# ⚙️ Installation & Setup

## Clone repository

`bash
git clone <repository-url>

Navigate to project

cd project-name

Install dependencies

npm install

Start development server

npm run dev

Build for production

npm run build


---

📱 Responsive Design

The application is optimized for:

Desktop screens

Tablets

Mobile devices


Mobile improvements include:

Collapsible sidebar navigation

Responsive dashboard cards

Optimized applicant table layout

Touch-friendly controls



---

💡 Design Decisions

Component-Based Structure

Reusable components were created to improve maintainability and reduce duplication.

Axios Service Layer

API logic is separated from UI components, making the application easier to maintain and extend.

Client-Side State Management

React hooks are used for managing local UI state, including:

Authentication state

Filters

Pagination

Search

Loading states



---

🔮 Future Improvements

With additional development time, I would improve the application by adding:

Server-side pagination using API query parameters

Advanced applicant analytics

Export applicants to CSV

Role-based permissions

Automated frontend testing

More detailed activity tracking



---

👨‍💻 Developer

Built as part of the INFNOVA Technologies Frontend Internship Challenge.
This version looks much closer to what an engineering team expects in a GitHub submission. It explains what you built, why you built it that way, and how it works. 👍