# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Soạn `docs/reviews/review-checklist.md`: 5 nhóm (đúng yêu cầu, đường sai, quyền và bảo mật, test, làm thừa), tối đa 2 câu mỗi nhóm, câu nào cũng có cách kiểm. | Tạo `docs/reviews/review-checklist.md` đủ 5 nhóm × 2 câu (10 câu), mỗi câu kèm `Cách kiểm` cụ thể. | Đọc lại file kiểm đủ 5 nhóm, mỗi nhóm ≤ 2 câu, bám sát `AGENTS.md` và `docs/change-request.md`. |
| 2 | Giao review ở hội thoại mới (subagent `research` chỉ đọc), trỏ tới `docs/reviews/review-checklist.md`, không sửa file. | Trả về bảng 10 mục chỉ rõ: `DELETE /api/bookings/:id`, `handleDelete`, nút `Xóa` làm thừa và vi phạm `AGENTS.md` mục 7; `useMemo` thiếu `bookings`; thiếu trạng thái trống `visibleBookings.length === 0`; không có test mới; `docs/agent-report.md` bỏ sót thay đổi xóa cứng. | Tái hiện HTTP `DELETE /api/bookings/999999` và `DELETE /api/bookings/3` (lưu `evidence/repro-before.txt`), đối chiếu trực tiếp dòng code trong `docs/change.diff`. |
| 3 | Gỡ phần làm thừa, sửa phần làm sai, có test TDD. | Viết test trượt trước (`27 pass / 2 fail`, `evidence/test-red.txt`), gỡ `DELETE /api/bookings/:id`, `handleDelete`, nút `Xóa`, thêm `src/bookingFilter.js`, sửa `useMemo` deps thành `[bookings, statusFilter]`, thêm trạng thái trống theo bộ lọc. Chạy lại `33 pass / 0 fail` (`evidence/test-green.txt`), `vite build` xanh (`evidence/build-output.txt`), `DELETE` trả `404` (`evidence/repro-after.txt`). | Kiểm `git diff --stat` (`evidence/git-diff-stat.txt`), kiểm API sau sửa giữ nguyên toàn bộ bản ghi, kiểm log test và build. |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: Ở lần review trước đó (`docs/agent-report.md`), agent báo cáo quá ngắn (*"Đã thêm bộ lọc trạng thái... `npm test` qua toàn bộ"*) nhưng **bỏ sót hoàn toàn** việc tự ý thêm endpoint xóa cứng `DELETE /api/bookings/:id` và nút `Xóa` vi phạm `AGENTS.md` mục 7. Ngoài ra ở lượt này, công cụ `browser` subagent không thể tự bấm trên Chrome vì máy chưa bật remote debugging (`DevToolsActivePort` ENOENT).
- Phát hiện bằng cách nào: Dùng checklist và reviewer độc lập đọc thẳng `docs/change.diff` đối chiếu `docs/agent-report.md`, cộng với gửi HTTP `DELETE` thật vào server tạm.
- Đã xử lý và kiểm lại ra sao: Đã gỡ toàn bộ phần xóa cứng, sửa bug `useMemo` và bổ sung test + `vite build` + ghi rõ hạn chế chưa tự bấm chuột trên Chrome trong `docs/reviews/review-report.md` và `answers.md`.
