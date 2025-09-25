// NeonCursor.jsx
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const NeonCursor = () => {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;

    // Hide the default cursor
    document.body.style.cursor = 'none';

    // Set the initial position of the cursor and follower
    gsap.set(cursor, { xPercent: -50, yPercent: -50 });
    gsap.set(follower, { xPercent: -50, yPercent: -50 });

    const moveHandler = (e) => {
      // Animate the cursor to follow the mouse position directly
      gsap.to(cursor, {
        duration: 0.1,
        x: e.clientX,
        y: e.clientY,
        ease: 'power2.out'
      });

      // Animate the follower with a delay and a spring effect for "acceleration"
      gsap.to(follower, {
        duration: 0.8,
        x: e.clientX,
        y: e.clientY,
        ease: 'power2.out'
      });
    };

    window.addEventListener('mousemove', moveHandler);

    return () => {
      window.removeEventListener('mousemove', moveHandler);
      // Restore the default cursor on unmount
      document.body.style.cursor = 'default';
    };
  }, []);

  return (
    <>
      <div className="custom-cursor" ref={cursorRef} />
      <div className="cursor-follower" ref={followerRef} />
    </>
  );
};

export default NeonCursor;