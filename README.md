# 🎓 EduQuest – College PYQ Portal

> **EduQuest – The Quest for Smarter Exam Preparation**
>
> A web-based academic platform designed to help college students access, organize, upload and manage Previous Year Question Papers (PYQs) and study materials in one place.

---

## 📌 About the Project

**EduQuest** is a full-stack web application developed to make academic resources easily accessible to college students. Students often struggle to find previous year question papers, notes and study materials because these resources are scattered across WhatsApp groups, Google Drive, seniors and other informal platforms.

EduQuest provides a centralized platform where students can explore previous year question papers according to course, semester, examination year and exam type. Users can also upload and organize study resources, access notes, save useful materials and calculate their CGPA.

The platform aims to make exam preparation more organized, accessible and convenient through a simple and user-friendly interface.

---

## 🎯 Problem Statement

Students frequently face difficulties finding authentic and organized previous year question papers and study materials for their subjects.

Some common problems include:

- Question papers are scattered across different platforms.
- Students have to ask seniors or classmates repeatedly for study materials.
- Finding papers according to semester, subject, course and year is time-consuming.
- Study resources are difficult to organize and manage.
- Students may lose track of useful academic materials.
- There is no convenient centralized platform for managing PYQs and notes.

EduQuest addresses these problems by providing an organized digital platform for academic resources.

---

## 💡 Proposed Solution

EduQuest provides a centralized web portal that allows users to:

- Browse previous year question papers.
- Filter papers according to course, semester and year.
- Organize papers according to examination type.
- Upload and manage question paper images.
- Create subject-wise paper collections.
- Upload and access study notes in PDF format.
- Bookmark useful academic resources.
- Report incorrect or inappropriate content.
- Calculate CGPA through an integrated calculator.

The platform combines academic resource management and exam preparation utilities in a single web application.

---

## ✨ Features

### 📚 1. Previous Year Question Papers (PYQ Repository)

- Centralized repository of previous year question papers.
- Organized subject-wise and course-wise.
- Filter question papers by:
  - Course
  - Semester
  - Examination Year
- Categorization based on examination type:
  - 1st In-Term
  - 2nd In-Term
  - 3rd In-Term
  - End-Term
- View detailed paper collections.
- Access uploaded papers through the web interface.

### 🔍 2. Search and Filtering

Users can easily navigate academic resources using structured filters.

Available filtering options include:

- Course
- Semester
- Year

The platform also uses pagination to organize large collections of question paper entries.

### 📤 3. Question Paper Upload and Management

Users can upload paper images to their personal paper library.

Features include:

- Upload paper images.
- Store uploaded files using Cloudinary.
- Associate uploaded resources with the logged-in user.
- Manage uploaded papers through a personal library.
- Select previously uploaded papers while creating subject collections.

### 🗂️ 4. Paper Library

The Paper Library provides a temporary organized collection of uploaded paper images.

Features include:

- Upload paper images.
- View recently uploaded papers.
- Retrieve unused papers for creating collections.
- Associate selected papers with a subject or examination collection.
- Track whether a paper is associated with a collection through the `isUsed` field.

### 📝 5. Notes Repository

EduQuest includes a dedicated repository for study notes and learning resources.

Users can upload and organize notes according to:

- Title
- Subject
- Category
- Course
- Semester
- Year

Supported note categories:

- Handwritten Notes
- Lecture Slides (PPT)
- Book / PDF
- Solved Papers
- Other

Features include:

- PDF-based study material uploads.
- Cloud storage through Cloudinary.
- Course-wise filtering.
- Semester-wise filtering.
- Year-wise filtering.
- Category-based filtering.
- Pagination for browsing notes.
- Resource management.

### 🔖 6. Bookmark System

Users can save useful academic resources for quick access.

Features include:

- Bookmark useful resources.
- Remove saved bookmarks.
- Quickly revisit previously saved content.

### 🚩 7. Report Issue Feature

Users can report problems related to academic resources.

Available report reasons:

- Spam
- Wrong Subject/Course
- Inappropriate Content
- File Not Opening
- Other

Users can also provide additional details with their reports.

The report system helps maintain the quality and reliability of the academic repository.

### 🧮 8. CGPA Calculator

EduQuest includes a CGPA Calculator to help students calculate their academic performance through an integrated utility.

The calculator is accessible through a dedicated page in the application.

### 🔐 9. User Authentication

The application provides user registration and login functionality.

Features include:

