# Hồ sơ bản thảo — 2026-12-26-07
Trạng thái HOLD / chưa phát hành. Canonical đề xuất: https://www.tracuugoicuoc.com/posts/tammi-khong-nhan-otp-dang-nhap-viettel
Base main: e4bb75b0f47aa32de971fc0e2a021f57e5b3ed84
Website OS central: 6d0b7c7c4d8458746f552704ce8d6fe517d9c847, manifest 1.4.0. Đã truy xuất tài liệu trung tâm và hai tệp bắt buộc của dự án tại SHA cố định, nhưng chưa xác nhận đọc đầy đủ toàn bộ nội dung bắt buộc, SHA-256 attestation, verifier, engine; không ghi PASS.
Ngày đối chiếu: 26/12/2026, lượt 07h VN.

## Nguồn chính thức
- https://098.viettel.vn/tin-tuc/chi-tiet/tam-biet-my-viettel-bat-dau-hanh-trinh-moi-cung-viettel-tammi/12026648 — công bố 17/09/2026; xác nhận quy trình OTP, đường dẫn ứng dụng, tổng đài 198.
- https://098.viettel.vn/ho-tro-khach-hang — các kênh hỗ trợ.
- https://support.apple.com/vi-vn/118433 — kiểm tra đường dây và SIM, liên hệ nhà mạng khi lỗi SMS.
- https://support.google.com/messages/answer/9077245?hl=vi — kiểm tra tín hiệu, ứng dụng mặc định và người gửi bị chặn. Các phép thử trong bài là hướng dẫn phân loại lỗi, không phải kết quả kiểm thử trên thuê bao.
Không kiểm tra bằng giao dịch/SMS thật, không khẳng định giới hạn OTP, thời gian chờ, phí hoặc gói cụ thể.

## K0 sơ bộ và hàng chờ
Mục đích riêng: đăng nhập Tammi trên SIM trong nước không nhận OTP, khác quên mật khẩu, chuyển ứng dụng, OTP roaming và SMS xác nhận gói. Đã đối chiếu hai CSV ownership/intent, tìm GitHub, danh sách tin, sitemap-0 (340 URL, HTTP 200) và RSS (278 mục, HTTP 200; không có ngày 26/12). Chưa có K0 riêng PASS. Đề nghị xem lại mức trùng với bài quên mật khẩu trước khi duyệt. Link vào bài đề xuất từ bài chuyển Tammi nếu được duyệt. Ảnh SVG tự thiết kế, không phải ảnh chụp app; chưa QA mobile.
#149 vẫn mở, mergeable=false, 0 reviews; bài cùng canonical đã có trên main và live HTTP 200, không nhập nhánh cũ. SD90/SD120 đã có owner; bản so sánh bốn gói tiếp tục HOLD.
GSC Wizard subscription_required; browser trực tiếp không có phiên truy cập; số liệu 28/28, phát hiện, crawl, index UNKNOWN. Google Search Status Dashboard tại thời điểm đọc hiển thị core update Active từ 16/12/2026; không kết luận thứ hạng.
Dự kiến nhu cầu khác: trưa rà bản MyKID đang chờ, tối rà nội dung thiết bị mới có nguồn, dự phòng chỉ khi K0 đạt. Không tạo thêm bản thảo trong lượt này.
## Còn thiếu
K0 riêng, kiểm tra nguồn/link đầy đủ, attestation SHA-256, central verifier/engine, build, CI đúng bài, HTML và mobile thực tế, phê duyệt theo quy trình, Cloudflare Direct Upload từ main và bằng chứng SHA/URL/ảnh. Bản thảo ngoài thư mục xuất bản; không thay CTA MÃ_GÓI GB gửi 290, không thay workflow hoặc lịch. Ngày frontmatter là ngày dự kiến, cần cập nhật nếu xuất bản ngày khác.
