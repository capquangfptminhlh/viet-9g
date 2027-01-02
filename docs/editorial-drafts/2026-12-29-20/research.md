# Hồ sơ nghiên cứu — 2026-12-29-20

- Chủ đề: Pixel dùng SIM Viettel vào mạng được nhưng không bật hotspot Wi-Fi do Data Saver. Intent SUPPORT. Canonical đề xuất: https://www.tracuugoicuoc.com/posts/pixel-viettel-khong-bat-duoc-hotspot-data-saver
- Từ khóa phụ: Pixel không bật được điểm phát Wi-Fi; tắt Data Saver để phát 4G; Pixel hotspot không bật được.
- Main đọc tại 2160da6aa206f66a34d40799529623a750eab871; Website OS 6d0b7c7c4d8458746f552704ce8d6fe517d9c847. Đã lấy các tài liệu bắt buộc từ GitHub theo SHA, rà các quy định liên quan. Việc xác nhận đầy đủ bootstrap, engine và mã băm thuộc bước Codex trước phát hành.
- Nguồn đã mở 29/12/2026:
  - https://support.google.com/pixelphone/answer/2812516?hl=vi (trang trợ giúp Google Pixel: tắt Data Saver khi tether Wi-Fi, đường dẫn cài đặt; nhà mạng có thể giới hạn hoặc tính phí, một số bước phụ thuộc phiên bản).
  - https://support.google.com/pixelphone/answer/7055392?hl=vi (trang trợ giúp Google: đường dẫn bật/tắt Data Saver, ảnh hưởng dữ liệu nền).
  - https://098.viettel.vn/tin-tuc/chi-tiet/bat-mi-4-cach-kiem-tra-thong-tin-luu-luong-goi-cuoc-viettel/12831304/ (Viettel, 19/05/2025: cách kiểm tra data và hạn; bài không dựa vào tên/menu ứng dụng cũ).
- Không xác nhận riêng thuê bao, giá, khuyến mãi hoặc điều kiện tethering của từng gói; ví dụ 300/500 MB chỉ là minh họa phép tính.
- K0 đối chiếu hai bản đồ trên main: không thấy owner riêng cho Data Saver chặn hotspot Pixel. Trang /tin-tuc có câu hỏi ngắn chưa có bài độc lập về Pixel vào được 4G nhưng không bật điểm phát; cần Codex xác nhận câu hỏi hiện tại chưa có câu trả lời đầy đủ. Các bài gần: /posts/pixel-hai-sim-mat-data-khi-goi-so-khac (mất mạng khi gọi SIM kia), /posts/laptop-khong-thay-wifi-dien-thoai (thiết bị nhận không thấy tên mạng), /posts/esim-viettel-co-phat-wifi-hotspot (khả năng phát từ eSIM và cách bật chung), /posts/goi-data-viettel-phat-wifi-cho-laptop (ước lượng dung lượng). Bài này chỉ tập trung lỗi không bật hotspot dù Pixel có mạng, phép thử một thiết bị và phục hồi Data Saver. Nếu phát hiện đã có owner đầy đủ, HOLD không tạo URL.
- GSC Wizard báo hết thử nghiệm; trình duyệt trực tiếp yêu cầu ngữ cảnh extension, chưa có số liệu mới. Không khẳng định thứ hạng/lập chỉ mục.
- Google Search Status Dashboard hiện hiển thị January 2027 core update active; đây là bài hỗ trợ thường lệ theo mẫu, không phải thí nghiệm SEO, không thay cấu trúc hoặc thử thuật toán.
- SVG gốc tĩnh, không dùng tài nguyên ngoài, alt đề xuất: Ba bước kiểm tra mạng, tắt tiết kiệm dữ liệu và bật điểm phát Wi-Fi trên Pixel. Cần kiểm tra render 390px, thẻ tin, ảnh chia sẻ, K0 và CI thực.
- PR nguồn chỉ chứa hồ sơ nháp, không merge. Codex kiểm lại nguồn, tạo PR phát hành riêng, K0, build, mobile, CI, deploy Cloudflare và xác minh live; nếu bài trưa chưa được xác minh đầy đủ, hoàn tất kiểm tra trước. Không đổi CTA, DNS hay CI.
