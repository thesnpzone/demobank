const fs = require('fs');
const path = require('path');

const folder = 'data/quant/ages-average';

const files = fs.readdirSync(folder).filter(f => f.startsWith('ages-average-quiz-') && f.endsWith('.jsx'));

let discrepancies = [];

files.forEach(file => {
    const filePath = path.join(folder, file);
    const content = fs.readFileSync(filePath, 'utf8');

    // Extract the quizQuestions array
    const match = content.match(/export const quizQuestions = (\[[\s\S]*?\]);/);
    if (!match) {
        console.log(`No quizQuestions in ${file}`);
        return;
    }

    let quizStr = match[1];
    // Remove comments
    quizStr = quizStr.replace(/\/\/.*$/gm, '');

    try {
        const quizQuestions = eval(quizStr);

        quizQuestions.forEach((q, i) => {
            if (!q.options.includes(q.correctAnswer)) {
                discrepancies.push(`${file} question ${i+1}: correctAnswer "${q.correctAnswer}" not in options ${JSON.stringify(q.options)}`);
            }
        });
    } catch (e) {
        console.log(`Error parsing ${file}: ${e.message}`);
    }
});

if (discrepancies.length === 0) {
    console.log('All correctAnswers are in options.');
} else {
    console.log('Discrepancies:');
    discrepancies.forEach(d => console.log(d));
}