import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, Mesh } from 'three'

interface DogCharacterProps {
    tps: number
}

export const DogCharacter = ({ tps }: DogCharacterProps) => {
    const group = useRef<Group>(null)

    // Body parts refs for animation
    const headRef = useRef<Mesh>(null)
    const bodyRef = useRef<Mesh>(null)
    const legFLRef = useRef<Group>(null) // Front Left
    const legFRRef = useRef<Group>(null) // Front Right
    const legBLRef = useRef<Group>(null) // Back Left
    const legBRRef = useRef<Group>(null) // Back Right
    const tailRef = useRef<Group>(null)

    useFrame((state) => {
        if (!group.current) return

        const time = state.clock.getElapsedTime()

        // Determine state based on TPS
        // 0: Idle
        // 1-2: Walk
        // 3-4: Run
        // 5+: Jump

        let speed = 0
        let amplitude = 0
        let jumpHeight = 0

        if (tps <= 0) {
            // Idle
            speed = 2
            amplitude = 0.1
            jumpHeight = 0
        } else if (tps <= 2) {
            // Walk
            speed = 8
            amplitude = 0.5
            jumpHeight = 0
        } else if (tps <= 4) {
            // Run
            speed = 15
            amplitude = 0.8
            jumpHeight = 0
        } else {
            // Jump
            speed = 20
            amplitude = 0.5
            jumpHeight = 1.5
        }

        // Vertical bounce (Jump or Bobbing)
        const yOffset = Math.abs(Math.sin(time * speed)) * (tps >= 5 ? jumpHeight : 0.1)
        group.current.position.y = yOffset

        // Leg Animation
        // Walk/Run cycle: sin wave
        if (legFLRef.current && legFRRef.current && legBLRef.current && legBRRef.current) {
            const legSpeed = speed

            // Front Left & Back Right move together
            legFLRef.current.rotation.x = Math.sin(time * legSpeed) * amplitude
            legBRRef.current.rotation.x = Math.sin(time * legSpeed) * amplitude

            // Front Right & Back Left move together (opposite phase)
            legFRRef.current.rotation.x = Math.sin(time * legSpeed + Math.PI) * amplitude
            legBLRef.current.rotation.x = Math.sin(time * legSpeed + Math.PI) * amplitude
        }

        // Tail Wag
        if (tailRef.current) {
            tailRef.current.rotation.y = Math.sin(time * 10) * 0.5
        }

        // Head Bob
        if (headRef.current) {
            headRef.current.rotation.z = Math.sin(time * 2) * 0.1
        }
    })

    const dogColor = "#D2B48C" // Tan
    const noseColor = "#333"

    return (
        <group ref={group} dispose={null}>
            {/* Body */}
            <mesh ref={bodyRef} position={[0, 0.7, 0]} castShadow>
                <boxGeometry args={[0.8, 0.6, 1.2]} />
                <meshStandardMaterial color={dogColor} />
            </mesh>

            {/* Head Group */}
            <group position={[0, 1.2, 0.6]}>
                {/* Head */}
                <mesh ref={headRef} castShadow>
                    <boxGeometry args={[0.6, 0.6, 0.6]} />
                    <meshStandardMaterial color={dogColor} />
                </mesh>
                {/* Nose */}
                <mesh position={[0, 0, 0.35]}>
                    <boxGeometry args={[0.2, 0.2, 0.2]} />
                    <meshStandardMaterial color={noseColor} />
                </mesh>
                {/* Ears */}
                <mesh position={[-0.25, 0.35, 0]}>
                    <boxGeometry args={[0.15, 0.3, 0.15]} />
                    <meshStandardMaterial color={dogColor} />
                </mesh>
                <mesh position={[0.25, 0.35, 0]}>
                    <boxGeometry args={[0.15, 0.3, 0.15]} />
                    <meshStandardMaterial color={dogColor} />
                </mesh>
            </group>

            {/* Legs - Pivot at top */}
            <group ref={legFLRef} position={[-0.3, 0.4, 0.5]}>
                <mesh position={[0, -0.3, 0]} castShadow>
                    <boxGeometry args={[0.2, 0.6, 0.2]} />
                    <meshStandardMaterial color={dogColor} />
                </mesh>
            </group>

            <group ref={legFRRef} position={[0.3, 0.4, 0.5]}>
                <mesh position={[0, -0.3, 0]} castShadow>
                    <boxGeometry args={[0.2, 0.6, 0.2]} />
                    <meshStandardMaterial color={dogColor} />
                </mesh>
            </group>

            <group ref={legBLRef} position={[-0.3, 0.4, -0.5]}>
                <mesh position={[0, -0.3, 0]} castShadow>
                    <boxGeometry args={[0.2, 0.6, 0.2]} />
                    <meshStandardMaterial color={dogColor} />
                </mesh>
            </group>

            <group ref={legBRRef} position={[0.3, 0.4, -0.5]}>
                <mesh position={[0, -0.3, 0]} castShadow>
                    <boxGeometry args={[0.2, 0.6, 0.2]} />
                    <meshStandardMaterial color={dogColor} />
                </mesh>
            </group>

            {/* Tail */}
            <group ref={tailRef} position={[0, 0.8, -0.6]}>
                <mesh position={[0, 0.2, -0.2]} rotation={[0.5, 0, 0]}>
                    <boxGeometry args={[0.1, 0.1, 0.5]} />
                    <meshStandardMaterial color={dogColor} />
                </mesh>
            </group>
        </group>
    )
}
