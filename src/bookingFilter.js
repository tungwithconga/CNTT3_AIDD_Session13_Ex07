export function filterBookingsByStatus(bookings, statusFilter) {
  return bookings.filter((booking) => statusFilter === 'all' || booking.status === statusFilter);
}
