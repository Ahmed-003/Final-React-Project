import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
  Switch,
  FormControlLabel,
  Box,
  Typography,
  Button,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const StudentsTable = ({ rows, columns, heading, buttonText, buttonPath }) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [dense, setDense] = useState(true);

  const navigate = useNavigate();

  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
  const handleDenseToggle = (event) => setDense(event.target.checked);

  const handleButtonClick = () => {
    if (buttonPath) navigate(buttonPath);
  };

  return (
    <Paper sx={{ width: "100%", overflowX: "auto", p: 2, mt: 4 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
        <Typography
          variant="h1"
          sx={{
            fontSize: "22px",
            fontWeight: 600,
            color: "#1976d2",
            fontFamily: "Roboto, sans-serif",
            letterSpacing: "0.5px",
            lineHeight: 1.4,
          }}
        >
          {heading}
        </Typography>

        {buttonText && buttonPath && (
          <Button variant="contained" color="primary" onClick={handleButtonClick}>
            {buttonText}
          </Button>
        )}
      </Box>

      <TableContainer sx={{ minWidth: 600 }}>
        <Table size={dense ? "small" : "medium"}>
          <TableHead>
            <TableRow>
              {columns.map((col) => (
                <TableCell key={col.field}>{col.headerName}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row) => (
                <TableRow key={row.id}>
                  {columns.map((col) => (
                    <TableCell key={col.field}>{row[col.field]}</TableCell>
                  ))}
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", px: 2, mt: 2 }}>
        <FormControlLabel
          control={<Switch checked={dense} onChange={handleDenseToggle} />}
          label="Dense"
        />
        <TablePagination
          component="div"
          count={rows.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[5, 10, 20]}
        />
      </Box>
    </Paper>
  );
};

export default StudentsTable;
