# EduSmart Portal

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](https://choosealicense.com/licenses/mit/)

A comprehensive, responsive Academic Data Management System designed to bridge the gap between institutional administration, staff, and students.

## 🔑 Demo Access Credentials

You can test the multi-role layout using the built-in system simulation roles:

### 👨‍🏫 Faculty Role (Teacher)

- **Username:** Delphine
- **Password:** Delphine123
- **Capabilities:** Create, modify, and manage academic lecture notes, classroom attendance sheets, internal assessment marks, and dynamic class timelines.

### 👑 Department Administration (HOD)

- **Username:** Moriah
- **Password:** Moriah123
- **Capabilities:** Inherits all Faculty management tools. Additionally holds full authority to approve incoming faculty requests and add new curriculum subjects/papers.

### 🎓 Student Role

- **Username:** Bret
- **Password:** Bret
- **Alternative Access:** Register as a new user directly from the authentication interface, or access existing accounts using any configured student's registration name.
- **Capabilities:** Review assigned course notes, monitor personal real-time attendance percentages, track internal exam scores, and manage elective subject enrollments.

---

## 🛠️ Architecture & Tech Stack

- **Frontend:** React.js, Tailwind CSS (Utility-first styling ecosystem)
- **Backend Runtime:** Node.js, Express.js REST API layout
- **Database Layer:** MongoDB with structural object modeling via Mongoose

---

## ⚡ Core Features

- **Multi-Role RBAC:** Implements strict Role-Based Access Control thresholds across the views.
- **Responsive Layout:** Adaptive design engineered for fluid performance on desktop, tablet, and mobile displays.
- **Adaptive Appearance:** Supports global toggle controls between light configurations and high-contrast dark themes.
- **Real-time Notifications:** Driven by asynchronous user activity alert popups.

---

## 🚀 Local Deployment Guide

Follow these sequential steps to set up and run the environment on your local development machine:

### 1. Environment Acquisition

```bash
git clone [https://github.com/Vijeth-Syntax/edusmart-student-portal.git](https://github.com/Vijeth-Syntax/edusmart-student-portal.git)
```
