import Row from './Row'

function GameBoard({ guesses, currentGuess, turn }) {
  return (
    <div className="board">
      {Array.from({ length: 6 }).map((_, index) => {
        if (index < turn) {
          return (
            <Row
              key={index}
              guess={guesses[index].word}
              statuses={guesses[index].statuses}
            />
          )
        }

        if (index === turn) {
          return <Row key={index} guess={currentGuess} current />
        }

        return <Row key={index} guess="" />
      })}
    </div>
  )
}

export default GameBoard
