---
title: Windows 11 báo lỗi proxy khi nối điểm phát 4G Viettel, làm gì?
description: Kiểm tra trường hợp chỉ laptop Windows lỗi proxy khi dùng 4G từ điện thoại. Tách lỗi máy cá nhân khỏi cấu hình mạng do công ty quản lý.
date: 2026-12-21
illustration: /images/guides/windows-11-loi-proxy-khi-phat-4g-viettel.svg
---

**Nếu điện thoại vào mạng được và máy khác cùng nối điểm phát cũng hoạt động, hãy kiểm tra cài đặt proxy trên laptop báo lỗi.** Proxy là máy chủ trung gian mà ứng dụng có thể được cấu hình để kết nối qua đó. Máy vẫn có thể bắt được Wi-Fi từ điện thoại trong khi trình duyệt không đến được máy chủ trung gian.

## Khoanh vùng trước khi sửa cài đặt

Ví dụ, laptop làm việc truy cập mạng bình thường tại văn phòng. Khi về nhà, bạn phát Wi-Fi từ SIM Viettel và Windows hiển thị đã kết nối. Mở trình duyệt lại xuất hiện dòng báo không thể kết nối đến máy chủ proxy.

Trên điện thoại, thử mở một trang công khai bằng dữ liệu di động. Dùng máy tính bảng hoặc một máy được phép kết nối vào cùng điểm phát, mở chính trang ấy. Ghi lại thông báo lỗi trên laptop. Nếu mọi thiết bị đều mất mạng, hãy kiểm tra [tình trạng chia sẻ kết nối từ điện thoại](/posts/esim-viettel-co-phat-wifi-hotspot) trước.

## Hai cách xử lý theo loại máy

### Laptop của cơ quan

Nếu cài đặt cho biết máy do tổ chức quản lý hoặc công việc yêu cầu dùng cấu hình riêng, giữ nguyên các mục đó. Liên hệ bộ phận phụ trách và nêu rõ mạng văn phòng hoạt động, trình duyệt báo lỗi khi chuyển sang điểm phát, máy khác vẫn vào được Internet.

Không gửi công khai địa chỉ máy chủ nội bộ, tên đăng nhập hay ảnh chứa thông tin khách hàng. Nếu chỉ một trang của công ty gặp lỗi, ghi thêm kết quả với một trang công khai.

### Máy tính cá nhân

Trên Windows 11, mở ứng dụng Nhận trợ giúp và chạy công cụ xử lý sự cố Mạng và Internet. Trong Cài đặt, chọn Mạng và Internet rồi mở **Proxy**. Nếu bạn từng tự thiết lập proxy thủ công cho một lần thử và không còn dùng dịch vụ đó, ghi lại cấu hình trước khi tắt riêng mục thủ công. Mở lại trình duyệt để kiểm tra.

## Khi cần thử kết nối khác

Nếu không có cấu hình proxy, hãy xem lại cảnh báo nguyên văn. Có thể thử [kết nối điện thoại qua USB](/posts/chia-se-mang-viettel-qua-usb-cho-may-tinh) để so với đường Wi-Fi. Nếu laptop không còn hiện tên điểm phát, chuyển sang [xử lý lỗi không tìm thấy mạng](/posts/laptop-khong-thay-wifi-dien-thoai). Chưa cần đặt lại toàn bộ mạng Windows chỉ vì một trang bị lỗi.

## Nguồn đối chiếu

Đã kiểm tra ngày 21/12/2026.

- [Microsoft hướng dẫn kiểm tra mạng Wi-Fi và proxy trong Windows](https://support.microsoft.com/vi-vn/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows)
