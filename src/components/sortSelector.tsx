import { Button, Menu, MenuButton, MenuItem, MenuList } from "@chakra-ui/react";
import { BsChevronDown, BsCheck2 } from "react-icons/bs";

interface Props {
  onSelectSortOrder: (sortOrder: string) => void;
  sortOrder: string;
}

const sortOrders = [
  { value: "", label: "Relevance" },
  { value: "-added", label: "Date added" },
  { value: "name", label: "Name" },
  { value: "-released", label: "Release date" },
  { value: "-metacritic", label: "Popularity" },
  { value: "-rating", label: "Average rating" },
];

const SortSelector = ({ onSelectSortOrder, sortOrder }: Props) => {
  const currentSortOrder = sortOrders.find((order) => order.value === sortOrder);

  return (
    <Menu>
      <MenuButton
        as={Button}
        variant="arcade"
        rightIcon={<BsChevronDown />}
        fontSize="sm"
      >
        Sort: {currentSortOrder?.label || "Relevance"}
      </MenuButton>
      <MenuList>
        {sortOrders.map((order) => {
          const active = order.value === (sortOrder || "");
          return (
            <MenuItem
              onClick={() => onSelectSortOrder(order.value)}
              key={order.value}
              icon={active ? <BsCheck2 /> : undefined}
              color={active ? "brand.300" : undefined}
              fontWeight={active ? 600 : 400}
            >
              {order.label}
            </MenuItem>
          );
        })}
      </MenuList>
    </Menu>
  );
};

export default SortSelector;
