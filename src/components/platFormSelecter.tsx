import { Button, Menu, MenuButton, MenuItem, MenuList } from "@chakra-ui/react";
import { BsChevronDown } from "react-icons/bs";
import usePlatforms from "../hooks/usePlatforms";
import { Platform } from "../hooks/useData";

interface Props {
  onSelectPlatform: (platform: Platform | null) => void;
  slectedPlatform: Platform | null;
}

const PlatFormSelecter = ({ onSelectPlatform, slectedPlatform }: Props) => {
  const { dataa, error } = usePlatforms();
  if (error) return null;

  return (
    <Menu>
      <MenuButton
        as={Button}
        variant="arcade"
        rightIcon={<BsChevronDown />}
        fontSize="sm"
      >
        {slectedPlatform?.name || "Platform"}
      </MenuButton>
      <MenuList maxH="320px" overflowY="auto">
        <MenuItem onClick={() => onSelectPlatform(null)}>All platforms</MenuItem>
        {dataa.map((platForm) => (
          <MenuItem
            onClick={() => onSelectPlatform(platForm)}
            key={platForm.id}
          >
            {platForm.name}
          </MenuItem>
        ))}
      </MenuList>
    </Menu>
  );
};

export default PlatFormSelecter;
