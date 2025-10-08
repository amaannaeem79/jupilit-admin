import type { StoryFilters } from 'src/types/story.types';

import Stack from '@mui/material/Stack';
import Select from '@mui/material/Select';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputAdornment from '@mui/material/InputAdornment';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

type StoryTableToolbarProps = {
  numSelected: number;
  filterName: string;
  filters: StoryFilters;
  onFilterName: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onFilterChange: (field: keyof StoryFilters, value: string) => void;
  onResetFilters: () => void;
  onBulkDelete?: () => void;
};

export function StoryTableToolbar({
  numSelected,
  filterName,
  filters,
  onFilterName,
  onFilterChange,
  onResetFilters,
  onBulkDelete,
}: StoryTableToolbarProps) {
  const hasActiveFilters =
    filters.category || filters.ageGroup || filters.accessLevel || filters.status;

  return (
    <Stack
      spacing={2}
      alignItems={{ xs: 'flex-end', md: 'center' }}
      direction={{ xs: 'column', md: 'row' }}
      sx={{ p: 2.5, pr: { xs: 2.5, md: 1 } }}
    >
      {numSelected > 0 ? (
        <Tooltip title="Delete">
          <IconButton onClick={onBulkDelete}>
            <Iconify icon="solar:trash-bin-trash-bold" />
          </IconButton>
        </Tooltip>
      ) : (
        <>
          <Stack direction="row" spacing={1} sx={{ width: 1 }}>
            <TextField
              fullWidth
              value={filterName}
              onChange={onFilterName}
              placeholder="Search stories..."
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                  </InputAdornment>
                ),
              }}
            />

            <FormControl size="medium" sx={{ minWidth: 150 }}>
              <InputLabel>Category</InputLabel>
              <Select
                value={filters.category}
                onChange={(e) => onFilterChange('category', e.target.value)}
                input={<OutlinedInput label="Category" />}
              >
                <MenuItem value="">All Categories</MenuItem>
                <MenuItem value="adventure">Adventure</MenuItem>
                <MenuItem value="fantasy">Fantasy</MenuItem>
                <MenuItem value="science">Science</MenuItem>
                <MenuItem value="history">History</MenuItem>
                <MenuItem value="fairy_tale">Fairy Tale</MenuItem>
                <MenuItem value="mystery">Mystery</MenuItem>
                <MenuItem value="comedy">Comedy</MenuItem>
                <MenuItem value="educational">Educational</MenuItem>
              </Select>
            </FormControl>

            <FormControl size="medium" sx={{ minWidth: 150 }}>
              <InputLabel>Age Group</InputLabel>
              <Select
                value={filters.ageGroup}
                onChange={(e) => onFilterChange('ageGroup', e.target.value)}
                input={<OutlinedInput label="Age Group" />}
              >
                <MenuItem value="">All Ages</MenuItem>
                <MenuItem value="7-8">7-8 years</MenuItem>
                <MenuItem value="9-12">9-12 years</MenuItem>
                <MenuItem value="13-15">13-15 years</MenuItem>
              </Select>
            </FormControl>

            <FormControl size="medium" sx={{ minWidth: 150 }}>
              <InputLabel>Access</InputLabel>
              <Select
                value={filters.accessLevel}
                onChange={(e) => onFilterChange('accessLevel', e.target.value)}
                input={<OutlinedInput label="Access" />}
              >
                <MenuItem value="">All Access</MenuItem>
                <MenuItem value="free">Free</MenuItem>
                <MenuItem value="premium">Premium</MenuItem>
              </Select>
            </FormControl>

            <FormControl size="medium" sx={{ minWidth: 150 }}>
              <InputLabel>Status</InputLabel>
              <Select
                value={filters.status}
                onChange={(e) => onFilterChange('status', e.target.value)}
                input={<OutlinedInput label="Status" />}
              >
                <MenuItem value="">All Status</MenuItem>
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="inactive">Inactive</MenuItem>
                <MenuItem value="draft">Draft</MenuItem>
              </Select>
            </FormControl>

            {hasActiveFilters && (
              <Tooltip title="Reset Filters">
                <IconButton onClick={onResetFilters}>
                  <Iconify icon="solar:restart-bold" />
                </IconButton>
              </Tooltip>
            )}
          </Stack>
        </>
      )}
    </Stack>
  );
}
