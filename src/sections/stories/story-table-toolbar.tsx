import type { StoryFilters } from 'src/types/story.types';

import { useState, useEffect } from 'react';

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

import { storiesService } from 'src/services/stories.service';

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
  const [batchOptions, setBatchOptions] = useState<number[]>([]);

  useEffect(() => {
    const fetchBatchInfo = async () => {
      try {
        const response = await storiesService.getBatchInfo();
        // Handle both wrapped and unwrapped responses
        const info = (response as any)?.data || response;
        if (!info || !info.batches) {
          setBatchOptions(Array.from({ length: 10 }, (_, i) => i + 1));
          return;
        }
        // Create array of batch numbers that have stories
        const batchNumbers = info.batches
          .map((b: any) => b.batch_number)
          .sort((a: number, b: number) => a - b);
        // Also include numbers up to maxBatch
        const allBatches = Array.from(
          new Set([
            ...batchNumbers,
            ...Array.from({ length: info.maxBatch || 10 }, (_, i) => i + 1),
          ])
        ).sort((a, b) => a - b);
        setBatchOptions(allBatches);
      } catch (err) {
        console.error('Failed to fetch batch info:', err);
        // Use default batches 1-10 on error
        setBatchOptions(Array.from({ length: 10 }, (_, i) => i + 1));
      }
    };
    fetchBatchInfo();
  }, []);

  const hasActiveFilters =
    filters.ageGroup || filters.accessLevel || filters.status || filters.batchNumber;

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
              <InputLabel>Age Group</InputLabel>
              <Select
                value={filters.ageGroup}
                onChange={(e) => onFilterChange('ageGroup', e.target.value)}
                input={<OutlinedInput label="Age Group" />}
              >
                <MenuItem value="">All Ages</MenuItem>
                <MenuItem value="7-9">7-9 years</MenuItem>
                <MenuItem value="10-12">10-12 years</MenuItem>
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

            <FormControl size="medium" sx={{ minWidth: 120 }}>
              <InputLabel>Batch</InputLabel>
              <Select
                value={filters.batchNumber}
                onChange={(e) => onFilterChange('batchNumber', e.target.value)}
                input={<OutlinedInput label="Batch" />}
              >
                <MenuItem value="">All Batches</MenuItem>
                {batchOptions.map((num) => (
                  <MenuItem key={num} value={String(num)}>
                    Batch {num}
                  </MenuItem>
                ))}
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
