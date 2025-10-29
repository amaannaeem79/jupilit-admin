import type { Achievement } from 'src/types/achievement.types';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Avatar from '@mui/material/Avatar';
import TableRow from '@mui/material/TableRow';
import Checkbox from '@mui/material/Checkbox';
import TableCell from '@mui/material/TableCell';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';

import { Iconify } from 'src/components/iconify';

import { AchievementType } from 'src/types/achievement.types';

// ----------------------------------------------------------------------

type AchievementTableRowProps = {
  row: Achievement;
  selected: boolean;
  onSelectRow: () => void;
  onEditRow: () => void;
  onDeleteRow: () => void;
};

export function AchievementTableRow({
  row,
  selected,
  onSelectRow,
  onEditRow,
  onDeleteRow,
}: AchievementTableRowProps) {
  const getTypeLabel = (type: AchievementType) => {
    switch (type) {
      case AchievementType.STREAK:
        return 'Daily Streak';
      case AchievementType.STORIES:
        return 'Stories';
      case AchievementType.HOURS:
        return 'Reading Hours';
      default:
        return type;
    }
  };

  const getTypeColor = (type: AchievementType) => {
    switch (type) {
      case AchievementType.STREAK:
        return 'error';
      case AchievementType.STORIES:
        return 'primary';
      case AchievementType.HOURS:
        return 'warning';
      default:
        return 'default';
    }
  };

  const getThresholdUnit = (type: AchievementType) => {
    switch (type) {
      case AchievementType.STREAK:
        return ' days';
      case AchievementType.STORIES:
        return ' stories';
      case AchievementType.HOURS:
        return ' hours';
      default:
        return '';
    }
  };

  return (
    <TableRow hover tabIndex={-1} role="checkbox" selected={selected}>
      <TableCell padding="checkbox">
        <Checkbox disableRipple checked={selected} onChange={onSelectRow} />
      </TableCell>

      <TableCell>
        <Chip label={getTypeLabel(row.type)} color={getTypeColor(row.type) as any} size="small" />
      </TableCell>

      <TableCell>
        <Typography variant="subtitle2">{row.title}</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 400 }}>
          {row.description}
        </Typography>
      </TableCell>

      <TableCell align="center">
        <Typography variant="body2">
          {row.threshold}
          {getThresholdUnit(row.type)}
        </Typography>
      </TableCell>

      <TableCell>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {row.locked_badge_url ? (
            <Avatar src={row.locked_badge_url} alt="Locked" sx={{ width: 40, height: 40 }} />
          ) : (
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                bgcolor: 'action.selected',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Iconify
                icon={'solar:lock-unlocked-bold' as any}
                width={20}
                sx={{ color: 'text.disabled' }}
              />
            </Box>
          )}
        </Box>
      </TableCell>

      <TableCell>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {row.unlocked_badge_url ? (
            <Avatar src={row.unlocked_badge_url} alt="Unlocked" sx={{ width: 40, height: 40 }} />
          ) : (
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                bgcolor: 'action.selected',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Iconify
                icon={'solar:medal-star-bold' as any}
                width={20}
                sx={{ color: 'text.disabled' }}
              />
            </Box>
          )}
        </Box>
      </TableCell>

      <TableCell align="center">
        <Chip label={`+${row.points_reward}`} color="success" size="small" variant="outlined" />
      </TableCell>

      <TableCell>
        <Chip
          label={row.is_active ? 'Active' : 'Inactive'}
          color={row.is_active ? 'success' : 'default'}
          size="small"
        />
      </TableCell>

      <TableCell align="right">
        <IconButton size="small" color="inherit" onClick={onEditRow}>
          <Iconify icon="solar:pen-bold" />
        </IconButton>

        <IconButton size="small" color="error" onClick={onDeleteRow}>
          <Iconify icon="solar:trash-bin-trash-bold" />
        </IconButton>
      </TableCell>
    </TableRow>
  );
}
