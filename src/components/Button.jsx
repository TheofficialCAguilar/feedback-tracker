// Button has NO state of its own.
// The parent (App) gives it a click handler and a label as props.
const Button = ({ handleClick, text }) => {
  return <button onClick={handleClick}>{text}</button>
}

export default Button
