"use client";

import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface GlobalCameraControllerProps {
  scrollY: number;
}

export default function GlobalCameraController({ scrollY }: GlobalCameraControllerProps) {
  const { camera } = useThree();
  
  useFrame(() => {
    // Smooth interpolation factor
    const lerpFactor = 0.1;
    
    let targetPosition = new THREE.Vector3(0, 0, 10);
    let targetRotation = new THREE.Euler(0, 0, 0);
    let targetLookAt = new THREE.Vector3(0, 0, 0);
    let useLookAt = true;
    
    // Act 1: Hero (0-1000px) - Zoom in from distance
    if (scrollY < 1000) {
      const t = Math.min(scrollY / 1000, 1);
      const easedT = easeInOutCubic(t);
      targetPosition.set(0, 0, 10 - easedT * 3);
      targetLookAt.set(0, 0, 0);
    }
    // Act 2: Philosophy (1000-2000px) - Dolly left to right
    else if (scrollY < 2000) {
      const t = Math.min((scrollY - 1000) / 1000, 1);
      const easedT = easeInOutCubic(t);
      targetPosition.set(-5 + easedT * 10, 0, 7);
      targetLookAt.set(0, 0, 0);
    }
    // Act 3: Portfolio (2000-3000px) - Orbital movement
    else if (scrollY < 3000) {
      const t = Math.min((scrollY - 2000) / 1000, 1);
      const easedT = easeInOutCubic(t);
      const angle = easedT * Math.PI;
      targetPosition.set(
        Math.sin(angle) * 8,
        2,
        Math.cos(angle) * 8
      );
      targetLookAt.set(0, 0, 0);
    }
    // Act 4: Team (3000-4000px) - Smooth orbit pan
    else if (scrollY < 4000) {
      const t = Math.min((scrollY - 3000) / 1000, 1);
      const easedT = easeInOutCubic(t);
      const angle = Math.PI + easedT * Math.PI * 0.5;
      targetPosition.set(
        Math.sin(angle) * 9,
        1,
        Math.cos(angle) * 9
      );
      targetLookAt.set(0, 0, 0);
    }
    // Act 5: Services (4000-5000px) - Rotational zoom in
    else if (scrollY < 5000) {
      const t = Math.min((scrollY - 4000) / 1000, 1);
      const easedT = easeInOutCubic(t);
      const angle = 1.5 * Math.PI + easedT * Math.PI;
      const distance = 10 - easedT * 3;
      targetPosition.set(
        Math.sin(angle) * distance,
        0,
        Math.cos(angle) * distance
      );
      targetLookAt.set(0, 0, 0);
    }
    // Act 6: Alumni (5000-6000px) - Downward tilt scroll
    else if (scrollY < 6000) {
      const t = Math.min((scrollY - 5000) / 1000, 1);
      const easedT = easeInOutCubic(t);
      targetPosition.set(0, 1 - easedT * 3, 8);
      targetRotation.set(-easedT * 0.5, 0, 0);
      useLookAt = false;
    }
    // Act 7: CTA (6000-7000px) - Zoom out finale
    else {
      const t = Math.min((scrollY - 6000) / 1000, 1);
      const easedT = easeInOutCubic(t);
      targetPosition.set(
        0,
        0 + easedT * 5,
        8 + easedT * 12
      );
      targetLookAt.set(0, 0, 0);
    }
    
    // Smooth camera movement
    camera.position.lerp(targetPosition, lerpFactor);
    
    if (useLookAt) {
      // Smooth look-at transition
      const direction = new THREE.Vector3();
      direction.subVectors(targetLookAt, camera.position).normalize();
      
      const targetQuaternion = new THREE.Quaternion();
      const lookAtMatrix = new THREE.Matrix4();
      lookAtMatrix.lookAt(camera.position, targetLookAt, new THREE.Vector3(0, 1, 0));
      targetQuaternion.setFromRotationMatrix(lookAtMatrix);
      
      camera.quaternion.slerp(targetQuaternion, lerpFactor);
    } else {
      // Smooth rotation transition
      const targetQuat = new THREE.Quaternion().setFromEuler(targetRotation);
      camera.quaternion.slerp(targetQuat, lerpFactor);
    }
  });
  
  return null;
}

// Easing function for smooth transitions
function easeInOutCubic(t: number): number {
  return t < 0.5
    ? 4 * t * t * t
    : 1 - Math.pow(-2 * t + 2, 3) / 2;
}