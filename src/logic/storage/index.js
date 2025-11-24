
// logica para guardar partida en el localStorage
export const saveGameToStorage = ({ board, turn }) => {
  // guardar aqui partida
  window.localStorage.setItem('board', JSON.stringify(board))
  window.localStorage.setItem('turn', turn)
}

// logica para reiniciar partida en el localStorage
export const resetGameStorage = () => {
 
  // borrar partida
  window.localStorage.removeItem('board')

  // borrar turno
  window.localStorage.removeItem('turn')
}