import { useState } from 'react' // importar useState de React
import confetti from 'canvas-confetti' // importar librería de confeti

// importar componentes y funciones necesarias
import { Square } from './components/Square.jsx' // componente del cuadrado
import { TURNS } from './constants.js' // constantes de turnos
import { checkWinnerFrom, checkEndGame } from './logic/board.js' // funciones de lógica del juego
import { WinnerModal } from './components/WinnerModal.jsx' // componente del modal del ganador
import { saveGameToStorage, resetGameStorage } from './logic/storage/index.js' // funciones de almacenamiento

// Componente principal de la aplicación
function App () {

  // estado que representa el tablero del juego, con array de 9 posiciones
  const [board, setBoard] = useState(() => {
    const boardFromStorage = window.localStorage.getItem('board')
    if (boardFromStorage) return JSON.parse(boardFromStorage) // si hay partida guardada, cargarla
    return Array(9).fill(null) // si no, iniciar tablero vacío
  })

  // estado que representa el turno actual
  //también se inicializa desde el localStorage si hay partida guardada
  const [turn, setTurn] = useState(() => {
    const turnFromStorage = window.localStorage.getItem('turn') 
    return turnFromStorage ?? TURNS.X
  })

  // estado para saber si hay un ganador
  const [winner, setWinner] = useState(null)

  // función para reiniciar el juego
  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setTurn(TURNS.X)
    setWinner(null)

    resetGameStorage() // reiniciar almacenamiento
  }

  // función para actualizar el tablero cuando se hace click en un cuadrado
  const updateBoard = (index) => {
    
    // no actualizar si ya hay algo en la posición o si ya hay un ganador
    if (board[index] || winner) return
    // actualizar el tablero
    const newBoard = [...board]
    newBoard[index] = turn
    setBoard(newBoard)
    // cambiar el turno
    const newTurn = turn === TURNS.X ? TURNS.O : TURNS.X
    setTurn(newTurn)
    // guardar aqui partida
    saveGameToStorage({
      board: newBoard,
      turn: newTurn
    })
    // revisar si hay ganador
    const newWinner = checkWinnerFrom(newBoard)
    if (newWinner) {
      confetti()
      setWinner(newWinner)
    } else if (checkEndGame(newBoard)) {
      setWinner(false) // empate
    }
  }


  // render del componente principal
  return (
    <main className='board'>
      <h1 translate="no">Licey vs Aguilas</h1>
      <button onClick={resetGame}>Reset del juego</button>
      <section className='game'>
        {
          board.map((square, index) => {
            return (
              <Square
                key={index}
                index={index}
                updateBoard={updateBoard}
              >
                {square}
              </Square>
            )
          })
        }
      </section>

      <section className='turn'>
        <Square isSelected={turn === TURNS.X}>
          {TURNS.X}
        </Square>
        <Square isSelected={turn === TURNS.O}>
          {TURNS.O}
        </Square>
      </section>

      <WinnerModal resetGame={resetGame} winner={winner} />
    </main>
  )
}

export default App













