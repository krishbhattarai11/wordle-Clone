
import { useEffect, useState } from 'react'

import GameBoard from './components/GameBoard'
import Keyboard from './components/Keyboard'
import GameModal from './components/GameModal'
import UseWordle from './hooks/UseWordle'

function App() {
  const [solution, setSolution] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function getSolution() {
    setLoading(true)
    setError('')

    try {
      const response = await fetch('http://localhost:3001/solutions')

      if (!response.ok) {
        throw new Error('Could not connect to JSON Server.')
      }

      const words = await response.json()

      if (words.length === 0) {
        throw new Error('No words found in db.json.')
      }

      const randomIndex = Math.floor(Math.random() * words.length)
      const randomWord = words[randomIndex].word

      if (!randomWord || randomWord.length !== 5) {
        throw new Error('The solution must contain five letters.')
      }

      setSolution(randomWord.toUpperCase())

    } catch (err) {
      setError(err.message)

    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getSolution()
  }, [])

  if (loading) {
    return (
      <main className="page">
        <p className="notice">Loading a word...</p>
      </main>
    )
  }

  if (error) {
    return (
      <main className="page">
        <h1 className="logo">WORDLE</h1>

        <div className="error-panel">
          <h2>Could not load the word</h2>
          <p>{error}</p>
          <p>Start JSON Server using:</p>
          <code>npm run server</code>

          <button className="primary-button" onClick={getSolution}>
            Try Again
          </button>
        </div>
      </main>
    )
  }

  return (
    <WordleGame
      key={solution}
      solution={solution}
      onNewGame={getSolution}
    />
  )
}

function WordleGame({ solution, onNewGame }) {
  const {
    turn,
    currentGuess,
    guesses,
    gameStatus,
    message,
    handleKeyUp,
    formatGuess,
    resetGame
  } = UseWordle(solution)

  function startNewGame() {
    resetGame()
    onNewGame()
  }

  return (
    <main className="page">
      <header className="topbar">
        <button
          className="icon-button"
          onClick={() => window.alert(
            'Guess the hidden five-letter word in six tries. Green = correct position, yellow = in the word, gray = not in the word.'
          )}
        >
          ?
        </button>

        <h1 className="logo">WORDLE</h1>

        <button className="icon-button" onClick={startNewGame}>
          ↻
        </button>
      </header>

      <section className="game-area">
        <GameBoard
          guesses={guesses}
          currentGuess={currentGuess}
          turn={turn}
          formatGuess={formatGuess}
        />

        <p className="message">{message}</p>

        <Keyboard
          usedKeys={guesses.reduce((all, guess) => {
            return { ...all, ...guess.keyStatuses }
          }, {})}
          onKey={handleKeyUp}
        />
      </section>

      {gameStatus !== 'IN_PROGRESS' && (
        <GameModal
          status={gameStatus}
          solution={solution}
          turns={turn}
          onNewGame={startNewGame}
        />
      )}
    </main>
  )
}

export default App