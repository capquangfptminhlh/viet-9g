---
title: Router tự chuyển sang SIM Viettel khi mất cáp quang được không?
description: Cách chọn đường truyền ưu tiên trên router, thử chuyển sang SIM khi mạng chính mất kết nối và kiểm tra máy có tự quay lại cáp quang.
date: 2026-12-21
illustration: /images/guides/router-tu-chuyen-sang-sim-khi-mat-cap-quang.svg
---

Có, nếu router hỗ trợ mạng di động dự phòng và tự trở về đường truyền ưu tiên khi kết nối chính phục hồi. Bạn cần kiểm tra cả hai khả năng trên đúng mẫu máy. Một router có khe SIM và cổng mạng vẫn có thể yêu cầu người dùng chuyển chế độ bằng tay.

## Chọn đúng đường truyền ưu tiên

Giả sử modem cáp quang nối bằng dây mạng vào cổng WAN của router. SIM Viettel nằm trong router đó. Bạn muốn các máy tính trong nhà tiếp tục dùng cùng mạng Wi-Fi khi mất Internet từ modem.

Hãy mở hướng dẫn theo mã máy và phiên bản phần cứng. Tìm phần dự phòng mạng di động hoặc thứ tự ưu tiên WAN. Trên một số mẫu TP-Link trong tài liệu của hãng, mục **WAN Priority** có các lựa chọn sau.

- **EWAN** ưu tiên Internet qua cổng Ethernet. Đây là lựa chọn cần xem xét khi modem cáp quang nối vào cổng này.
- **MBB** ưu tiên đường truyền di động, có thể khiến SIM được dùng ngay cả khi mạng dây hoạt động.
- **None** giữ kết nối được thiết lập trước cho đến khi nó gặp lỗi. Khi SIM đang hoạt động, chế độ này có thể khiến router tiếp tục dùng SIM sau khi cáp quang phục hồi.

Tên tùy chọn thay đổi theo thiết bị. Ghi lại cấu hình ban đầu, kiểm tra từng kết nối hoạt động độc lập rồi mới lưu thứ tự ưu tiên.

## Thử chuyển đi và chuyển về

1. Chọn thời điểm không có cuộc họp, giao dịch hoặc lượt tải quan trọng. Mở trang trạng thái router và ghi lại đường đang dùng cùng bộ đếm dữ liệu di động.
2. Nếu bạn quản lý mạng này, tạm rút dây Ethernet nối modem với cổng WAN của router. Giữ nguồn điện cho cả hai thiết bị và để nguyên dây quang.
3. Chờ router báo dùng mạng di động. Mở một trang mới hoặc [đo tốc độ kết nối](/posts/cach-do-toc-do-4g-5g-viettel) nếu đủ data. Ghi thời gian gián đoạn.
4. Cắm lại dây Ethernet, đợi kết nối ổn định và xác nhận lưu lượng mới đi qua đường chính.

## Nếu mạng vẫn dùng SIM sau khi cáp quang trở lại

Kiểm tra lại thứ tự ưu tiên và trạng thái Internet của modem. Thử rút dây chỉ mô phỏng mất liên kết vật lý. Hãy hỏi hãng cách router phát hiện tình huống dây vẫn cắm nhưng mạng phía ngoài bị lỗi. Khi [chọn gói Viettel làm đường dự phòng](/posts/goi-data-viettel-du-phong-khi-mat-mang), tính cả các thiết bị vẫn tải dữ liệu tự động trong thời gian chờ.

Đối chiếu ngày 21/12/2026 theo [hướng dẫn thiết lập đường truyền di động dự phòng trên router TP-Link](https://service-provider.tp-link.com/faq/839/).
