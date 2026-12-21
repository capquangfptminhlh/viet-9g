# Hồ sơ biên tập — 2026-12-21-07
Trạng thái HOLD — chỉ bản thảo, không phải nội dung đã đăng. 
Base main: 55a5a4dd503c4bff1e282f8f6b38824b5054fadd. Central seo-web main: 6d0b7c7c4d8458746f552704ce8d6fe517d9c847, manifest 1.4.0. Đã truy xuất bộ tài liệu mandatory, lab, engine policy và verifier từ GitHub ngày 21/12/2026; chưa chứng thực SHA-256/engine bằng execution tại đúng head. Đã đọc AGENTS.md, hướng dẫn đăng hằng ngày, skill, anti-mock, yêu cầu gốc, K0 và hai bản đồ. AGENTS.md còn ghi Vercel lịch sử; theo hướng dẫn mới hơn và chủ site chỉ Cloudflare.
 
## Nguồn và kiểm chứng
- https://hub.vietteltelecom.vn/vx/di-dong/dich-vu-vas/QXJ0aWNs15eb903ec9c21c — trang dịch vụ chính thức, đọc nội dung render, HTTP 200 ngày 21/12/2026. Phí trực tiếp 15%, không phí đăng ký/tháng, 50.000/lần, 300.000/ngày, bội 1.000; điều kiện 90 ngày, nợ ứng 9118, hoạt động hai chiều, ngoại lệ SIM internet/Hybrid; menu 136 và MK. Không thử giao dịch.
- https://5g.vietteltelecom.vn/vx/di-dong/dich-vu-vas/QXJ0aWNs15eb903ec9c21c — kết quả nguồn chính thức cùng nội dung. Nguồn cũ địa phương và bên thứ ba khác biệt ở phí dưới 20.000, không dùng mức cũ làm dữ kiện hiện hành, bảng chỉ từ 20.000 trở lên.
- Phép tính 20k x 15% = 3k; 30k x 15% = 4,5k; 50k x 15% = 7,5k. Tình huống là giả định minh họa, không phải giao dịch thực.
 
## Ý định và canonical
Đề xuất /posts/chuyen-tien-viettel-i-share (HTTP 404 khi kiểm tra), SUPPORT: chuyển số dư giữa 2 SIM để đủ ngân sách đăng ký data, khác với nạp trực tuyến hay nạp thẻ cào. SERP ngày 21/12 có trang chính thức và nhiều hướng dẫn bắn tiền (Hoàng Hà Mobile, VNPAY, v.v.); không đo được volume/KD/vị trí. Tìm site:tracuugoicuoc.com I-share/bắn tiền/chuyển tiền, tìm trong /tin-tuc, sitemap và hai map; chưa thấy owner trùng. Các owner liên quan: /posts/nap-tien-viettel-tra-truoc-online và /goi-cuoc/data (HTTP 200, canonical tự trỏ). Đề xuất link ngược từ bài nạp tiền ở đợt được duyệt; không sửa trang live ở PR nháp này. K0 toàn kho không tự phê duyệt URL mới; HOLD cho đến khi quyết định ownership, QA và release đạt.
 
## Đối soát lượt
Main và PR mở kiểm tra trước khi tạo nhánh, chưa có draft ngày 21/12-07 trong main và không thấy nhánh theo ngày. PR #149 vẫn OPEN, không mergeable, 0 review, Quality SUCCESS, Website OS FAILURE; URL live 404. #213 Quality SUCCESS nhưng còn draft. SD90 vs SD120 trong bản đồ K0 vẫn HOLD. Không dùng nhánh cũ.
Sitemap index và sitemap-0.xml HTTP 200 (209 loc ở sitemap-0); RSS và robots 200. Tin tức đọc được. Chưa xác nhận mọi URL mới ngoài lịch trong ngày hoặc SHA triển khai Cloudflare.
GSC Wizard payment_required; Browser list_tabs từ chối vì thiếu originating browser context. GSC kỳ 28 ngày, index và truy vấn UNKNOWN. Google Search Status Dashboard ngày 21/12 ghi nhận core update mang tên January 2027 Active, bắt đầu 16/12/2026 PST; không kết luận nhân quả.
 
## Dự kiến các nhu cầu còn lại trong ngày (chỉ nghiên cứu, không tạo bản thảo trùng)
13h: lựa chọn gói theo chi phí và ngày sử dụng trong tình huống cụ thể chưa có owner; rà nhóm 7 ngày/công tác đã có và các bài camera/30-180-360 ngày. 20h: lỗi kết nối dữ liệu trên thiết bị cụ thể, chọn sau khi rà bài 5G đã có. Dự phòng: điều kiện sử dụng dịch vụ người nghe trả tiền khi tài khoản hết tiền, kiểm tra nguồn và trùng lặp trước.
 
## Release
Ảnh SVG tĩnh do ChatGPT vẽ, 1200x630, không ảnh chụp giao diện giả. Bài và SVG chỉ nằm trong docs/editorial-drafts. Chưa chuyển src/content/posts hay public/images; frontmatter ngày/ảnh dự kiến cần cập nhật khi được phát hành. Chưa chạy npm test/build/K0 tại head, chưa QA HTML/mobile 390x844 và 1280px, chưa có hồ sơ release/approval, chưa xác nhận quyền Cloudflare Direct Upload. Không đổi CTA, DNS, Vercel, apex, workflow hoặc lịch. Không tính bản thảo vào chỉ tiêu URL.
