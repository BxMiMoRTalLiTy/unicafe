import { useState } from 'react'

const StatisticLine = ({text, value, text2 = ""}) =>{
  return(
    <tr>
      <td>{text}</td> 
      <td>{value}{text2}</td>
    </tr>
  )
}

const Statistics = ({good, neutral, bad}) =>{
  const all = good + neutral + bad;
  if(all === 0){
      return(
        <div>
          <h1><b>Statistics</b></h1>
          <p>No feedback given</p>
        </div>
      )
  }

  const average = (good*1 + neutral*0 + bad*(-1))/all;
  const positive = (good/all) * 100;

  return(
    <div>
      <h1><b>Statistics</b></h1>
      <table>
        <tbody>
          <StatisticLine text = "Good" value ={good}/>
          <StatisticLine text = "Neutral" value ={neutral}/>
          <StatisticLine text = "Bad" value ={bad}/>
          <StatisticLine text = "All" value ={all}/>
          <StatisticLine text = "Average" value ={average}/>
          <StatisticLine text = "Positive" value ={positive.toFixed(2)} text2 = "%"/>
        </tbody>
      </table>
    </div>
  )
}

const Feedback = ({handleGoodClick, handleNeutralClick, handleBadClick})=> {
  return(
    <div>
    <h1>Give Feedback</h1>
    <Button handleClick = {handleGoodClick} text = "Good"/>
    <Button handleClick = {handleNeutralClick} text = "Neutral"/>
    <Button handleClick = {handleBadClick} text = "Bad"/>
    </div>
  )
}

const Button = props => <button onClick = {props.handleClick}>{props.text}</button>

const App = () => {
  const[good, setGood] = useState(0);
  const[neutral, setNeutral] = useState(0);
  const[bad, setBad] = useState(0);

  const handleGoodClick = () =>{
    const good2 = good + 1;
    setGood(good2);
  }

  const handleNeutralClick = () =>{
    const neutral2 = neutral + 1;
    setNeutral(neutral2);
  }

  const handleBadClick = () =>{
    const bad2 = bad + 1;
    setBad(bad2);
  }

  return(
    <div>
      <Feedback 
        handleGoodClick = {handleGoodClick}
        handleBadClick = {handleBadClick}
        handleNeutralClick = {handleNeutralClick}
      />
      <Statistics good = {good} bad = {bad} neutral = {neutral} />
    </div>
  )

}

export default App
