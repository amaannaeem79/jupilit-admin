import type { Theme, SxProps } from '@mui/material/styles';

import { useState, useCallback } from 'react';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Select from '@mui/material/Select';
import Toolbar from '@mui/material/Toolbar';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import InputBase from '@mui/material/InputBase';
import IconButton from '@mui/material/IconButton';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputAdornment from '@mui/material/InputAdornment';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

type AchievementTableToolbarProps = {
  numSelected: number;
  filterName: string;
  onFilterName: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onDeleteRows: () => void;
  onFilterType?: (type: string) => void;
  filterType?: string;
  onFilterYear?: (year: string) => void;
  filterYear?: string;
  availableYears?: number[];
  sx?: SxProps<Theme>;
};

export function AchievementTableToolbar({
  numSelected,
  filterName,
  onFilterName,
  onDeleteRows,
  onFilterType,
  filterType = '',
  onFilterYear,
  filterYear = '',
  availableYears = [],
  sx,
}: AchievementTableToolbarProps) {
  return (
    <Toolbar
      sx={{
        pl: { sm: 2 },
        pr: { xs: 1, sm: 1 },
        ...(numSelected > 0 && {
          bgcolor: 'action.selected',
        }),
        height: 96,
        display: 'flex',
        justifyContent: 'space-between',
        ...sx,
      }}
    >
      {numSelected > 0 ? (
        <Chip label={`${numSelected} selected`} color="primary" size="small" />
      ) : (
        <OutlinedInput
          fullWidth
          value={filterName}
          onChange={onFilterName}
          placeholder="Search achievements..."
          startAdornment={
            <InputAdornment position="start">
              <Iconify
                icon="eva:search-fill"
                sx={{ color: 'text.disabled', width: 20, height: 20 }}
              />
            </InputAdornment>
          }
          sx={{ maxWidth: 320 }}
        />
      )}

      {numSelected > 0 ? (
        <Tooltip title="Delete">
          <IconButton onClick={onDeleteRows}>
            <Iconify icon="solar:trash-bin-trash-bold" />
          </IconButton>
        </Tooltip>
      ) : (
        <Box display="flex" gap={1}>
          {onFilterType && (
            <FormControl size="small" sx={{ minWidth: 200 }}>
              <InputLabel>Type</InputLabel>
              <Select
                value={filterType}
                label="Type"
                onChange={(e) => onFilterType(e.target.value)}
              >
                <MenuItem value="">All Types</MenuItem>
                <MenuItem value="streak">Daily Streak</MenuItem>
                <MenuItem value="stories">Stories</MenuItem>
                <MenuItem value="hours">Reading Hours</MenuItem>
              </Select>
            </FormControl>
          )}
          {onFilterYear && (
            <FormControl size="small" sx={{ minWidth: 150 }}>
              <InputLabel>Year</InputLabel>
              <Select
                value={filterYear}
                label="Year"
                onChange={(e) => onFilterYear(e.target.value)}
              >
                <MenuItem value="">All Years</MenuItem>
                {availableYears.map((year) => (
                  <MenuItem key={year} value={year.toString()}>
                    {year}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
        </Box>
      )}
    </Toolbar>
  );
}
