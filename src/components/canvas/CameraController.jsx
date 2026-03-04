/** CameraController — spring Z, drag rotation, parallax, idle auto-spin, fly-to. */
import { useRef, useEffect, useCallback } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { CAMERA } from '../../config/camera';
import useSpringPhysics from '../../hooks/useSpringPhysics';
import useStore from '../../store/useStore';

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

/**
 * @param {{ groupRef: React.MutableRefObject<THREE.Group> }} props
 */
export default function CameraController({ groupRef }) {
  const { camera } = useThree();

  /* ── Spring for Z distance ── */
  const { ref: springZ, step: stepZ } = useSpringPhysics(CAMERA.INIT_Z, CAMERA.REST_Z);

  /* ── Mutable refs for mouse / rotation state ── */
  const mouse = useRef({
    x: 0, y: 0, ndcX: 0, ndcY: 0,
    drag: false, dsx: 0, dsy: 0,
    idle: 0,
  });
  const rot   = useRef({ targetX: -0.28, targetY: 0, smoothX: -0.28, smoothY: 0, autoSpin: 0 });

  /* ── Zustand subscriptions (no re-render) ── */
  const flyTargetRef = useRef(null);
  useEffect(() => {
    const unsub = useStore.subscribe(
      (state) => {
        flyTargetRef.current = state.flyTarget;
        if (state.flyTarget) {
          springZ.current.target = state.flyTarget.z;
        } else {
          springZ.current.target = CAMERA.REST_Z;
        }
      },
    );
    return unsub;
  }, [springZ]);

  /* ── Window event listeners ── */
  const onMouseDown = useCallback((e) => {
    const m    = mouse.current;
    m.drag     = true;
    m.dsx      = e.clientX;
    m.dsy      = e.clientY;
    m.idle     = 0;
  }, []);

  const onMouseMove = useCallback((e) => {
    const m    = mouse.current;
    m.x        = e.clientX;
    m.y        = e.clientY;
    m.ndcX     =  (e.clientX / window.innerWidth)  * 2 - 1;
    m.ndcY     = -(e.clientY / window.innerHeight) * 2 + 1;
    m.idle     = 0;

    if (m.drag) {
      const r      = rot.current;
      r.targetY   += (e.clientX - m.dsx) * CAMERA.DRAG_K;
      r.targetX   += (e.clientY - m.dsy) * CAMERA.DRAG_K;
      r.targetX    = clamp(r.targetX, -CAMERA.CLAMP_X, CAMERA.CLAMP_X);
      m.dsx        = e.clientX;
      m.dsy        = e.clientY;
    }
  }, []);

  const onMouseUp = useCallback(() => { mouse.current.drag = false; }, []);

  const onWheel = useCallback((e) => {
    springZ.current.target = clamp(
      springZ.current.target + e.deltaY * CAMERA.SCROLL_K,
      CAMERA.MIN_Z,
      CAMERA.MAX_Z,
    );
    mouse.current.idle = 0;
  }, [springZ]);

  useEffect(() => {
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup',   onMouseUp);
    window.addEventListener('wheel',     onWheel, { passive: true });
    return () => {
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup',   onMouseUp);
      window.removeEventListener('wheel',     onWheel);
    };
  }, [onMouseDown, onMouseMove, onMouseUp, onWheel]);

  /* ── Per-frame update ── */
  useFrame((_, delta) => {
    const m = mouse.current;
    const r = rot.current;
    const g = groupRef.current;

    /* Spring Z */
    stepZ();
    camera.position.z = springZ.current.current;

    /* Idle timer */
    m.idle += delta;

    /* Auto-spin */
    const panelOpen = useStore.getState().panelOpen;
    if (m.idle > CAMERA.IDLE_SEC && !m.drag && !panelOpen) {
      r.autoSpin += CAMERA.SPIN_SPD;
      r.targetY   = r.autoSpin;
    }

    /* Scene-group rotation (lerp toward target) */
    if (g) {
      r.smoothX += (r.targetX - r.smoothX) * CAMERA.ROT_LERP;
      r.smoothY += (r.targetY - r.smoothY) * CAMERA.ROT_LERP;
      g.rotation.x = r.smoothX;
      g.rotation.y = r.smoothY;
    }

    /* Camera parallax */
    if (!m.drag) {
      camera.rotation.x += ( m.ndcY * CAMERA.PARALLAX - camera.rotation.x) * CAMERA.CAM_LERP;
      camera.rotation.y += (-m.ndcX * CAMERA.PARALLAX - camera.rotation.y) * CAMERA.CAM_LERP;
    }
  });

  return null;   // Pure logic component — no JSX output
}
