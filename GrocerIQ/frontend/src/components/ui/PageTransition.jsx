import { motion } from "framer-motion";

const pageTransition = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], when: "beforeChildren" } },
  exit: { opacity: 0, transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } },
};

export default function PageTransition({ children, className = "" }) {
  return (
    <motion.div {...pageTransition} className={`w-full ${className}`}>
      {children}
    </motion.div>
  );
}
