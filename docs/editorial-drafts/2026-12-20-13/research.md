> **Bản thảo đang chờ duyệt (HOLD).** Đối chiếu với trang nhóm combo và kiểm tra lại quyền lợi thoại của từng mã gói. Các ghi chú bên dưới phản ánh thời điểm nghiên cứu. Khi phát hành, đọc lại trạng thái GitHub và nguồn hiện hành.

# HOLD — hồ sơ đề xuất 20/12/2026 13h

- Nguồn chính: https://www.viettel.vn/vx/di-dong/goi-data/5G29 và https://www.viettel.vn/vx/di-dong/goi-data/5G50. Truy xuất live bằng Firecrawl: cả hai HTTP 200; đọc trực tiếp giá, chu kỳ, quyền lợi, gia hạn, đăng ký 191, hủy gia hạn 191. Không suy diễn eligibility trả trước/trả sau hay miễn data TV360.
- SERP 20/12: truy vấn "Viettel 5G29 5G50 gói combo đi công tác 3 5 ngày 6GB gọi"; xuất hiện danh mục Viettel và trang gói riêng. Không có bằng chứng volume/KD/CTR. UNKNOWN. Intent đề xuất: so sánh hai combo theo hạn mức thoại và thời gian, không phải đăng ký mã riêng.
- Sitemap live HTTP 200 có 203 URL theo danh mục đã đọc; hai trang gói 5g29, 5g50 và danh mục combo trả 200, canonical đúng. Không thấy slug so sánh riêng trong sitemap; chưa xác nhận toàn bộ nội dung lịch sử, đặc biệt các slug b4-review. PR #153 đã có so sánh data 3 ngày, #156 so sánh data 7 ngày: không dùng lại intent đó; rủi ro chồng lấn với bài combo cũ và #153 cần review. Nếu không chứng minh độc lập, bổ sung bảng vào canonical /goi-cuoc/combo thay vì tạo URL.
- K0 local .website-os/evidence/k0-decision-record.yml chỉ PASS kiến trúc đã duyệt, expansion mới HOLD. Đã truy xuất central manifest v1.4.0, AGENTS, 14 tài liệu còn lại (gồm lab handbook), chưa xác minh SHA-256 đầy đủ hoặc chạy central engine. Không tuyên bố bootstrap/engine PASS.
Search Console chưa có dữ liệu mới được xác minh.
- Base nhánh cloudflare/live-20261220-esim (9ad19a70ca7b1947fd3a192b9b0421d1184a23e4 — xem SHA chính xác trong PR #161). Các PR #159–161 ghi nhận các lần cập nhật live ngày 20/12; không ghi đè bằng main cũ.
- Ảnh SVG nguyên gốc, không có script/ảnh ngoài. Chưa kiểm tra render mobile bằng trình duyệt. Không build hay deploy từ thư mục draft. Chưa phê duyệt canonical hoặc release.
- Không sửa CTA GB/290. Khi được duyệt: liên kết từ /goi-cuoc/combo và hai trang gói theo ngữ cảnh, kiểm tra HTML/sitemap, review, CI, exact-SHA Cloudflare. Chưa đăng.
