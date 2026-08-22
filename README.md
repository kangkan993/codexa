# Codexa

**Codexa** is an online code learning platform designed to provide learners with a simple and user-friendly interface for exploring programming and web development courses.

The current version of Codexa is a **frontend-only college project** built using HTML, CSS, and JavaScript. It currently provides a single-page learning platform with dedicated sections for Home, Courses, About, and Contact, along with separate Login and Register pages.

> **Note:** Backend functionality, database integration, and real user authentication are not implemented yet. The Login and Register pages are currently frontend interfaces.

## Features

### 🏠 Home

The Home section introduces the Codexa platform and provides an entry point for users to explore the available content.

### 📚 Courses

The Courses section presents the available learning courses on the platform.

### 👨‍🏫 About

The About section introduces the instructors associated with Codexa. It provides information about the instructors who contribute to the platform and its learning experience.

### 📩 Contact

The Contact section provides a dedicated area for users to find contact-related information.

### 🔐 Login & Register

Codexa currently includes separate Login and Register pages as part of the frontend interface.

At the moment, these pages are **not connected to a backend authentication system**, so user credentials are not stored or verified against a database.

### 🔗 Single-Page Navigation

The main website uses section IDs to navigate between different sections of the page:

- `#hero`
- `#courses`
- `#about`
- `#contact`

This allows users to move between the main sections without loading separate pages.

## Tech Stack

| Technology | Purpose |
|---|---|
| **HTML5** | Structure and content |
| **CSS3** | Styling, layout, and responsive design |
| **JavaScript** | Client-side functionality and interactions |

## Project Structure

```text
codexa/
│
├── css/
│   └── ...              # Stylesheets
│
├── img/
│   └── ...              # Images and visual assets
│
├── js/
│   └── ...              # JavaScript files
│
├── index.html           # Main landing page
├── login.html           # Login page
├── register.html        # Registration page
│
└── README.md            # Project documentation
```

## Getting Started

### Prerequisites

No special software or dependencies are required to run the current version of Codexa.

You only need:

- A modern web browser
- A code editor such as Visual Studio Code (optional)
- Git (optional, if cloning the repository)

### Installation

Clone the repository:

```bash
git clone https://github.com/kangkan993/codexa.git
```

Navigate to the project directory:

```bash
cd codexa
```

### Running the Project

Since Codexa is currently a static frontend project, you can simply open:

```text
index.html
```

in your web browser.

For a better development experience, you can also use a local development server such as the **Live Server** extension in Visual Studio Code.

## Current Limitations

The current version of Codexa focuses on the frontend interface. The following functionality has not yet been implemented:

- Backend server
- Database integration
- User account storage
- Real user authentication
- Password hashing and verification
- Course enrollment system
- User progress tracking
- User dashboard
- Dynamic course management
- Authentication sessions/tokens
- API integration

Therefore, the Login and Register pages should currently be considered **UI/frontend implementations rather than a functional authentication system**.

## Future Improvements

The project can be extended into a complete online learning platform by adding:

### Backend

Develop a backend API to handle:

- User registration
- User login
- Authentication
- Course management
- User profiles
- Contact form submissions

### Database

Integrate a database to store:

- User accounts
- Hashed passwords
- Course information
- User enrollments
- Learning progress
- Contact messages

### Authentication

Implement secure authentication using:

- Password hashing
- Session-based authentication or JWT
- Protected routes
- Logout functionality
- Authentication validation

### Learning Features

Future versions could include:

- Course details pages
- Video lessons
- Programming tutorials
- Coding exercises
- Quizzes
- Progress tracking
- Course completion certificates
- User dashboards

### Admin Panel

An administrative dashboard could be added to allow administrators to:

- Create courses
- Update courses
- Delete courses
- Manage users
- View course enrollments
- Manage learning content

## Project Status

**Current Status: Frontend Prototype / College Project**

Codexa currently demonstrates the frontend design and basic client-side functionality of an online code learning platform.

Backend, database, and authentication functionality are planned for future development.

## Contributing

Contributions and suggestions are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a new branch.

```bash
git checkout -b feature/your-feature
```

3. Make your changes.
4. Commit your changes.

```bash
git commit -m "Add your feature"
```

5. Push the branch.

```bash
git push origin feature/your-feature
```

6. Open a Pull Request.

## Author

**Kangkan Sonowal**

GitHub: [@kangkan993](https://github.com/kangkan993)

## License

This project was created as a college project for educational purposes.

---

⭐ If you find this project useful or interesting, feel free to star the repository.