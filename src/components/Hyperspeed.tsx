"use client";

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HyperspeedProps {
  effectOptions?: {
    distortion?: string;
    length?: number;
    roadWidth?: number;
    islandWidth?: number;
    lanesPerRoad?: number;
    fov?: number;
    speedUp?: number;
    carLightsFade?: number;
    totalSideLightSticks?: number;
    lightPairsPerRoadWay?: number;
    shoulderLinesWidthPercentage?: number;
    brokenLinesWidthPercentage?: number;
    brokenLinesLengthPercentage?: number;
    lightStickWidth?: [number, number];
    lightStickHeight?: [number, number];
    movingAwaySpeed?: [number, number];
    movingCloserSpeed?: [number, number];
    carLightsLength?: [number, number];
    carLightsRadius?: [number, number];
    carWidthPercentage?: [number, number];
    carShiftX?: [number, number];
    carFloorSeparation?: [number, number];
    colors?: {
      roadColor?: number;
      islandColor?: number;
      background?: number;
      shoulderLines?: number;
      brokenLines?: number;
      leftCars?: number[];
      rightCars?: number[];
      sticks?: number;
    };
  };
  scrollProgress?: number;
}

export default function Hyperspeed({ effectOptions = {}, scrollProgress = 0 }: HyperspeedProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const options = {
      length: 400,
      roadWidth: 10,
      islandWidth: 2,
      lanesPerRoad: 4,
      fov: 90,
      speedUp: 2,
      carLightsFade: 0.4,
      totalSideLightSticks: 20,
      lightPairsPerRoadWay: 40,
      shoulderLinesWidthPercentage: 0.05,
      brokenLinesWidthPercentage: 0.1,
      brokenLinesLengthPercentage: 0.5,
      lightStickWidth: [0.12, 0.5] as [number, number],
      lightStickHeight: [1.3, 1.7] as [number, number],
      movingAwaySpeed: [60, 80] as [number, number],
      movingCloserSpeed: [-120, -160] as [number, number],
      carLightsLength: [12, 80] as [number, number],
      carLightsRadius: [0.05, 0.14] as [number, number],
      carWidthPercentage: [0.3, 0.5] as [number, number],
      carShiftX: [-0.8, 0.8] as [number, number],
      carFloorSeparation: [0, 5] as [number, number],
      colors: {
        roadColor: 0x080808,
        islandColor: 0x0a0a0a,
        background: 0x000000,
        shoulderLines: 0xFFFFFF,
        brokenLines: 0xFFFFFF,
        leftCars: [0xD856BF, 0x6750A2, 0xC247AC],
        rightCars: [0x03B3C3, 0x0E5EA5, 0x324555],
        sticks: 0x03B3C3,
      },
      ...effectOptions
    };

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(options.colors.background, options.length * 0.2, options.length);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      options.fov,
      containerRef.current.offsetWidth / containerRef.current.offsetHeight,
      0.1,
      1000
    );
    camera.position.z = -5;
    camera.position.y = 8;
    camera.rotation.x = -Math.PI / 8;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(containerRef.current.offsetWidth, containerRef.current.offsetHeight);
    renderer.setClearColor(options.colors.background, 1);
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Create road
    const roadGeometry = new THREE.PlaneGeometry(options.roadWidth, options.length);
    const roadMaterial = new THREE.MeshBasicMaterial({ color: options.colors.roadColor });
    const road = new THREE.Mesh(roadGeometry, roadMaterial);
    road.rotation.x = -Math.PI / 2;
    road.position.z = options.length / 2;
    scene.add(road);

    // Create island
    const islandGeometry = new THREE.PlaneGeometry(options.islandWidth, options.length);
    const islandMaterial = new THREE.MeshBasicMaterial({ color: options.colors.islandColor });
    const island = new THREE.Mesh(islandGeometry, islandMaterial);
    island.rotation.x = -Math.PI / 2;
    island.position.z = options.length / 2;
    island.position.y = 0.01;
    scene.add(island);

    // Create light sticks
    const stickGroup = new THREE.Group();
    for (let i = 0; i < options.totalSideLightSticks; i++) {
      const z = (i / options.totalSideLightSticks) * options.length;
      const stickGeometry = new THREE.BoxGeometry(
        options.lightStickWidth[0],
        options.lightStickHeight[0],
        0.1
      );
      const stickMaterial = new THREE.MeshBasicMaterial({ color: options.colors.sticks });

      const leftStick = new THREE.Mesh(stickGeometry, stickMaterial);
      leftStick.position.set(-options.roadWidth / 2 - 1, options.lightStickHeight[0] / 2, z);
      stickGroup.add(leftStick);

      const rightStick = new THREE.Mesh(stickGeometry, stickMaterial);
      rightStick.position.set(options.roadWidth / 2 + 1, options.lightStickHeight[0] / 2, z);
      stickGroup.add(rightStick);
    }
    scene.add(stickGroup);

    // Create car lights
    const carLightsGroup = new THREE.Group();
    for (let i = 0; i < options.lightPairsPerRoadWay; i++) {
      const z = Math.random() * options.length;
      const radius = options.carLightsRadius[0] + Math.random() * (options.carLightsRadius[1] - options.carLightsRadius[0]);
      const length = options.carLightsLength[0] + Math.random() * (options.carLightsLength[1] - options.carLightsLength[0]);

      const geometry = new THREE.CylinderGeometry(radius, radius, length, 8);

      const leftColor = options.colors.leftCars[Math.floor(Math.random() * options.colors.leftCars.length)];
      const leftMaterial = new THREE.MeshBasicMaterial({ color: leftColor });
      const leftLight = new THREE.Mesh(geometry, leftMaterial);
      leftLight.rotation.x = Math.PI / 2;
      leftLight.position.set(-options.roadWidth / 4, 0.2, z);
      carLightsGroup.add(leftLight);

      const rightColor = options.colors.rightCars[Math.floor(Math.random() * options.colors.rightCars.length)];
      const rightMaterial = new THREE.MeshBasicMaterial({ color: rightColor });
      const rightLight = new THREE.Mesh(geometry, rightMaterial);
      rightLight.rotation.x = Math.PI / 2;
      rightLight.position.set(options.roadWidth / 4, 0.2, z);
      carLightsGroup.add(rightLight);
    }
    scene.add(carLightsGroup);

    let time = 0;
    const animate = () => {
      requestAnimationFrame(animate);
      time += 0.016;

      // Move car lights
      carLightsGroup.children.forEach((light, index) => {
        const speed = index % 2 === 0 ? options.movingAwaySpeed[0] : options.movingCloserSpeed[0];
        light.position.z += speed * 0.016;

        if (light.position.z > options.length) {
          light.position.z = 0;
        } else if (light.position.z < 0) {
          light.position.z = options.length;
        }
      });

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!containerRef.current) return;
      camera.aspect = containerRef.current.offsetWidth / containerRef.current.offsetHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(containerRef.current.offsetWidth, containerRef.current.offsetHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, [effectOptions]);

  // Update camera position based on scroll
  useEffect(() => {
    if (cameraRef.current) {
      const targetZ = -5 + scrollProgress * 100;
      cameraRef.current.position.z = targetZ;
    }
  }, [scrollProgress]);

  return <div ref={containerRef} className="w-full h-full" />;
}
