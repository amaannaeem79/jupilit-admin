import type {
  User,
  UserRole,
  UserStatus,
  UserSource,
  CreateAdminUserDto,
} from 'src/types/user.types';

import { useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Alert from '@mui/material/Alert';
import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import Snackbar from '@mui/material/Snackbar';
import TableBody from '@mui/material/TableBody';
import Typography from '@mui/material/Typography';
import TableContainer from '@mui/material/TableContainer';
import TablePagination from '@mui/material/TablePagination';
import CircularProgress from '@mui/material/CircularProgress';

import { DashboardContent } from 'src/layouts/dashboard';
import { usersService } from 'src/services/users.service';

import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';

import { UserDialog } from 'src/sections/user/user-dialog';
import { TableNoData } from 'src/sections/user/table-no-data';
import { UserTableRow } from 'src/sections/user/user-table-row';
import { UserTableHead } from 'src/sections/user/user-table-head';
import { UserDetailDialog } from 'src/sections/user/user-detail-dialog';
import { UserTableToolbar } from 'src/sections/user/user-table-toolbar';

// ----------------------------------------------------------------------

export default function UsersManagementPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const [filterName, setFilterName] = useState('');
  const [filterRole, setFilterRole] = useState<UserRole | ''>('');
  const [filterStatus, setFilterStatus] = useState<UserStatus | ''>('');
  const [filterSource, setFilterSource] = useState<UserSource | ''>('');

  const [page, setPage] = useState(0);
  const [order, setOrder] = useState<'asc' | 'desc'>('desc');
  const [selected, setSelected] = useState<string[]>([]);
  const [orderBy, setOrderBy] = useState('created_at');
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [viewingUserId, setViewingUserId] = useState<string | null>(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error',
  });

  // Fetch users from API
  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await usersService.getUsers({
        search: filterName || undefined,
        role: filterRole || undefined,
        status: filterStatus || undefined,
        source: filterSource || undefined,
        page: page + 1, // API uses 1-based pagination
        limit: rowsPerPage,
        sort_by: orderBy,
        sort_order: order.toUpperCase() as 'ASC' | 'DESC',
      });

      if (response) {
        setUsers(response.data);
        setTotalUsers(response.total);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to load users');
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  }, [filterName, filterRole, filterStatus, filterSource, page, rowsPerPage, orderBy, order]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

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
        const newSelecteds = users.map((n) => n.id);
        setSelected(newSelecteds);
        return;
      }
      setSelected([]);
    },
    [users]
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

  const handleOpenDialog = (user?: User) => {
    setEditingUser(user || null);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingUser(null);
  };

  const handleViewUser = (userId: string) => {
    setViewingUserId(userId);
    setDetailDialogOpen(true);
  };

  const handleCloseDetailDialog = () => {
    setDetailDialogOpen(false);
    setViewingUserId(null);
  };

  const handleSaveUser = async (data: CreateAdminUserDto) => {
    try {
      if (editingUser) {
        // Update existing user
        await usersService.updateUser(editingUser.id, data);
        setSnackbar({ open: true, message: 'User updated successfully', severity: 'success' });
      } else {
        // Create new user
        await usersService.createAdminUser(data);
        setSnackbar({ open: true, message: 'User created successfully', severity: 'success' });
      }
      handleCloseDialog();
      fetchUsers(); // Refresh the list
    } catch (err: any) {
      setSnackbar({
        open: true,
        message: err.response?.data?.message || 'Failed to save user',
        severity: 'error',
      });
      throw err;
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;

    try {
      await usersService.deleteUser(userId);
      setSnackbar({ open: true, message: 'User deleted successfully', severity: 'success' });
      setSelected((prev) => prev.filter((id) => id !== userId));
      fetchUsers(); // Refresh the list
    } catch (err: any) {
      setSnackbar({
        open: true,
        message: err.response?.data?.message || 'Failed to delete user',
        severity: 'error',
      });
    }
  };

  const handleBulkDelete = async () => {
    if (!window.confirm(`Are you sure you want to delete ${selected.length} users?`)) return;

    try {
      // Delete all selected users
      await Promise.all(selected.map((userId) => usersService.deleteUser(userId)));
      setSnackbar({
        open: true,
        message: `${selected.length} users deleted successfully`,
        severity: 'success',
      });
      setSelected([]);
      fetchUsers(); // Refresh the list
    } catch (err: any) {
      setSnackbar({
        open: true,
        message: err.response?.data?.message || 'Failed to delete users',
        severity: 'error',
      });
    }
  };

  const notFound = !users.length && !loading;

  return (
    <DashboardContent>
      <Box display="flex" alignItems="center" mb={5}>
        <Typography variant="h4" flexGrow={1}>
          Users Management
        </Typography>
        <Button
          variant="contained"
          color="inherit"
          startIcon={<Iconify icon="mingcute:add-line" />}
          onClick={() => handleOpenDialog()}
        >
          New User
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Card>
        <UserTableToolbar
          numSelected={selected.length}
          filterName={filterName}
          onFilterName={handleFilterByName}
          filterRole={filterRole}
          onFilterRole={setFilterRole}
          filterStatus={filterStatus}
          onFilterStatus={setFilterStatus}
          filterSource={filterSource}
          onFilterSource={setFilterSource}
          onBulkDelete={handleBulkDelete}
        />

        <Scrollbar>
          <TableContainer sx={{ overflow: 'unset' }}>
            <Table sx={{ minWidth: 800 }}>
              <UserTableHead
                order={order}
                orderBy={orderBy}
                rowCount={users.length}
                numSelected={selected.length}
                onSort={handleSort}
                onSelectAllRows={handleSelectAllClick}
                headLabel={[
                  { id: 'name', label: 'Name' },
                  { id: 'email', label: 'Email' },
                  { id: 'role', label: 'Role' },
                  { id: 'status', label: 'Status' },
                  { id: 'source', label: 'Source' },
                  { id: 'created_at', label: 'Created At' },
                  { id: '' },
                ]}
              />
              <TableBody>
                {loading ? (
                  <tr>
                    <td colSpan={7} style={{ textAlign: 'center', padding: '40px' }}>
                      <CircularProgress />
                    </td>
                  </tr>
                ) : (
                  users.map((row: User) => (
                    <UserTableRow
                      key={row.id}
                      row={row}
                      selected={selected.includes(row.id)}
                      onSelectRow={() => handleClick(row.id)}
                      onEdit={() => handleOpenDialog(row)}
                      onDelete={() => handleDeleteUser(row.id)}
                      onViewDetails={() => handleViewUser(row.id)}
                    />
                  ))
                )}

                {notFound && <TableNoData searchQuery={filterName} />}
              </TableBody>
            </Table>
          </TableContainer>
        </Scrollbar>

        <TablePagination
          component="div"
          page={page}
          count={totalUsers}
          rowsPerPage={rowsPerPage}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[5, 10, 25, 50]}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Card>

      <UserDialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        onSave={handleSaveUser}
        user={editingUser}
      />

      <UserDetailDialog
        open={detailDialogOpen}
        onClose={handleCloseDetailDialog}
        userId={viewingUserId}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </DashboardContent>
  );
}
