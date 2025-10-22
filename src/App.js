import { useState } from 'react';
import './App.css'
import { ScoreCard } from './components/scorecard/ScoreCard';
import { ScoreCardOperations } from './components/scoreCardOperations/ScoreCardOperations';

function App() {
  let [score, scoreFun] = useState(10);
  console.log(score, scoreFun);

  function increCounter(value){
    console.log("I am incrementing");
    // score += 1;
    scoreFun((x) => x += value);
  }

  return (
    <div>
      <ScoreCard score = {score}/>
      <ScoreCardOperations incrementScore = {increCounter} />
    </div>
  );
}

export default App;
