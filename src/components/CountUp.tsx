import { animate, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const CountUp = ({ to }: { to: number }) => {
  const reduced = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const controls = animate(0, to, {
      duration: 1.4,
      delay: 0.3,
      ease: "easeOut",
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [to, reduced]);

  return <>{reduced ? to : value}</>;
};

export default CountUp;
