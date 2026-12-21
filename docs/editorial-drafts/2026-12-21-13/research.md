# Hồ sơ biên tập — 2026-12-21-13

- Trạng thái: HOLD, chỉ bản thảo; không đưa vào thư mục xuất bản.
- Main tại lúc đọc: 664eba7d4d733d7e5c8a5bf37a9264440c130afd. Central manifest 1.4.0: seo-web@6d0b7c7c4d8458746f552704ce8d6fe517d9c847. Đã truy xuất các tài liệu bắt buộc, nhưng chưa hoàn tất attestation SHA-256/central engine; không tuyên bố Bootstrap hoặc engine PASS.
- URL đề xuất: https://www.tracuugoicuoc.com/posts/tai-tep-lon-qua-4g-viettel-5g10-5g20
- Nhu cầu: quyết định mua thêm data khi biết kích thước một tệp, so sánh thời hạn của hai gói cùng 6GB. Truy vấn khảo sát 21/12: gói data Viettel tải file lớn cập nhật phần mềm 5G10 5G20 dung lượng; kết quả chủ yếu là trang gói. Không có volume/GSC mới; nhu cầu là giả thuyết biên tập.
- Đối chiếu RSS (201 bài), sitemap-0 (252 URL), bản đồ intent/ownership. Chủ sở hữu hiện có: bài 1 ngày, 3 ngày, dự phòng khi mất mạng, phát Wi-Fi cho laptop, gửi video gốc/nén. Đề xuất phân biệt tải một tệp đã biết dung lượng với mua gói theo thời gian chuyến đi, nhưng cần xác minh gap và K0 riêng; không nhân bản, không tự nâng HOLD.
- Nguồn mở ngày 21/12/2026:
  1. https://www.viettel.vn/vx/di-dong/goi-data/5G10 — 10.000đ, 6GB đến 24h cùng ngày, gia hạn ngày; nguồn trực tiếp ghi đăng ký 5G10 gửi 191, HUY 5G10 gửi 191, HUYDATA 5G10 gửi 191.
  2. https://www.viettel.vn/vx/di-dong/goi-data/5G20 — 20.000đ, 6GB/3 ngày, gia hạn 3 ngày; nguồn ghi đăng ký 5G20 gửi 191, HUY 5G20 gửi 191, HUYDATA 5G20 gửi 191. Không xác minh được điều kiện cụ thể theo loại SIM.
  3. https://shop.viettel.vn/tin-tuc/chi-tiet/viettel-ra-mat-goi-cuoc-4g5g-moi-chi-tu-7k-vnd/15028584/ — thông báo 06/03/2025 có mô tả 5G10 dành cho trả trước/trả sau, không bảo đảm quyền đăng ký hiện tại.
  4. https://www.viettel.vn/vx/ho-tro/cau-hoi-thuong-gap/ — kiểm tra quyền lợi/gói qua tài khoản web Viettel.
- CTA đại lý GB gửi 290 giữ nguyên, không đánh đồng với cú pháp trực tiếp 191. Không thực hiện giao dịch. Không đưa ưu đãi Tammi xu tạm thời vào bài.
- Các phép tính là ví dụ, không phải đo thực tế. SVG nguyên gốc tự vẽ, không sao chép ảnh.
- Link nội bộ /goi-cuoc/5g10, /goi-cuoc/5g20, /goi-cuoc/data trả 200, self-canonical. Bài USB có trong RSS/sitemap; cần kiểm tra link chi tiết và link ngược từ bài phù hợp nếu được duyệt.
- GSC Wizard payment_required, trình duyệt trực tiếp thiếu context; 28v28 và URL Inspection UNKNOWN.
- Giới hạn hôm nay: RSS có 43 mục ngày 21/12, trùng 43 file bài mới trong diff main 55a5a4dd... tới 664eba7d... và 43 URL sitemap. Không đăng thêm. Chưa xác minh từng URL/ảnh, mã deployment/giờ phát hành; không tính các mục đó là thành quả của lịch.
- PR #149 mở, mergeable=false, 0 review, CI Website OS failure; URL live 404. Không nhập nhánh cũ.
- Google Search Status Dashboard quan sát 21/12/2026 có sự cố ranking Active bắt đầu 16/12/2026, nhãn hiển thị January 2027 core update; không suy luận biến động thứ hạng.
- K0 riêng, QA build/HTML/ảnh/mobile, human review, owner approval và Cloudflare exact deployment chưa đạt/xác minh. AGENTS.md tại main vẫn có đoạn Vercel lịch sử mâu thuẫn với hướng dẫn đăng hằng ngày; áp dụng chỉ Cloudflare theo chỉ đạo chủ site, không sửa cấu hình.