- User registration.
- Login and logout.
- Username-based authentication.
- Email registration.
- Password authentication.
- Session-based login management.
- Password hashing through Passport Local Mongoose.
- Flash messages for login and registration feedback.

### 📄 10. Pagination

Pagination is implemented to improve the browsing experience when academic resources grow.

- PYQ dashboard: 12 entries per page.
- Notes repository: 9 entries per page.

### 🎨 11. Responsive and User-Friendly UI

The application uses Bootstrap and custom CSS to provide a clean and visually appealing interface.

UI features include:

- Gradient navbar.
- Modern card layouts.
- Rounded buttons.
- Hover effects.
- Responsive layouts.
- Form validation.
- Flash notifications.
- Consistent color theme.
- User-friendly navigation.

---

## 🛠️ Tech Stack

### Frontend

- HTML5
- CSS3
- Bootstrap 5
- EJS (Embedded JavaScript Templates)
- JavaScript

### Backend

- Node.js
- Express.js

### Database

- MongoDB
- Mongoose

### Authentication

- Passport.js
- Passport Local
- Passport Local Mongoose
- Express Session
- Connect Mongo

### File Storage

- Cloudinary
- Multer
- Multer Storage Cloudinary

### Other Libraries and Tools

- Method Override
- Connect Flash
- Slugify
- dotenv
- Git
- GitHub

---

## 🏗️ System Architecture

EduQuest follows a modular web application architecture.

### 1. Presentation Layer

The frontend is built using:

- EJS templates
- HTML
- CSS
- Bootstrap
- JavaScript

This layer provides the user interface for browsing PYQs, uploading resources, managing notes, authentication and interacting with the application.

### 2. Application Layer

The backend is powered by Node.js and Express.js.

It handles:

- HTTP requests and responses.
- Authentication.
- Session management.
- Resource uploads.
- CRUD operations.
- Filtering and pagination.
- Database interactions.
- Application routing.

### 3. Data Layer

MongoDB is used to store application data.

Mongoose is used to define schemas and interact with the database.

Cloudinary is used to store uploaded images and PDF study materials.

---

## 🔄 Application Workflow

### PYQ Management Workflow

1. User opens the EduQuest portal.
2. User browses the available paper collections.
3. User filters papers according to course, semester and year.
4. User selects a subject or examination collection.
5. User views the associated papers.

### Paper Upload Workflow

1. User logs into the application.
2. User navigates to the Paper Library.
3. User uploads paper images.
4. Images are uploaded to Cloudinary.
5. Paper information is stored in MongoDB.
6. User selects uploaded papers while creating a subject collection.
7. A collection is created with the selected paper references.

### Notes Upload Workflow

1. User logs into the application.
2. User navigates to the Notes section.
3. User opens the Add Notes form.
4. User enters the note details.
5. User uploads the PDF.
6. The PDF is uploaded to Cloudinary.
7. Note metadata is stored in MongoDB.
8. The uploaded note becomes available in the Notes Repository.

---

## 🗃️ Database Design

EduQuest uses MongoDB with Mongoose models.

### User Collection

Stores user authentication-related information.

Fields and functionality include:

- Username
- Email
- Password authentication data managed through Passport Local Mongoose

### Screen Collection

The Screen model represents a subject or examination collection.

Main fields:

| Field | Description |
|---|---|
| `screenName` | Name of the subject or paper collection |
| `course` | Course associated with the collection |
| `semester` | Semester number |
| `year` | Examination year |
| `examType` | Type of examination |
| `slug` | Unique URL-friendly identifier |
| `papers` | References to associated Paper documents |
| `owner` | Reference to the user who created the collection |

### Paper Collection

Stores uploaded paper image information.

| Field | Description |
|---|---|
| `url` | Cloudinary file URL |
| `filename` | Cloudinary file identifier |
| `owner` | Reference to the uploading user |
| `isUsed` | Indicates whether the paper is associated with a collection |

### Note Collection

Stores academic notes and study materials.

| Field | Description |
|---|---|
| `title` | Note title |
| `subject` | Subject name |
| `category` | Resource category |
| `course` | Course name |
| `semester` | Semester number |
| `year` | Academic/examination year |
| `pdfUrl` | PDF file URL |
| `pdfPublicId` | Cloudinary file identifier |
| `owner` | Reference to the uploading user |

### Report Collection

Stores user-submitted reports regarding academic resources.

