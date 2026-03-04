/** 1-D spring physics hook for smooth value transitions. */
import { useRef, useCallback } from 'react';
import { SPRING } from '../config/camera';

/**
 * Returns a mutable ref `{ current, target, vel }` and a `step()`
 * function to advance the spring by one tick inside useFrame.
 */
export default function useSpringPhysics(initial, target) {
  const ref = useRef({
    current: initial,
    target:  target ?? initial,
    vel:     0,
  });

  const step = useCallback(() => {
    const s = ref.current;
    const f = (s.target - s.current) * SPRING.STIFFNESS;
    s.vel     = (s.vel + f) * SPRING.DAMPING;
    s.current += s.vel;
  }, []);

  return { ref, step };
}
