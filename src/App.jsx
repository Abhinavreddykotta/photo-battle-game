
import React, { useState } from 'react';
import p1 from './assets/player1.jpeg';
import p2 from './assets/player2.jpeg';
import kiss from './assets/kiss.jpeg';

const wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

export default function App(){
const [board,setBoard]=useState(Array(9).fill(null));
const [turn,setTurn]=useState('X');

const winner=()=>{
 for(const [a,b,c] of wins){
  if(board[a]&&board[a]===board[b]&&board[a]===board[c]) return board[a];
 }
 return null;
}
const w=winner();

function click(i){
 if(board[i]||w) return;
 const n=[...board];
 n[i]=turn;
 setBoard(n);
 setTurn(turn==='X'?'O':'X');
}
function reset(){setBoard(Array(9).fill(null));setTurn('X');}

return <div className="app">
<h1>Photo Battle Tic Tac Toe</h1>
<div className="board">
{board.map((c,i)=><div key={i} className="cell" onClick={()=>click(i)}>
{c==='X'&&<img src={p1}/>}
{c==='O'&&<img src={p2}/>}
</div>)}
</div>
<button onClick={reset}>Reset</button>
{w && <div className="popup">
<div className="modal">
<h2>{w==='X'?'Player 1':'Player 2'} Wins! 🏆</h2>
<img src={kiss} className="reward"/>
<p>💋 Kiss Reward Unlocked 💋</p>
<button onClick={reset}>Play Again</button>
</div>
</div>}
</div>
}
