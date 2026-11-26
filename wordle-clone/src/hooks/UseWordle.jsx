
import { useEffect, useState } from 'react'

const MAX_TURNS = 6
const WORD_LENGTH = 5

function evaluateGuess(guess, solution) {
  const result = Array(5).fill('absent')
  const remainingLetters = solution.split('')

  guess.split('').forEach((letter, index) => {
    if (letter === solution[index]) {
      result[index] = 'correct'
      remainingLetters[index] = null
    }
  })

  guess.split('').forEach((letter, index) => {
    if (result[index] === 'correct') return

    const foundIndex = remainingLetters.indexOf(letter)

    if (foundIndex !== -1) {
      result[index] = 'present'
      remainingLetters[foundIndex] = null
    }
  })

  return result
}

function UseWordle(solution) {
  const [turn, setTurn] = useState(0)
  const [currentGuess, setCurrentGuess] = useState('')
  const [guesses, setGuesses] = useState([])
  const [history, setHistory] = useState([])
  const [isCorrect, setIsCorrect] = useState(false)
  const [gameStatus, setGameStatus] = useState('IN_PROGRESS')
  const [message, setMessage] = useState('')

  function formatGuess(guess) {
    if (!solution || guess.length !== WORD_LENGTH) return []

    return evaluateGuess(guess, solution)
  }

  function addNewGuess() {
    if (gameStatus !== 'IN_PROGRESS' || currentGuess.length !== 5) return

    const guess = currentGuess.toUpperCase()
    const statuses = formatGuess(guess)

    const keyStatuses = {}
    const priority = {
      absent: 1,
      present: 2,
      correct: 3
    }

    guess.split('').forEach((letter, index) => {
      const status = statuses[index]

      if (!keyStatuses[letter] || priority[status] > priority[keyStatuses[letter]]) {
        keyStatuses[letter] = status
      }
    })

    const newTurn = turn + 1

    setGuesses([...guesses, {
      word: guess,
      statuses: statuses,
      keyStatuses: keyStatuses
    }])

    setHistory([...history, guess])
    setTurn(newTurn)
    setCurrentGuess('')

    if (guess === solution) {
      setIsCorrect(true)
      setGameStatus('WON')
      setMessage('Excellent! You found the word.')
    } else if (newTurn === MAX_TURNS) {
      setGameStatus('LOST')
      setMessage(`The word was ${solution}.`)
    } else {
      setMessage('')
    }
  }

  function handleKeyUp(keyOrEvent) {
    const key = typeof keyOrEvent === 'string'
      ? keyOrEvent
      : keyOrEvent?.key

    if (!key || gameStatus !== 'IN_PROGRESS') return

    if (key === 'Enter') {
      if (currentGuess.length !== 5) {
        setMessage('Your guess must contain 5 letters.')
        return
      }

      addNewGuess()
      return
    }

    if (key === 'Backspace' || key === 'Delete') {
      setCurrentGuess(currentGuess.slice(0, -1))
      setMessage('')
      return
    }

    if (/^[a-zA-Z]$/.test(key) && currentGuess.length < 5) {
      setCurrentGuess(currentGuess + key.toUpperCase())
      setMessage('')
    }
  }

  useEffect(() => {
    function handlePhysicalKeyboard(event) {
      const key = event.key

      if (
        key === 'Enter' ||
        key === 'Backspace' ||
        key === 'Delete' ||
        /^[a-zA-Z]$/.test(key)
      ) {
        event.preventDefault()
        handleKeyUp(event)
      }
    }

    window.addEventListener('keydown', handlePhysicalKeyboard)

    return () => {
      window.removeEventListener('keydown', handlePhysicalKeyboard)
    }
  })

  function resetGame() {
    setTurn(0)
    setCurrentGuess('')
    setGuesses([])
    setHistory([])
    setIsCorrect(false)
    setGameStatus('IN_PROGRESS')
    setMessage('')
  }

  return {
    turn,
    currentGuess,
    guesses,
    history,
    isCorrect,
    gameStatus,
    message,
    formatGuess,
    addNewGuess,
    handleKeyUp,
    resetGame
  }
}

export default UseWordle
