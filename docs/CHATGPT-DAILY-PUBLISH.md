# Đăng bài hằng ngày cho TraCuuGoiCuoc.com

Đọc [skill biên tập của dự án](../.agents/skills/tracuugoicuoc-seo/SKILL.md) trước khi chọn chủ đề. Các mốc giờ và hạn mức trong tài liệu này dùng cho lượt tự động. Đợt làm ngay theo yêu cầu trực tiếp của chủ trang có phạm vi riêng và vẫn kiểm tra từng bài.

Mỗi lượt, ChatGPT tự nghiên cứu, viết, minh họa và đưa **một bài mới** đủ điều kiện lên [Tra Cứu Gói Cước](https://www.tracuugoicuoc.com/). Mục tiêu là giúp người dùng Viettel giải quyết một việc cụ thể. Chỉ ghi nhận kết quả sau khi đã mở và kiểm tra bài trên tên miền chính.

## 1. Lịch theo giờ Việt Nam

Dùng múi giờ `Asia/Ho_Chi_Minh`. Lịch nằm trong tác vụ ChatGPT. Tệp này hướng dẫn cách chạy từng lượt.

| Giờ bắt đầu | Ưu tiên biên tập | Câu hỏi cần trả lời |
| --- | --- | --- |
| 07:00 | Tra cứu, đăng ký và xử lý lỗi | Người dùng cần làm gì trước và kiểm tra kết quả ở đâu? |
| 13:00 | Chọn gói theo ngân sách, nhu cầu, thời gian sử dụng | Hai phương án khác nhau ở điểm nào trong một tình huống cụ thể? |
| 20:00 | 4G, 5G, thiết bị, thay đổi đã được Viettel xác nhận | Ai bị ảnh hưởng, từ khi nào và cần thao tác gì? |

Tối đa ba **URL mới** trong một ngày trên toàn website. Có thể đổi nhóm nếu đã có bài tương đương hoặc thiếu nguồn. Mỗi lượt tối đa một bài, không đăng bù dồn. Bài sửa, PR, bản nháp, trang xem trước và URL đăng lại không được tính.

## 2. Đọc trước khi chọn bài

1. Lấy SHA hiện tại của `main` trong [capquangfptminhlh/viet-9g](https://github.com/capquangfptminhlh/viet-9g). Đọc [AGENTS.md](../AGENTS.md) và hoàn thành thứ tự đọc Website OS trên `seo-web@main` theo manifest. Ghi bằng chứng mới cho lần chạy. Đọc [quy tắc kiểm chứng](../anti-mock-rules.md), yêu cầu gốc và trạng thái K0. Không dùng lại kết quả đạt của lần trước.
2. Dùng ngày và giờ **dự kiến** của lượt chạy để đặt mã `YYYY-MM-DD-HH`, với `HH` là `07`, `13` hoặc `20`. Xem lịch sử tác vụ, PR mở và đã gộp, bản thảo, bài trong `src/content/posts/`, [tin tức](https://www.tracuugoicuoc.com/tin-tuc), [sitemap](https://www.tracuugoicuoc.com/sitemap-index.xml) và RSS. Tìm cả chủ đề đồng nghĩa. Workflow `daily-publish.yml` có thể tạo PR nháp lúc 07:00.
3. Nếu lượt này đã có URL được xác minh, kết thúc và trả lại URL đó. Nếu đã có PR hoặc bản nháp, tiếp tục đúng công việc đó. Nếu đã gộp nhưng chưa lên Cloudflare, kiểm tra và hoàn tất phát hành trước khi viết thêm. Đối chiếu lại ngay trước khi gộp để tránh hai lượt đăng trùng.
4. Lượt đầu ngày chọn ba nhu cầu khác nhau và phương án dự phòng. Ưu tiên hoàn thiện bài đang chờ đủ điều kiện. Nếu nhiều chủ đề có cùng mục đích, duy trì một URL chính. Cải thiện bài cũ ở lần sửa riêng và chọn nhu cầu khác cho bài mới.

## 3. Xác minh và biên soạn

- Đọc Search Console khi có quyền, ưu tiên truy vấn có lượt hiển thị nhưng chưa được giải đáp tốt. So sánh 28 ngày hoàn chỉnh với 28 ngày trước. Nếu thiếu quyền, ghi rõ chưa có dữ liệu mới và tiếp tục bằng nguồn công khai. Không suy ra tình trạng lập chỉ mục từ HTTP 200.
- Kiểm tra K0 cho chính bài này. Đối chiếu `.website-os/evidence/keyword-intent-map.csv` và `url-ownership-map.csv`. Ghi nhu cầu tìm kiếm, điểm khác biệt, URL chính và nguy cơ trùng lặp. Kết quả kiểm tra K0 toàn kho không tự phê duyệt một chủ đề mới.
- Mở nguồn Viettel còn hiệu lực cho từng thông tin về giá, chu kỳ, data mỗi ngày, giới hạn, đối tượng, gia hạn, cách đăng ký và thời hạn ưu đãi. Dùng tài liệu hãng khi hướng dẫn thiết bị. Ghi URL trực tiếp, ngày kiểm tra và phạm vi áp dụng. Phân biệt thông tin công khai với quyền lợi riêng của thuê bao. Không thử giao dịch, gửi SMS hay thu thập OTP.
- Viết tiếng Việt tự nhiên. Đưa câu trả lời lên đầu, thêm ví dụ có điều kiện cụ thể, cách tự kiểm tra kết quả và hướng xử lý khi không thành công. Dùng tiêu đề, mô tả và H1 nhất quán. Chỉ thêm bảng hoặc câu hỏi thường gặp khi có ích. Bài cần ít nhất 250 từ nội dung thực theo bộ kiểm tra của kho. Tránh kéo dài bài chỉ để đủ từ.
- Gắn liên kết HTML tới bài hướng dẫn và trang gói thực sự liên quan, có đường dẫn từ trang phù hợp về bài mới. Giữ nguyên cú pháp đăng ký **`MÃ_GÓI GB` gửi `290`**. Không thay điều kiện hiển thị nút hay thêm nút đăng ký cho gói chưa xác minh.
- ChatGPT tự viết và tạo ảnh gốc minh họa đúng nội dung sau khi K0 đạt. Có thể tạo SVG tĩnh dễ đọc trên điện thoại. Không gọi dịch vụ AI bên thứ ba, không đòi khóa API sinh nội dung. Không đưa thông tin đăng nhập, dữ liệu cá nhân hay báo cáo riêng tư vào kho công khai.

## 4. Lưu bài và kiểm tra

Tạo nhánh từ `main` mới nhất. Mỗi PR phát hành chỉ thay một bài. Dùng mã lượt trong tên nhánh hoặc mô tả PR và ghi rõ URL chính. Kiểm tra lại mọi chênh lệch nếu dùng bản nháp trên nhánh cũ.

| Thành phần | Vị trí và cách kiểm tra |
| --- | --- |
| Bài viết | `src/content/posts/<slug>.md` với `title`, `description` và `date` đúng ngày xuất bản. Dùng ngày YAML không đặt trong dấu nháy. Kiểm tra thứ tự khi có nhiều bài cùng ngày. |
| Ảnh | Lưu dưới `public/images/`. Kiểm tra cách chọn ảnh trong `src/pages/posts/[slug].astro` và `src/pages/tin-tuc.astro`. Đối chiếu ảnh thực tế trên cả hai trang, alt, kích thước và khả năng đọc. |
| Hồ sơ duyệt | Lập `.website-os/evidence/editorial-decision-record.yml` cho đúng URL, nguồn, ảnh, bằng chứng di động và mã băm bản dựng. Dùng phạm vi `ARTICLE_MAINTENANCE` khi bài dùng mẫu đã xác minh và đáp ứng điều kiện của Website OS. Chỉ ghi đạt khi đã kiểm tra. |
| Bản nháp | Nếu chưa đủ điều kiện phát hành, lưu bài, ảnh và hồ sơ nguồn tại `docs/editorial-drafts/YYYY-MM-DD-HH/` trên nhánh nháp. Ghi việc còn thiếu trong PR. Không đặt bản chưa duyệt vào thư mục xuất bản. |

### Kiểm tra bản nháp trong PR

Trong `research.md` ghi đúng một dòng `Canonical đề xuất: /posts/<slug>`. Trong YAML của `article.md` đặt tiêu đề và mô tả trong dấu nháy kép nếu có dấu hai chấm, thêm dòng `illustration: /images/guides/<slug>.svg`. Giữ ảnh ở `illustration.svg` trong thư mục nháp. Mỗi PR chỉ chứa một lượt, không trộn bản nháp và bài phát hành.

CI dựng riêng bản nháp bằng Astro trong thư mục tạm, đóng gói Cloudflare và đo hai kích thước màn hình. Đọc dòng `DRAFT_QA_PASS` trong bước kiểm tra phát hành, đối chiếu SHA và URL với PR. Bằng chứng bài cũ ở bước kế tiếp chỉ kiểm tra hồi quy. Nếu lỗi, sửa ngay trên cùng nhánh. Kết quả này không cấp quyền xuất bản. Sau khi đủ nguồn và duyệt, dùng đúng nội dung và SVG đã thử, cập nhật ngày và kiểm tra lại trong PR phát hành riêng từ main theo mục 4.

Tải artifact `draft-review-<SHA>` ứng với đúng PR head. Kiểm tra SHA-256 của ZIP theo GitHub rồi đối chiếu `review.json` với Markdown, SVG, HTML, listing, mẫu, sitemap và RSS. Trường `baseline` là kiểm tra đọc riêng trên website đang chạy. Nếu kết quả là HOLD, xác minh lại các URL báo lỗi hoặc đã trùng trước khi xét phát hành. Trạng thái VERIFIED ở đây chỉ xác nhận bài mẫu, ảnh mẫu, robots, sitemap và RSS tại thời điểm quan sát.

Khi có bảng K0 đề xuất dưới `review/` của lượt, đối chiếu với cả hai bảng hiện hành và kiểm tra xung đột. Chỉ ghép các dòng đề xuất vào bản sao kiểm tra của hai CSV. Đặt nội dung ZIP đã kiểm tra vào `.website-os/out/draft-review/` của bản sao, dùng hồ sơ riêng dưới `review/` thay cho hồ sơ cũ trong bản sao. Chạy engine K0 và editorial trên bản sao, không coi đề xuất là phê duyệt hoặc coi kết quả bản nháp là xác nhận production.

Chạy kiểm tra theo [workflow chất lượng](../.github/workflows/quality.yml) trên đúng phiên bản. Nếu chỉ có kết nối GitHub, sử dụng kết quả và bằng chứng thực từ Actions, ghi rõ bước nào chưa chạy được.

```sh
npm ci
npm test
npm run k0:check
npm run build
node scripts/verify-latest-editorial-links.mjs
node scripts/verify-editorial-html.mjs
node scripts/verify-mobile-cta-source.mjs
```

Đo trang mới trên trình duyệt ở 390 × 844 và chiều rộng 1.280 px sau khi ảnh, CSS, phông chữ đã tải xong. Kiểm tra tràn ngang, ảnh, mục lục, đích liên kết và chiều cao nút chính tối thiểu 48 px. Một số kiểm thử có sẵn chỉ đo bài mẫu. Kiểm tra riêng H1, mô tả, một canonical duy nhất, nguồn trong bài và dữ liệu có cấu trúc, trang chủ, tin tức, sitemap, RSS và các liên kết đăng ký.

Sau khi lập hồ sơ, đặt `PR_BASE_SHA` và `PR_HEAD_SHA` bằng hai SHA thực của PR, sau đó chạy các lệnh sau. Thiếu hai biến này, trình kiểm tra có thể bỏ qua phần so sánh.

```sh
node scripts/verify-article-release.mjs
node scripts/prepare-editorial-evidence.mjs
```

Chạy kiểm tra SEO Alpha và Website OS theo quy chuẩn hiện hành. Kiểm tra bằng chứng cho đúng bản trước khi gộp. Tuân thủ quyền phê duyệt áp dụng cho từng PR. Thử nghiệm SEO cần hai người duyệt và chủ website phê duyệt. Không tự tạo phiếu duyệt, tắt kiểm thử hoặc bỏ qua bước bị lỗi.

## 5. Đưa lên Cloudflare Pages

1. Khi đủ điều kiện, gộp đúng phiên bản PR vào `main`. Đọc lại SHA sau gộp, kiểm tra cây mã nguồn, xác nhận không có thay đổi chưa duyệt. So sánh với bản Cloudflare đang chạy để tránh ghi đè bản mới hơn.
2. Dựng lại hoặc xác nhận bản dựng khớp với mã đã gộp. Chạy `node scripts/prepare-pages.mjs <thu-muc-moi>`. Kiểm tra trước trên bản xem trước không cho lập chỉ mục. Chỉ tải thư mục con `www` lên dự án Cloudflare Pages `viettel-4g-web` bằng Direct Upload, nhánh sản xuất `main`, ghi đúng SHA. Không đổi DNS, dự án chuyển hướng tên miền gốc hoặc cấu hình Vercel.
3. Đọc lại mã triển khai và phiên bản nguồn. Mở URL thật tại `https://www.tracuugoicuoc.com/posts/<slug>`. Xác nhận bài và ảnh trả HTTP 200, đúng nội dung, canonical, ảnh, liên kết và không bị chặn lập chỉ mục. Kiểm tra tin tức, sitemap, RSS, các trang gói liên quan và đường dẫn trên di động. GitHub Pages chạy thành công chưa chứng minh Cloudflare đã cập nhật.
4. Nếu một chủ đề thiếu nguồn, chuyển sang đề tài dự phòng đủ điều kiện. Với lỗi quyền hoặc thiếu xác minh chung, lưu tối đa một bản nháp đầy đủ cho lượt này khi được phép, nêu rõ bước bị chặn và tiếp tục ở kỳ sau. Không tạo bản sao hoặc tự dừng lịch. Nếu không ghi được GitHub, trả bản nháp có thể lấy lại trong kết quả tác vụ.

## 6. Báo cáo từng lượt

Gửi báo cáo tiếng Việt ngắn, dùng dữ liệu đã kiểm chứng.

- **Kết quả** — Đã xác minh trên website, đã gộp chờ triển khai, bản nháp, đang chờ duyệt hoặc bị chặn.
- **Bài viết** — Tên bài, URL thật nếu đã xác minh và liên kết PR hoặc bản thảo.
- **Bằng chứng** — Mã lượt, kết quả CI, SHA, mã Cloudflare, kết quả mở bài và ảnh. Ghi rõ bước chưa xác minh.
- **Trong ngày** — Số URL mới đã xác minh trên 3, các chủ đề đã xử lý và phần còn thiếu.

Lượt 20:00 tổng hợp cả ngày. Lượt 20:00 Chủ nhật bổ sung so sánh tuần, số trang gói đã được Google biết và lập chỉ mục, cùng ưu tiên cho tuần sau khi có dữ liệu. Không hứa thứ hạng.
