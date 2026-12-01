import StatisticLine from './StatisticLine.jsx'

// Statistics only receives numbers as props and displays them.
// It does not keep any state.
const Statistics = ({ espresso, latte, coldBrew }) => {
  const total = espresso + latte + coldBrew

  // Conditional rendering: if nothing has been clicked yet,
  // show a message instead of a table full of zeros.
  if (total === 0) {
    return <p className="empty">No data collected yet</p>
  }

  // Turns a count into a percentage of all votes
  const percent = (count) => ((count / total) * 100).toFixed(1) + ' %'

  return (
    <table>
      <tbody>
        <StatisticLine text="Espresso" value={espresso} />
        <StatisticLine text="Latte" value={latte} />
        <StatisticLine text="Cold Brew" value={coldBrew} />
        <StatisticLine text="Total votes" value={total} />
        <StatisticLine text="Espresso share" value={percent(espresso)} />
        <StatisticLine text="Latte share" value={percent(latte)} />
        <StatisticLine text="Cold Brew share" value={percent(coldBrew)} />
      </tbody>
    </table>
  )
}

export default Statistics