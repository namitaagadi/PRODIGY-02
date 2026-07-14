let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess(){

    let guess = Number(document.getElementById("guessInput").value);
    let message = document.getElementById("message");
    let attemptText = document.getElementById("attempts");

    if(guess < 1 || guess > 100){
        message.innerHTML = "⚠ Please enter a number between 1 and 100.";
        return;
    }

    attempts++;
    attemptText.innerHTML = "Attempts: " + attempts;

    if(guess === randomNumber){

        message.innerHTML = "🎉 Congratulations! You guessed it correctly.";

    }
    else if(guess < randomNumber){

        message.innerHTML = "⬆ Too Low! Try Again.";

    }
    else{

        message.innerHTML = "⬇ Too High! Try Again.";

    }

}

function restartGame(){

    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;

    document.getElementById("guessInput").value = "";
    document.getElementById("message").innerHTML = "";
    document.getElementById("attempts").innerHTML = "Attempts: 0";

}