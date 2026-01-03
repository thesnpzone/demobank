# Quiz Configuration

This folder contains the configuration for all available quizzes in the Bank Quiz App.

## How to Add a New Quiz

### Step 1: Create Quiz Data File
Create a new file in the `/data` folder following the pattern `quiz-questions-*.jsx` (e.g., `quiz-questions-3.jsx`).

The file should export `quizQuestions` as an array of question objects:

```jsx
export const quizQuestions = [
  {
    question: "Your question here?",
    options: ["Option A", "Option B", "Option C", "Option D"],
    correctAnswer: 0, // Index of correct option (0-based)
    explanation: "Explanation for the correct answer"
  },
  // Add more questions...
]
```

### Step 2: Add to Configuration
Edit `config/quizzes.js` and add a new entry to the `availableQuizzes` array:

```javascript
{
  id: "quiz-questions-3",           // Unique identifier
  name: "Science Quiz",             // Display name
  file: "quiz-questions-3",         // Filename without extension
  description: "Science questions", // Brief description
  icon: "🔬",                       // Emoji icon
  duration: 45                      // Time limit in minutes
}
```

### Step 3: Test
Restart the development server and test your new quiz!

## Quiz Object Properties

- `id`: Unique identifier (string)
- `name`: Display name shown to users (string)
- `file`: Filename without extension (string)
- `description`: Brief description of the quiz (string)
- `icon`: Emoji icon for visual appeal (string)
- `duration`: Time limit for the quiz in minutes (number)

That's it! Your new quiz will automatically appear in the quiz selector.