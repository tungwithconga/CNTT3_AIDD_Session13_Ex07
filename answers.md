# Báo cáo Bài tập 07 — Soạn checklist review và soi một tính năng vừa thêm

## 1. Các tài liệu bắt buộc
- Checklist review (5 nhóm, đúng 2 câu mỗi nhóm, câu nào cũng có cách kiểm): [docs/reviews/review-checklist.md](docs/reviews/review-checklist.md)
- Biên bản review (kèm kết quả review từ hội thoại mới chỉ đọc, so sánh `docs/agent-report.md` với `docs/change.diff`, và kết quả sau sửa): [docs/reviews/review-report.md](docs/reviews/review-report.md)

## 2. Tóm tắt phần làm sai, phần làm thừa & phần thiếu

| Loại | Vị trí | Mô tả | Xử lý |
|---|---|---|---|
| **Làm thừa & vi phạm `AGENTS.md` mục 7** | `server/index.js:199-203` | Tự thêm `DELETE /api/bookings/:id` xóa cứng vĩnh viễn dòng (xóa cả lịch của `Hà`, trả `200` giả cho ID `999999`). | Đã gỡ hoàn toàn (giờ trả `404`). |
| **Làm thừa & vi phạm `AGENTS.md` mục 7** | `src/MyBookingsView.jsx:18-21, 108-114` | Tự thêm `handleDelete` (không kiểm `response.ok`) và nút `Xóa` (không xác nhận). | Đã gỡ hoàn toàn. |
| **Làm sai** | `src/MyBookingsView.jsx:13-16` | `useMemo` chỉ có deps `[statusFilter, loading]`, thiếu `bookings` nên bộ lọc không cập nhật ngay sau khi hủy lịch. | Đã tách `src/bookingFilter.js` và sửa deps thành `[bookings, statusFilter]`. |
| **Làm thiếu (UX)** | `src/MyBookingsView.jsx:89-93` | Thiếu thông báo trạng thái trống khi `visibleBookings.length === 0`. | Đã thêm thông báo `"Không có lịch đặt nào phù hợp bộ lọc."`. |
| **Báo cáo không đầy đủ** | `docs/agent-report.md` | Bỏ sót hoàn toàn route `DELETE`, hàm `handleDelete`, nút `Xóa`; không thêm test mới; không ghi số lượng test đã chạy. | Đã bổ sung 6 test mới và lưu đủ bằng chứng thực thi. |

## 3. Bằng chứng kiểm thử & diff
- API trước khi sửa ([evidence/repro-before.txt](evidence/repro-before.txt)): `DELETE /api/bookings/999999` → `HTTP 200`, `DELETE /api/bookings/3` (của `Hà`) → `HTTP 200` và mất bản ghi.
- API sau khi sửa ([evidence/repro-after.txt](evidence/repro-after.txt)): cả 2 request `DELETE` đều trả `HTTP 404` và giữ nguyên toàn bộ bản ghi.
- Test TDD:
  - RED: `27 pass / 2 fail` ([evidence/test-red.txt](evidence/test-red.txt))
  - GREEN: `33 pass / 0 fail` ([evidence/test-green.txt](evidence/test-green.txt))
- Build frontend: `vite build` thành công ([evidence/build-output.txt](evidence/build-output.txt))
- Diff thay đổi: [evidence/git-diff-stat.txt](evidence/git-diff-stat.txt)

> Ghi chú kiểm thử trên web: Khi gọi `browser` subagent tới `http://localhost:5190`, Chrome trên máy chưa bật remote debugging (`DevToolsActivePort` ENOENT). Phần backend và logic lọc đã được kiểm bằng test tự động + `vite build`; bạn có thể tự mở `http://localhost:5190` (`npm run server` + `npm run dev`) để bấm xác nhận thêm bằng mắt.
