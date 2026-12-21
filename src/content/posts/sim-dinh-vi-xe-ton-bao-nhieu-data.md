---
title: SIM định vị xe tốn bao nhiêu data khi gửi tọa độ định kỳ?
description: Cách tính data cho SIM định vị theo thời gian xe chạy và đỗ, phân biệt số điểm GPS với số lần gửi rồi kiểm tra bằng mức dùng thực tế.
date: 2026-12-21
illustration: /images/guides/sim-dinh-vi-xe-ton-bao-nhieu-data.svg
---

Để ước tính data cho SIM định vị xe, hãy nhân số lần truyền với dung lượng trung bình của một lần truyền, tính riêng khi xe chạy và khi xe đỗ. Trước khi làm phép tính, cần phân biệt tần suất ghi tọa độ GPS với tần suất gửi dữ liệu về máy chủ.

## Một điểm trên bản đồ có tương ứng một lần gửi?

Tùy thiết bị và cấu hình, bộ định vị có thể lưu nhiều tọa độ rồi gửi chung. Chẳng hạn, tài liệu của Teltonika cho mẫu FTC961 mô tả việc tạo bản ghi theo thời gian, quãng đường, góc đổi hướng hoặc biến động tốc độ. Thiết bị có thể chuyển các bản ghi đã lưu khi đủ số lượng hoặc đến thời điểm gửi.

Hãy tìm trong tài liệu đúng mẫu máy ba thông tin gồm điều kiện ghi điểm, chu kỳ gửi và chế độ khi xe đứng yên. Nếu thuê dịch vụ giám sát hành trình, bạn có thể hỏi đơn vị lắp đặt về cấu hình đang áp dụng và số liệu truyền thực tế. Giữ nguyên các thiết lập cần thiết cho việc giám sát xe.

## Ví dụ tính cho xe chạy tám giờ mỗi ngày

Giả sử thiết bị dùng trung bình 1 KB cho mỗi lần truyền, tính cả trao đổi với máy chủ. Đây là số giả định để minh họa phép tính. Quy ước 1 MB bằng 1.000 KB trong ví dụ này.

- Xe chạy 8 giờ, gửi mỗi phút một lần. Có 480 lần gửi, tương ứng 480 KB.
- Xe đỗ 16 giờ, gửi mỗi 15 phút một lần. Có 64 lần gửi, tương ứng 64 KB.
- Cả ngày dùng khoảng 544 KB. Nếu 30 ngày giống nhau, tổng là 16.320 KB, tức khoảng 16,32 MB.

Cảnh báo riêng, kết nối lại và truyền bù sau khi mất sóng có thể làm số đo khác dự tính. Nếu xe có camera tải clip qua cùng đường truyền, hãy [tính thêm dung lượng video](/posts/camera-4g-viettel-tinh-data-tai-clip-chuyen-dong).

## Kiểm tra trước khi chọn gói cho SIM

Ghi mức dùng của đúng SIM trong một ngày xe chạy nhiều và một ngày chủ yếu đỗ. So sánh với phép tính rồi nhân theo số ngày từng loại trong tháng. Hỏi nhà cung cấp về loại SIM và gói phù hợp với thiết bị. Nếu tài xế dùng điện thoại riêng, hãy [tính data cho ứng dụng giao hàng và bản đồ](/posts/goi-viettel-cho-tai-xe-giao-hang) trên số đó.

Tham khảo [tài liệu của Teltonika về cách ghi và gửi dữ liệu trên thiết bị FTC961](https://wiki.teltonika-gps.com/view/FTC961_Tracking_settings).
