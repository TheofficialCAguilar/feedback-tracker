import StatisticLine from './StatisticLine.jsx'

const Statistics = ({ latte, cappuccino, coldBrew, matcha }) => {
  const total = latte + cappuccino + coldBrew + matcha
  if (total === 0) {
    return <p className="empty">No data collected yet</p>
  }
  const percent = (count) => ((count / total) * 100).toFixed(1) + ' %'
   return (
    <table>
      <tbody>
        <StatisticLine text="Latte" value={latte} />
        <StatisticLine text="Cappuccino" value={cappuccino} />
        <StatisticLine text="Cold Brew" value={coldBrew} />
        <StatisticLine text="Matcha" value={matcha} />
        <StatisticLine text="Total votes" value={total} />
        <StatisticLine text="Latte share" value={percent(latte)} />
        <StatisticLine text="Cappuccino share" value={percent(cappuccino)} />
        <StatisticLine text="Cold Brew share" value={percent(coldBrew)} />
        <StatisticLine text="Matcha share" value={percent(matcha)} />
      </tbody>
    </table>
  )
}

export default Statistics
