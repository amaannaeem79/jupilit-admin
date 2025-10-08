import type { Announcement } from 'src/types/announcement.types';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Card from '@mui/material/Card';
import TableRow from '@mui/material/TableRow';
import Checkbox from '@mui/material/Checkbox';
import TableCell from '@mui/material/TableCell';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';

import { fDate, fDateTime } from 'src/utils/format-time';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

import { AnnouncementType, AnnouncementStatus, TargetAudience } from 'src/types/announcement.types';

// ----------------------------------------------------------------------

type AnnouncementTableRowProps = {
  row: Announcement;
  selected: boolean;
  onSelectRow: () => void;
  onEditRow: () => void;
  onDeleteRow: () => void;
};

export function AnnouncementTableRow({
  row,
  selected,
  onSelectRow,
  onEditRow,
  onDeleteRow,
}: AnnouncementTableRowProps) {
  const getStatusColor = (status: AnnouncementStatus) => {
    switch (status) {
      case AnnouncementStatus.ACTIVE:
        return 'success';
      case AnnouncementStatus.INACTIVE:
        return 'default';
      case AnnouncementStatus.SCHEDULED:
        return 'info';
      case AnnouncementStatus.EXPIRED:
        return 'error';
      default:
        return 'default';
    }
  };

  const getTypeColor = (type: AnnouncementType) => {
    switch (type) {
      case AnnouncementType.INFO:
        return 'info';
      case AnnouncementType.WARNING:
        return 'warning';
      case AnnouncementType.SUCCESS:
        return 'success';
      case AnnouncementType.ERROR:
        return 'error';
      case AnnouncementType.PROMOTION:
        return 'secondary';
      default:
        return 'default';
    }
  };

  const getTargetAudienceLabel = (audience: TargetAudience) => {
    switch (audience) {
      case TargetAudience.ALL:
        return 'All Users';
      case TargetAudience.PREMIUM:
        return 'Premium';
      case TargetAudience.FREE:
        return 'Free Users';
      case TargetAudience.ADMIN:
        return 'Admins';
      default:
        return audience;
    }
  };

  return (
    <TableRow hover tabIndex={-1} role="checkbox" selected={selected}>
      <TableCell padding="checkbox">
        <Checkbox disableRipple checked={selected} onChange={onSelectRow} />
      </TableCell>

      <TableCell>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="subtitle2" noWrap>
            {row.title}
          </Typography>
          {row.is_sticky && (
            <Iconify icon="solar:pen-bold" width={16} sx={{ color: 'warning.main' }} />
          )}
        </Box>
        <Typography variant="body2" color="text.secondary" noWrap sx={{ maxWidth: 300 }}>
          {row.message}
        </Typography>
      </TableCell>

      <TableCell>
        <Label color={getTypeColor(row.type)}>{row.type}</Label>
      </TableCell>

      <TableCell>
        <Chip label={getTargetAudienceLabel(row.target_audience)} size="small" variant="outlined" />
      </TableCell>

      <TableCell>
        <Label color={getStatusColor(row.status)}>{row.status}</Label>
      </TableCell>

      <TableCell align="center">{row.priority}</TableCell>

      <TableCell>
        <Typography variant="body2" noWrap>
          {fDateTime(row.created_at)}
        </Typography>
      </TableCell>

      <TableCell>
        {row.scheduled_at ? (
          <Typography variant="body2" noWrap>
            {fDateTime(row.scheduled_at)}
          </Typography>
        ) : (
          <Typography variant="body2" color="text.secondary">
            -
          </Typography>
        )}
      </TableCell>

      <TableCell>
        {row.expires_at ? (
          <Typography variant="body2" noWrap>
            {fDateTime(row.expires_at)}
          </Typography>
        ) : (
          <Typography variant="body2" color="text.secondary">
            -
          </Typography>
        )}
      </TableCell>

      <TableCell align="right">
        <IconButton onClick={onEditRow}>
          <Iconify icon="solar:pen-bold" />
        </IconButton>

        <IconButton onClick={onDeleteRow} sx={{ color: 'error.main' }}>
          <Iconify icon="solar:trash-bin-trash-bold" />
        </IconButton>
      </TableCell>
    </TableRow>
  );
}
