# MaziwaHub — Elgon Valley Dairy Cooperative System

A full-stack milk collection, farmer portal, and payout tracking system built with Node.js, Express.js, and MySQL.

## Setup Instructions
1. Clone this repository:
   `git clone <your-repo-url>`
2. Install dependencies:
   `npm install`
3. Create a `.env` file in the root folder with:
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=maziwahub_db
   JWT_SECRET=your_secret_key
   ```
4. Import the SQL schema into MySQL (`maziwahub_db`).
5. Start the server:
   `node app.js`
6. Open `http://localhost:3000` in your browser.
