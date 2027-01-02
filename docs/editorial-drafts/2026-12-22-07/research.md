# Hồ sơ nguồn — 2026-12-22-07

Trạng thái: HOLD, chỉ bản nháp, không index/deploy.

- Main quan sát: da5ae9f1f9dfd84fb65d1438a979c59c0e68797c.
- Website OS: seo-web@6d0b7c7c4d8458746f552704ce8d6fe517d9c847, manifest 1.4.0. Đã truy xuất thứ tự tài liệu bắt buộc và lab; chưa lập attestation đủ chuẩn, chưa chạy verifier hoặc central engine. Không ghi PASS.
- Ngày đối chiếu nguồn: 22/12/2026. Google Android https://support.google.com/android/answer/9089766?hl=vi (VPN, ngắt kết nối, luôn bật, hồ sơ công việc). Viettel https://098.viettel.vn/tin-tuc/chi-tiet/cap-nhat-phan-mem-va-thiet-bi-ho-tro-ussd-khong-lo-gian-doan-dich-vu-khi-tat-song-2g/14894320 (kênh My Viettel/Tammi, tổng đài 198). Không có bằng chứng Viettel chặn VPN, không khẳng định điều đó.
- Nhu cầu giả thuyết: chẩn đoán nhiều trang web không tải ngay khi VPN cá nhân bật, so sánh cùng SIM và vị trí. SERP có tài liệu Google về quản lý VPN, không xác minh volume, KD, CPC, CTR hoặc hạng. GSC Wizard payment_required; trình duyệt trực tiếp thiếu context.
- Đối chiếu sitemap live 340 URL, RSS 278 item, bản đồ keyword-intent và URL ownership. Không thấy slug VPN trong sitemap hoặc dòng map về VPN. Đã đọc bài APN, bài lỗi một ứng dụng, bài lỗi đồng hồ trên main: mỗi bài xử lý lớp khác, không thay thế quy trình thử VPN. Tuy nhiên chưa chứng minh đầy đủ độc lập intent bằng GSC; K0 riêng HOLD. Canonical dự kiến /posts/android-viettel-loi-vpn-khong-vao-mang. Nếu review phát hiện trùng, tích hợp hướng dẫn vào owner cũ, không tạo URL mới.
- Link vào dự kiến từ mục xử lý lỗi data trong bài APN nếu duyệt. Không sửa bài cũ hoặc sitemap ở PR nháp. Ảnh SVG gốc là sơ đồ, chưa kiểm tra render mobile; không phải ảnh chụp thiết bị.
- Đầu ngày: sáng VPN; trưa khảo sát nhu cầu chọn gói cho ngày làm việc có cuộc gọi ngắn (kiểm tra các bài so sánh hiện có trước khi chọn); tối khảo sát xử lý chuyển vùng 5G/4G khi di chuyển (không trùng bài lỗi 5G); dự phòng lỗi ứng dụng do hạn chế pin, cần phân biệt bài quyền data nền hiện có. Đây là nhu cầu khảo sát, không phê duyệt URL.
- SD90/SD120 đã có owner /posts/so-sanh-sd90-sd120-viettel, URL /so-sanh/sd90-vs-sd120/ vẫn HOLD. Bài 5G Xiaomi/OPPO/Huawei đã có trên main và tên miền chính; không nhập PR #149.
- Không có deployment ID xác minh hôm nay. Chưa chạy test/build, HTML, mobile, central verifier và K0 riêng. Không có phê duyệt phát hành. Không sửa CTA, DNS hoặc production.
