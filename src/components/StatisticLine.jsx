// One row of the statistics table: a label and its value.
const StatisticLine = ({ text, value }) => {
  return (
    <tr>
      <td>{text}</td>
      <td className="value">{value}</td>
    </tr>
  )
}

export default StatisticLine
