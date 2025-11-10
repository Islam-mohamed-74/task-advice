import "../styles/DiceButton.css";

export default function DiceButton({ onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="dice-button"
      aria-label="Get new advice"
    >
      <img src="/public/images/icon-dice.svg" alt="" />
    </button>
  );
}
