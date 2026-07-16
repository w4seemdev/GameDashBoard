import { useState } from "react";
import {
  Input,
  InputGroup,
  InputLeftElement,
  InputRightElement,
  Kbd,
  Box,
} from "@chakra-ui/react";
import { BsSearch } from "react-icons/bs";

interface Props {
  onSearch: (searchText: string) => void;
  placeholder?: string;
  defaultValue?: string;
}

const SearchInput = ({
  onSearch,
  placeholder = "Search games…",
  defaultValue = "",
}: Props) => {
  const [value, setValue] = useState(defaultValue);
  const [focused, setFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(value.trim());
  };

  return (
    <form onSubmit={handleSubmit}>
      <InputGroup>
        <InputLeftElement pointerEvents="none" h="100%">
          <Box as={BsSearch} color={focused ? "brand.400" : "arcade.faint"} fontSize="14px" />
        </InputLeftElement>
        <Input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          variant="filled"
          placeholder={placeholder}
          aria-label="Search games"
          pl="2.6rem"
          fontSize="sm"
          h="44px"
          _placeholder={{ color: "arcade.faint" }}
        />
        <InputRightElement w="3rem" h="100%" display={{ base: "none", md: "flex" }}>
          <Kbd
            bg="arcade.surface2"
            borderColor="arcade.border"
            color="arcade.faint"
            fontSize="10px"
          >
            ⏎
          </Kbd>
        </InputRightElement>
      </InputGroup>
    </form>
  );
};

export default SearchInput;
