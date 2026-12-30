# Hồ sơ 2026-12-30-20 — Samsung có Wi-Fi nhưng một ứng dụng vẫn dùng 4G Viettel: kiểm tra mạng được phép

- Loại: ARTICLE_MAINTENANCE, bài thường, không thí nghiệm SEO, không thêm CTA.
- Canonical đề xuất: https://www.tracuugoicuoc.com/posts/samsung-ung-dung-chi-dung-data-viettel-khi-co-wifi
- Main đọc: c19a31c25e127f90353c38441f6f96447219d11c; central: 6d0b7c7c4d8458746f552704ce8d6fe517d9c847, manifest 1.4.0. Đã truy xuất các tài liệu bắt buộc, kể cả alpha lab; engine và hash attestation của lượt chưa chạy, Codex xác nhận độc lập.
- Ngày quan sát 30/12/2026 (giờ Việt Nam). Nguồn chính thức đã mở:
  - https://www.samsung.com/us/support/answer/ANS10002546/ — mục Data usage xác nhận Allowed networks for apps có thể chọn ứng dụng luôn dùng data khi có Wi-Fi; tên/khả dụng tùy thiết bị/nhà mạng. Không khẳng định giao diện tiếng Việt chính xác.
  - https://www.samsung.com/latin_en/support/mobile-devices/how-to-optimize-network-connectivity/ — mục Intelligent Wi-Fi xác nhận chuyển sang data khi Wi-Fi không ổn định; tùy model/carrier.
  - https://098.viettel.vn/tin-tuc/chi-tiet/tam-biet-my-viettel-bat-dau-hanh-trinh-moi-cung-viettel-tammi/12026648 — Viettel xác nhận chuyển sang Tammi và khả năng kiểm tra lưu lượng, không dùng giá gói chưa xác minh.
- Ý định SUPPORT riêng: một ứng dụng Galaxy cố định mạng di động; khác iPhone Wi-Fi Assist, lỗi app không vào được 4G, hotspot Samsung và bài hết data qua đêm. Đã đọc các bài gần ý định trong main và hai bản đồ K0, xem danh sách/FAQ tin tức; FAQ chung Wi-Fi yếu dẫn tới bài khái niệm data, không giải quyết menu per-app. Chưa thấy owner cụ thể trên bản đồ. Từ khóa phụ: Samsung ứng dụng chỉ dùng dữ liệu di động; Allowed networks for apps Samsung; Galaxy một app dùng 4G khi có Wi-Fi. Kiểm tra lại FAQ/URL và sitemap/RSS trực tiếp trước release.
- Nội dung mới: khoanh vùng theo một ứng dụng hoặc toàn máy; phép trừ minh họa 350 - 320 = 30 MB, không phải số đo thật. SVG tĩnh tự viết, mô tả tiếng Việt; cần kiểm tra render 390px, trang tin và social card tại máy.
- GSC: list_sites bị payment_required; browser không có originating context. Không có baseline 90 ngày, 28 ngày so với 28 ngày trước, vị trí 11–20 hoặc dữ liệu index mới. Google Search Status Dashboard ngày 30/12 đang báo core update active từ 16/12; không suy ra biến động hạng, không thử nghiệm SEO.
- PR #360 đã merge; mở được bài và ảnh trên tên miền với canonical và OG đúng nhưng chưa có mã deploy Cloudflare/HTTP status xác thực riêng. Không đăng bù #357/#358. Kiểm hạn mức ngày tại máy.
- Chưa chạy K0/engine/build/mobile/CI cho bài mới; CSV chỉ là đề xuất HOLD. Phải tạo PR phát hành riêng, không merge nhánh nguồn.
