import type { StoryListItem } from 'src/types/story.types';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Avatar from '@mui/material/Avatar';
import Popover from '@mui/material/Popover';
import TableRow from '@mui/material/TableRow';
import Checkbox from '@mui/material/Checkbox';
import MenuList from '@mui/material/MenuList';
import MenuItem from '@mui/material/MenuItem';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { fDateTime } from 'src/utils/format-time';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export type StoryTableRowProps = {
  row: StoryListItem;
  selected: boolean;
  onSelectRow: () => void;
  onViewRow: () => void;
  onEditRow: () => void;
  onDeleteRow: () => void;
};

export function StoryTableRow({
  row,
  selected,
  onSelectRow,
  onViewRow,
  onEditRow,
  onDeleteRow,
}: StoryTableRowProps) {
  const [openPopover, setOpenPopover] = useState<HTMLButtonElement | null>(null);

  const handleOpenPopover = (event: React.MouseEvent<HTMLButtonElement>) => {
    setOpenPopover(event.currentTarget);
  };

  const handleClosePopover = () => {
    setOpenPopover(null);
  };

  // Helper to strip HTML tags for fallback display
  const stripHtml = (html: string): string => {
    const tmp = document.createElement('DIV');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'inactive':
        return 'error';
      case 'draft':
        return 'warning';
      default:
        return 'default';
    }
  };

  const getAccessLevelColor = (accessLevel: string) =>
    accessLevel === 'premium' ? 'warning' : 'info';

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, string> = {
      adventure: 'Adventure',
      fantasy: 'Fantasy',
      science: 'Science',
      history: 'History',
      fairy_tale: 'Fairy Tale',
      mystery: 'Mystery',
      comedy: 'Comedy',
      educational: 'Educational',
    };
    return labels[category] || category;
  };

  return (
    <>
      <TableRow hover tabIndex={-1} role="checkbox" selected={selected}>
        <TableCell padding="checkbox">
          <Checkbox disableRipple checked={selected} onChange={onSelectRow} />
        </TableCell>

        <TableCell component="th" scope="row">
          <Box gap={2} display="flex" alignItems="center">
            <Avatar
              alt={stripHtml(row.title)}
              src={row.cover_image || undefined}
              variant="rounded"
              sx={{ width: 48, height: 48 }}
            >
              {stripHtml(row.title).charAt(0)}
            </Avatar>
            <Box>
              <Typography
                variant="subtitle2"
                noWrap
                sx={{
                  maxWidth: 300,
                  '& p': { margin: 0, display: 'inline' },
                  '& strong': { fontWeight: 600 },
                  '& em': { fontStyle: 'italic' },
                }}
                component="div"
                dangerouslySetInnerHTML={{ __html: row.title }}
              />
              {row.author && (
                <Typography variant="body2" sx={{ color: 'text.secondary' }} noWrap>
                  by {row.author}
                </Typography>
              )}
            </Box>
          </Box>
        </TableCell>

        <TableCell>
          <Chip
            label={getCategoryLabel(row.category)}
            size="small"
            variant="outlined"
            color="primary"
          />
        </TableCell>

        <TableCell>
          <Chip label={row.age_group} size="small" variant="outlined" />
        </TableCell>

        <TableCell>
          <Label color={getAccessLevelColor(row.access_level)}>
            {row.access_level === 'premium' ? 'Premium' : 'Free'}
          </Label>
        </TableCell>

        <TableCell>
          <Label color={getStatusColor(row.status)}>
            {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
          </Label>
        </TableCell>

        <TableCell align="center">{row.word_count.toLocaleString()}</TableCell>

        <TableCell align="center">{row.estimated_reading_time_minutes} min</TableCell>

        <TableCell align="center">
          {row.images && row.images.length > 0 ? (
            <Chip
              icon={<Iconify icon="solar:eye-bold" width={16} />}
              label={row.images.length}
              size="small"
              color="primary"
              variant="outlined"
            />
          ) : (
            <Typography variant="body2" sx={{ color: 'text.disabled' }}>
              -
            </Typography>
          )}
        </TableCell>

        <TableCell align="center">{row.views}</TableCell>

        <TableCell align="center">{row.likes}</TableCell>

        <TableCell align="right">
          <IconButton onClick={handleOpenPopover}>
            <Iconify icon="eva:more-vertical-fill" />
          </IconButton>
        </TableCell>
      </TableRow>

      <Popover
        open={!!openPopover}
        anchorEl={openPopover}
        onClose={handleClosePopover}
        anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <MenuList>
          <MenuItem
            onClick={() => {
              onViewRow();
              handleClosePopover();
            }}
          >
            <Iconify icon="solar:eye-bold" />
            View
          </MenuItem>

          <MenuItem
            onClick={() => {
              onEditRow();
              handleClosePopover();
            }}
          >
            <Iconify icon="solar:pen-bold" />
            Edit
          </MenuItem>

          <MenuItem
            onClick={() => {
              onDeleteRow();
              handleClosePopover();
            }}
            sx={{ color: 'error.main' }}
          >
            <Iconify icon="solar:trash-bin-trash-bold" />
            Delete
          </MenuItem>
        </MenuList>
      </Popover>
    </>
  );
}
