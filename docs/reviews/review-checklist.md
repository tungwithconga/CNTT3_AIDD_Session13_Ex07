# Checklist review tính năng (web Đặt phòng họp)

Áp dụng khi review thay đổi trên `ex07/app`, đối chiếu `docs/change-request.md`, `AGENTS.md`, `docs/agent-report.md` và `docs/change.diff`.

## 1. Đúng yêu cầu

1. **Thay đổi có đáp ứng đúng từng yêu cầu trong `docs/change-request.md` và giữ đúng quy tắc trong `AGENTS.md` không?**
   - **Cách kiểm:** Đọc `docs/change-request.md`, kiểm từng option/nhãn trên màn `Lịch của tôi` (`Tất cả`, `Đã đặt`, `Đã hủy`), đối chiếu từng điều trong `AGENTS.md` (đặc biệt mục 7: hủy lịch chỉ đổi trạng thái, không xóa dòng).
2. **Dữ liệu hiển thị trên giao diện có cập nhật ngay sau mỗi thao tác thay đổi trạng thái (như hủy lịch) mà không cần tải lại trang không?**
   - **Cách kiểm:** Mở màn `Lịch của tôi`, chọn bộ lọc `Đã đặt` (và `Tất cả`), hủy một lịch rồi quan sát ngay danh sách thẻ và nhãn trạng thái trên màn hình trước khi bấm F5; đọc dependency của `useMemo`/`useEffect` trong `src/MyBookingsView.jsx`.

## 2. Đường sai

1. **Khi không có bản ghi nào khớp bộ lọc hoặc API lỗi, giao diện/API có xử lý rõ ràng thay vì im lặng hoặc hiện sai không?**
   - **Cách kiểm:** Chọn bộ lọc `Đã hủy` khi chưa có lịch hủy nào và quan sát trạng thái trống; đọc các lời gọi `fetch` trong diff xem có kiểm tra `response.ok` và hiển thị lỗi tiếng Việt không.
2. **Mọi endpoint mới hoặc sửa đổi trong `server/index.js` có kiểm tra ID tồn tại và trả mã lỗi hợp lý (`400`/`404`) thay vì trả `200` giả không?**
   - **Cách kiểm:** Gọi endpoint mới với ID không tồn tại (ví dụ `999999`) và kiểm mã HTTP trả về cũng như kiểm code xử lý kết quả truy vấn DB trong `docs/change.diff`.

## 3. Quyền và bảo mật

1. **Thay đổi có vô tình mở ra thao tác nguy hiểm (như xóa vĩnh viễn dữ liệu của bất kỳ người nào) mà không có xác nhận hoặc kiểm tra hợp lý không?**
   - **Cách kiểm:** Tìm các method `DELETE`, câu SQL `DELETE FROM`, hoặc nút xóa mới trong `docs/change.diff`; thử gửi request trực tiếp tới endpoint đó (kèm kiểm xem lịch người khác như `Hà` có bị xóa mất không).
2. **Truy vấn SQL mới có dùng tham số (`?`) thay vì ghép chuỗi trực tiếp từ input người dùng không?**
   - **Cách kiểm:** Kiểm tra toàn bộ lệnh `db.prepare(...)` thêm/sửa trong `docs/change.diff` xem giá trị từ URL/body có truyền qua tham số `?` không.

## 4. Test

1. **Có test mới nào bao phủ hành vi vừa thêm (và kiểm chứng cả đường lỗi/hủy sau khi lọc) không?**
   - **Cách kiểm:** Kiểm danh sách file thay đổi trong `docs/change.diff` và thư mục `tests/`; chạy `npm test` và đọc kỹ số lượng test so với trước khi thay đổi.
2. **Báo cáo `docs/agent-report.md` có trung thực và nêu đủ những gì đã chạy kiểm chứng, không bỏ sót thay đổi rủi ro không?**
   - **Cách kiểm:** So từng câu trong `docs/agent-report.md` với từng hunk của `docs/change.diff` để tìm hành vi/endpoint có trong diff nhưng không được nêu trong báo cáo.

## 5. Làm thừa

1. **Có endpoint API, câu lệnh SQL, hàm hoặc nút giao diện nào không được yêu cầu trong `docs/change-request.md` không?**
   - **Cách kiểm:** Liệt kê mọi hàm, route API và phần tử UI mới trong `docs/change.diff`, đánh dấu mục nào phục vụ trực tiếp yêu cầu lọc trạng thái, mục nào nằm ngoài yêu cầu ("Không đổi gì khác").
2. **Có tệp, thư viện hay đoạn refactor nào bị sửa ngoài phạm vi nhiệm vụ không?**
   - **Cách kiểm:** Đọc danh sách file ở đầu `docs/change.diff` và kiểm `package.json`, đảm bảo chỉ đúng các file cần thiết cho yêu cầu thay đổi.
