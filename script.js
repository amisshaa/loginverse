// ---------------------
// PIANO SOUNDS
// ---------------------

const audioCtx =
new(window.AudioContext || window.webkitAudioContext)();

function playSound(freq){

const osc = audioCtx.createOscillator();
const gain = audioCtx.createGain();

osc.type = "triangle";
osc.frequency.value = freq;

osc.connect(gain);
gain.connect(audioCtx.destination);

gain.gain.setValueAtTime(0.2,audioCtx.currentTime);

gain.gain.exponentialRampToValueAtTime(
0.0001,
audioCtx.currentTime + 1
);

osc.start();
osc.stop(audioCtx.currentTime + 1);

}

// ---------------------
// PIANO CHALLENGE
// ---------------------

const melody = ["C","D","E","G"];

let pianoUser = [];

function press(note,freq,key){

playSound(freq);

key.classList.add("active");

setTimeout(()=>{
key.classList.remove("active");
},150);

pianoUser.push(note);

if(pianoUser.length === melody.length){

if(
JSON.stringify(pianoUser) ===
JSON.stringify(melody)
){

setTimeout(()=>{

document.getElementById(
"pianoStage"
).style.display="none";

document.getElementById(
"wordStage"
).style.display="block";

createKeyboard();

},300);

}
else{

alert(
"❌ Wrong melody!\n\nYour fingers just submitted a bug report 😂"
);

pianoUser=[];

}

}

}

// ---------------------
// EMOJI KEYBOARD
// ---------------------

const emojiMap = {

A:"🐜",
B:"🐻",
C:"🐱",
D:"🦌",
E:"🦅",
F:"🐸",
G:"🦒",
H:"🏠",
I:"🍦",
J:"🪼",
K:"🔑",
L:"🦁",
M:"🐒",
N:"🥜",
O:"🦉",
P:"🐼",
Q:"👑",
R:"🤖",
S:"⭐",
T:"🌴",
U:"☂️",
V:"🚐",
W:"🐺",
X:"❌",
Y:"🪀",
Z:"🦓"

};

let wordAnswer =
"SUPERCALIFRAGILISTICEXPIALIDOCIOUS";

let typedWord = "";

let sentenceAnswer =
"EVERYTHING HAPPENS FOR A REASON!";

let typedSentence = "";

// ---------------------
// CREATE KEYBOARD
// ---------------------

function createKeyboard(){

const keyboard =
document.getElementById(
"emojiKeyboard"
);

keyboard.innerHTML="";

let letters =
Object.keys(emojiMap);

letters.sort(
()=>Math.random()-0.5
);

letters.forEach(letter=>{

const btn =
document.createElement("button");

btn.className="emojiBtn";

btn.innerHTML =
emojiMap[letter];

btn.onclick = ()=>{

handleWord(letter);

};

keyboard.appendChild(btn);

});

}

function createSentenceKeyboard(){

const keyboard =
document.getElementById(
"sentenceKeyboard"
);

keyboard.innerHTML="";

let letters =
Object.keys(emojiMap);

letters.sort(
()=>Math.random()-0.5
);

letters.forEach(letter=>{

const btn =
document.createElement("button");

btn.className="emojiBtn";

btn.innerHTML =
emojiMap[letter];

btn.onclick = ()=>{

handleSentence(letter);

};

keyboard.appendChild(btn);

});

}

// ---------------------
// WORD CHALLENGE
// ---------------------

function handleWord(letter){

typedWord += letter;

document.getElementById(
"typedWord"
).innerHTML += emojiMap[letter];

if(
typedWord.length ===
wordAnswer.length
){

if(
typedWord === wordAnswer
){

setTimeout(()=>{

document.getElementById(
"wordStage"
).style.display="none";

document.getElementById(
"sentenceStage"
).style.display="block";

createSentenceKeyboard();

},500);

}
else{

alert(
"🐵 Monkey Security Alert!\n\nThat wasn't the magic word 😂"
);

typedWord="";

document.getElementById(
"typedWord"
).innerHTML="";

}

}

}

// ---------------------
// SENTENCE CHALLENGE
// ---------------------

function handleSentence(letter){

let expected =
sentenceAnswer
.replaceAll(" ","")
.replaceAll("!","");

typedSentence += letter;

document.getElementById(
"typedSentence"
).innerHTML += emojiMap[letter];

if(
typedSentence.length ===
expected.length
){

if(
typedSentence ===
expected
){

setTimeout(()=>{

document.getElementById(
"sentenceStage"
).style.display="none";

document.getElementById(
"verifyStage"
).style.display="block";

},500);

}
else{

alert(
"😂 Close enough for a potato.\nTry again."
);

typedSentence="";

document.getElementById(
"typedSentence"
).innerHTML="";

}

}

}

// ---------------------
// FUNNY FORM
// ---------------------

document.addEventListener(
"submit",
function(e){

e.preventDefault();

document.getElementById(
"verifyStage"
).style.display="none";

document.getElementById(
"successStage"
).style.display="block";

startQuotes();

}
);

// ---------------------
// QUOTES
// ---------------------

const quotes = [

"🏆 Achievement Unlocked: Professional Button Presser",

"😂 You successfully proved you are smarter than a potato.",

"🤖 Your keyboard has accepted your friendship request.",

"🦖 Even dinosaurs couldn't finish this challenge.",

"🚀 99% effort. 1% randomly clicking things.",

"🍕 Success is just failing until the website gets tired of saying NO.",

"🎉 Congratulations. You are officially not a toaster.",

"🐒 Monkey Council approves your login attempt.",

"🌟 Everything happens for a reason!",

"💻 Error 404: Excuses Not Found."

];

function startQuotes(){

const quoteBox =
document.getElementById(
"quoteBox"
);

quoteBox.innerHTML =
quotes[0];

setInterval(()=>{

let randomQuote =

quotes[
Math.floor(
Math.random() *
quotes.length
)
];

quoteBox.innerHTML =
randomQuote;

},4000);

}