import Tile from './Tile'

function Row({ guess = '', statuses = [], current = false }) {
  const letters = guess.split('')

  return (
    <div className={`row ${current ? 'current-row' : ''}`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Tile
          key={index}
          letter={letters[index] || ''}
          status={statuses[index] || ''}
        />
      ))}
    </div>
  )
}

export default Row
