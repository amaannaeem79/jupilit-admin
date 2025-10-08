import type { AnnouncementQueryParams, AnnouncementStatus } from 'src/types/announcement.types';

import { useCallback } from 'react';

import Stack from '@mui/material/Stack';
import Select from '@mui/material/Select';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import InputLabel from '@mui/material/InputLabel';
import IconButton from '@mui/material/IconButton';
import FormControl from '@mui/material/FormControl';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputAdornment from '@mui/material/InputAdornment';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

type AnnouncementTableToolbarProps = {
  numSelected: number;
  filterName: string;
  onFilterName: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onDeleteRows: () => void;
  onFilterStatus: (status: string) => void;
  filterStatus: string;
};

export function AnnouncementTableToolbar({
  numSelected,
  filterName,
  onFilterName,
  onDeleteRows,
  onFilterStatus,
  filterStatus,
}: AnnouncementTableToolbarProps) {
  return (
    <Stack spacing={2} sx={{ p: 2.5 }}>
      {numSelected > 0 ? (
        <Stack direction="row" spacing={2} alignItems="center">
          <Stack direction="row" alignItems="center" spacing={2} flexGrow={1}>
            <Tooltip title="Delete selected">
              <IconButton color="error" onClick={onDeleteRows}>
                <Iconify icon="solar:trash-bin-trash-bold" />
              </IconButton>
            </Tooltip>
            <span>{numSelected} selected</span>
          </Stack>
        </Stack>
      ) : (
        <Stack direction="row" spacing={2} alignItems="center">
          <TextField
            value={filterName}
            onChange={onFilterName}
            placeholder="Search announcements..."
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                </InputAdornment>
              ),
            }}
            sx={{ flex: 1, maxWidth: 320 }}
          />

          <FormControl size="medium" sx={{ minWidth: 150 }}>
            <InputLabel>Status</InputLabel>
            <Select
              value={filterStatus}
              onChange={(e) => onFilterStatus(e.target.value)}
              label="Status"
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="inactive">Inactive</MenuItem>
              <MenuItem value="scheduled">Scheduled</MenuItem>
              <MenuItem value="expired">Expired</MenuItem>
            </Select>
          </FormControl>
        </Stack>
      )}
    </Stack>
  );
}
