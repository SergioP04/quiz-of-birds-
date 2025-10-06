function quiz() {
    var questions = ['Do crow holds grudges?','Can Pigeons produce milk?',' Does a kiwi lay a larger egg relative to its body size than any other bird?'];
    var answers = ['yes','yes','yes'];

    var totalPoints = 0;

    for (let i = 0; i < questions.length; i++) {
        var guesses = 3;
        var answeredCorrectly = false;

        while (guesses > 0 && !answeredCorrectly) {
            const userAnswer = prompt(`${questions[i]} (Guesses left: ${guesses})`).toLowerCase();

            if (userAnswer === answers[i]) {
                const pointsEarned = guesses; 
                totalPoints += pointsEarned;
                alert(`Correct! You earned ${pointsEarned} points.`);
                answeredCorrectly = true;
            } else {
                guesses--;
                if (guesses > 0) {
                    alert("Incorrect. Try again!");
                } else {
                    alert("Incorrect. No more guesses for this question.");
                }
            }
        }
    }
    return totalPoints;
}