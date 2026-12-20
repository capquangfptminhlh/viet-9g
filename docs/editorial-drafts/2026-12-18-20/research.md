> **Bản thảo đang chờ duyệt (HOLD).** Kiểm tra trực tiếp giá, gia hạn và điều kiện kích hoạt trên TV360. Chưa dùng giá từ đoạn trích tìm kiếm. Các ghi chú bên dưới phản ánh thời điểm nghiên cứu. Khi phát hành, đọc lại trạng thái GitHub và nguồn hiện hành.

# Hồ sơ nghiên cứu — 18/12/2026, lượt 20h

**HOLD / research draft only**. Không phải nội dung indexable. Nguồn trung tâm seo-web/main SHA 6d0b7c7c4d8458746f552704ce8d6fe517d9c847; manifest 1.4.0. Đã truy xuất 14 mandatory documents + lab handbook, policy engine và verifier. Chưa chạy verifier/hashes/central engine; không sửa attestation PASS. K0 retained baseline đọc từ #151 cb89d64e609506fde6d793c909c0bd9626fa61a9; không phê duyệt tự động URL mở rộng.

## Lựa chọn đề tài

- Bật 5G Xiaomi/OPPO/Huawei: #149 đã có, không nhân bản.
- eSIM và tốc độ/sóng: sitemap có nhiều URL eSIM/5G; không mở rộng khi chưa đọc hết nội dung cùng intent.
- So sánh SD90/SD120: K0 HOLD; không dùng lại draft so sánh 3 ngày #153.
- TV360 giảm 30%: có bài canonical riêng, không nhân bản chương trình cũ.
- TV360 VIP YouTube: SERP 18/12 có trang nhà cung cấp, tin chính thức ngày 15–16/12 và bài bên thứ ba mới, thể hiện chủ đề mới có kết quả tìm kiếm; volume/KD/GSC UNKNOWN. Đề xuất intent mua và kích hoạt dịch vụ nội dung TV360 VIP YouTube, không bao phủ chung gói 5G + Premium, chính sách data TV360 hay giảm 30%.

## URL ownership

Sitemap live HTTP 200 qua truy xuất trực tiếp 18/12; không thấy slug TV360 VIP YouTube. Đọc source bài YT150/YT200, TV360 data, TV360 giảm 30% trên #151. Các chủ đề này giữ owner riêng. Có các slug tổng quát b4-review-* cần đối chiếu đầy đủ trước khi phê duyệt K0. Proposed owner /posts/tv360-vip-youtube-kich-hoat-premium — HOLD, không đưa vào sitemap. Link từ bài YT150/YT200 và TV360 data sau khi được duyệt; link bài mới về đúng hai bài đó và /goi-cuoc/data. Không đổi CTA GB/290.

## Nguồn

- Viettel Telecom 16/12/2026: https://www.vietteltelecom.vn/tin-tuc/chi-tiet/ra-mat-goi-tv360-vip-youtube-tich-hop-youtube-premium-tiet-kiem-len-toi-20-tien-phong-giai-tri-da-nen-tang/10962484 — chu kỳ, quyền lợi, mua/kích hoạt, tổng đài.
- TV360 https://tv360.vn/buy-package — kết quả tìm kiếm có giá từ 129.000đ, mở trực tiếp chỉ hiển thị shell mua gói. Giá theo phương thức, điều kiện thuê bao, gia hạn riêng, trường hợp hội viên đã tồn tại: chưa xác minh đầy đủ; kiểm tra chính sách gói chính thức và màn hình mua trước khi release. Không sử dụng giá 149.000đ từ bên thứ ba.
- Google https://status.search.google.com/ ngày 18/12: December 2026 core update Closed; January 2027 core update ghi Active nhưng chi tiết là preannouncement, scheduled January 2027. Không suy diễn rollout đã bắt đầu, không đánh giá causal ranking trong biến động.
Search Console chưa có dữ liệu mới được xác minh.

## QA/release
SVG gốc 1200x630, không ảnh nguồn hoặc giả screenshot; bản thảo dùng link ảnh tương đối. Chưa kiểm tra render mobile, build, HTML cuối, nguồn giá chi tiết, K0 promotion hoặc central engine. Chưa xác minh owner approval/human reviews; #149, #151, #153 hiện 0 reviews. Không triển khai. Chỉ lưu ngoài src/content/public. Khi đủ điều kiện tích hợp với nhánh Cloudflare hiện hành, kiểm tra lại #151, #152, #149 và release riêng đúng SHA, tránh ghi đè.
