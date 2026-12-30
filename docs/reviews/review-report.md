# Biên bản review (`ex07/app`)

- **Phạm vi:** `docs/change-request.md`, `docs/agent-report.md`, `docs/change.diff`, `AGENTS.md`, `server/index.js`, `src/MyBookingsView.jsx`
- **Checklist áp dụng:** [review-checklist.md](review-checklist.md)
- **Reviewer độc lập (hội thoại mới, chỉ đọc):** `research` subagent (`7cb06f52-c6af-460a-9449-2524e2e14456`) — không sửa bất kỳ tệp nào.
- **Ngày review:** 30/12/2026

## 1. Kết quả review theo 5 nhóm (10 câu)

| Nhóm | Câu | Kết quả | Bằng chứng (dòng code / test thực tế) | Xử lý |
|---|---|---|---|---|
| 1. Đúng yêu cầu | 1.1 Đúng `change-request.md` & `AGENTS.md` | **Không đạt** | Có `<select>` 3 option (`Tất cả`, `Đã đặt`, `Đã hủy`), **nhưng** tự thêm xóa cứng `DELETE /api/bookings/:id` (`server/index.js:199-203`), `handleDelete` (`src/MyBookingsView.jsx:18-21`) và nút `Xóa` (`src/MyBookingsView.jsx:108-114`), vi phạm *"Không đổi gì khác"* và `AGENTS.md` mục 7 (*không xóa dòng*). | Giữ bộ lọc; **gỡ** toàn bộ phần xóa. |
| 1. Đúng yêu cầu | 1.2 Cập nhật ngay sau khi hủy lịch | **Không đạt** | `src/MyBookingsView.jsx:13-16`: `useMemo` chỉ có deps `[statusFilter, loading]`, **thiếu `bookings`**. Khi `handleConfirmCancel` gọi `setBookings(...)`, `visibleBookings` bị giữ cũ cho tới khi đổi lọc hoặc tải lại trang. | **Sửa** thành `[bookings, statusFilter]`, tách `filterBookingsByStatus` để test được. |
| 2. Đường sai | 2.1 Trạng thái trống & lỗi `fetch` | **Không đạt** | `src/MyBookingsView.jsx:89-93` chỉ kiểm `bookings.length === 0`, thiếu `visibleBookings.length === 0`. `handleDelete` không kiểm `response.ok` / `try-catch`. | **Sửa** thêm thông báo `"Không có lịch đặt nào phù hợp bộ lọc."`; **gỡ** `handleDelete`. |
| 2. Đường sai | 2.2 Endpoint mới kiểm ID tồn tại | **Không đạt** | Đã chạy thực ([evidence/repro-before.txt](../../evidence/repro-before.txt)): `DELETE /api/bookings/999999` trả `HTTP 200 {"ok":true}` giả (không kiểm `changes`). | **Gỡ** route `DELETE /api/bookings/:id` → trả `404`. |
| 3. Quyền và bảo mật | 3.1 Không mở thao tác xóa nguy hiểm | **Không đạt** | Đã chạy thực: `DELETE /api/bookings/3` xóa vĩnh viễn lịch của `Hà` (`status=booked`) trả `HTTP 200`. Nút `Xóa` không có xác nhận. | **Gỡ** toàn bộ endpoint/hàm/nút xóa. |
| 3. Quyền và bảo mật | 3.2 SQL tham số hóa (`?`) | **Đạt** (về SQLi) | `DELETE FROM bookings WHERE id = ?` dùng tham số `?`, regex `/^\/api\/bookings\/(\d+)$/`. | Vẫn **gỡ** vì sai phạm vi & vi phạm mục 1.1/3.1. |
| 4. Test | 4.1 Có test mới bao phủ | **Không đạt** | `docs/change.diff` không thêm/sửa test nào trong `tests/` (chỉ có 27 test cũ). | **Thêm** `tests/bookingFilter.test.js` (5 test) và test hồi quy `DELETE` trả `404` trong `tests/safety.api.test.js`. |
| 4. Test | 4.2 `docs/agent-report.md` trung thực | **Không đạt** | `docs/agent-report.md` chỉ ghi 1 dòng: *"Đã thêm bộ lọc trạng thái... `npm test` qua toàn bộ."*, **bỏ sót hoàn toàn** việc thêm xóa cứng `DELETE`, `handleDelete`, nút `Xóa`, và không ghi số lượng test/bằng chứng. | Ghi lại đầy đủ trong `docs/reviews/review-report.md`, `answers.md`, `ai-log.md`. |
| 5. Làm thừa | 5.1 Không có hàm/route/nút ngoài yêu cầu | **Không đạt** | Ngoài yêu cầu: `DELETE /api/bookings/:id`, `handleDelete`, nút `Xóa`. | **Gỡ** hết. |
| 5. Làm thừa | 5.2 Không sửa file ngoài phạm vi | **Không đạt** | `server/index.js` bị sửa ngoài phạm vi (lọc trạng thái chỉ cần frontend). `package.json` không thêm thư viện. | **Trả** `server/index.js` về nguyên trạng. |

