# Employee Management Web Application

This is a simple **Node.js + Express.js** web application for managing employee records. It provides basic **CRUD (Create, Read, Update, Delete)** functionality with an HTML/EJS front-end and data stored in a JSON file.

---

## 🚀 Features

- **View all employees**  
- **Search for an employee by ID**  
- **Add a new employee**  
- **Update employee information**  
- **Remove an employee**  
- Clean UI using **EJS templates**  
- Data handled via a **Data Storage Layer**  

---

## 📂 Project Structure

```
.
├── public/               # Static files (CSS, images, etc.)
├── pageviews/            # EJS view templates
├── storage/              # Data storage layer (JSON and class files)
├── menu.html             # Main menu page
├── serverconfig.json     # Server and storage configuration
├── index.js  # Main Express application
```

---

## ⚙️ Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v14 or higher recommended)  
- npm (comes with Node.js)

---

## 🔧 Installation & Setup

1. **Clone this repository**  

   ```bash
   git clone https://github.com/yourusername/employee-management-app.git
   cd employee-management-app
   ```

2. **Install dependencies**  

   ```bash
   npm install
   ```

3. **Configure server settings**  
   Update `serverconfig.json` if needed:  

   ```json
   {
     "port": 3000,
     "host": "localhost",
     "storage": {
       "storageFolder": "storage",
       "dataLayer": "datastorage.js"
     }
   }
   ```

4. **Run the server**  

   ```bash
   node index.js
   ```

5. **Access the application**  
   Open your browser and go to:  
   👉 `http://localhost:3000`

---

## 📖 Routes & Usage

| Route             | Method | Description |
|-------------------|--------|-------------|
| `/`               | GET    | Home menu page |
| `/all`            | GET    | View all employees |
| `/getPerson`      | GET    | Form to search employee by ID |
| `/getPerson`      | POST   | Display single employee |
| `/removePerson`   | GET    | Form to remove employee |
| `/removePerson`   | POST   | Remove employee by ID |
| `/inputForm`      | GET    | Form to add a new employee |
| `/insert`         | POST   | Insert new employee |
| `/updateForm`     | GET    | Form to search employee for update |
| `/updateData`     | POST   | Prefill form with employee data for update |
| `/update`         | POST   | Update employee record |

---

## 🛠️ Technologies Used

- **Node.js** (HTTP server)
- **Express.js** (Web framework)
- **EJS** (Templating engine)
- **JSON** (Data storage)
- **HTML/CSS** (Frontend)

---

## ✅ Future Improvements

- Add **user authentication**  
- Switch from JSON storage to **MySQL or MongoDB**  
- Add **API endpoints (REST/GraphQL)**  
- Improve **UI/UX** with frontend framework  

---

## 👨‍💻 Author

Developed by **Femi Adesola**  
