# 📦 Smart Medicine Box – Temperature Monitoring & Medicine Management System

A full-stack web application that simulates an intelligent Smart Medicine Box designed to preserve medicines between **2°C – 8°C**.  
It monitors temperature, alerts users, manages medicine expiry dates, and allows system configuration.

---

## 🚀 Features

### 🔥 **Dashboard**
- Real-time temperature monitoring  
- Cooling system ON/OFF logic  
- Safe vs Unsafe temperature status  
- Live temperature graph (Chart.js)  
- Alerts for overheat / freezing  

---

### 💊 **Medicine Management**
- Add medicines with:
  - Name  
  - Quantity  
  - Dosage  
  - Expiry date  
- Automatic expiry detection  
- “Days Left” calculation  
- Delete medicines  
- All data stored in backend JSON database  

---

### ⚙️ **System Settings**
- Configure:
  - Safe min temperature  
  - Safe max temperature  
  - Temperature update interval  
- Saves settings to backend  

---

### 🧠 **Backend (Node.js + Express)**
- REST APIs:
  - `/api/auth/login`
  - `/api/temperature`
  - `/api/medicines`
  - `/api/settings`
- Data stored in JSON (`/backend/data/`)  
- No external database required  

---

## 🗂️ **Project Structure**

```
SMART-MEDICINE-BOX/
│
├── backend/
│   ├── server.js
│   ├── routes/
│   ├── controllers/
│   ├── data/
│   ├── utils/
│   └── package.json
│
└── frontend/
    ├── index.html
    ├── login.html
    ├── medicines.html
    ├── settings.html
    ├── about.html
    │
    ├── css/
    ├── js/
    └── assets/
```

---

## 🧪 **How to Run the Backend**

### 1️⃣ Install Node.js  
Download from https://nodejs.org

### 2️⃣ Open terminal in `/backend/`  
```
npm install
npm run dev
```

### 3️⃣ Server runs at:
```
http://localhost:5000
```

---

## 🌐 **How to Open the Frontend**
Option 1 – If backend is serving the frontend:
```
http://localhost:5000
```

Option 2 – If opening HTML manually:
Just open `frontend/login.html` in browser.

---
## 🚀 Live Demo

[Smart Medicine Safety and Monitoring System](https://smart-medicine-safety-and-monitoring.onrender.com/)

## 📊 System Architecture

```
Frontend (HTML / CSS / JS)
        ↓  fetch()
Backend (Node.js + Express)
        ↓
JSON Database (data/*.json)
```

---

## 🧩 Technologies Used
- **HTML, CSS, JavaScript**
- **Node.js + Express**
- **Chart.js**
- **JSON File Storage**
- **REST APIs**

---

## 👤 Developed By
**[1AT23CS110,1AT23CS120,1AT23CS126]**  
Department of Computer Science  
[ATRIA INSTITUTE OF TECHNOLOGY]  
2025

---

## 📘 License
MIT License
