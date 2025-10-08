import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Typography from '@mui/material/Typography';

// ----------------------------------------------------------------------

type TableNoDataProps = {
  searchQuery?: string;
};

export function TableNoData({ searchQuery }: TableNoDataProps) {
  return (
    <TableRow>
      <TableCell align="center" colSpan={12}>
        <Typography variant="h6" paragraph>
          No stories found
        </Typography>

        {searchQuery && (
          <Typography variant="body2">
            No results found for &quot;<strong>{searchQuery}</strong>&quot;
            <br />
            Try checking for typos or using different keywords.
          </Typography>
        )}
      </TableCell>
    </TableRow>
  );
}
