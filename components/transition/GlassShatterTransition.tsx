
'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface GlassShatterTransitionProps {
    active: boolean;
    onComplete: () => void;
}

interface GlassShard {
    mesh: THREE.Mesh;
    material: THREE.MeshPhysicalMaterial;
    velocity: THREE.Vector3;
    rotationVelocity: THREE.Vector3;
    delay: number;
}

export default function GlassShatterTransition({
    active,
    onComplete,
}: GlassShatterTransitionProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const onCompleteRef = useRef(onComplete);

    useEffect(() => {
        onCompleteRef.current = onComplete;
    }, [onComplete]);

    useEffect(() => {
        if (!active || !containerRef.current) return;

        const container = containerRef.current;

        const renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true,
        });

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setClearColor(0x000000, 0);

        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(
            45,
            window.innerWidth / window.innerHeight,
            0.1,
            100
        );

        camera.position.z = 12;

        scene.add(new THREE.AmbientLight(0xffffff, 2));

        const directionalLight = new THREE.DirectionalLight(0xffffff, 3);
        directionalLight.position.set(-3, 5, 10);
        scene.add(directionalLight);

        const width = window.innerWidth;
        const height = window.innerHeight;

        const viewHeight =
            2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;

        const viewWidth = viewHeight * camera.aspect;

        const toWorld = (x: number, y: number) => {
            return new THREE.Vector3(
                (x / width - 0.5) * viewWidth,
                (0.5 - y / height) * viewHeight,
                0
            );
        };

        const columns = 13;
        const rows = 9;

        const points: THREE.Vector3[][] = [];

        for (let row = 0; row <= rows; row++) {
            const pointRow: THREE.Vector3[] = [];

            for (let column = 0; column <= columns; column++) {
                let x = (column / columns) * width;
                let y = (row / rows) * height;

                if (column !== 0 && column !== columns) {
                    x += (Math.random() - 0.5) * 22;
                }

                if (row !== 0 && row !== rows) {
                    y += (Math.random() - 0.5) * 22;
                }

                pointRow.push(toWorld(x, y));
            }

            points.push(pointRow);
        }

        const shards: GlassShard[] = [];

        const createShard = (
            pointA: THREE.Vector3,
            pointB: THREE.Vector3,
            pointC: THREE.Vector3
        ) => {
            const center = new THREE.Vector3()
                .add(pointA)
                .add(pointB)
                .add(pointC)
                .multiplyScalar(1 / 3);

            const geometry = new THREE.BufferGeometry();

            geometry.setAttribute(
                'position',
                new THREE.Float32BufferAttribute(
                    [
                        pointA.x - center.x,
                        pointA.y - center.y,
                        pointA.z - center.z,

                        pointB.x - center.x,
                        pointB.y - center.y,
                        pointB.z - center.z,

                        pointC.x - center.x,
                        pointC.y - center.y,
                        pointC.z - center.z,
                    ],
                    3
                )
            );

            geometry.computeVertexNormals();

            const material = new THREE.MeshPhysicalMaterial({
                color: 0xeaf6ff,
                transparent: true,
                opacity: 0.48,
                roughness: 0.08,
                metalness: 0.15,
                transmission: 0.5,
                thickness: 0.6,
                side: THREE.DoubleSide,
                depthWrite: false,
            });

            const mesh = new THREE.Mesh(geometry, material);
            mesh.position.copy(center);

            scene.add(mesh);

            const direction = center.clone();

            if (direction.length() < 0.2) {
                direction.set(
                    Math.random() - 0.5,
                    Math.random() - 0.5,
                    0
                );
            }

            direction.normalize();

            const velocity = new THREE.Vector3(
                direction.x * (3 + Math.random() * 4),
                direction.y * (3 + Math.random() * 4),
                2 + Math.random() * 5
            );

            shards.push({
                mesh,
                material,
                velocity,
                rotationVelocity: new THREE.Vector3(
                    (Math.random() - 0.5) * 9,
                    (Math.random() - 0.5) * 9,
                    (Math.random() - 0.5) * 9
                ),
                delay: Math.random() * 0.18,
            });
        };

        for (let row = 0; row < rows; row++) {
            for (let column = 0; column < columns; column++) {
                const topLeft = points[row][column];
                const topRight = points[row][column + 1];
                const bottomLeft = points[row + 1][column];
                const bottomRight = points[row + 1][column + 1];

                if (Math.random() > 0.5) {
                    createShard(topLeft, topRight, bottomRight);
                    createShard(topLeft, bottomRight, bottomLeft);
                } else {
                    createShard(topLeft, topRight, bottomLeft);
                    createShard(topRight, bottomRight, bottomLeft);
                }
            }
        }

        const startTime = performance.now();
        let previousTime = startTime;
        let animationFrame = 0;
        let completed = false;

        const animate = (now: number) => {
            const elapsed = (now - startTime) / 1000;
            const delta = Math.min((now - previousTime) / 1000, 0.04);

            previousTime = now;

            shards.forEach((shard) => {
                const localTime = elapsed - shard.delay;

                if (localTime <= 0) return;

                shard.mesh.position.addScaledVector(
                    shard.velocity,
                    delta
                );

                shard.mesh.rotation.x +=
                    shard.rotationVelocity.x * delta;

                shard.mesh.rotation.y +=
                    shard.rotationVelocity.y * delta;

                shard.mesh.rotation.z +=
                    shard.rotationVelocity.z * delta;

                const fadeProgress = Math.min(
                    Math.max((localTime - 0.65) / 1.0, 0),
                    1
                );

                shard.material.opacity = 0.48 * (1 - fadeProgress);
            });

            renderer.render(scene, camera);

            if (elapsed >= 1.8) {
                if (!completed) {
                    completed = true;
                    onCompleteRef.current();
                }

                return;
            }

            animationFrame = requestAnimationFrame(animate);
        };

        animationFrame = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(animationFrame);

            shards.forEach(({ mesh, material }) => {
                mesh.geometry.dispose();
                material.dispose();
            });

            renderer.dispose();

            if (renderer.domElement.parentNode === container) {
                container.removeChild(renderer.domElement);
            }
        };
    }, [active]);

    if (!active) return null;

    return (
        <div
            ref={containerRef}
            className="glass-shatter-transition"
            aria-hidden="true"
        />
    );
}
