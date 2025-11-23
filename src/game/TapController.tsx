import React, { useState, useEffect, useRef } from 'react'

interface TapControllerProps {
    onTapUpdate: (tps: number) => void
}

const TapController: React.FC<TapControllerProps> = ({ onTapUpdate }) => {
    const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([])
    const tapTimesRef = useRef<number[]>([])
    const requestRef = useRef<number>()

    const handleStart = (e: React.TouchEvent | React.MouseEvent) => {
        // Prevent default behavior to stop zooming/scrolling
        // e.preventDefault() // Note: React synthetic events might not need this if CSS touch-action is none

        const now = Date.now()
        tapTimesRef.current.push(now)

        // Add visual ripple
        let clientX, clientY
        if ('touches' in e) {
            clientX = e.touches[0].clientX
            clientY = e.touches[0].clientY
        } else {
            clientX = (e as React.MouseEvent).clientX
            clientY = (e as React.MouseEvent).clientY
        }

        // Get relative coordinates within the drum pad
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
        const x = clientX - rect.left
        const y = clientY - rect.top

        const newRipple = { id: now, x, y }
        setRipples(prev => [...prev, newRipple])

        // Remove ripple after animation
        setTimeout(() => {
            setRipples(prev => prev.filter(r => r.id !== newRipple.id))
        }, 400)
    }

    const handleEnd = () => {
        // No specific action needed here for TPS calculation
    }

    // Calculate TPS loop
    useEffect(() => {
        const calculateTPS = () => {
            const now = Date.now()
            // Keep only taps from the last 1 second
            tapTimesRef.current = tapTimesRef.current.filter(t => now - t <= 1000)

            const tps = tapTimesRef.current.length
            onTapUpdate(tps)

            requestRef.current = requestAnimationFrame(calculateTPS)
        }

        requestRef.current = requestAnimationFrame(calculateTPS)

        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current)
        }
    }, [onTapUpdate])

    return (
        <div
            className="drum-pad"
            onTouchStart={handleStart}
            onTouchEnd={handleEnd}
            onMouseDown={handleStart}
            onMouseUp={handleEnd}
            onMouseLeave={handleEnd}
            style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
                touchAction: 'none', // Prevent scrolling/zooming
                userSelect: 'none', // Prevent text selection
                WebkitUserSelect: 'none'
            }}
        >
            {/* Visual Ripple Effects */}
            {ripples.map(ripple => (
                <div
                    key={ripple.id}
                    className="ripple"
                    style={{
                        left: ripple.x,
                        top: ripple.y,
                        animation: 'ripple-animation 0.6s linear'
                    }}
                />
            ))}
        </div>
    )
}

export default TapController
