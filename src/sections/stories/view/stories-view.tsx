import type { Story, StoryFilters, StoryListItem } from 'src/types/story.types';

import { useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import TableBody from '@mui/material/TableBody';
import Typography from '@mui/material/Typography';
import TableContainer from '@mui/material/TableContainer';
import TablePagination from '@mui/material/TablePagination';
import CircularProgress from '@mui/material/CircularProgress';

import { DashboardContent } from 'src/layouts/dashboard';
import { storiesService } from 'src/services/stories.service';

import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';

import * as utils from '../utils';
import { TableNoData } from '../table-no-data';
import { StoryTableRow } from '../story-table-row';
import { StoryTableHead } from '../story-table-head';
import { TableEmptyRows } from '../table-empty-rows';
import { StoryFormDialog } from '../story-form-dialog';
import { StoryTableToolbar } from '../story-table-toolbar';
import { StoryDetailDialog } from '../story-detail-dialog';

// ----------------------------------------------------------------------

export function StoriesView() {
  const [loading, setLoading] = useState(false);
  const [stories, setStories] = useState<StoryListItem[]>([]);
  const [totalStories, setTotalStories] = useState(0);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [orderBy, setOrderBy] = useState('created_at');
  const [order, setOrder] = useState<'asc' | 'desc'>('desc');
  const [selected, setSelected] = useState<string[]>([]);
  const [filterName, setFilterName] = useState('');
  const [filters, setFilters] = useState<StoryFilters>({
    search: '',
    ageGroup: '',
    accessLevel: '',
    status: '',
    batchNumber: '',
  });
  const [formOpen, setFormOpen] = useState(false);
  const [editingStory, setEditingStory] = useState<Story | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [viewingStory, setViewingStory] = useState<Story | null>(null);

  const fetchStories = useCallback(async () => {
    try {
      setLoading(true);
      const response = await storiesService.getAll({
        page: page + 1,
        limit: rowsPerPage,
        search: filterName,
        age_group: (filters.ageGroup as any) || undefined,
        access_level: (filters.accessLevel as any) || undefined,
        status: (filters.status as any) || undefined,
        batch_number: filters.batchNumber || undefined,
        sort_by: orderBy,
        sort_order: order.toUpperCase() as 'ASC' | 'DESC',
      });

      setStories(response.data);
      setTotalStories(response.total);
    } catch (error) {
      console.error('Failed to fetch stories:', error);
    } finally {
      setLoading(false);
    }
  }, [page, rowsPerPage, filterName, filters, orderBy, order]);

  useEffect(() => {
    fetchStories();
  }, [fetchStories]);

  const handleSort = useCallback(
    (id: string) => {
      const isAsc = orderBy === id && order === 'asc';
      setOrder(isAsc ? 'desc' : 'asc');
      setOrderBy(id);
    },
    [order, orderBy]
  );

  const handleSelectAllRows = useCallback(
    (checked: boolean) => {
      if (checked) {
        const newSelecteds = stories.map((n) => n.id);
        setSelected(newSelecteds);
        return;
      }
      setSelected([]);
    },
    [stories]
  );

  const handleSelectRow = useCallback(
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
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  }, []);

  const handleFilterName = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFilterName(event.target.value);
    setPage(0);
  };

  const handleFilterChange = (field: keyof StoryFilters, value: string) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
    setPage(0);
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      ageGroup: '',
      accessLevel: '',
      status: '',
      batchNumber: '',
    });
    setFilterName('');
    setPage(0);
  };

  const handleOpenForm = () => {
    setEditingStory(null);
    setFormOpen(true);
  };

  const handleViewRow = async (id: string) => {
    try {
      const response = await storiesService.getById(id);
      // Handle wrapped response - extract data if it's wrapped
      const story = (response as any).data || response;
      setViewingStory(story);
      setDetailOpen(true);
    } catch (error) {
      console.error('Failed to fetch story:', error);
    }
  };

  const handleEditRow = async (id: string) => {
    try {
      const response = await storiesService.getById(id);
      // Handle wrapped response - extract data if it's wrapped
      const story = (response as any).data || response;
      setEditingStory(story);
      setFormOpen(true);
    } catch (error) {
      console.error('Failed to fetch story:', error);
    }
  };

  const handleCloseForm = () => {
    setFormOpen(false);
    setEditingStory(null);
  };

  const handleCloseDetail = () => {
    setDetailOpen(false);
    setViewingStory(null);
  };

  const handleEditFromDetail = () => {
    if (viewingStory) {
      setEditingStory(viewingStory);
      setDetailOpen(false);
      setViewingStory(null);
      setFormOpen(true);
    }
  };

  const handleDeleteRow = async (id: string) => {
    try {
      await storiesService.delete(id);
      fetchStories();
      setSelected(selected.filter((selectedId) => selectedId !== id));
    } catch (error) {
      console.error('Failed to delete story:', error);
    }
  };

  const handleBulkDelete = async () => {
    try {
      await storiesService.bulkDelete(selected);
      fetchStories();
      setSelected([]);
    } catch (error) {
      console.error('Failed to delete stories:', error);
    }
  };

  const handleFormSuccess = () => {
    fetchStories();
    setSelected([]);
  };

  const notFound = !loading && stories.length === 0;

  return (
    <DashboardContent>
      <Box display="flex" alignItems="center" mb={5}>
        <Typography variant="h4" flexGrow={1}>
          Stories
        </Typography>
        <Button
          variant="outlined"
          color="primary"
          onClick={() => window.location.href = '/stories/batch-order'}
          sx={{ mr: 2 }}
        >
          📊 Batch Order
        </Button>
        <Button
          variant="contained"
          color="inherit"
          startIcon={<Iconify icon="mingcute:add-line" />}
          onClick={handleOpenForm}
        >
          New Story
        </Button>
      </Box>

      <Card>
        <StoryTableToolbar
          numSelected={selected.length}
          filterName={filterName}
          filters={filters}
          onFilterName={handleFilterName}
          onFilterChange={handleFilterChange}
          onResetFilters={handleResetFilters}
          onBulkDelete={handleBulkDelete}
        />

        <Scrollbar>
          <TableContainer sx={{ overflow: 'unset' }}>
            <Table sx={{ minWidth: 800 }}>
              <StoryTableHead
                order={order}
                orderBy={orderBy}
                rowCount={stories.length}
                numSelected={selected.length}
                onSort={handleSort}
                onSelectAllRows={handleSelectAllRows}
                headLabel={[
                  { id: 'title', label: 'Story' },
                  { id: 'age_group', label: 'Age Group' },
                  { id: 'access_level', label: 'Access' },
                  { id: 'status', label: 'Status' },
                  { id: 'images', label: 'Images', align: 'center' },
                  { id: 'views', label: 'Views', align: 'center' },
                  { id: 'likes', label: 'Likes', align: 'center' },
                  { id: '', label: '' },
                ]}
              />
              <TableBody>
                {loading ? (
                  <tr>
                    <td colSpan={10} style={{ textAlign: 'center', padding: '40px' }}>
                      <CircularProgress />
                    </td>
                  </tr>
                ) : (
                  <>
                    {stories.map((row) => (
                      <StoryTableRow
                        key={row.id}
                        row={row}
                        selected={selected.includes(row.id)}
                        onSelectRow={() => handleSelectRow(row.id)}
                        onViewRow={() => handleViewRow(row.id)}
                        onEditRow={() => handleEditRow(row.id)}
                        onDeleteRow={() => handleDeleteRow(row.id)}
                      />
                    ))}

                    <TableEmptyRows
                      height={68}
                      emptyRows={utils.emptyRows(page, rowsPerPage, stories.length)}
                    />

                    {notFound && <TableNoData searchQuery={filterName} />}
                  </>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Scrollbar>

        <TablePagination
          component="div"
          page={page}
          count={totalStories}
          rowsPerPage={rowsPerPage}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[5, 10, 25, 50]}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Card>

      <StoryFormDialog
        open={formOpen}
        story={editingStory}
        onClose={handleCloseForm}
        onSuccess={handleFormSuccess}
      />

      <StoryDetailDialog
        open={detailOpen}
        story={viewingStory}
        onClose={handleCloseDetail}
        onEdit={handleEditFromDetail}
      />
    </DashboardContent>
  );
}
