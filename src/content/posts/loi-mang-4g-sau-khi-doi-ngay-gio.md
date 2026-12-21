---
title: Đổi ngày giờ xong mất mạng 4G, vì sao Chrome báo lỗi?
description: Sửa ngày, năm và múi giờ khi Chrome báo đồng hồ chạy sai dù máy vẫn có sóng 4G. Nhận biết lỗi chứng chỉ chỉ xảy ra trên một trang.
date: 2026-12-21
illustration: /images/guides/loi-mang-4g-sau-khi-doi-ngay-gio.svg
---

**Nếu Chrome báo đồng hồ chạy nhanh, chạy chậm hoặc hiện mã NET::ERR_CERT_DATE_INVALID ngay sau khi bạn chỉnh giờ, hãy kiểm tra ngày tháng trên điện thoại.** Máy vẫn có thể bắt sóng 4G trong lúc trình duyệt từ chối mở trang vì không xác minh được thời hạn chứng chỉ bảo mật.

Chẳng hạn, bạn chỉnh ngày để xem thử lịch làm việc năm sau rồi quên đặt lại. Đến tối, đồng hồ vẫn chỉ đúng 20 giờ nhưng năm đã lệch. Với mốc thời gian đó, trình duyệt có thể đánh giá một chứng chỉ đang dùng là đã hết hạn. Chỉnh riêng giờ và phút sẽ để sót nguyên nhân này.

## Chỉnh lại đồng hồ và kiểm tra lần lượt

1. Mở Cài đặt, gõ “ngày và giờ” vào ô tìm kiếm. Trên iPhone, mục này nằm trong Cài đặt chung.
2. Bật đặt ngày giờ tự động nếu có. Xem lại múi giờ, nhất là sau chuyến đi nước ngoài. Nếu máy chưa cập nhật, đối chiếu với một thiết bị khác đang có giờ chính xác.
3. Đọc đủ ngày, tháng, năm, giờ và phút. Với đồng hồ 12 giờ, kiểm tra cả ký hiệu sáng hoặc chiều.
4. Đóng thẻ đang báo lỗi. Tắt Wi-Fi, mở lại trình duyệt rồi truy cập hai trang quen thuộc bằng địa chỉ bạn tự nhập. Trên iPhone, có thể [kiểm tra biểu tượng LTE và 4G](/posts/kiem-tra-bieu-tuong-4g-lte-5g-iphone) trước khi thử.

## Đã đúng giờ mà vẫn chưa mở được trang?

Nếu hai trang khác hoạt động và chỉ một địa chỉ còn báo lỗi chứng chỉ, dừng ở màn hình cảnh báo. Tránh nhập mật khẩu, thông tin thanh toán hay mã xác nhận. Ghi lại tên miền, mã lỗi và giờ xảy ra để báo đơn vị quản lý trang qua kênh liên hệ đã biết.

Nếu nhiều trang vẫn lỗi, thử lại bằng Wi-Fi tin cậy trên cùng máy. Kết quả giống nhau trên cả hai mạng là thông tin hữu ích cho bộ phận hỗ trợ thiết bị.

Trường hợp cảnh báo đồng hồ đã biến mất nhưng mọi ứng dụng chỉ mất Internet khi dùng SIM Viettel, hãy kiểm tra đường dây được chọn để dùng data. Nếu từng chỉnh cấu hình mạng bằng tay, đối chiếu [cài đặt APN Viettel](/posts/cai-apn-viettel-4g-5g-v-internet) trước khi thay đổi tiếp.

Đối chiếu ngày 21/12/2026 theo [tài liệu trợ giúp về lỗi trình duyệt Chrome của Google](https://support.google.com/chrome/answer/95669?hl=vi-419).
