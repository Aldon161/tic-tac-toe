// Componente del cuadrado del tablero
export const Square = ({ children, isSelected, updateBoard, index }) => {
  const className = `square ${isSelected ? 'is-selected' : ''}`

  // manejar el click en el cuadrado
  const handleClick = () => {
    updateBoard(index) // llama a la función para actualizar el tablero
  }


  // render del cuadrado
  return (
    <div onClick={handleClick} className={className}>
      {children}
    </div>
  )
}