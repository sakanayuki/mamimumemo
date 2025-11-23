import { Canvas } from '@react-three/fiber'
import { TigerCharacter } from '../components/TigerCharacter'
import { Environment } from '../components/Environment'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'

interface SceneProps {
    tps: number
    elapsedTime: number
}

const Scene = ({ tps, elapsedTime }: SceneProps) => {
    return (
        <Canvas shadows>
            <PerspectiveCamera makeDefault position={[3, 3, 5]} fov={50} />
            <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2} />

            <ambientLight intensity={0.5} />
            <directionalLight
                position={[5, 10, 5]}
                intensity={1}
                castShadow
                shadow-mapSize={[1024, 1024]}
            />

            <TigerCharacter tps={tps} />
            <Environment tps={tps} elapsedTime={elapsedTime} />

            {/* Fog handled in Environment now */}
            {/* <color attach="background" args={['#87CEEB']} /> */}
        </Canvas>
    )
}

export default Scene
