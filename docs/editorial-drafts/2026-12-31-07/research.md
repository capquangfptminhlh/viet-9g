# 2026-12-31-07 — hồ sơ nguồn
Quan sát 31/12/2026, lượt 07:00 ICT. Bài thường, không thử nghiệm SEO; quyền chủ trang 27/12/2026. Main c19a31c25e127f90353c38441f6f96447219d11c. Central seo-web 6d0b7c7c4d8458746f552704ce8d6fe517d9c847, manifest 1.4.0; đã truy xuất các tệp mandatory_read_order và lab README, policy/verifier; chưa chạy verifier/engine trên máy, không ghi PASS. Đã truy xuất AGENTS.md, skill, daily publish, anti-mock và original request tại main. Google Search Status Dashboard ngày 31/12 cho thấy core update đang active: không suy diễn xếp hạng, không áp dụng thử nghiệm. GSC Wizard payment_required; browser extension không có originating context; dữ liệu kỳ 28/28 và 90 ngày UNKNOWN.

## Nguồn chính thức đã mở
- https://support.apple.com/vi-vn/guide/iphone/iph3dfd91de/27/ios/27 — Apple iOS 27: dữ liệu di động riêng, tải tự động, cập nhật, nội dung in-app.
- https://support.apple.com/vi-vn/102629 — Apple, bài 21/09/2026: tắt/bật cập nhật tự động và cập nhật thủ công.
- https://support.apple.com/vi-vn/109323 — Apple: bộ đếm, quyền dữ liệu theo ứng dụng, SIM kép và đối chiếu nhà mạng.
- https://098.viettel.vn/tin-tuc/chi-tiet/tam-biet-my-viettel-bat-dau-hanh-trinh-moi-cung-viettel-tammi/12026648 — Viettel, 17/09/2026: chuyển đổi 01/10/2026, Tammi quản lý lưu lượng/gói theo thuê bao.
Tất cả đọc nội dung qua web ngày 31/12; không xác nhận số dư, kích cỡ tải hay điều kiện gói theo SIM. Bài không đưa giá/ưu đãi ST5K; liên kết tới owner hiện có. Ví dụ 500-180=320; 450-320=130 MB. Không phải dữ liệu đo thực tế.

## Ý định và chống trùng
Chính: iPhone tự cập nhật ứng dụng qua 4G Viettel. Phụ: tắt dữ liệu di động App Store; cập nhật App Store chỉ Wi-Fi; App Store hao data; iOS 27. SUPPORT. Canonical đề xuất https://www.tracuugoicuoc.com/posts/iphone-app-store-cap-nhat-qua-4g-viettel.
Đối chiếu hai CSV ở main, không thấy owner App Store. Trang tin/FAQ qua web không có cụm App Store. Sitemap index, sitemap con, RSS truy xuất live HTTP 200; không thấy slug App Store. PR mới nhất #361 và không có PR 31/12-07 trong danh sách vừa đọc; kiểm tra lại trên máy. 
- /posts/ch-play-cap-nhat-ung-dung-qua-4g-viettel — đọc, Android/CH Play, không dùng quy trình iOS.
- /posts/iphone-viettel-che-do-du-lieu-thap — đọc, chế độ toàn SIM, không phải quyền App Store.
- /posts/dien-thoai-het-data-qua-dem — đọc, đo và khoanh vùng chung, không có quy trình riêng cho App Store.
- /goi-cuoc/data — đọc, owner thương mại chính; /goi-cuoc/st5k-1-ngay là owner gói, không thay CTA.
Ảnh SVG gốc tĩnh, sơ đồ công tắc và phép tính; alt đề xuất: “Tắt dữ liệu di động riêng của App Store, giữ cập nhật qua Wi-Fi và tính lượng data còn lại.” Kích thước 720×720, nhãn chính 25–32 px, không mã thực thi/tài nguyên ngoài; cần render 390/1280, kiểm tra bài/trang tin/OG thực tế trên máy.
Dự kiến nhu cầu trưa: so sánh gói ngày theo lịch dùng qua nửa đêm nếu tìm được cặp chưa có owner; tối: xử lý Private DNS Android khi có sóng nhưng không mở web nếu có nguồn và khoảng trống. Dự phòng: quản lý lưu lượng ứng dụng dẫn đường ngoại tuyến; đều chưa đủ điều kiện phát hành, không tạo URL ở lượt này.
K0, build, CI, mobile, actual Cloudflare và số bài mới 31/12 chưa xác minh. Hai CSV là đề xuất HOLD, phải đối chiếu độc lập. Không nhập nhánh nháp vào main; Codex kiểm giới hạn ngày, bài tương tự/FAQ và tất cả gate trước phát hành.
