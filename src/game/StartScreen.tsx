import React from 'react'

interface StartScreenProps {
    onStart: () => void
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
    return (
        <div style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#87CEEB', // Sky blue
            backgroundImage: 'linear-gradient(to bottom, #87CEEB 0%, #E0F7FA 100%)'
        }}>
            <h1 style={{
                fontSize: '3rem',
                color: '#fff',
                textShadow: '2px 2px 0 #000',
                marginBottom: '2rem'
            }}>
                TAP RUN!
            </h1>
            <div style={{ marginTop: 'auto', marginBottom: '20%' }}>
                <button className="btn-3d" onClick={onStart}>
                    スタート
                </button>
            </div>
        </div>
    )
}

export default StartScreen
