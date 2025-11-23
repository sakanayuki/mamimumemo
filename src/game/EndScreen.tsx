import React from 'react'

interface EndScreenProps {
    onRestart: () => void
}

const EndScreen: React.FC<EndScreenProps> = ({ onRestart }) => {
    return (
        <div style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#FFD700', // Gold
            backgroundImage: 'linear-gradient(to bottom, #FFD700 0%, #FFF8E1 100%)'
        }}>
            <h1 style={{
                fontSize: '2rem',
                color: '#fff',
                textShadow: '2px 2px 0 #000',
                marginBottom: '2rem',
                padding: '0 1rem'
            }}>
                遊んでくれてありがとう！
            </h1>
            <div style={{ marginTop: 'auto', marginBottom: '20%' }}>
                <button className="btn-3d" onClick={onRestart}>
                    もういちど
                </button>
            </div>
        </div>
    )
}

export default EndScreen
