import { useState } from 'react'
import Button from './components/Button.jsx'
import Statistics from './components/Statistics.jsx'
import './App.css'

const App = () => {
  const [latte, setLatte] = useState(0)
  const [cappuccino, setCappuccino] = useState(0)
  const [coldBrew, setColdBrew] = useState(0)
  const [matcha, setMatcha] = useState(0)
  const voteLatte = () => setLatte(latte + 1)
  const voteCappuccino = () => setCappuccino(cappuccino + 1)
  const voteColdBrew = () => setColdBrew(coldBrew + 1)
  const voteMatcha = () => setMatcha(matcha + 1)

  return (
    <main className="app">
      <h1>Which drink will the cafe make you today?</h1>

      <h2>Pick your drink</h2>
      <div className="buttons">
        <Button handleClick={voteLatte} text="Latte" />
        <Button handleClick={voteCappuccino} text="Cappuccino" />
        <Button handleClick={voteColdBrew} text="Cold Brew" />
        <Button handleClick={voteMatcha} text="Matcha" />
      </div>

      <h2>Statistics</h2>
      <Statistics
        latte={latte}
        cappuccino={cappuccino}
        coldBrew={coldBrew}
        matcha={matcha}
      />
    </main>
  )
}

export default App
