let POSSIBLE_WORDS = ["obdurate", "verisimilitude", "defenestrate", 
    "obsequious", "dissonant", "toady", "idempotent"];
 
    let word = "";
    let guesses = "";
    let guessCount = 6;
    let gameOver = false;
    
    function newGame(){
        let randomIndex = parseInt(Math.random()* POSSIBLE_WORDS.length);
        word = POSSIBLE_WORDS[randomIndex];
        guesses = "";
        guessCount = 6;
        gameOver = false;
        let clueString ="";
        for (let i = 0; i<word.length;i++){
            clueString+="_ ";
        }
        let clue = document.getElementById("clue");
        clue.textContent = clueString;
        document.getElementById("guesses").textContent = "";
        document.getElementById("guess").value = "";
        document.getElementById("hangmanpic").src = "images/hangman6.gif";
    }
    function guess(){
        let input = document.getElementById("guess");
        let guessArea = document.getElementById("guesses");
        let letter = input.value.toLowerCase();
        input.value = "";
        if (word === ""){
            guessArea.textContent = "Press New Game to pick a word first.";
            return;
        }
        if (gameOver){
            return;
        }
        if (letter === ""){
            return;
        }
        if (guesses.indexOf(letter)>=0){
            guessArea.textContent = "You already guessed " + letter + ". Guesses: " + guesses;
            return;
        }
        if (word.indexOf(letter)<0){
            guessCount--;
        }
        guesses+=letter;
        updateScreen();
    }
    function updateScreen(){
        let clueString="";
        for (let i = 0; i<word.length;i++){
            let letter = word.charAt(i);
            if(guesses.indexOf(letter) >=0){
                clueString+=letter+" ";
            }
            else{clueString+="_ ";}
        }
        let clue = document.getElementById("clue");
        clue.textContent = clueString;
        let guessArea = document.getElementById("guesses");
        guessArea.textContent = "Guesses: " + guesses;
 
        let image = document.getElementById("hangmanpic");
        image.src = "images/hangman" + guessCount + ".gif";
 
        if (clueString.indexOf("_") < 0){
            gameOver = true;
            guessArea.textContent += " - You win!";
        }
        else if (guessCount <= 0){
            gameOver = true;
            guessArea.textContent += " - You lose! The word was " + word + ".";
        }
    }