import FilterListIcon from "@mui/icons-material/FilterList";
import {
  Box,
  FormControl,
  IconButton,
  InputLabel,
  Menu,
  MenuItem,
  Popover,
  Select,
  SelectChangeEvent,
  Stack,
  Typography,
} from "@mui/material";
import { ChangeEvent, Key, useState } from "react";

export interface FilterDef<T = string> {
  onChange: (value: T[]) => void;
  type: string;
  label: string;
  value: T[];
  options: { value: T; label: string }[];
}
export interface FilterMenuProps<T> {
  filters: FilterDef<T>[];
  onClose: () => void;
}

const FilterMenu = <T extends string | number>({
  filters,
  onClose,
}: FilterMenuProps<T>) => {
  const [anchorEl, setAnchorEl] = useState<Element | null>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
    onClose();
  };

  const handleFilterChange =
    (filter: FilterDef<T>) => (event: SelectChangeEvent<T[]>) => {
      console.log(event.target.value);
      if (Array.isArray(event.target.value))
        filter.onChange(event.target.value as T[]);
      else {
        console.error(`Failed to process filter value ${event.target.value}`);
      }
    };

  return (
    <>
      <IconButton
        aria-label="filter"
        aria-controls={open ? "filter-menu" : undefined}
        aria-haspopup="true"
        onClick={handleClick}
      >
        <FilterListIcon />
      </IconButton>
      <Popover
        id="filter-menu"
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
      >
        <Box sx={{ p: 2.5, width: 280 }}>
          <Typography variant="subtitle1" sx={{ mb: 2 }}>
            Filter Options
          </Typography>
          <Stack spacing={2}>
            {filters.map((filter) => (
              <FormControl size="small" fullWidth>
                <InputLabel id={`${filter.type}-label`}>
                  {filter.label}
                </InputLabel>
                <Select
                  labelId={`${filter.type}-label`}
                  value={filter.value}
                  label={filter.label}
                  onChange={handleFilterChange(filter)}
                  multiple
                >
                  {filter.options.map((option) => (
                    <MenuItem key={option.value as Key} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            ))}
          </Stack>
        </Box>
      </Popover>
    </>
  );
};

export default FilterMenu;
