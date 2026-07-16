import { Box, Text } from "@chakra-ui/react";

interface Props {
  score: number | null;
}

const tierFor = (score: number) => {
  if (score >= 80)
    return { fg: "#06150a", bg: "var(--score-high)", glow: "rgba(198,242,78,0.45)" };
  if (score >= 60)
    return { fg: "#1a1400", bg: "var(--score-mid)", glow: "rgba(255,210,78,0.4)" };
  return { fg: "#1a0606", bg: "var(--score-low)", glow: "rgba(255,107,107,0.4)" };
};

/**
 * Metacritic badge. Renders a muted "N/A" chip when RAWG returns a null score
 * so the card never shows a blank pill.
 */
const CriticScore = ({ score }: Props) => {
  if (score === null || score === undefined) {
    return (
      <Box
        as="span"
        fontFamily="var(--font-display)"
        fontSize="13px"
        fontWeight={700}
        px={2}
        py="2px"
        borderRadius="7px"
        border="1px solid var(--border-strong)"
        color="var(--text-faint)"
        lineHeight="1.4"
      >
        N/A
      </Box>
    );
  }

  const tier = tierFor(score);
  return (
    <Box
      as="span"
      display="inline-flex"
      alignItems="center"
      fontFamily="var(--font-display)"
      fontSize="13px"
      fontWeight={700}
      px={2}
      py="2px"
      borderRadius="7px"
      bg={tier.bg}
      color={tier.fg}
      lineHeight="1.4"
      boxShadow={`0 0 14px ${tier.glow}`}
    >
      {score}
    </Box>
  );
};

export default CriticScore;
