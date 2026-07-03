import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

const springValues = { damping: 30, stiffness: 100, mass: 2 };

export default function TiltedCard({
  children,
  className = '',
  containerHeight = '100%',
  containerWidth = '100%',
  scaleOnHover = 1.02,
  rotateAmplitude = 10,
}) {
  const ref = useRef(null);
  const rotateX = useSpring(useMotionValue(0), springValues);
  const rotateY = useSpring(useMotionValue(0), springValues);
  const scale = useSpring(1, springValues);

  function handleMouse(e) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const ox = e.clientX - rect.left - rect.width / 2;
    const oy = e.clientY - rect.top - rect.height / 2;
    rotateX.set((oy / (rect.height / 2)) * -rotateAmplitude);
    rotateY.set((ox / (rect.width / 2)) * rotateAmplitude);
  }

  function handleMouseEnter() { scale.set(scaleOnHover); }
  function handleMouseLeave() { scale.set(1); rotateX.set(0); rotateY.set(0); }

  return (
    <figure
      ref={ref}
      className={`tilted-card-figure ${className}`.trim()}
      style={{ height: containerHeight, width: containerWidth, perspective: '800px' }}
      onMouseMove={handleMouse}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="tilted-card-inner"
        style={{ width: '100%', height: '100%', rotateX, rotateY, scale, transformStyle: 'preserve-3d' }}
      >
        {children}
      </motion.div>
    </figure>
  );
}
