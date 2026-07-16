import { Tooltip as ChakraTooltip, TooltipProps as ChakraTooltipProps } from "@chakra-ui/react";

/**
 * Thin Chakra-v2 tooltip wrapper with arcade styling baked in.
 * (Previously this file used the Chakra-v3 compound API and did not compile.)
 */
export type TooltipProps = ChakraTooltipProps;

export const Tooltip = ({ label, children, ...rest }: TooltipProps) => {
  return (
    <ChakraTooltip
      label={label}
      hasArrow
      bg="arcade.surface2"
      color="arcade.text"
      borderRadius="8px"
      px={3}
      py={1.5}
      fontSize="xs"
      border="1px solid"
      borderColor="arcade.border"
      {...rest}
    >
      {children}
    </ChakraTooltip>
  );
};

export default Tooltip;
