type QuickCommunicationProps = {
  onSelect: (message: string) => void
}

function QuickCommunication({
  onSelect,
}: QuickCommunicationProps) {
  return (
    <div className="quick-communication">

      <h2>⚡ Quick Communication</h2>

      <p>Select a phrase to communicate instantly.</p>

      <div className="quick-buttons">

        <button onClick={() => onSelect("I need water")}>
          💧 I need water
        </button>

        <button onClick={() => onSelect("I am hungry")}>
          🍽️ I am hungry
        </button>

        <button onClick={() => onSelect("I need medicine")}>
          💊 I need medicine
        </button>

        <button onClick={() => onSelect("Please help")}>
          🆘 Please help
        </button>

        <button onClick={() => onSelect("Call my family")}>
          👨‍👩‍👧 Call my family
        </button>

        <button onClick={() => onSelect("Thank you")}>
          ❤️ Thank you
        </button>

      </div>

    </div>
  )
}

export default QuickCommunication