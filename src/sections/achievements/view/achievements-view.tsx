import type { Achievement } from 'src/types/achievement.types';

import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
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
import { achievementsService } from 'src/services/achievements.service';

import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';

import { emptyRows } from 'src/sections/achievements/utils';
import { TableNoData } from 'src/sections/user/table-no-data';
import { TableEmptyRows } from 'src/sections/user/table-empty-rows';
import { AchievementTableRow } from 'src/sections/achievements/achievement-table-row';
import { AchievementTableHead } from 'src/sections/achievements/achievement-table-head';
import { AchievementTableToolbar } from 'src/sections/achievements/achievement-table-toolbar';

// ----------------------------------------------------------------------

export default function AchievementsView() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [page, setPage] = useState(0);
  const [order, setOrder] = useState<'asc' | 'desc'>('asc');
  const [selected, setSelected] = useState<string[]>([]);
  const [orderBy, setOrderBy] = useState('type');
  const [filterName, setFilterName] = useState('');
  const [filterType, setFilterType] = useState<string>('');
  const [filterYear, setFilterYear] = useState<string>('');
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Fetch achievements
  const {
    data: achievements = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ['achievements'],
    queryFn: achievementsService.getAllAchievements,
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: (id: string) => achievementsService.deleteAchievement(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['achievements'] });
    },
  });

  // Bulk delete mutation
  const bulkDeleteMutation = useMutation({
    mutationFn: async (ids: string[]) => {
      await Promise.all(ids.map((id) => achievementsService.deleteAchievement(id)));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['achievements'] });
      setSelected([]);
    },
  });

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
        const newSelecteds = achievements.map((n) => n.id);
        setSelected(newSelecteds);
        return;
      }
      setSelected([]);
    },
    [achievements]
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

  const handleFilterType = useCallback((type: string) => {
    setPage(0);
    setFilterType(type);
  }, []);

  const handleFilterYear = useCallback((year: string) => {
    setPage(0);
    setFilterYear(year);
  }, []);

  // Get unique years from achievements data
  const availableYears = Array.from(new Set(achievements.map((a) => a.year))).sort((a, b) => b - a); // Sort descending (newest first)

  const handleDeleteRow = useCallback(
    (id: string) => {
      if (window.confirm('Are you sure you want to delete this achievement?')) {
        deleteMutation.mutate(id);
      }
    },
    [deleteMutation]
  );

  const handleDeleteRows = useCallback(() => {
    if (window.confirm(`Are you sure you want to delete ${selected.length} achievements?`)) {
      bulkDeleteMutation.mutate(selected);
    }
  }, [selected, bulkDeleteMutation]);

  const handleEditRow = useCallback(
    (achievement: Achievement) => {
      navigate(`/admin/achievements/${achievement.id}/edit`);
    },
    [navigate]
  );

  const handleNewAchievement = useCallback(() => {
    navigate('/admin/achievements/new');
  }, [navigate]);

  // Filter achievements
  const filteredAchievements = achievements.filter((achievement) => {
    const matchesName =
      achievement.type.toLowerCase().includes(filterName.toLowerCase()) ||
      achievement.year.toString().includes(filterName) ||
      achievement.threshold.toString().includes(filterName);
    const matchesType = !filterType || achievement.type === filterType;
    const matchesYear = !filterYear || achievement.year.toString() === filterYear;
    return matchesName && matchesType && matchesYear;
  });

  // Sort achievements
  const sortedAchievements = [...filteredAchievements].sort((a, b) => {
    const aValue = a[orderBy as keyof Achievement];
    const bValue = b[orderBy as keyof Achievement];

    if (aValue === null || aValue === undefined) return 1;
    if (bValue === null || bValue === undefined) return -1;

    if (order === 'asc') {
      return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
    }
    return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
  });

  // Paginate
  const paginatedAchievements = sortedAchievements.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const notFound = !isLoading && filteredAchievements.length === 0;

  return (
    <DashboardContent>
      <Box display="flex" alignItems="center" mb={5}>
        <Typography variant="h4" flexGrow={1}>
          Achievements
        </Typography>
        <Button
          variant="contained"
          color="inherit"
          startIcon={<Iconify icon="mingcute:add-line" />}
          onClick={handleNewAchievement}
        >
          Create Achievement
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          Failed to load achievements: {(error as Error).message}
        </Alert>
      )}

      <Card>
        <AchievementTableToolbar
          numSelected={selected.length}
          filterName={filterName}
          onFilterName={handleFilterByName}
          onDeleteRows={handleDeleteRows}
          onFilterType={handleFilterType}
          filterType={filterType}
          onFilterYear={handleFilterYear}
          filterYear={filterYear}
          availableYears={availableYears}
        />

        <Scrollbar>
          <TableContainer sx={{ overflow: 'unset' }}>
            <Table sx={{ minWidth: 800 }}>
              <AchievementTableHead
                order={order}
                orderBy={orderBy}
                rowCount={filteredAchievements.length}
                numSelected={selected.length}
                onSort={handleSort}
                onSelectAllRows={handleSelectAllClick}
                headLabel={[
                  { id: 'type', label: 'Type', width: '150px' },
                  { id: 'year', label: 'Year', align: 'center', width: '100px' },
                  { id: 'threshold', label: 'Threshold', align: 'center', width: '120px' },
                  { id: 'locked_badge', label: 'Locked Badge', width: '120px' },
                  { id: 'unlocked_badge', label: 'Unlocked Badge', width: '120px' },
                  { id: 'points_reward', label: 'Points', align: 'center', width: '100px' },
                  { id: 'is_active', label: 'Status', width: '100px' },
                  { id: '', label: 'Actions', width: '100px' },
                ]}
              />
              <TableBody>
                {isLoading ? (
                  <tr>
                    <td colSpan={9} style={{ textAlign: 'center', padding: '40px' }}>
                      <CircularProgress />
                    </td>
                  </tr>
                ) : (
                  paginatedAchievements.map((row) => (
                    <AchievementTableRow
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
                  emptyRows={emptyRows(page, rowsPerPage, filteredAchievements.length)}
                />

                {notFound && <TableNoData searchQuery={filterName} />}
              </TableBody>
            </Table>
          </TableContainer>
        </Scrollbar>

        <TablePagination
          component="div"
          page={page}
          count={filteredAchievements.length}
          rowsPerPage={rowsPerPage}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[5, 10, 25]}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Card>
    </DashboardContent>
  );
}
