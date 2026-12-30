# Hồ sơ nguồn — 2026-12-30-13

Canonical đề xuất: https://www.tracuugoicuoc.com/posts/sd30s-hay-st30k-viettel
Ý định COMPARISON: chọn đúng hai mã cùng 30K/7 ngày, so mức dùng ngày cao điểm và việc tự gia hạn. Từ khóa phụ: SD30S hay ST30K; so sánh SD30S ST30K Viettel; SD30S 2GB/ngày có tự gia hạn không. Chủ đề chọn gói. Không tạo trang giá 30K chung.

## Nguồn quan sát ngày 30/12/2026
- https://nine.vietteltelecom.vn/vx/di-dong/goi-data/SD30S : kết quả tìm kiếm được thu thập hôm nay hiển thị nội dung chính thức 30K/7 ngày, 14 GB (2 GB/ngày), không gia hạn, chuyển sang Tammi từ 21/07/2026. Mở trực tiếp bằng trình đọc web chỉ thấy vỏ JavaScript. Codex cần kiểm tra lại trang render và điều kiện SIM trước phát hành.
- https://www.viettel.vn/vx/di-dong/goi-data/ST30K : kết quả tìm kiếm thu thập hôm nay hiển thị 30K/7 ngày, 7 GB dùng chung, truy cập theo gói MI khác nếu có sau hết, tự gia hạn và bảo lưu khi gia hạn thành công; gói tặng không tự gia hạn. Mở trực tiếp chỉ thấy vỏ JavaScript. Cần kiểm render.
- https://www.viettel.vn/goi-data : danh mục được tìm kiếm hôm nay xác nhận cả hai mã, giá 30K, chu kỳ 7 ngày, ST30K 7 GB và SD30S 2 GB/ngày. Mở trực tiếp yêu cầu đăng nhập.
- https://098.viettel.vn/tin-tuc/chi-tiet/6-goi-cuoc-viettel-7-ngay-luot-web-tha-ga-gia-sieu-tiet-kiem/13204392/ : mở đọc đầy đủ, bài 01/12/2024 có cảnh báo dữ liệu tháng 11/2024; khớp giá/data và khác biệt gia hạn với dữ liệu mới. Không dùng kênh My Viettel cũ làm hướng dẫn hiện tại.
- Không khẳng định SMS đại lý cho SD30S, không tự xác nhận thuê bao cụ thể hoặc bảo lưu SD30S. Ví dụ tự tính: 3+6×0,5=6; 7×1,5=10,5; 10,5−7=3,5.

## Chống trùng
Main 2160da6aa206f66a34d40799529623a750eab871. Đọc hai bản đồ K0, không có SD30S; bài dang-ky-4g-viettel-7-ngay liệt kê bốn mã khác, không có SD30S, sở hữu ý định chọn gói tuần chung. Bài so-sanh-goi-viettel-7-ngay-va-30-ngay so hai chu kỳ và 5G40/SD100; bài data-viettel-con-du-co-cong-don-sang-ngay-mai giải thích cộng dồn chung. Trang /goi-cuoc/st30k sở hữu giao dịch mã ST30K. Trang tin đọc hôm nay không tìm thấy SD30S. Sitemap và RSS truy xuất lỗi; cần Codex kiểm tra trực tiếp cùng FAQ và toàn bộ URL trước phát hành. Liên kết nội bộ tới ST30K, data, ngân sách và dừng gia hạn. Không đổi CTA. Không tạo trang bán SD30S.
 
## Trạng thái
GSC Wizard trả payment_required; Browser không có context. Không có GSC mới, không kết luận hạng. Central main 6d0b7c7c4d8458746f552704ce8d6fe517d9c847; manifest v1.4.0 và các tài liệu mandatory, lab, engine policy đã truy xuất. Local AGENTS, skill, daily publish ở SHA main trên đã truy xuất. Engine, K0 thực chạy, build, mobile, sitemap/RSS, HTTP ảnh, xác minh nguồn JS và production: chưa thực hiện; HOLD cho tới khi Codex kiểm tra. SVG tự viết tĩnh, alt đề xuất: So sánh SD30S và ST30K với hai lịch sử dụng dữ liệu trong bảy ngày. Google Search Status Dashboard quan sát 30/12 báo core update active; không suy luận tác động.

## Xác minh bổ sung cùng lượt 13h
Truy xuất trực tiếp có render bằng trình đọc web, maxAge=0: cả trang chi tiết SD30S và ST30K trả HTTP 200 và nội dung đầy đủ. Đọc lại phần ưu đãi xác nhận SD30S 30.000đ/7 ngày, 14 GB (2 GB/ngày), không gia hạn, hướng dẫn chuyển đăng ký sang Tammi từ 21/07/2026. ST30K 30.000đ/7 ngày, 7 GB cả kỳ, bảo lưu khi gia hạn thành công, gói tặng không gia hạn. Trang SD30S có dòng HUY gửi 191 nhưng bài không diễn giải dòng đó thành cú pháp đăng ký. Điều kiện thuê bao vẫn phải kiểm tra trên SIM. Nguồn trực tiếp khớp với các dữ kiện đã viết, thay thế hạn chế vỏ JS trong ghi chú ban đầu.
Sitemap-index.xml, sitemap-0.xml và rss.xml trả HTTP 200. Không thấy SD30S, URL bài sáng #358 hoặc Pixel #357 trong sitemap con và RSS; có MI7D/ST5K #356. Bài sáng và Pixel trả HTTP 404; MI7D/ST5K HTTP 200 đúng canonical. Ảnh SVG của #356 trả kiểu image/svg+xml nhưng trình đọc không xử lý, chưa xác nhận mã HTTP và bytes. RSS không có mốc 30/12; số URL mới xác minh hôm nay 0/3. CI nháp #358 và #357 success, chưa có PR phát hành gộp. Không đăng bù.
Ảnh đã chỉnh lại bố cục dọc, dùng chữ ngắn và lớn hơn cho điện thoại; chưa đo trên template Astro. Không ghi PASS cho K0, engine, build, mobile, deploy hay GSC. Đủ nội dung và nguồn để chuyển Codex kiểm tra phát hành theo ủy quyền bài thường, không phải phê duyệt phát hành.
