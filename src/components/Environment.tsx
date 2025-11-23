import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group } from 'three'

interface EnvironmentProps {
  tps: number
  elapsedTime: number
}

export const Environment = ({ tps, elapsedTime }: EnvironmentProps) => {
  const groupRef = useRef<Group>(null)

  // Generate random objects for different scenes
  const objects = useMemo(() => {
    return new Array(30).fill(0).map(() => ({
      x: (Math.random() - 0.5) * 30,
      z: -Math.random() * 60, // Initial spread
      scale: 0.5 + Math.random() * 1.0,
      type: Math.floor(Math.random() * 3)
    }))
  }, [])

  useFrame((_, delta) => {
    if (!groupRef.current) return

    // Scroll speed based on TPS
    let scrollSpeed = 0
    if (tps <= 0) scrollSpeed = 0
    else if (tps <= 2) scrollSpeed = 2
    else if (tps <= 4) scrollSpeed = 5
    else scrollSpeed = 8

    // Move objects from front to back (negative Z direction relative to camera looking at -Z?)
    // Camera is at [3,3,5] looking at [0,0,0].
    // To make background move "front to back" (character moving forward), objects should move towards +Z (towards camera) if character is static?
    // Wait, if character moves forward (into -Z), objects should move +Z.
    // User said: "Background moves back to front, change to front to back".
    // Previous logic: child.position.z += delta * scrollSpeed (Moving towards +Z, towards camera).
    // This simulates character moving forward into -Z.
    // User says "Background moves back to front (current), change to front to back".
    // This implies objects should move from Camera (+Z) to Horizon (-Z).
    // This would simulate character moving BACKWARDS.
    // BUT user also said "Character feels like walking backwards, make it feel like moving forward".
    // If objects move +Z (towards camera), and character is facing away from camera, it looks like character is moving forward.
    // Maybe the user felt the previous logic was wrong? Or maybe I should just invert the sign.
    // Let's try `child.position.z -= delta * scrollSpeed`.

    groupRef.current.children.forEach((child) => {
      if (child.name === 'scenery') {
        child.position.z -= delta * scrollSpeed // Move towards -Z (away from camera)

        // Reset if too far
        if (child.position.z < -60) {
          child.position.z = 10
          child.position.x = (Math.random() - 0.5) * 30
        }
      }
    })
  })

  // Determine current scene based on elapsed time
  // 0-23s: Grassland
  // 23-49s: Classroom (Desk/Chair, Flooring)
  // 49-70s: Beach (Parasol/Stall, Sand)
  // 70-90s: City (Train/House, Asphalt)
  // 90s+: Space (Saturn/Moon, Galaxy)

  let sceneType = 'grassland'
  if (elapsedTime >= 23 && elapsedTime < 49) sceneType = 'classroom'
  else if (elapsedTime >= 49 && elapsedTime < 70) sceneType = 'beach'
  else if (elapsedTime >= 70 && elapsedTime < 90) sceneType = 'city'
  else if (elapsedTime >= 90) sceneType = 'space'

  // Scene Colors & Props
  let groundColor = "#90EE90" // Green
  let skyColor = "#87CEEB" // Sky Blue
  let objectColor1 = "#8B4513" // Brown
  let objectColor2 = "#228B22" // Green

  if (sceneType === 'classroom') {
    groundColor = "#DEB887" // Flooring
    skyColor = "#F0F8FF" // White
    objectColor1 = "#8B4513" // Desk
    objectColor2 = "#F4A460" // Chair
  } else if (sceneType === 'beach') {
    groundColor = "#F4A460" // Sand
    skyColor = "#87CEEB" // Blue Sky
    objectColor1 = "#FF0000" // Red (Parasol)
    objectColor2 = "#FFFFFF" // White (Parasol)
  } else if (sceneType === 'city') {
    groundColor = "#808080" // Asphalt
    skyColor = "#708090" // Gray Sky
    objectColor1 = "#778899" // Train/House
    objectColor2 = "#FFFF00" // Windows
  } else if (sceneType === 'space') {
    groundColor = "#000000" // Galaxy
    skyColor = "#000000" // Space
    objectColor1 = "#DAA520" // Saturn Gold
    objectColor2 = "#D3D3D3" // Moon Gray
  }

  return (
    <group ref={groupRef}>
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color={groundColor} />
      </mesh>

      {/* Background Color */}
      <color attach="background" args={[skyColor]} />
      <fog attach="fog" args={[skyColor, 5, 40]} />

      {/* Scenery Objects */}
      {objects.map((obj, i) => (
        <group key={i} name="scenery" position={[obj.x, 0, obj.z]}>
          {/* Custom shapes based on scene */}
          {sceneType === 'grassland' && (
            <mesh position={[0, 0.5 * obj.scale, 0]} scale={[obj.scale, obj.scale, obj.scale]} castShadow>
              <cylinderGeometry args={[0.2, 0.2, 1]} />
              <meshStandardMaterial color={objectColor1} />
            </mesh>
          )}
          {sceneType === 'grassland' && (
            <mesh position={[0, 1.5 * obj.scale, 0]} scale={[obj.scale, obj.scale, obj.scale]} castShadow>
              <coneGeometry args={[1, 2, 8]} />
              <meshStandardMaterial color={objectColor2} />
            </mesh>
          )}

          {sceneType === 'classroom' && (
            <mesh position={[0, 0.5 * obj.scale, 0]} scale={[obj.scale, obj.scale, obj.scale]} castShadow>
              <boxGeometry args={[1, 0.8, 0.6]} />
              <meshStandardMaterial color={objectColor1} />
            </mesh>
          )}

          {sceneType === 'beach' && (
            <group scale={[obj.scale, obj.scale, obj.scale]}>
              <mesh position={[0, 1, 0]} castShadow>
                <cylinderGeometry args={[0.05, 0.05, 2]} />
                <meshStandardMaterial color="white" />
              </mesh>
              <mesh position={[0, 2, 0]} castShadow>
                <coneGeometry args={[1, 0.5, 8]} />
                <meshStandardMaterial color={i % 2 === 0 ? "red" : "white"} />
              </mesh>
            </group>
          )}

          {sceneType === 'city' && (
            <mesh position={[0, obj.scale, 0]} scale={[obj.scale, obj.scale * 2, obj.scale]} castShadow>
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial color={objectColor1} />
            </mesh>
          )}

          {sceneType === 'space' && (
            <mesh position={[0, obj.scale, 0]} scale={[obj.scale, obj.scale, obj.scale]} castShadow>
              <sphereGeometry args={[0.8, 16, 16]} />
              <meshStandardMaterial color={i % 2 === 0 ? objectColor1 : objectColor2} emissive={i % 2 === 0 ? objectColor1 : objectColor2} />
            </mesh>
          )}
        </group>
      ))}
    </group>
  )
}
