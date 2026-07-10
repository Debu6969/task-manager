# task-manager
## 📖 Project Description

A full-stack web application for managing personal tasks with secure user authentication. Users can register, login, and manage their tasks with features like creating, editing, deleting, and marking tasks as complete.

## ✨ Features

- **User Authentication**
  - User registration with password hashing
  - Secure login system
  - Session management
  - Logout functionality

- **Task Management**
  - Create new tasks with title, description, and due date
  - View tasks separated by status (pending/completed)
  - Edit existing tasks
  - Delete tasks
  - Toggle task completion status

- **User Interface**
  - Responsive design using Bootstrap 5
  - Flash messages for success/error notifications
  - Clean and intuitive interface
  - Mobile-friendly layout

## 🛠️ Technology Stack

- **Backend:** Node.js, Express.js
- **View Engine:** EJS with ejs-mate
- **Styling:** Bootstrap 5
- **Security:** bcrypt (password hashing), express-session
- **Development:** nodemon

## 📋 Prerequisites

Before running this application, make sure you have:

- Node.js (v14 or higher) installed
- npm (Node Package Manager) installed

## 🚀 Installation

1. Clone or download this repository

2. Navigate to the project directory:
   ```bash
   cd task-management-app-with-auth
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

## ▶️ Running the Application

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server will start on `http://localhost:3000`

## 📁 Project Structure

```
task-management-app-with-auth/
├── app.js                 # Main server file
├── package.json           # Project dependencies
├── public/               # Static files
│   └── css/
│       └── style.css     # Custom styles
└── views/                # EJS templates
    ├── layouts/
    │   └── main.ejs      # Main layout template
    ├── partials/
    │   ├── header.ejs    # Header partial
    │   └── footer.ejs    # Footer partial
    ├── home.ejs          # Home page
    ├── login.ejs         # Login page
    ├── register.ejs      # Registration page
    ├── dashboard.ejs     # Dashboard page
    └── edit.ejs          # Edit task page
```

## 🎯 Usage

1. **Register a New Account**
   - Navigate to `/register`
   - Enter a username and password
   - Click "Register"

2. **Login**
   - Navigate to `/login`
   - Enter your credentials
   - Click "Login"

3. **Manage Tasks**
   - After logging in, you'll be redirected to the dashboard
   - Add new tasks using the form
   - View your pending and completed tasks
   - Edit, delete, or toggle completion status of tasks

4. **Logout**
   - Click "Logout" in the navigation bar
   - Your session will be destroyed

## 🔒 Security Features

- Passwords are hashed using bcrypt (salt rounds: 10)
- Sessions are used for authentication
- Protected routes require authentication
- Users can only access and modify their own tasks
- Input validation on all forms

## 🧪 Testing

To test the application:

1. **Registration:**
   - Try registering with valid credentials
   - Try registering with duplicate username (should show error)
   - Try registering with empty fields (should show error)

2. **Login:**
   - Login with correct credentials
   - Try logging in with wrong password (should show error)
   - Try logging in with non-existent username (should show error)

3. **Task Management:**
   - Create a new task
   - Edit the task
   - Toggle completion status
   - Delete the task
   - Verify you cannot access other users' tasks

## 📝 Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/` | Home page |
| GET | `/register` | Registration page |
| POST | `/register` | Handle registration |
| GET | `/login` | Login page |
| POST | `/login` | Handle login |
| GET | `/logout` | Logout user |
| GET | `/dashboard` | User dashboard (protected) |
| POST | `/tasks` | Create new task (protected) |
| GET | `/tasks/:id/edit` | Edit task page (protected) |
| POST | `/tasks/:id` | Update task (protected) |
| POST | `/tasks/:id/toggle` | Toggle task completion (protected) |
| POST | `/tasks/:id/delete` | Delete task (protected) |

## 🎨 Customization

You can customize the application by:

- Modifying `public/css/style.css` for custom styling
- Updating Bootstrap theme colors
- Adding additional task fields
- Implementing additional features (see bonus features in project instructions)

## 🐛 Known Issues

[List any known issues or limitations here]

## 🔮 Future Enhancements

Potential improvements for future versions:

- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Task categories and tags
- [ ] Task priorities
- [ ] Search and filter functionality
- [ ] Email notifications
- [ ] Password reset functionality
- [ ] Task sharing between users
- [ ] Calendar view
- [ ] Export tasks to CSV/PDF

## 📄 License

[Specify your license here, e.g., MIT, ISC, etc.]

## 👤 Author

[Your Name]
[Your Email]
[Your GitHub Profile]

## 🙏 Acknowledgments

- Express.js team for the excellent framework
- Bootstrap team for the UI framework
- All open-source contributors

---
