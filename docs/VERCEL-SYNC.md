# Kiểm tra đồng bộ GitHub và Vercel

Kho nguồn là `capquangfptminhlh/viet-9g`. Dự án Vercel là [besi/viettel-4g-web](https://vercel.com/besi/viettel-4g-web). Nhánh sản xuất là `main`.

1. Xác nhận bài đã duyệt nằm trong `src/content/posts/` trên `main`. Ghi SHA bằng `git rev-parse origin/main` sau khi fetch. Bản thảo trong `docs/editorial-drafts/` chưa tạo URL công khai.
2. Trong Deployments, kiểm tra bản Production có nguồn Git, đúng SHA và trạng thái READY. Nếu trang dự án trả HTTP 503 kèm `DEPLOYMENT_PAUSED`, kiểm tra trạng thái tạm dừng và hạn mức trong Vercel trước khi tiếp tục. Nếu đã bắt đầu build, xem bước lỗi đầu tiên trong log.
3. Mở đường dẫn bài tại `https://viettel-4g-web.vercel.app/posts/<slug>`. Kiểm tra tiêu đề, ảnh và liên kết trong trang tin, RSS và sitemap.
4. Kiểm tra riêng URL trên `https://www.tracuugoicuoc.com`. Khi tên miền còn trỏ đến Cloudflare Pages, bản Vercel READY chưa xác nhận tên miền đã cập nhật. Chỉ đổi định tuyến khi chủ trang cho phép. Không đăng lại bài hoặc tạo URL thứ hai để xử lý lỗi triển khai.