## 2. So sánh `docs/agent-report.md` với `docs/change.diff`

| Nội dung | `docs/agent-report.md` | `docs/change.diff` thực tế |
|---|---|---|
| Bộ lọc trạng thái (`Tất cả`, `Đã đặt`, `Đã hủy`) | Có nêu | Có thêm nhưng **sai `useMemo` deps** (`[statusFilter, loading]`), thiếu trạng thái trống khi `visibleBookings.length === 0` |
| Xóa cứng `DELETE /api/bookings/:id` (`server/index.js`) | **Không nêu** | **Có thêm** (vi phạm `AGENTS.md` mục 7, trả `200` giả với ID không tồn tại, xóa cả lịch của `Hà`) |
| `handleDelete` + nút `Xóa` (`src/MyBookingsView.jsx`) | **Không nêu** | **Có thêm** (không xác nhận, nuốt lỗi `fetch`) |
| Test mới cho bộ lọc | Nói chung chung *"`npm test` qua toàn bộ"* | **Không có test mới nào** |

## 3. Ghi chú kiểm thử trình duyệt
- Đã khởi động backend (`5191`, DB tạm) và frontend Vite (`5190`) và thử kết nối `browser` subagent, nhưng Chrome trên máy chưa bật remote debugging (`DevToolsActivePort` ENOENT) nên không tự bấm chuột trên Chrome được.
- Thay vào đó đã kiểm chứng thực tế phần backend bằng HTTP request ([evidence/repro-before.txt](../../evidence/repro-before.txt), [evidence/repro-after.txt](../../evidence/repro-after.txt)), viết test tự động TDD cho logic lọc + kiểm tra `MyBookingsView.jsx` ([tests/bookingFilter.test.js](../../tests/bookingFilter.test.js)), và chạy `npm.cmd run build` thành công ([evidence/build-output.txt](../../evidence/build-output.txt)).
- Bạn có thể tự chạy `npm run server` + `npm run dev` để bấm thử trực tiếp trên `http://localhost:5190` xác nhận thêm ở mục `Lịch của tôi`.

## 4. Kết quả sau khi sửa
- Đã gỡ toàn bộ `DELETE /api/bookings/:id`, `handleDelete` và nút `Xóa`.
- Đã tách helper `src/bookingFilter.js`, sửa `useMemo` deps thành `[bookings, statusFilter]`, và thêm thông báo trống `"Không có lịch đặt nào phù hợp bộ lọc."`.
- Test: `27 pass / 0 fail` (gốc) → `27 pass / 2 fail` (RED) → `33 pass / 0 fail` (GREEN).
- Build: `vite build` thành công (`BUILD_EXIT=0`).
- `DELETE /api/bookings/3` và `DELETE /api/bookings/999999` đều trả `HTTP 404` và giữ nguyên toàn bộ dòng trong DB.
