import { useState } from 'react'
import StartScreen from './game/StartScreen'
import GameScreen from './game/GameScreen'
import EndScreen from './game/EndScreen'

export type GameState = 'start' | 'playing' | 'end'

function App() {
    const [gameState, setGameState] = useState<GameState>('start')

    return (
        <div style={{ width: '100%', height: '100%' }}>
            {gameState === 'start' && <StartScreen onStart={() => setGameState('playing')} />}
            {gameState === 'playing' && <GameScreen onEnd={() => setGameState('end')} />}
            {gameState === 'end' && <EndScreen onRestart={() => setGameState('start')} />}
        </div>
    )
}

export default App
