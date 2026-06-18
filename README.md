# 🛡️ SafeSurf - Web Frontend

The official web frontend for **SafeSurf**, a modern URL security scanning service ("Scan before you click").

## 🛠 Tech Stack
- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v3
- **State Management:** Zustand
- **Routing:** React Router v6
- **Icons:** Lucide React

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js (v16 or higher) installed on your system.

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Variables
Ensure you have a `.env` file in the root of the `Web` directory. It should contain your Backend API URL:
```env
VITE_API_BASE_URL=http://localhost:3000
VITE_APP_VERSION=1.0.0
VITE_APP_NAME=SafeSurf
```

### 3. Run Development Server
```bash
npm run dev
```
The application will usually be available at `http://localhost:5173`.

### 4. Build for Production
To build the optimized application for production:
```bash
npm run build
```
The built files will be located in the `dist` folder.

## 📦 Version Control
This `Web` directory is initialized as a standalone Git repository. It is completely independent of the `Android` and `Backend` repositories.
