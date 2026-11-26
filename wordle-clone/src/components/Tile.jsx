function Tile({ letter, status }) {
  return (
    <div className={`tile ${letter ? 'filled' : ''} ${status}`}>
      {letter}
    </div>
  )
}

export default Tile