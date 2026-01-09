
const maxInput = document.getElementById("maxnum");
const guessInput = document.getElementById("guessnum");
const button = document.getElementById("butres");
const result = document.getElementById("result");

let random = null;

button.addEventListener("click", () => {

    if (random === null) {
        const max = Number(maxInput.value);

        if (!max || max <= 0) {
            result.innerText = "Please enter a valid max number!";
        
        
return;}
        random = Math.floor(Math.random() * max) + 1;
        console.log("Random number:", random);

    
    }

    const guess = Number(guessInput.value);

    if (!guess) {
        result.innerText = "Please enter your guess!";
        return;
    }

    if (guess === random) {
        result.innerText = "🎉 Your guess is RIGHT!";
        random = null;
        guessInput.value = "";
        maxInput.value = "";
    }
    else if (guess < random) {
        result.innerText = "⬆ Guess higher!";
    }
    else {
        result.innerText = "⬇ Guess lower!";
    }
});

