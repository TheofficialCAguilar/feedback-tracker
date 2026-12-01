import { useState } from 'react'
import Button from './components/Button.jsx'
import Statistics from './components/Statistics.jsx'
import './App.css'

const App = () => {
  // State lives here, in the parent component: one counter per category.
  const [espresso, setEspresso] = useState(0)
  const [latte, setLatte] = useState(0)
  const [coldBrew, setColdBrew] = useState(0)

  // Event handlers are written here and passed down to the buttons as props.
  const voteEspresso = () => setEspresso(espresso + 1)
  const voteLatte = () => setLatte(latte + 1)
  const voteColdBrew = () => setColdBrew(coldBrew + 1)

  return (
    <main className="app">
      <h1>Which drink should the cafe push this week?</h1>
      <p className="subtitle">Pick your favorite. The tally updates as votes come in.</p>

      <h2>Cast your vote</h2>
      <div className="buttons">
        <Button handleClick={voteEspresso} text="Espresso" />
        <Button handleClick={voteLatte} text="Latte" />
        <Button handleClick={voteColdBrew} text="Cold Brew" />
      </div>

      <h2>Statistics</h2>
      <Statistics espresso={espresso} latte={latte} coldBrew={coldBrew} />
    </main>
  )
}

export default App
