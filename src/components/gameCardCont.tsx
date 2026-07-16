import { Box } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

const MotionBox = motion(Box);

/**
 * Card shell: rounded clipping container with a staggered fade-in-up reveal
 * and a hover lift handled here so every child card animates consistently.
 */
const GameCardCont = ({ children }: Props) => {
  return (
    <MotionBox
      h="100%"
      borderRadius="var(--radius-lg)"
      overflow="hidden"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
    >
      {children}
    </MotionBox>
  );
};

export default GameCardCont;
