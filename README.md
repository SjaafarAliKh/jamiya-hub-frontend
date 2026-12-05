# JamiyaHub Frontend

## Overview
This is the React frontend for JamiyaHub. It provides a user-friendly interface for managing Rotating Savings Groups. Users can register, create Jamiyas, join groups, track payments, and manage their profile. The app features a fully responsive design and a Dark Mode toggle.

## Live Application
- **Frontend:** https://jamiya-hub-frontend.onrender.com
- **Backend API:** https://jamiya-hub-backend.onrender.com
- **Backend Repository:** https://github.com/SjaafarAliKh/jamiya-hub-backend

## Screenshots
*(Add screenshots of your Home Page, Dashboard, and Dark Mode here)*
- **Home Page:** [Insert Image]
- **Dashboard:** [Insert Image]
- **Jamiya Cycles:** [Insert Image]

## Technologies Used
- React (Vite)
- React Router v7
- Axios (with Interceptors)
- Custom CSS (Design System with Variables)
- Context API (for Authentication State)

## Features
- User registration and login
- Protected Routes (Route Guards)
- Persistent Login (JWT in localStorage)
- Create, Read, Update, Delete Jamiyas
- Manage Join Requests (Approve/Reject)
- Real-time payment tracking (Mark as Paid / Confirm)
- Complete Cycles (Organizer only)
- Create and Manage Announcements
- **Dark Mode / Light Mode** (Saved in localStorage)
- Fully Responsive Design (Mobile & Tablet)
- Loading States and Error Handling
- Auto-logout on token expiration (Axios Interceptor)

## Project Structure
```text
src/
├── assets/
├── components/    (Navbar, ProtectedRoute)
├── context/       (AuthContext)
├── pages/         (Auth, Jamiyas, Cycles, Memberships, Announcements)
├── services/      (API calls: auth, jamiya, cycle, payment, etc.)
├── App.jsx
├── App.css
├── index.css      (Global Design System & Dark Mode Variables)
└── main.jsx
```

## Getting Started

### Prerequisites
- Node.js
- The backend API must be running. [Link to Backend API](https://jamiya-hub-backend.onrender.com)

### Installation
1. Clone the repository
```bash
git clone https://github.com/SjaafarAliKh/jamiya-hub-frontend.git
cd jamiya-hub-frontend
```

2. Install dependencies
```bash
npm install
```

3. Create the environment file

Create a `.env` file in the root directory:
```env
VITE_BACK_END_SERVER_URL=http://localhost:3000
```
*(Do not add a trailing slash to the URL).*

4. Start the development server
```bash
npm run dev
```
Go to: `http://localhost:5173`

## Application Routes
| Route | Page | Access |
| :--- | :--- | :--- |
| / | Home page | Public |
| /sign-up | Registration page | Public |
| /sign-in | Login page | Public |
| /dashboard | User Dashboard | Authenticated |
| /jamiyas | All Jamiyas | Authenticated |
| /jamiyas/create | Create Jamiya | Authenticated |
| /jamiyas/:jamiyaId | Jamiya Details | Authenticated |
| /jamiyas/:jamiyaId/edit | Edit Jamiya | Organizer |
| /jamiyas/:jamiyaId/cycles | View Cycles | Member |
| /cycles/:cycleId | Cycle Details (Payments) | Member |
| /jamiyas/:jamiyaId/members | Manage Members | Organizer |
| /jamiyas/:jamiyaId/announcements | Announcements | Member |
| * | Not-found page | Public |

## User Stories
1. As a user, I want to create an account and log in securely.
2. As an Organizer, I want to create a Jamiya and set the contribution amount and frequency.
3. As a Member, I want to join a Jamiya via an invite code or the public list.
4. As an Organizer, I want to approve join requests and assign payout positions.
5. As an Organizer, I want to start the Jamiya so that cycles are generated automatically.
6. As a Member, I want to mark my payment as paid.
7. As an Organizer, I want to confirm payments and complete cycles.
8. As a user, I want to switch between Dark Mode and Light Mode.

## Future Enhancements
- Toasts (React Hot Toast) for better notifications.
- Pagination for the "All Jamiyas" page.
- Searching and Filtering Jamiyas by frequency or amount.
- Charts (Recharts) to visualize payment progress.

## Team Members
| Name | GitHub | Responsibilities |
| :--- | :--- | :--- |
| Sayed Jaafar | [SjaafarAliKh](https://github.com/SjaafarAliKh) | Authentication & route protection, My Jamiyas, Join Requests, Member management, Cycles & payment tracking, Dark Mode and design system, validation and error handling, deployment fixes |
| Jefry | [jefry03](https://github.com/jefry03) | Initial pages and services for Jamiyas, Memberships and Announcements (CRUD), first versions of Cycle and Payment services |

## Credits
Developed as part of the MERN Stack Bootcamp.