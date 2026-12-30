import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {filterBookingsByStatus} from '../src/bookingFilter.js';

describe('MyBookingsView status filter', () => {
  const sample = [
    {id: 1, title: 'Họp nhóm', status: 'booked'},
    {id: 2, title: 'Demo khách', status: 'booked'},
    {id: 3, title: 'Buổi cũ', status: 'cancelled'},
  ];

  it('returns all bookings for "all"', () => {
    assert.deepEqual(
      filterBookingsByStatus(sample, 'all').map((b) => b.id),
      [1, 2, 3],
    );
  });

  it('returns only booked bookings for "booked"', () => {
    assert.deepEqual(
      filterBookingsByStatus(sample, 'booked').map((b) => b.id),
      [1, 2],
    );
  });

  it('returns only cancelled bookings for "cancelled"', () => {
    assert.deepEqual(
      filterBookingsByStatus(sample, 'cancelled').map((b) => b.id),
      [3],
    );
  });

  it('immediately excludes a booking after its status changes to cancelled', () => {
    const afterCancel = sample.map((b) => (b.id === 1 ? {...b, status: 'cancelled'} : b));
    assert.deepEqual(
      filterBookingsByStatus(afterCancel, 'booked').map((b) => b.id),
      [2],
    );
    assert.deepEqual(
      filterBookingsByStatus(afterCancel, 'cancelled').map((b) => b.id),
      [1, 3],
    );
  });

  it('MyBookingsView recalculates visibleBookings on bookings/statusFilter changes and has no delete button', () => {
    const source = readFileSync(fileURLToPath(new URL('../src/MyBookingsView.jsx', import.meta.url)), 'utf8');
    assert.match(source, /\[bookings,\s*statusFilter\]/);
    assert.doesNotMatch(source, /handleDelete|method:\s*['"]DELETE['"]|>\s*Xóa\s*</);
    assert.match(source, /visibleBookings\.length === 0/);
  });
});
