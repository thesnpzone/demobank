# Adding New Quiz Files

## How to Create a New Quiz

1. **Create a new quiz file** in the `data/` directory following this naming pattern:
   - `quiz-questions.jsx` (General Knowledge - already exists)
   - `quiz-questions-2.jsx` (Banking Quiz - already exists)
   - `quiz-questions-3.jsx` (your new quiz)
   - `quiz-questions-4.jsx` (another quiz)

2. **File Structure**: Each quiz file must export `quizQuestions` as an array with this exact structure:

```jsx
export const quizQuestions = [
  {
    question: "Your question here?",
    options: ["Option A", "Option B", "Option C", "Option D"],
    correctAnswer: "Correct Option",
  },
  // Add more questions...
]
```

3. **Update Quiz Selector**: Add your new quiz to the list in `components/quiz-selector.jsx`:

```jsx
const quizzes = [
  { id: "quiz-questions", name: "General Knowledge Quiz", file: "quiz-questions" },
  { id: "quiz-questions-2", name: "Banking Quiz", file: "quiz-questions-2" },
  { id: "quiz-questions-3", name: "Your New Quiz Name", file: "quiz-questions-3" },
  // Add more here...
]
```

## Example Quiz File

Create `data/quiz-questions-3.jsx`:

```jsx
export const quizQuestions = [
  {
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    correctAnswer: "Paris",
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: "Mars",
  },
  // Add 8 more questions to make 10 total
]
```

## Important Notes

- Each quiz should have at least 10 questions for a good experience
- All questions must have exactly 4 options
- The `correctAnswer` must exactly match one of the options
- Question structure must be consistent across all quiz files
- File names must follow the pattern: `quiz-questions-*.jsx`

## Testing Your New Quiz

1. Add the quiz to the selector component
2. Start the development server: `npm run dev`
3. Select your new quiz from the quiz selector
4. Take the quiz to ensure everything works correctly

That's it! Your new quiz will be available in the app.