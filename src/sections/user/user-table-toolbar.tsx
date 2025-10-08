import Stack from '@mui/material/Stack';
import Select from '@mui/material/Select';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import InputLabel from '@mui/material/InputLabel';
import Typography from '@mui/material/Typography';
import FormControl from '@mui/material/FormControl';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputAdornment from '@mui/material/InputAdornment';

import { Iconify } from 'src/components/iconify';

import { UserRole, UserStatus, UserSource } from 'src/types/user.types';

// ----------------------------------------------------------------------

type UserTableToolbarProps = {
  numSelected: number;
  filterName: string;
  onFilterName: (event: React.ChangeEvent<HTMLInputElement>) => void;
  filterRole?: UserRole | '';
  onFilterRole?: (value: UserRole | '') => void;
  filterStatus?: UserStatus | '';
  onFilterStatus?: (value: UserStatus | '') => void;
  filterSource?: UserSource | '';
  onFilterSource?: (value: UserSource | '') => void;
  onDeleteSelected?: () => void;
  onBulkDelete?: () => void;
};

export function UserTableToolbar({
  numSelected,
  filterName,
  onFilterName,
  filterRole = '',
  onFilterRole,
  filterStatus = '',
  onFilterStatus,
  filterSource = '',
  onFilterSource,
  onDeleteSelected,
  onBulkDelete,
}: UserTableToolbarProps) {
  return (
    <Stack spacing={2} sx={{ p: 2.5 }}>
      <Stack direction="row" spacing={2} alignItems="center">
        {numSelected > 0 ? (
          <Typography component="div" variant="subtitle1" sx={{ flex: 1 }}>
            {numSelected} selected
          </Typography>
        ) : (
          <OutlinedInput
            fullWidth
            value={filterName}
            onChange={onFilterName}
            placeholder="Search user..."
            startAdornment={
              <InputAdornment position="start">
                <Iconify width={20} icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
              </InputAdornment>
            }
            sx={{ maxWidth: 320 }}
          />
        )}

        {numSelected > 0 && (onDeleteSelected || onBulkDelete) ? (
          <Tooltip title="Delete">
            <IconButton onClick={onDeleteSelected || onBulkDelete}>
              <Iconify icon="solar:trash-bin-trash-bold" />
            </IconButton>
          </Tooltip>
        ) : null}
      </Stack>

      {!numSelected && (
        <Stack direction="row" spacing={2}>
          {onFilterRole && (
            <FormControl size="small" sx={{ minWidth: 150 }}>
              <InputLabel>Role</InputLabel>
              <Select
                value={filterRole}
                onChange={(e) => onFilterRole(e.target.value as UserRole | '')}
                label="Role"
              >
                <MenuItem value="">All Roles</MenuItem>
                <MenuItem value={UserRole.ADMIN}>Admin</MenuItem>
                <MenuItem value={UserRole.EDITOR}>Editor</MenuItem>
                <MenuItem value={UserRole.USER}>User</MenuItem>
              </Select>
            </FormControl>
          )}

          {onFilterStatus && (
            <FormControl size="small" sx={{ minWidth: 150 }}>
              <InputLabel>Status</InputLabel>
              <Select
                value={filterStatus}
                onChange={(e) => onFilterStatus(e.target.value as UserStatus | '')}
                label="Status"
              >
                <MenuItem value="">All Statuses</MenuItem>
                <MenuItem value={UserStatus.ACTIVE}>Active</MenuItem>
                <MenuItem value={UserStatus.INACTIVE}>Inactive</MenuItem>
                <MenuItem value={UserStatus.SUSPENDED}>Suspended</MenuItem>
              </Select>
            </FormControl>
          )}

          {onFilterSource && (
            <FormControl size="small" sx={{ minWidth: 150 }}>
              <InputLabel>Source</InputLabel>
              <Select
                value={filterSource}
                onChange={(e) => onFilterSource(e.target.value as UserSource | '')}
                label="Source"
              >
                <MenuItem value="">All Sources</MenuItem>
                <MenuItem value={UserSource.ADMIN}>Admin Created</MenuItem>
                <MenuItem value={UserSource.APP}>App Registered</MenuItem>
              </Select>
            </FormControl>
          )}
        </Stack>
      )}
    </Stack>
  );
}
