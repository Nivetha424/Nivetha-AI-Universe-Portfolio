# NIVETHA AI UNIVERSE — Thiranex Internship Task 1

A responsive portfolio website with a Three.js animated space background, GitHub public repository integration, an Express backend and MongoDB contact-message storage.

## 1. Requirements

Install:
- Node.js LTS (includes npm)
- VS Code
- A MongoDB Atlas account (for saving contact messages)

## 2. Open the project

1. Extract `nivetha-ai-universe.zip`.
2. Open the extracted `nivetha-ai-universe` folder in VS Code.
3. Open Terminal → New Terminal.

## 3. Install dependencies

Run:

```bash
npm install
```

## 4. Configure MongoDB

1. Create a free MongoDB Atlas cluster at https://www.mongodb.com/atlas.
2. Create a database user and password.
3. In Atlas, allow your current IP address in Network Access.
4. Choose Connect → Drivers → Node.js and copy the connection string.
5. Copy `.env.example` and rename the copy to `.env`.
6. Replace the example `MONGODB_URI` with your own connection string. Replace the username, password and cluster values. Do not share or upload `.env`.

Example format:

```env
PORT=3000
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster-name.mongodb.net/nivetha_portfolio?retryWrites=true&w=majority
```

If your password contains special characters, URL-encode them before placing them in the connection string.

## 5. Run the website

```bash
npm start
```

Open:

http://localhost:3000

Keep the terminal running while you use the website. The 3D background loads Three.js from a CDN, so an internet connection is needed for that visual. Google Fonts and the GitHub API also need internet access.

## 6. Test the backend

Open this address:

http://localhost:3000/api/health

You should see JSON with `status: "ok"`. The database value should say `connected` after MongoDB connects.

Submit the contact form with a test message. Check the `messages` collection in your MongoDB database.

## 7. Personalise your portfolio before submission

Edit `public/index.html`:
- Confirm your college name and latest CGPA.
- Confirm your education wording and expected graduation year.
- Add your professional email address if you want it displayed.
- Add exact project descriptions, demo links and repository links only after they are public.
- Add certificates and achievement details you can verify.

Edit `public/script.js` if your GitHub username changes. The current username is `Nivetha424`.

The skill-bar percentages are visual placeholders, not verified proficiency ratings. Adjust or remove them to represent your actual skills.

## 8. Deploy on Render

1. Push this project to a new GitHub repository.
2. Sign in to https://render.com and choose New → Web Service.
3. Connect your portfolio repository.
4. Use:
   - Build Command: `npm install`
   - Start Command: `npm start`
5. Add environment variable `MONGODB_URI` in Render's Environment settings.
6. Deploy and open the Render URL.
7. Test `/api/health`, GitHub cards and the contact form on the live site.

## Project structure

```text
nivetha-ai-universe/
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── README.md
```

## Features

- Responsive cosmic-themed portfolio
- Three.js animated starfield and interactive camera movement
- Smooth scrolling and reveal animations
- Public GitHub repository cards fetched through the GitHub API
- Express `/api/health` endpoint
- Express `/api/contact` endpoint
- MongoDB storage for contact messages
- Basic server-side validation
