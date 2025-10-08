import type { User, CreateAdminUserDto } from 'src/types/user.types';

import { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import InputLabel from '@mui/material/InputLabel';
import DialogTitle from '@mui/material/DialogTitle';
import FormControl from '@mui/material/FormControl';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import CircularProgress from '@mui/material/CircularProgress';

import { UserRole } from 'src/types/user.types';

interface UserDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (data: CreateAdminUserDto) => Promise<void>;
  user?: User | null;
  loading?: boolean;
}

export function UserDialog({ open, onClose, onSave, user, loading = false }: UserDialogProps) {
  const [formData, setFormData] = useState<CreateAdminUserDto>({
    name: '',
    email: '',
    password: '',
    role: UserRole.USER,
  });
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (user) {
      // Edit mode - populate form with user data
      setFormData({
        name: user.name,
        email: user.email,
        password: '', // Don't show existing password
        role: user.role,
      });
    } else {
      // Create mode - reset form
      setFormData({
        name: '',
        email: '',
        password: '',
        role: UserRole.USER,
      });
    }
    setError('');
  }, [user, open]);

  const handleChange =
    (field: keyof CreateAdminUserDto) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | any) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
      setError('');
    };

  const handleSubmit = async () => {
    // Validation
    if (!formData.name) {
      setError('Name is required');
      return;
    }

    if (!user && !formData.email) {
      setError('Email is required for new users');
      return;
    }

    if (!user && !formData.password) {
      setError('Password is required for new users');
      return;
    }

    try {
      // When editing, only send allowed fields (name, role, status)
      // Email and password cannot be updated via this endpoint
      if (user) {
        const updateData = {
          name: formData.name,
          role: formData.role,
        };
        await onSave(updateData as any);
      } else {
        // When creating, send all fields
        await onSave(formData);
      }
      onClose();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to save user');
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>{user ? 'Edit User' : 'Create New Admin User'}</DialogTitle>
      <DialogContent>
        <Box sx={{ mt: 2 }}>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Stack spacing={3}>
            <TextField
              fullWidth
              label="Name"
              value={formData.name}
              onChange={handleChange('name')}
              required
              disabled={loading}
            />

            <TextField
              fullWidth
              label="Email"
              type="email"
              value={formData.email}
              onChange={handleChange('email')}
              required={!user}
              disabled={loading || !!user} // Email can't be changed in edit mode
              helperText={user ? 'Email cannot be changed' : ''}
            />

            {!user && (
              <TextField
                fullWidth
                label="Password"
                type="password"
                value={formData.password}
                onChange={handleChange('password')}
                required
                placeholder="Enter password"
                disabled={loading}
                helperText="Must be at least 8 characters with uppercase, lowercase, number and special character"
              />
            )}

            <FormControl fullWidth required disabled={loading}>
              <InputLabel>Role</InputLabel>
              <Select value={formData.role} onChange={handleChange('role')} label="Role">
                <MenuItem value={UserRole.USER}>User</MenuItem>
                <MenuItem value={UserRole.ADMIN}>Admin</MenuItem>
              </Select>
            </FormControl>
          </Stack>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={loading}>
          Cancel
        </Button>
        <Button onClick={handleSubmit} variant="contained" disabled={loading}>
          {loading ? <CircularProgress size={24} /> : user ? 'Update' : 'Create'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
