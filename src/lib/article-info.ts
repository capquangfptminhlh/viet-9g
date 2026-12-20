interface Entry {
  slug: string;
  body?: string;
  data: { title?: string; description?: string; date?: Date; updatedDate?: Date };
}

const guides: Record<string, {title: string; answer: string; steps: string[]}> = {
  'cú-pháp-kiểm-tra-dung-lượng-data-4g-viettel-còn-lại': {
    title: 'Cách kiểm tra dung lượng 4G Viettel còn lại',
    answer: 'Mở My Viettel, chọn đúng số đang dùng để truy cập mạng và xem chi tiết gói data. Hãy đọc cả lượng data còn lại và thời điểm cấp lại.',
    steps: ['Nếu điện thoại có hai SIM, kiểm tra số đang dùng cho dữ liệu di động trong phần cài đặt.', 'Xem tên gói và thời hạn. Phân biệt dung lượng dùng chung với phần ưu đãi riêng cho từng ứng dụng.', 'Nếu gói cấp data mỗi ngày, hết hạn mức hôm nay chưa có nghĩa là gói đã hết hạn. Hãy xem thời điểm cấp tiếp theo trước khi mua thêm.', 'Muốn kiểm tra bằng tin nhắn? Đọc hướng dẫn trong tin nhắn xác nhận của chính gói đang dùng để chọn đúng cú pháp và đầu số.'],
  },
  'cách-đăng-ký-4g-viettel-1-ngày-siêu-tốc-giá-rẻ': {
    title: 'Cách chọn và đăng ký gói 4G Viettel một ngày',
    answer: 'Đăng nhập My Viettel bằng số cần dùng, xem những gói ngắn ngày dành cho thuê bao và kiểm tra giờ hết hạn trước khi đăng ký.',
    steps: ['Chọn gói có thời gian sử dụng phù hợp. Đọc kỹ mốc hết hạn thay vì mặc định một ngày luôn là 24 giờ kể từ khi đăng ký.', 'Đối chiếu giá, dung lượng và quy định gia hạn. Nếu đang có gói tháng, kiểm tra khả năng dùng đồng thời.', 'Chỉ xác nhận sau khi đã đọc điều kiện. Chờ thông báo kích hoạt và kiểm tra dung lượng trong ứng dụng trước khi dùng.'],
  },
  'gói-4g-viettel-rẻ-nhất-cho-học-sinh-sinh-viên': {
    title: 'Cách chọn gói 4G Viettel cho học sinh, sinh viên',
    answer: 'Để chọn gói tiết kiệm, hãy so sánh chi phí trong cùng số ngày và lượng data dùng được cho việc học. Ưu đãi phụ thuộc vào từng thuê bao.',
    steps: ['Xem lượng dữ liệu di động đã dùng trong phần cài đặt điện thoại. Tách nhu cầu học trực tuyến khỏi các hoạt động có thể dùng Wi-Fi.', 'Kiểm tra các gói dành cho số của bạn trên My Viettel và đọc yêu cầu về đối tượng áp dụng.', 'So sánh tổng tiền cần trả, hạn mức mỗi ngày và phần data ngoài ứng dụng được ưu đãi. Kiểm tra cả điều kiện gia hạn trước khi chọn.'],
  },
};

const summaries: Record<string,string> = {
  'dang-ky-multisim-viettel': 'Tìm hiểu cách dùng MultiSIM Viettel với Apple Watch, các điều kiện về thiết bị và cách kiểm tra hỗ trợ trước khi đăng ký.',
  'cach-kiem-tra-so-dien-thoai-viettel-dang-dung': 'Quên số Viettel đang dùng? Xem các cách tra số trên điện thoại, qua ứng dụng của nhà mạng hoặc nhờ tổng đài hỗ trợ.',
  'cách-ứng-data-4g-viettel-khi-hết-tiền': 'Hết data và chưa kịp nạp tiền? Kiểm tra ưu đãi trên thuê bao Viettel, phí dịch vụ và cách hoàn ứng trước khi xác nhận.',
};
export function articleInfo(entry:Entry) {
  const body = entry.body?.trim() ?? '';
  const incomplete = /^---\s*\n(?:title|description):/.test(body) && !/\n---(?:\n|$)/.test(body);
  const h1 = body.match(/^#\s+(.+)$/m)?.[1]?.trim();
  const guide = Object.hasOwn(guides, entry.slug) && /đại lý chính thức/i.test(body) ? guides[entry.slug] : undefined;
  const title = guide?.title || entry.data.title || h1 || entry.slug.replace(/-/g,' ').replace(/^./, c=>c.toUpperCase());
  const archive = entry.data.description?.startsWith('Thông tin được đối chiếu từ nguồn Viettel, cập nhật') ?? false;
  const subject = title.replace(/[.?!]+$/, '');
  const summary = guide?.answer ?? summaries[entry.slug] ?? (archive
    ? subject + '. Xem điều kiện tại ngày viết và kiểm tra lại ưu đãi trên My Viettel trước khi chọn gói.'
    : entry.data.description || subject + '. Xem hướng dẫn, các bước kiểm tra và lưu ý khi sử dụng dịch vụ trên thuê bao Viettel.');
  const citations = new Set<string>();
  for (const m of body.matchAll(/(?<!!)\[[^\]\n]+\]\((https:\/\/[^\s)]+)\)/g)) {
    try {
      const url = new URL(m[1]);
      if ((url.hostname === 'support.reolink.com' || url.hostname === 'baochinhphu.vn' || /(^|\.)(viettel\.vn|vietteltelecom\.vn|viettelstore\.vn|apple\.com|google\.com|samsung\.com|gov\.vn|oppo\.com|mi\.com)$/i.test(url.hostname))
        && !url.username && !url.password && url.pathname !== '/') citations.add(url.href);
    } catch { /* malformed Markdown link */ }
  }
  return {title, summary, guide, archive: archive || (!entry.data.date && !entry.data.updatedDate && /(?:2024|2025|[0-9]đ|[0-9] đồng)/i.test(body)), incomplete, citations: guide || incomplete ? [] : [...citations]};
}
