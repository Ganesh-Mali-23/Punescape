# PuneScape

**PuneScape** (*Pune Weekend Explorer*) is a full-stack Node.js and Express web application for discovering weekend getaways, trekking forts, temples, gardens, heritage sites, and scenic spots around Pune.

---

## Key Features

- **Browse & Filter Places:** Explore curated destinations around Pune (`/places`) and filter by categories such as *Trekking*, *Temples*, *Gardens*, *Couple Points*, *History & Heritage*, *Nature & Scenic*, and *Other*.
- **Detailed Place Pages:** View each place's description, location area, best season, timings, entry fee, trek difficulty, trekking suitability, highlights, directions (*How to Reach*), tags, and uploaded images (`/places/:slug`).
- **User Authentication:** Register, log in, and log out using session-based authentication (`passport`, `passport-local`, `passport-local-mongoose`) backed by MongoDB session storage (`connect-mongo`) and flash messages (`connect-flash`).
- **Saved Places:** Logged-in users can bookmark places (`/saved/:slug/save`), view their personal saved list (`/saved`), and remove saved places.
- **Image Uploads (Authenticated Only):** Logged-in users can upload up to 5 images (`png`, `jpg`, `jpeg`) per request for any place (`/places/image`), stored on Cloudinary via `multer` and `multer-storage-cloudinary`. Unauthenticated upload requests are redirected to `/login`.

---

## Tech Stack

- **Runtime & Framework:** Node.js (v24), Express 5
- **Database & ODM:** MongoDB, Mongoose
- **Views & Styling:** EJS, `ejs-mate`, Bootstrap 5.3.8, custom CSS
- **Authentication & Sessions:** Passport (`passport-local`, `passport-local-mongoose`), `express-session`, `connect-mongo`, `connect-flash`
- **Media Uploads:** Multer, `multer-storage-cloudinary`, Cloudinary
- **Configuration & Containerization:** `dotenv`, Docker (`node:24-alpine`)

---

## Installation and Setup

### Prerequisites

- [Node.js](https://nodejs.org/) (v24 recommended) and npm
- [MongoDB](https://www.mongodb.com/) running locally or a MongoDB Atlas connection string
- A [Cloudinary](https://cloudinary.com/) account (for place image uploads)
- [Docker](https://www.docker.com/) (optional, for containerized runs)

### 1. Clone and Install Dependencies

```bash
git clone <your-repository-url>
cd Punescape
npm install
```

### 2. Environment Variables (`.env.example`)

Create a `.env` file in the project root (do not commit `.env` to version control). Use the following template with your own values:

```env
# MongoDB connection string used by app.js
MONGO_URL1=mongodb://127.0.0.1:27017/punescape

# Optional: MongoDB connection string used by the seed script (init/index.js)
# Defaults to mongodb://127.0.0.1:27017/punescape if omitted
MONGODB_URI=mongodb://127.0.0.1:27017/punescape

# Express session and MongoStore encryption secret
SECRET=your_session_secret

# Cloudinary credentials for image uploads (Cloud_config.js)
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

### 3. Seed the Database

Populate MongoDB with the initial categories and places from `init/categories.json` and `init/places.json`:

```bash
npm run seed
```

> **Note:** `npm run seed` clears existing documents in the `categories` and `places` collections before inserting the seed data.

---

## How to Run Locally

Start the application using the script defined in `package.json`:

```bash
npm start
```

The server listens on port `8080`. Open your browser and visit:

```text
http://localhost:8080/places
```

---

## How to Run Using Docker

The included `Dockerfile` builds a production `node:24-alpine` image, and `.dockerignore` keeps `node_modules`, `.git`, and `.env*` files out of the image.

### 1. Build the Docker Image

```bash
docker build -t punescape .
```

### 2. Run the Container

Pass your environment variables at runtime with `--env-file`:

```bash
docker run --rm -p 8080:8080 --env-file .env punescape
```

*(If you maintain a separate Docker env file such as `.env.docker`, pass `--env-file .env.docker` instead.)*

> **MongoDB inside Docker:** Inside a container, `127.0.0.1` refers to the container itself rather than your host machine. Set `MONGO_URL1` in your runtime env file to a container-reachable MongoDB URI—such as a MongoDB Atlas URI, a linked MongoDB container, or `mongodb://host.docker.internal:27017/punescape` (when your host `mongod` is configured to accept connections beyond `127.0.0.1`).

Once running, open:

```text
http://localhost:8080/places
```

---

## Project Structure

```text
Punescape/
├── app.js                     # Express app setup, MongoDB connection, session, Passport, routes
├── Cloud_config.js            # Cloudinary & Multer storage configuration
├── Dockerfile                 # Docker image definition (node:24-alpine)
├── .dockerignore              # Files excluded from Docker build context
├── .gitignore                 # Files excluded from Git
├── package.json               # Project metadata, dependencies, and npm scripts
├── package-lock.json          # Locked dependency tree
├── controllers/
│   ├── place.js               # Place listing, category filtering, and detail handlers
│   ├── save.js                # Save, list, and delete bookmarked places
│   └── user.js                # Signup, login, and logout handlers
├── init/
│   ├── categories.json        # Seed data for categories
│   ├── places.json            # Seed data for Pune destinations
│   └── index.js               # Database seeding script (npm run seed)
├── middleware/
│   ├── index.js               # Middleware exports
│   └── isLoggedIn.js          # Authentication & redirect URL middleware
├── models/
│   ├── Category.js            # Category Mongoose schema
│   ├── Place.js               # Place Mongoose schema
│   ├── Save.js                # Saved place Mongoose schema
│   └── User.js                # User Mongoose schema with passport-local-mongoose
├── public/
│   └── css/
│       └── style.css          # Application styles
├── routes/
│   ├── place.js               # Place browsing and authenticated image upload routes (/places)
│   ├── save.js                # Saved places routes (/saved)
│   └── user.js                # Auth routes (/signup, /login, /logout)
├── utils/
│   └── wrapAsync.js           # Async route error wrapper
└── views/
    ├── error.ejs              # Error page template
    ├── includes/
    │   ├── flash.ejs          # Flash alert messages
    │   ├── footer.ejs         # Page footer
    │   └── navbar.ejs         # Navigation bar
    ├── layouts/
    │   └── boilerplate.ejs    # Base EJS layout
    ├── places/
    │   ├── home.ejs           # Places grid and category filter bar
    │   ├── save.ejs           # User's saved places page
    │   └── show.ejs           # Single place detail and image upload view
    └── users/
        ├── login.ejs          # Login form
        └── signup.ejs         # Signup form
```
