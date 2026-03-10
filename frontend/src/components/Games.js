import { useState, useEffect } from "react";
import "../style/games.css";

/* ================= MEMORY GAME ================= */

const icons = ["📚","💻","🧠","⚡","🎯","📖"];

function MemoryGame(){

const [cards,setCards] = useState([]);
const [flipped,setFlipped] = useState([]);
const [matched,setMatched] = useState([]);

useEffect(()=>{

const shuffled=[...icons,...icons]
.sort(()=>0.5-Math.random())
.map((icon,i)=>({id:i,icon}));

setCards(shuffled);

},[]);

const handleFlip=(card)=>{

if(flipped.length===2) return;

setFlipped([...flipped,card]);

};

useEffect(()=>{

if(flipped.length===2){

if(flipped[0].icon===flipped[1].icon){
setMatched([...matched,flipped[0].icon]);
}

setTimeout(()=>setFlipped([]),700);

}

},[flipped]);

return(

<div className="game-card">

<h2>Memory Match</h2>

<div className="memory-grid">

{cards.map(card=>{

const isFlipped =
flipped.includes(card) || matched.includes(card.icon);

return(

<div
key={card.id}
className="memory-cell"
onClick={()=>handleFlip(card)}
>

{isFlipped ? card.icon : "❓"}

</div>

);

})}

</div>

</div>

);

}


/* ================= REACTION GAME ================= */

function ReactionGame(){

const [status,setStatus]=useState("waiting");
const [start,setStart]=useState(0);
const [time,setTime]=useState(null);

const startGame=()=>{

setStatus("ready");

setTimeout(()=>{

setStatus("go");
setStart(Date.now());

},Math.random()*3000+2000);

};

const handleClick=()=>{

if(status==="go"){

const reaction=Date.now()-start;

setTime(reaction);
setStatus("result");

}

};

return(

<div className="game-card">

<h2>Reaction Test</h2>

<div
className={`reaction-box ${status}`}
onClick={handleClick}
>

{status==="waiting" && <button onClick={startGame}>Start</button>}
{status==="ready" && "Wait for Green..."}
{status==="go" && "CLICK!"}
{status==="result" && `Reaction: ${time} ms`}

</div>

</div>

);

}


/* ================= WORD GAME ================= */

const words=["react","coding","study","logic","brain"];

function shuffle(word){

return word.split("")
.sort(()=>0.5-Math.random())
.join("");

}

function WordGame(){

const [word]=useState(words[Math.floor(Math.random()*words.length)]);
const [scrambled]=useState(shuffle(word));
const [input,setInput]=useState("");
const [result,setResult]=useState("");

const checkWord=()=>{

if(input===word){
setResult("Correct 🎉");
}else{
setResult("Try Again");
}

};

return(

<div className="game-card">

<h2>Word Scramble</h2>

<h3>{scrambled}</h3>

<input
value={input}
onChange={(e)=>setInput(e.target.value)}
placeholder="Your guess"
/>

<button onClick={checkWord}>
Submit
</button>

<p>{result}</p>

</div>

);

}


/* ================= MAIN GAMES PAGE ================= */

function Games({ setCurrentPage }){

/* ⏱ 10 MIN STUDY REMINDER */

useEffect(()=>{

const timer = setTimeout(()=>{

alert("⏰ You've been playing for 10 minutes.\nTime to get back to studying! 📚");

},600000); // 10 minutes

return ()=>clearTimeout(timer);

},[]);

return(

<div className="games-page">

{/* BACK BUTTON */}

<button
className="back-home-btn"
onClick={()=>setCurrentPage("home")}
>
← Back to Home
</button>

<h1>Brain Break Games 🎮</h1>

<div className="games-grid">

<MemoryGame/>
<ReactionGame/>
<WordGame/>

</div>

</div>

);

}

export default Games;