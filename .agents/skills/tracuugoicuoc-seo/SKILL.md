---
name: tracuugoicuoc-seo
description: Nghiên cứu, viết, kiểm tra và phát hành nội dung Viettel cho tracuugoicuoc.com. Dùng khi cần phủ từ khóa chính và ngách, thêm câu trả lời SEO, AEO, GEO, so sánh gói, kiểm tra địa phương, tiếp tục một đợt làm nội dung hoặc chạy lịch xuất bản có sẵn.
---

# Phát triển thư viện tra cứu Viettel

## Khôi phục công việc

- Đọc AGENTS.md, anti-mock-rules.md và hợp đồng Website OS mới nhất. Xác minh nguồn, thời điểm, bằng chứng đọc và kiểm tra SEO Alpha như hướng dẫn của dự án. Phân biệt biên tập thường lệ với thí nghiệm SEO.
- Khi người dùng yêu cầu làm liên tục với lam-app, đọc checkpoint của đúng dự án và đối chiếu Git, log kiểm thử, bản triển khai thực tế. Ghi lại việc đã kiểm chứng, bước tiếp theo và vướng mắc. Giữ dữ liệu riêng, khóa và token ngoài kho mã.
- Phân biệt đợt do chủ trang yêu cầu làm ngay với lượt chạy theo lịch trong docs/CHATGPT-DAILY-PUBLISH.md. Bám phạm vi người dùng đã giao. Không tự thêm lịch hoặc gán quyền phát hành từ tài liệu này.

## Chọn câu hỏi

1. Đọc sitemap, danh mục hiệu lực, bài hiện có, URL chuyển hướng, bản đồ ý định và lịch sử xuất bản. Với dữ liệu Search Console, ghi rõ kỳ đo và trang đích. Ghi riêng giả thuyết chưa có dữ liệu.
2. Nhóm theo quyết định người đọc cần đưa ra, ví dụ chọn gói theo ngân sách, đổi SIM, tính GB cho một ca làm việc hoặc sửa lỗi trên một thiết bị. Phân biệt gói cùng tên khác hậu tố. Kiểm tra cả biến thể không dấu, từ đồng nghĩa và tên hành chính cũ.
3. Gán một trang chính cho mỗi ý định. So sánh phần trả lời hiện có với câu hỏi cụ thể. Nếu thiếu một bước hay một ngoại lệ, bổ sung ngay tại trang hoặc mục hỏi đáp. Chỉ tách bài khi có quy trình, dữ kiện hoặc quyết định riêng. Không đếm việc gán URL là bằng chứng đã trả lời đủ.
4. Với địa phương, kiểm tra mã đơn vị, cấp hành chính và tiền thân. Đưa ví dụ thực tế vào mục của tỉnh và thử liên kết #q=. Nêu rõ giới hạn khi tên trùng. Không suy ra vùng phủ, địa chỉ cửa hàng, tốc độ hay ưu đãi từ địa danh. Tránh tạo loạt URL chỉ thay tên nơi hoặc mã gói.

## Viết và kiểm chứng

- Trả lời trực tiếp ở đầu, ghi điều kiện áp dụng và thời điểm kiểm chứng. Dùng ví dụ có phép tính kiểm tra được, các bước làm và dấu hiệu thành công. Đặt nguồn gốc gần khẳng định. Phân biệt minh họa, dữ kiện, ước lượng và thông tin theo từng SIM.
- Dùng nguồn chính thức đúng thiết bị, gói và kỳ. Kiểm tra danh mục, giá, cách cấp GB, gia hạn, giới hạn và thời hạn dữ liệu. Đối chiếu đường dẫn gốc. Không yêu cầu số thuê bao, OTP, CCCD hoặc gửi tin nhắn thử. Giữ nguyên hợp đồng đăng ký qua đại lý.
- Cập nhật liên kết từ trang liên quan, ảnh có nội dung và mô tả, tiêu đề, đường dẫn chuẩn và dữ liệu có cấu trúc khớp nội dung hiển thị. Kiểm tra các nguồn trích dẫn. Không nhồi danh sách từ khóa vào bài.
- Chạy kiểm tra K0, kiểm thử dự án, build, kiểm tra HTML, hiển thị bài mới, liên kết, sitemap, ảnh, di động và hồ sơ biên tập cho từng bài. Dùng kiểm tra cấu trúc và phát hành phù hợp khi thay đổi giao diện. Kiểm thử tra cứu có dấu, không dấu, mã gói, tên cũ và tên trùng.
- Mỗi lần phát hành bài có bằng chứng và yêu cầu gộp riêng theo quy trình kho mã. Xác nhận CI và phiên bản trước khi gộp. Nếu đã được giao triển khai Cloudflare, chỉ tải bản tĩnh đã kiểm tra, xác minh bản xem trước rồi đối chiếu tên miền chính. Không đổi DNS.
- Báo riêng số bài độc lập, câu trả lời trên trang, truy vấn tra được, bản nháp, mục chờ nguồn và kết quả đo thật. Ghi riêng trạng thái GitHub, Cloudflare và lập chỉ mục. Không cam kết hạng tìm kiếm hay trích dẫn AI. Đi tiếp đến khi hết phạm vi được giao hoặc gặp trở ngại thực sự.
