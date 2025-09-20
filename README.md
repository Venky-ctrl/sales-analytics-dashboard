# Sales Analytics Dashboard

A full-stack MERN application for analyzing sales data with interactive charts and real-time filtering.

## Features

- 📊 Interactive dashboard with key metrics
- 📈 Revenue trends visualization
- 🥧 Regional sales analysis
- 📊 Category performance charts
- 📅 Date range filtering
- 📋 Top products table

## Tech Stack

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- RESTful APIs

**Frontend:**
- React.js
- Recharts for data visualization
- React DatePicker
- Axios for API calls
- Responsive CSS

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Update .env with your MongoDB connection string
npm run seed
npm run dev