const rows = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM']

function Keyboard({ usedKeys, onKey }) {
  return (
    <div className="keyboard">
      {rows.map((row, index) => (
        <div className="key-row" key={row}>

          {index === 2 && (
            <button className="key wide-key" onClick={() => onKey('Enter')}>
              ENTER
            </button>
          )}

          {row.split('').map((letter) => (
            <button
              className={`key ${usedKeys[letter] || ''}`}
              key={letter}
              onClick={() => onKey(letter)}
            >
              {letter}
            </button>
          ))}

          {index === 2 && (
            <button
              className="key wide-key"
              onClick={() => onKey('Backspace')}
            >
              ⌫
            </button>
          )}

        </div>
      ))}
    </div>
  )
}

export default Keyboard
