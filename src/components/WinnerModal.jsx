
// es un modal que muestra el ganador del juego
// o si hubo un empate
import { Square } from './Square.jsx'

// Componente del modal del ganador
// recibe el ganador y la función para reiniciar el juego
export function WinnerModal ({ winner, resetGame }) {
  if (winner === null) return null

  //el texto a mostrar depende si hay ganador o empate
  const winnerText = winner === false ? 'Empate' : 'Ganó:'

  return (
    // sección del modal del ganador
    <section className='winner'>
      <div className='text'>
        <h2>{winnerText}</h2>

        // header con el símbolo del ganador
        <header className='win'>
          {winner && <Square>{winner}</Square>}
        </header>

       
       // footer con el botón para reiniciar el juego
        <footer>
          <button onClick={resetGame}>Empezar de nuevo</button>
        </footer>
      </div>
    </section>
  )
}