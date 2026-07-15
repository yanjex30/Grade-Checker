// grade checker

let score = prompt("please enter your score: ");
const getScore = document.getElementById("score");

function checkScore(score) {
    if (score >= 70 && score <= 100) {
        getScore.textContent = `message :Your score is ${score} and your garde is A`;
    } else if (score >= 60 && score < 70) {
        getScore.textContent = `message:Your score is ${score} and your garde is B`;
    } else if (score >= 50 && score < 60) {
       getScore.textContent = `message:Your score is ${score} and your garde is C`;
    } else if (score >= 45 && score < 50) {
        getScore.textContent = `message:Your score is ${score} and your garde is D`;
    } else if (score >= 40 && score < 44) {
        getScore.textContent = `message:Your score is ${score} and your garde is E`;
    } else if (score >= 0 && score < 40) {
        getScore.textContent = `message: Your score is ${score} and your garde is F`;
    } else {
        getScore.textContent = "Invalid score. Please enter a number between 0 and 100.";
    }
}

checkScore(score);