import React from 'react';
import { Box, Typography, Paper, Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material';

const orders = [
  { id: 'ORD123', date: '2024-06-01', status: 'Delivered', total: '₹12,499' },
  { id: 'ORD124', date: '2024-06-05', status: 'Shipped', total: '₹7,999' },
  { id: 'ORD125', date: '2024-06-10', status: 'Processing', total: '₹2,499' },
];

const OrderHistory = () => (
  <Box sx={{ maxWidth: 700, mx: 'auto', mt: 6 }}>
    <Paper sx={{ p: 4 }}>
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 700 }}>Order History</Typography>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Order ID</TableCell>
            <TableCell>Date</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Total</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {orders.map(order => (
            <TableRow key={order.id}>
              <TableCell>{order.id}</TableCell>
              <TableCell>{order.date}</TableCell>
              <TableCell>{order.status}</TableCell>
              <TableCell>{order.total}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  </Box>
);

export default OrderHistory; 