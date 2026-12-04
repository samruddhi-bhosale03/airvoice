type RecognizedTextProps = {
  text: string
  onSpeak: () => void
  onClear: () => void
}

function RecognizedText({
  text,
  onSpeak,
  onClear,
}: RecognizedTextProps) {
  return (
    <div className="recognized-panel">

      <h2>📝 Recognised Text</h2>

      <div className="recognized-box">

        {text ? (
          <h3>{text}</h3>
        ) : (
          <p>Your recognised message will appear here.</p>
        )}

      </div>

      <div className="text-actions">

        <button
          className="primary-button"
          onClick={onSpeak}
        >
          🔊 Speak
        </button>

        <button
          className="secondary-button"
          onClick={onClear}
        >
          🧹 Clear
        </button>

      </div>

    </div>
  )
}

export default RecognizedText