
'use client';

import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function GradientBall() {
    const ballRef = useRef<THREE.Mesh>(null);
    const [hovered, setHovered] = useState(false);

    useFrame((state, delta) => {
        if (!ballRef.current) return;

        const ball = ballRef.current;

        ball.rotation.y += delta * (hovered ? 0.9 : 0.2);

        ball.rotation.x = THREE.MathUtils.damp(
            ball.rotation.x,
            hovered ? state.pointer.y * 0.35 : 0,
            3,
            delta
        );

        ball.rotation.z = THREE.MathUtils.damp(
            ball.rotation.z,
            hovered ? -state.pointer.x * 0.35 : 0,
            3,
            delta
        );

        const scale = hovered ? 1.12 : 1;

        ball.scale.setScalar(
            THREE.MathUtils.damp(ball.scale.x, scale, 3, delta)
        );
    });

    return (
        <Float speed={1.5} rotationIntensity={0.15} floatIntensity={0.25}>
            <mesh
                ref={ballRef}
                onPointerOver={() => setHovered(true)}
                onPointerOut={() => setHovered(false)}
            >
                <sphereGeometry args={[1.2, 128, 128]} />

                <shaderMaterial
                    uniforms={{
                        uTime: { value: 0 },
                    }}
                    vertexShader={`
                        varying vec3 vNormal;
                        varying vec3 vPosition;

                        void main() {
                            vNormal = normalize(normalMatrix * normal);
                            vPosition = position;

                            gl_Position = projectionMatrix *
                                modelViewMatrix *
                                vec4(position, 1.0);
                        }
                    `}
                    fragmentShader={`
                        varying vec3 vNormal;
                        varying vec3 vPosition;

                        void main() {
                            vec3 teal = vec3(0.18, 0.73, 0.57);
                            vec3 blue = vec3(0.27, 0.31, 0.64);
                            vec3 light = vec3(0.48, 0.91, 0.78);

                            float gradient = smoothstep(
                                -1.0,
                                1.0,
                                vPosition.y * 0.8 + vPosition.x * 0.4
                            );

                            vec3 color = mix(teal, blue, gradient);

                            float highlight = pow(
                                max(dot(normalize(vNormal), normalize(vec3(-0.5, 0.7, 1.0))), 0.0),
                                2.0
                            );

                            color = mix(color, light, highlight * 0.45);

                            float fresnel = pow(
                                1.0 - max(dot(normalize(vNormal), vec3(0.0, 0.0, 1.0)), 0.0),
                                3.0
                            );

                            color += vec3(0.08, 0.18, 0.25) * fresnel;

                            gl_FragColor = vec4(color, 1.0);
                        }
                    `}
                />
            </mesh>
        </Float>
    );
}

export default function ContactThreeD() {
    return (
        <div className="contact-3d">
            <Canvas
                camera={{ position: [0, 0, 4.5], fov: 45 }}
                dpr={[1, 1.5]}
                gl={{ alpha: true, antialias: true }}
            >
                <ambientLight intensity={0.8} />

                <directionalLight
                    position={[3, 4, 5]}
                    intensity={2}
                />

                <GradientBall />
            </Canvas>
        </div>
    );
}