| Field | Description |
|---|---|
| `reportedBy` | User who submitted the report |
| `targetId` | ID of the reported resource |
| `targetType` | Type of reported resource |
| `reason` | Reason for reporting |
| `description` | Additional report details |
| `createdAt` | Report creation timestamp |

---

## 📁 Project Structure

```text
CollegePyq/
│
├── cloudinary/
│   └── index.js
│
├── models/
│   ├── note.js
│   ├── paper.js
│   ├── report.js
│   ├── screen.js
│   └── user.js
│
├── public/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── script.js
│
├── routes/
│   ├── notes.js
│   ├── papers.js
│   ├── reports.js
│   ├── screens.js
│   └── user.js
│
├── utils/
│   └── wrapAsync.js
│
├── views/
│   ├── includes/
│   ├── notes/
│   ├── papers/
│   ├── screens/
│   └── users/
│
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

---

## ⚙️ Installation and Setup

Follow these steps to run EduQuest locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB Atlas account or local MongoDB
- Cloudinary account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY-NAME.git
```

### 2. Navigate to the Project Directory

```bash
cd YOUR-REPOSITORY-NAME
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=3000

MONGO_URL=your_mongodb_connection_string

SESSION_SECRET=your_session_secret

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET=your_cloudinary_api_secret
```

Replace the values with your own credentials.

**Never upload your `.env` file or API secrets to GitHub.**

### 5. Start the Application

```bash
node app.js
```

Or, if you have configured a start script:

```bash
npm start
```

### 6. Open the Application

Open your browser and navigate to:

```text
http://localhost:3000
```

---

## 🔑 Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Port on which the application runs |
| `MONGO_URL` | MongoDB connection string |
| `SESSION_SECRET` | Secret used for session management |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_KEY` | Cloudinary API key |
| `CLOUDINARY_SECRET` | Cloudinary API secret |

---

## 🔒 Security Considerations

The application incorporates several security-related practices:

- Password hashing through Passport Local Mongoose.
- Authentication through Passport.js.
- Session-based authentication.
- MongoDB-backed session storage.
- Environment variables for configuration.
- Input validation for registration.
- Username validation.
- Email format validation.
- Password length validation.
- Authenticated routes for resource uploads and selected operations.

Security can be further improved by implementing comprehensive ownership checks, stricter file validation, stronger password policies, CSRF protection and more granular role-based authorization.

---

## 🚀 Future Enhancements

EduQuest can be further improved with the following features:

- Faculty/admin verification workflow.
- Advanced role-based access control.
- AI-based question analysis.
- Automatic important-question recommendations.
- AI-generated mock tests.
- OCR-based question paper analysis.
- Duplicate paper detection.
- Improved resource moderation.
- Admin analytics dashboard.
- User activity tracking.
- Multi-college support.
- Mobile application.
- Offline study material access.
- Integration with college LMS platforms.
- Advanced search functionality.
- Notification system.
- Improved ownership and authorization checks.

---

## 🎓 Project Objectives

The primary objectives of EduQuest are:

- To create a centralized repository for college PYQs.
- To make academic resources easily accessible.
- To organize papers according to course, semester and year.
- To simplify the process of uploading and managing academic resources.
- To provide a dedicated repository for study notes.
- To improve the overall exam preparation experience.
- To develop a practical full-stack web application using modern technologies.

---

## 🌟 Advantages

- Centralized academic resource management.
- Easy access to previous year question papers.
- Structured academic resource organization.
- User-friendly interface.
- Reduced dependency on informal sharing channels.
- Cloud-based file storage.
- Dedicated notes repository.
- Bookmark functionality.
- Integrated CGPA calculator.
- Scalable application architecture.

---

## 📌 Project Status

<PRIVATE_PERSON>EduQuest is a college major project developed to provide students with a convenient and organized platform for accessing and managing academic resources.

The project currently includes PYQ collection management, paper image uploads, notes management, authentication, filtering, pagination, bookmarks, reporting functionality and a CGPA calculator.

Further enhancements can extend the platform into a more comprehensive academic resource management system.

---

## 👨‍💻 Developer

**Developed as a College Major Project**

Project: **EduQuest – The Quest for Smarter Exam Preparation**

---

## 📜 License

This project is intended for educational and academic purposes.

If you plan to distribute or reuse this project publicly, consider adding an appropriate open-source license such as the MIT License.

---

⭐ If you find this project useful, consider giving the repository a star on GitHub!
