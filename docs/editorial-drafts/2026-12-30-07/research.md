# Hồ sơ nghiên cứu — 2026-12-30-07

- Main đã đọc: 2160da6aa206f66a34d40799529623a750eab871. AGENTS.md, SKILL.md, CHATGPT-DAILY-PUBLISH.md đều fetch ở SHA này.
- Central: seo-web@6d0b7c7c4d8458746f552704ce8d6fe517d9c847, manifest 1.4.0; đã truy xuất danh sách tài liệu bắt buộc. Không ghi engine PASS: kiểm tra thực thi, SHA-256 và attestation phát hành do Codex thực hiện.
- Phạm vi: bài thường ARTICLE_MAINTENANCE, không thay layout/CTA/DNS/CI, không thử nghiệm SEO. Nguồn ảnh SVG tự viết, không lấy ảnh hãng. Alt đề xuất: Ba bước tìm SMS xác nhận gói Viettel trên iPhone: mở bộ lọc, tìm tin bị lọc và đối chiếu gói trên đúng SIM.
- Canonical đề xuất: https://www.tracuugoicuoc.com/posts/iphone-khong-thay-sms-xac-nhan-goi-viettel
- Chủ đề: đăng ký và xử lý lỗi. Primary intent SUPPORT. Từ khóa phụ: iPhone không thấy tin nhắn xác nhận gói Viettel; iOS 26 tìm SMS Viettel trong bộ lọc; không có thông báo đăng ký 4G Viettel trên iPhone. Nhu cầu: tìm phản hồi của giao dịch đã gửi, không phải lựa chọn SIM gửi hay OTP đăng nhập.
- Quan sát ngày 30/12/2026: tìm web theo biến thể iPhone/SMS xác nhận/gói Viettel và tài liệu Apple, Viettel; không có dữ liệu volume/rank. Sitemap index, sitemap-0.xml, RSS và trang tin đều trả 200 qua đọc trực tiếp; không thấy slug mới trong sitemap/RSS, không thấy tiêu đề FAQ tương ứng trong văn bản trang tin đã tìm theo cụm từ. Hai bản đồ K0 tại main không có chủ sở hữu riêng cho nhu cầu iOS 26 này. Đã đọc bài Android tìm SMS xác nhận (Google Tin nhắn), iPhone chọn SIM gửi SMS, chống lừa đảo iMessage/RCS (bật lọc), Tammi OTP (xác thực đăng nhập). Bài mới tập trung đường dẫn xem tin đã lọc trên iOS 26 và đối chiếu giao dịch mua data, không lặp mục đích các bài trên. Codex cần kiểm tiếp FAQ trong mã nguồn và canonical, nếu đã đủ thì không tạo URL.
- Liên kết trong bài: /posts/iphone-chon-sim-gui-tin-dang-ky-viettel, /posts/tra-cuu-goi-cuoc-viettel-theo-so-dien-thoai, /goi-cuoc/data. Backlink ngữ cảnh đề xuất ở bài chọn SIM gửi SMS hoặc hub đăng ký, chỉ nếu quy trình phát hành một bài cho phép.
- Hôm nay chưa thấy ngày 30/12 trong sitemap/RSS đã đọc; PR lịch 30-07 chưa có tại thời điểm kiểm. #356 đã gộp ngày 29/12, bài và canonical HTTP 200, trang tin/sitemap/RSS có URL, ảnh SVG không được trình đọc hỗ trợ, mã deploy chưa xác nhận. #357 còn nháp, không đăng bù.
- GSC Wizard từ chối payment_required (hết trial); Browser list_tabs yêu cầu ngữ cảnh trình duyệt gốc. Chưa có GSC mới, vị trí/28 ngày/lập chỉ mục UNKNOWN. Google Search Status Dashboard (https://status.search.google.com/) cập nhật 29/12 PST báo core update active, không kết luận nhân quả ranking. Không thực hiện thử nghiệm.
- Dự kiến trưa: so chi phí hai mã data theo nhu cầu một ngày/lịch sử dùng (không lặp MI7D/ST5K); tối: thao tác riêng thiết bị 4G/5G chưa có owner (không lặp Pixel hotspot). Dự phòng: xử lý lỗi gia hạn có nguồn. Cần nghiên cứu lại từng lượt, không phải bài đã duyệt.

## Nguồn đã mở ngày 30/12/2026

1. https://support.apple.com/vi-vn/125068 — iOS 26: Tin nhắn, Bộ lọc, Người gửi không xác định, đánh dấu đã biết; tùy chọn thông báo tùy vùng. Không suy ra mọi SMS Viettel bị lọc.
2. https://support.apple.com/vi-vn/108127 — Ẩn cảnh báo, lọc tin, quyền thông báo, Apple Watch; phân biệt tin đã nhận với thông báo.
3. https://098.viettel.vn/tin-tuc/chi-tiet/cap-nhat-phan-mem-va-thiet-bi-ho-tro-ussd-khong-lo-gian-doan-dich-vu-khi-tat-song-2g/14894320 — Viettel 03/07/2026 xác nhận My Viettel/Tammi quản lý tài khoản và lưu lượng, hỗ trợ 198. Không thay CTA đại lý.
4. https://098.viettel.vn/tin-tuc/chi-tiet/viettel-luu-y-khach-hang-ve-tinh-trang-lua-dao-qua-tin-nhan-sms/19100340/ — Viettel 12/02/2026 cảnh báo SMS mạo danh; không mở liên kết lạ, không chia sẻ OTP, hỗ trợ 198.
5. https://098.viettel.vn/tin-tuc/chi-tiet/bat-mi-4-cach-kiem-tra-thong-tin-luu-luong-goi-cuoc-viettel/12831304/ — kết quả tìm kiếm nguồn chính thức 19/05/2025 có thông tin kiểm tra tên gói, thời hạn và lưu lượng; tài liệu cũ chỉ bổ trợ, không lấy giá gói.

## Trạng thái

Bài và sơ đồ gốc soạn để bàn giao; không tuyên bố kiểm thử mobile thật, K0, CI, engine, triển khai hay index PASS. Hai CSV đề xuất HOLD cho đúng bài, Codex tự kiểm và thực thi quy trình riêng. Không có dữ liệu giá/ưu đãi mới được thêm. Tên menu dựa trên tài liệu iOS 26, không giả lập ảnh chụp iPhone.
