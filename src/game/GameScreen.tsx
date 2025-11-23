import React, { useState, useEffect, useRef } from 'react'
import TapController from './TapController'
import Scene from './Scene'

interface GameScreenProps {
    onEnd: () => void
}

const GameScreen: React.FC<GameScreenProps> = ({ onEnd }) => {
    const [timeLeft, setTimeLeft] = useState(130) // 2 minutes 10 seconds
    const [tps, setTps] = useState(0)
    const audioRef = useRef<HTMLAudioElement>(null)

    useEffect(() => {
        // Start BGM
        if (audioRef.current) {
            audioRef.current.volume = 0.5
            audioRef.current.play().catch(e => console.log("Audio play failed:", e))
        }

        return () => {
            if (audioRef.current) {
                audioRef.current.pause()
                audioRef.current.currentTime = 0
            }
        }
    }, [])

    useEffect(() => {
        if (timeLeft <= 0) {
            onEnd()
            return
        }

        const timer = setInterval(() => {
            setTimeLeft(prev => prev - 1)
        }, 1000)

        return () => clearInterval(timer)
    }, [timeLeft, onEnd])

    const elapsedTime = 130 - timeLeft

    return (
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <audio ref={audioRef} src="./bgm.mp3" loop />

            {/* Top Half: 3D Scene */}
            <div style={{ flex: 1, position: 'relative' }}>
                <Scene tps={tps} elapsedTime={elapsedTime} />

                {/* Timer Overlay */}
                <div style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    background: 'rgba(255, 255, 255, 0.8)',
                    padding: '5px 10px',
                    borderRadius: '10px',
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    color: '#333'
                }}>
                    {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                </div>

                {/* Quit Button */}
                <button
                    onClick={onEnd}
                    style={{
                        position: 'absolute',
                        top: '10px',
                        left: '10px',
                        background: '#ff4d4d',
                        color: 'white',
                        border: 'none',
                        padding: '5px 15px',
                        borderRadius: '5px',
                        fontSize: '1rem',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
                    }}
                >
                    やめる
                </button>
            </div>

            {/* Bottom Half: Tap Controller */}
            <div style={{ flex: 1 }}>
                <TapController onTapUpdate={setTps} />
            </div>
        </div>
    )
}

export default GameScreen
