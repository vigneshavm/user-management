# User Management App (Frontend)

A simple **React-based User Management Application** that allows you to view, add, and manage users.
The app follows clean and modular coding practices with reusable components and React hooks.

---

## 🚀 Features

* View list of users (local + API)
* Add new users with validation
* Reusable `Modal` component
* Clean and modular folder structure
* Built with **React + Bootstrap + Lucide Icons**

---

## 🛠️ Tech Stack

* **React 18**
* **Bootstrap 5** (for UI styling)
* **Lucide-react** (for icons)

---

## 📂 Project Structure

```
user-management-app/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Modal.js           # Reusable modal component
│   │   ├── AddUserModal.js    # Add user form inside modal
│   │   ├── UserRow.js         # User table row
│   │   └── Toast.js           # Notifications
│   ├── App.js                 # Main app component
│   ├── index.js               # Entry point
│   └── styles.css             # Custom styles
├── package.json
└── README.md
```

---

## ⚙️ Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/user-management-app.git
cd user-management-app
```

### 2. Install Dependencies

Make sure you have **Node.js >= 16** installed.

```bash
npm install
```

### 3. Run the Development Server

```bash
npm start
```

This will start the app at **[http://localhost:3000/](http://localhost:3000/)**.

### 4. Build for Production

```bash
npm run build
```

The production build will be inside the `build/` folder.

---

## 📦 Available Scripts

* `npm start` → Run app in development mode
* `npm run build` → Create optimized production build
* `npm test` → Run test cases
* `npm run eject` → Eject configuration (not recommended)

---

## 🧑‍💻 Contribution

Feel free to fork and contribute by submitting pull requests.

---

## 📜 License

This project is licensed under the MIT License.

---

