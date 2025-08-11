console.log("Nieder mit dir");
const wordEL = document.querySelector(".nett");
const oldwordEL = document.querySelector(".alt");

let words = [];
let cword = "";
let pword = [];

fetch("word.txt")
    .then(function(response){
        return response.text();
    })
    .then(function(text) {
        words = text.split(",");

    });


function onlick() {
    if(cword) {
        pword.push(cword);
        console.log(pword);
        oldwordEL.innerHTML = pword.join(", ");
    }
    cword = Rando()
    console.log(Rando());
    wordEL.innerHTML = cword;
}

function numbo(maxnumber) {
    return Math.floor(Math.random() * maxnumber)
}

function Rando() {
    return words[numbo(words.length)];
}