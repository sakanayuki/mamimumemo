import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, Mesh } from 'three'

interface TigerCharacterProps {
    tps: number
}

export const TigerCharacter = ({ tps }: TigerCharacterProps) => {
    const group = useRef<Group>(null)

    // Body parts refs for animation
    const headRef = useRef<Group>(null)
    const bodyRef = useRef<Mesh>(null)
    const armLRef = useRef<Group>(null)
    const armRRef = useRef<Group>(null)
    const legLRef = useRef<Group>(null)
    const legRRef = useRef<Group>(null)
    const tailRef = useRef<Group>(null)

    useFrame((state) => {
        if (!group.current) return

        const time = state.clock.getElapsedTime()

        // Determine state based on TPS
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
            amplitude = 1.0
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

        // Bipedal Animation
        if (armLRef.current && armRRef.current && legLRef.current && legRRef.current) {
            const limbSpeed = speed

            // Arms and Legs move in opposition
            // Left Arm & Right Leg forward together
            armLRef.current.rotation.x = Math.sin(time * limbSpeed) * amplitude
            legRRef.current.rotation.x = Math.sin(time * limbSpeed) * amplitude

            // Right Arm & Left Leg forward together (opposite phase)
            armRRef.current.rotation.x = Math.sin(time * limbSpeed + Math.PI) * amplitude
            legLRef.current.rotation.x = Math.sin(time * limbSpeed + Math.PI) * amplitude
        }

        // Tail Wag
        if (tailRef.current) {
            tailRef.current.rotation.z = Math.sin(time * 5) * 0.3
        }

        // Head Bob
        if (headRef.current) {
            headRef.current.rotation.x = Math.sin(time * 2) * 0.05
        }
    })

    const tigerColor = "#FFA500" // Orange
    const stripeColor = "#000000" // Black
    const bellyColor = "#FFF8DC" // Cornsilk

    return (
        <group ref={group} dispose={null}>
            {/* Torso - Cute proportions (Short, chubby) */}
            <group position={[0, 1.2, 0]}>
                <mesh ref={bodyRef} castShadow>
                    <boxGeometry args={[0.6, 0.9, 0.4]} />
                    <meshStandardMaterial color={tigerColor} />
                </mesh>
                {/* Stripes on Torso */}
                <mesh position={[0, 0, 0.21]} scale={[0.7, 0.1, 0.1]}>
                    <boxGeometry args={[0.6, 1, 0.1]} />
                    <meshStandardMaterial color={stripeColor} />
                </mesh>
                <mesh position={[0, 0.2, 0.21]} scale={[0.8, 0.1, 0.1]}>
                    <boxGeometry args={[0.6, 1, 0.1]} />
                    <meshStandardMaterial color={stripeColor} />
                </mesh>
                <mesh position={[0, -0.2, 0.21]} scale={[0.8, 0.1, 0.1]}>
                    <boxGeometry args={[0.6, 1, 0.1]} />
                    <meshStandardMaterial color={stripeColor} />
                </mesh>
                {/* Belly */}
                <mesh position={[0, 0, 0.205]} scale={[0.5, 0.8, 0.1]}>
                    <boxGeometry args={[0.6, 0.9, 0.1]} />
                    <meshStandardMaterial color={bellyColor} />
                </mesh>
            </group>

            {/* Head Group - Large cute head */}
            <group ref={headRef} position={[0, 1.8, 0]}>
                {/* Head */}
                <mesh castShadow>
                    <boxGeometry args={[0.5, 0.5, 0.5]} />
                    <meshStandardMaterial color={tigerColor} />
                </mesh>
                {/* Ears */}
                <mesh position={[-0.2, 0.3, 0]}>
                    <boxGeometry args={[0.15, 0.15, 0.1]} />
                    <meshStandardMaterial color={tigerColor} />
                </mesh>
                <mesh position={[0.2, 0.3, 0]}>
                    <boxGeometry args={[0.15, 0.15, 0.1]} />
                    <meshStandardMaterial color={tigerColor} />
                </mesh>
                {/* Snout */}
                <mesh position={[0, -0.1, 0.3]}>
                    <boxGeometry args={[0.25, 0.2, 0.15]} />
                    <meshStandardMaterial color={bellyColor} />
                </mesh>
                {/* Nose */}
                <mesh position={[0, -0.05, 0.38]}>
                    <boxGeometry args={[0.1, 0.08, 0.05]} />
                    <meshStandardMaterial color="#333" />
                </mesh>
            </group>

            {/* Arms - Short */}
            <group ref={armLRef} position={[-0.4, 1.5, 0]}>
                <mesh position={[0, -0.25, 0]} castShadow>
                    <boxGeometry args={[0.15, 0.5, 0.15]} />
                    <meshStandardMaterial color={tigerColor} />
                </mesh>
            </group>

            <group ref={armRRef} position={[0.4, 1.5, 0]}>
                <mesh position={[0, -0.25, 0]} castShadow>
                    <boxGeometry args={[0.15, 0.5, 0.15]} />
                    <meshStandardMaterial color={tigerColor} />
                </mesh>
            </group>

            {/* Legs - Short */}
            <group ref={legLRef} position={[-0.2, 0.75, 0]}>
                <mesh position={[0, -0.35, 0]} castShadow>
                    <boxGeometry args={[0.2, 0.7, 0.2]} />
                    <meshStandardMaterial color={tigerColor} />
                </mesh>
            </group>

            <group ref={legRRef} position={[0.2, 0.75, 0]}>
                <mesh position={[0, -0.35, 0]} castShadow>
                    <boxGeometry args={[0.2, 0.7, 0.2]} />
                    <meshStandardMaterial color={tigerColor} />
                </mesh>
            </group>

            {/* Tail */}
            <group ref={tailRef} position={[0, 0.9, -0.2]}>
                <mesh position={[0, -0.3, -0.3]} rotation={[-0.5, 0, 0]}>
                    <boxGeometry args={[0.1, 0.6, 0.1]} />
                    <meshStandardMaterial color={tigerColor} />
                </mesh>
            </group>
        </group>
    )
}
