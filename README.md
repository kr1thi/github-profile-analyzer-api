
# GitHub Profile Analyzer API

## Overview

GitHub Profile Analyzer API is a backend application built using Node.js, Express.js, and MySQL. It fetches public GitHub profile information using the GitHub Public API and stores useful insights in a MySQL database.

## Features

* Fetch GitHub user profile data by username
* Store profile insights in MySQL
* Retrieve all analyzed profiles
* Retrieve a specific analyzed profile
* RESTful API implementation

## Tech Stack

* Node.js
* Express.js
* MySQL
* Axios

## Project Structure

```text
github-profile-analyzer-api/
│
├── app.js
├── package.json
├── README.md
└── schema.sql
```

## Database Schema

```sql
CREATE DATABASE github_analyzer;

USE github_analyzer;

CREATE TABLE profiles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) UNIQUE,
    followers INT,
    following INT,
    public_repos INT
);
```

## Installation

### 1. Clone Repository

```bash
git clone <repository-url>
cd github-profile-analyzer-api
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Database

Create database:

```sql
CREATE DATABASE github_analyzer;
```

Run the schema from `schema.sql`.

### 4. Update Database Credentials

Edit `app.js`:

```javascript
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "YOUR_PASSWORD",
  database: "github_analyzer",
});
```

### 5. Run Application

```bash
node app.js
```

Server runs on:

```text
http://localhost:3000
```

## API Endpoints

### Home Route

```http
GET /
```

### Analyze GitHub Profile

```http
POST /analyze/:username
```

Example:

```http
POST /analyze/octocat
```

### Get All Profiles

```http
GET /profiles
```

### Get Single Profile

```http
GET /profiles/:username
```

Example:

```http
GET /profiles/octocat
```

## Sample Response

```json
{
  "id": 1,
  "username": "octocat",
  "followers": 22870,
  "following": 9,
  "public_repos": 8
}
```

## Author

**Kiruthika J**
