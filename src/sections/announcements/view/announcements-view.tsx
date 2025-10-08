import type { Announcement } from 'src/types/announcement.types';
import type {
  CreateAnnouncementDto,
  UpdateAnnouncementDto,
  AnnouncementStatus,
} from 'src/types/announcement.types';

import { useState, useCallback, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Alert from '@mui/material/Alert';
import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import TableBody from '@mui/material/TableBody';
import Typography from '@mui/material/Typography';
import TableContainer from '@mui/material/TableContainer';
import TablePagination from '@mui/material/TablePagination';
import CircularProgress from '@mui/material/CircularProgress';

import { DashboardContent } from 'src/layouts/dashboard';
import { announcementService } from 'src/services/announcements.service';

import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';

import { emptyRows } from 'src/sections/announcements/utils';
import { TableNoData } from 'src/sections/user/table-no-data';
import { TableEmptyRows } from 'src/sections/user/table-empty-rows';
import { AnnouncementTableRow } from 'src/sections/announcements/announcement-table-row';
import { AnnouncementTableHead } from 'src/sections/announcements/announcement-table-head';
import { AnnouncementFormDialog } from 'src/sections/announcements/announcement-form-dialog';
import { AnnouncementTableToolbar } from 'src/sections/announcements/announcement-table-toolbar';

// ----------------------------------------------------------------------

export default function AnnouncementsPage() {
  const queryClient = useQueryClient();

  const [page, setPage] = useState(0);
  const [order, setOrder] = useState<'asc' | 'desc'>('desc');
  const [selected, setSelected] = useState<string[]>([]);
  const [orderBy, setOrderBy] = useState('created_at');
  const [filterName, setFilterName] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('');
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null);

  // Fetch announcements
  const {
    data: announcementsData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['announcements', page + 1, rowsPerPage, filterName, filterStatus],
    queryFn: () =>
      announcementService.getAll({
        page: page + 1,
        limit: rowsPerPage,
        search: filterName || undefined,
        status: filterStatus as AnnouncementStatus | undefined,
      }),
  });

  // Create mutation
  const createMutation = useMutation({
    mutationFn: (data: CreateAnnouncementDto) => announcementService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['announcements'] });
      setOpenDialog(false);
    },
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateAnnouncementDto }) =>
      announcementService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['announcements'] });
      setOpenDialog(false);
      setEditingAnnouncement(null);
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: (id: string) => announcementService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['announcements'] });
    },
    onError: (err: unknown) => {
      // If announcement not found (already deleted), just refetch to update UI
      if ((err as { response?: { status?: number } })?.response?.status === 404) {
        queryClient.invalidateQueries({ queryKey: ['announcements'] });
      }
    },
  });

  // Bulk delete mutation
  const bulkDeleteMutation = useMutation({
    mutationFn: (ids: string[]) => announcementService.bulkDelete(ids),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['announcements'] });
      setSelected([]);
    },
  });

  const announcements = announcementsData?.data || [];
  const totalCount = announcementsData?.total || 0;

  const handleSort = useCallback(
    (id: string) => {
      const isAsc = orderBy === id && order === 'asc';
      if (id !== '') {
        setOrder(isAsc ? 'desc' : 'asc');
        setOrderBy(id);
      }
    },
    [order, orderBy]
  );

  const handleSelectAllClick = useCallback(
    (checked: boolean) => {
      if (checked) {
        const newSelecteds = announcements.map((n) => n.id);
        setSelected(newSelecteds);
        return;
      }
      setSelected([]);
    },
    [announcements]
  );

  const handleClick = useCallback(
    (id: string) => {
      const selectedIndex = selected.indexOf(id);
      let newSelected: string[] = [];

      if (selectedIndex === -1) {
        newSelected = newSelected.concat(selected, id);
      } else if (selectedIndex === 0) {
        newSelected = newSelected.concat(selected.slice(1));
      } else if (selectedIndex === selected.length - 1) {
        newSelected = newSelected.concat(selected.slice(0, -1));
      } else if (selectedIndex > 0) {
        newSelected = newSelected.concat(
          selected.slice(0, selectedIndex),
          selected.slice(selectedIndex + 1)
        );
      }

      setSelected(newSelected);
    },
    [selected]
  );

  const handleChangePage = useCallback((event: unknown, newPage: number) => {
    setPage(newPage);
  }, []);

  const handleChangeRowsPerPage = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setPage(0);
    setRowsPerPage(parseInt(event.target.value, 10));
  }, []);

  const handleFilterByName = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setPage(0);
    setFilterName(event.target.value);
  }, []);

  const handleFilterStatus = useCallback((status: string) => {
    setPage(0);
    setFilterStatus(status);
  }, []);

  const handleDeleteRow = useCallback(
    (id: string) => {
      if (window.confirm('Are you sure you want to delete this announcement?')) {
        deleteMutation.mutate(id);
      }
    },
    [deleteMutation]
  );

  const handleDeleteRows = useCallback(() => {
    if (window.confirm(`Are you sure you want to delete ${selected.length} announcements?`)) {
      bulkDeleteMutation.mutate(selected);
    }
  }, [selected, bulkDeleteMutation]);

  const handleEditRow = useCallback((announcement: Announcement) => {
    setEditingAnnouncement(announcement);
    setOpenDialog(true);
  }, []);

  const handleNewAnnouncement = useCallback(() => {
    setEditingAnnouncement(null);
    setOpenDialog(true);
  }, []);

  const handleCloseDialog = useCallback(() => {
    setOpenDialog(false);
    setEditingAnnouncement(null);
  }, []);

  const handleSubmitForm = useCallback(
    async (data: CreateAnnouncementDto | UpdateAnnouncementDto) => {
      if (editingAnnouncement) {
        await updateMutation.mutateAsync({ id: editingAnnouncement.id, data });
      } else {
        await createMutation.mutateAsync(data as CreateAnnouncementDto);
      }
    },
    [editingAnnouncement, createMutation, updateMutation]
  );

  const notFound = !isLoading && announcements.length === 0;

  return (
    <DashboardContent>
      <Box display="flex" alignItems="center" mb={5}>
        <Typography variant="h4" flexGrow={1}>
          Announcements
        </Typography>
        <Button
          variant="contained"
          color="inherit"
          startIcon={<Iconify icon="mingcute:add-line" />}
          onClick={handleNewAnnouncement}
        >
          New Announcement
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          Failed to load announcements: {(error as Error).message}
        </Alert>
      )}

      <Card>
        <AnnouncementTableToolbar
          numSelected={selected.length}
          filterName={filterName}
          onFilterName={handleFilterByName}
          onDeleteRows={handleDeleteRows}
          onFilterStatus={handleFilterStatus}
          filterStatus={filterStatus}
        />

        <Scrollbar>
          <TableContainer sx={{ overflow: 'unset' }}>
            <Table sx={{ minWidth: 800 }}>
              <AnnouncementTableHead
                order={order}
                orderBy={orderBy}
                rowCount={announcements.length}
                numSelected={selected.length}
                onSort={handleSort}
                onSelectAllRows={handleSelectAllClick}
                headLabel={[
                  { id: 'title', label: 'Title & Message' },
                  { id: 'type', label: 'Type' },
                  { id: 'target_audience', label: 'Audience' },
                  { id: 'status', label: 'Status' },
                  { id: 'priority', label: 'Priority', align: 'center' },
                  { id: 'created_at', label: 'Created' },
                  { id: 'scheduled_at', label: 'Scheduled' },
                  { id: 'expires_at', label: 'Expires' },
                  { id: '', label: 'Actions' },
                ]}
              />
              <TableBody>
                {isLoading ? (
                  <tr>
                    <td colSpan={10} style={{ textAlign: 'center', padding: '40px' }}>
                      <CircularProgress />
                    </td>
                  </tr>
                ) : (
                  announcements.map((row) => (
                    <AnnouncementTableRow
                      key={row.id}
                      row={row}
                      selected={selected.indexOf(row.id) !== -1}
                      onSelectRow={() => handleClick(row.id)}
                      onEditRow={() => handleEditRow(row)}
                      onDeleteRow={() => handleDeleteRow(row.id)}
                    />
                  ))
                )}

                <TableEmptyRows
                  height={68}
                  emptyRows={emptyRows(page, rowsPerPage, announcements.length)}
                />

                {notFound && <TableNoData searchQuery={filterName} />}
              </TableBody>
            </Table>
          </TableContainer>
        </Scrollbar>

        <TablePagination
          component="div"
          page={page}
          count={totalCount}
          rowsPerPage={rowsPerPage}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[5, 10, 25, 50]}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Card>

      <AnnouncementFormDialog
        open={openDialog}
        onClose={handleCloseDialog}
        onSubmit={handleSubmitForm}
        announcement={editingAnnouncement}
        loading={createMutation.isPending || updateMutation.isPending}
      />
    </DashboardContent>
  );
}
