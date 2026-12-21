---
title: Vì sao gửi một SMS tiếng Việt lại bị tính thành nhiều tin?
description: Một đoạn SMS có thể được chia thành nhiều phần. Xem cách kiểm tra bộ đếm ký tự, loại tin đã gửi và khoản cước Viettel thực tế.
date: 2026-12-21
illustration: /images/guides/sms-tieng-viet-bi-tinh-nhieu-tin.svg
---

Một lần bấm gửi có thể tạo ra nhiều phần SMS. Điện thoại người nhận ghép các phần lại và hiển thị thành một đoạn văn. Nếu thấy cước cao hơn dự tính, bạn cần kiểm tra hai việc riêng biệt. Đoạn văn có bị chia nhỏ khi truyền đi không và Viettel đã tính bao nhiêu tin vào ưu đãi hoặc tài khoản của bạn?

## Vì sao thêm một chữ có dấu lại làm bộ đếm thay đổi?

Dung lượng mỗi phần SMS có giới hạn. Với bảng mã GSM-7, một tin đơn có thể chứa 160 ký tự cơ bản. Một số chữ tiếng Việt, dấu ngoặc kép cong hoặc biểu tượng nằm ngoài bảng mã này. Khi chuyển sang cách mã hóa UCS-2, giới hạn thông thường còn 70 đơn vị mã cho tin đơn.

Tin dài cần dành chỗ cho thông tin ghép nối. Theo tài liệu kỹ thuật của Twilio, mỗi phần khi đó thường chứa được 153 ký tự GSM-7 cơ bản hoặc 67 đơn vị UCS-2. Chẳng hạn, một lời mời gồm 75 chữ và khoảng trắng, mỗi ký tự chiếm một đơn vị UCS-2, sẽ cần hai phần. Một biểu tượng có thể chiếm nhiều chỗ hơn bạn tưởng.

## Thử với bản nháp trước khi gửi lời mời

1. Chọn một người nhận và xem ô soạn thảo đang ghi SMS, RCS hay iMessage. Quy tắc chia đoạn ở trên áp dụng cho SMS.
2. Gõ đủ giờ hẹn, địa chỉ và tên người liên hệ. Nếu ứng dụng có bộ đếm, quan sát số phần khi bạn thêm dòng chỉ đường.
3. Thử bỏ câu chào lặp lại hoặc rút gọn chỉ dẫn. Giữ nguyên dấu trong tên người, tên đường dễ nhầm. Bạn có thể so sánh hai bản nháp mà chưa cần gửi đi.

## Xác định số tiền đã trừ

Với tin đã gửi, mở chi tiết để xem phương thức gửi thực tế và SIM đã dùng. Bạn có thể đọc thêm về [tin nhắn iMessage và RCS](/posts/chan-tin-nhan-lua-dao-imessage-rcs) nếu tên dịch vụ trong cuộc trò chuyện thay đổi.

Vào mục tra cước trên ứng dụng Viettel, chọn tháng có tin nhắn rồi tìm khoản SMS tương ứng. So sánh với ưu đãi nhắn tin và [số dư tài khoản chính](/posts/cach-kiem-tra-tai-khoan-chinh). Nếu chỉ thấy tổng tiền, hãy đề nghị Viettel giải thích số phần tính cước theo thời điểm gửi và loại số nhận. Các giới hạn kỹ thuật trên không cho biết đơn giá SMS của thuê bao.

Đối chiếu ngày 21/12/2026 theo [tài liệu về độ dài SMS của Twilio](https://www.twilio.com/docs/glossary/what-sms-character-limit) và [hướng dẫn tra cước của Viettel](https://098.viettel.vn/tin-tuc/chi-tiet/tra-cuu-cuoc-viettel-tren-my-viettel-%E2%80%93-kiem-tra-nhanh-chi-trong-1-phut/12774960/).
