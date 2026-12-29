# Campus Lost and Found Portal (`fsd3-mt2`)

A full-stack web application that helps students report lost or found items on campus, browse and filter reported items, view complete details, and track item statuses through `Open`, `Claimed`, and `Returned`.

## Technology Stack

- **Frontend:** React.js (Vite), Functional Components, React Hooks, Fetch API
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose (`CampusLostFoundDB` database, `items` collection)

## Features

### Module 1: Report a Lost or Found Item
- Validated form to submit item reports (`itemName`, `description`, `reportType`, `category`, `location`, `reportDate`, `studentName`, `rollNumber`, `contactEmail`).
- Report types: `Lost`, `Found`.
- Categories: `Electronics`, `ID Card`, `Books`, `Bags`, `Accessories`, `Other`.
- Every new report starts with status `Open` (enforced on the backend).

### Module 2: View and Manage Item Reports
- **Dashboard:** Displays total reports, lost items, found items, open reports, and returned items (plus claimed count when present) and recent submissions.
- **Browse Items:** Displays all reported items with search by item name and filters for report type (`Lost`/`Found`), category, and status.
- **Item Details:** Displays complete item details including timestamps, lets users update status to `Open`, `Claimed`, or `Returned`, edit item details, or delete the report.

## Project Folder Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ItemForm.jsx
│   │   │   ├── ItemList.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ReportItem.jsx
│   │   │   ├── BrowseItems.jsx
│   │   │   └── ItemDetails.jsx
│   │   ├── services/
│   │   │   ├── item.service.js
│   │   │   └── dashboard.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Item.js
│   ├── controllers/
│   │   ├── item.controller.js
│   │   └── dashboard.controller.js
│   ├── routes/
│   │   ├── item.routes.js
│   │   └── dashboard.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

## Environment Variables

Do **not** commit real `.env` files, credentials, or `node_modules` to GitHub.

### Backend (`backend/.env`)
Copy `backend/.env.example` to `backend/.env` and set your values:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/CampusLostFoundDB?retryWrites=true&w=majority
```

### Frontend (`frontend/.env`)
Copy `frontend/.env.example` to `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

## Local Setup & Execution

### 1. Start the Backend
```bash
cd backend
npm install
npm run dev
```
The backend server starts on `http://localhost:5000`.

### 2. Start the Frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the URL printed by Vite (typically `http://localhost:5173`).

## REST API Endpoints

### Item APIs

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/items` | Create a new lost/found item report (status defaults to `Open`) |
| `GET` | `/api/items` | Get all item reports (supports optional `search`, `reportType`, `category`, `status` query params) |
| `GET` | `/api/items/:id` | Get full details of a single item report |
| `PUT` | `/api/items/:id` | Update item details or status (`Open`, `Claimed`, `Returned`) |
| `DELETE` | `/api/items/:id` | Delete an item report |

### Dashboard API

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/dashboard` | Get report statistics (`totalReports`, `lostItems`, `foundItems`, `openReports`, `claimedItems`, `returnedItems`) |

### Health Check

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Returns `{ "status": "ok" }` |

## Student Footer Update

Before submitting, replace `YOUR NAME` and `YOUR ROLL NUMBER` in `frontend/src/App.jsx` so your name and roll number appear in the footer of every page.

## Deployment on Render

1. **Backend Web Service:**
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment Variables: `MONGO_URI` (your MongoDB Atlas URI for `CampusLostFoundDB`) and `PORT` (automatically provided by Render)
2. **Frontend Static Site:**
   - Root Directory: `frontend`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`
   - Environment Variable: `VITE_API_URL=https://<your-backend-service>.onrender.com/api`

## GitHub Submission Checklist

- [ ] Replace placeholder name and roll number in `frontend/src/App.jsx`
- [ ] Ensure `.env` and `node_modules` are ignored by `.gitignore`
- [ ] Run `git init`, `git add .`, `git commit -m "Initial commit"`, and push to your GitHub repository named `fsd3-mt2`
- [ ] Verify both `frontend/` and `backend/` folders are visible on GitHub
