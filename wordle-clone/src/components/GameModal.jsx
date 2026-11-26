function GameModal({ status, solution, turns, onNewGame }) {
  const won = status === 'WON'

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>{won ? 'You got it!' : 'Game over'}</h2>

        <p>
          {won
            ? `Solved in ${turns} guesses.`
            : 'Better luck next time!'}
        </p>

        <p className="answer">
          The word was <strong>{solution}</strong>
        </p>

        <button className="primary-button" onClick={onNewGame}>
          Play again
        </button>
      </div>
    </div>
  )
}

export default GameModal
