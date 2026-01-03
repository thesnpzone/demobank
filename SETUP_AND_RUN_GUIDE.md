# Quiz App - Setup and Installation Guide

## Step 1: Download the Code
1. Click the three dots (⋯) in the top-right corner of v0
2. Select "Download ZIP"
3. Extract the ZIP file on your computer

## Step 2: Install Node.js (if not already installed)
- Download from: https://nodejs.org/
- Choose the LTS (Long Term Support) version
- Install it with default settings

## Step 3: Open Terminal/Command Prompt
- **Windows**: Press `Win + R`, type `cmd`, press Enter
- **Mac**: Press `Cmd + Space`, type `terminal`, press Enter
- **Linux**: Open your terminal application

## Step 4: Navigate to Project Folder
```bash
cd path/to/your/quiz-app-folder
```
Replace `path/to/your/quiz-app-folder` with your actual folder path.

## Step 5: Install Dependencies
```bash
npm install
```
This will download all required packages (including html2canvas).

## Step 6: Run the Development Server
```bash
npm run dev
```

## Step 7: Open in Browser
- Go to: http://localhost:3000
- Your quiz app will open automatically!

## Step 8: Edit Questions (Optional)
- Open the file: `data/quiz-questions.jsx`
- Edit the questions array to add your own questions
- Changes will auto-reload in the browser

## Troubleshooting

### "npm: command not found"
- You need to install Node.js from https://nodejs.org/
- Restart your terminal after installation

### Port 3000 is already in use
```bash
npm run dev -- -p 3001
```
(This runs the app on port 3001 instead)

### html2canvas not working
- The app now has a fallback: if screenshot doesn't work as PNG, it downloads as TXT file
- This contains all your results as text

## How to Add Your Own Questions
Edit `data/quiz-questions.jsx` and add questions in this format:
```javascript
{
  id: 21,
  question: "Your question here?",
  options: ["Option A", "Option B", "Option C", "Option D"],
  correctAnswer: "Option A"
}
```

## How to Change Quiz Duration
Edit `app/page.jsx` and find this line:
```javascript
const TOTAL_TIME = 40 * 60 * 1000; // 40 minutes in milliseconds
```
Change `40` to your desired time in minutes.
