interface Entry {
  slug: string;
  body?: string;
  data: { title?: string; description?: string; date?: Date; updatedDate?: Date };
}

const guides: Record<string, {title: string; answer: string; steps: string[]}> = {
  'đăng-ký-mạng-viettel-tháng-ưu-đãi-khủng-nhất': {
    title: 'Đăng ký mạng Viettel theo tháng, nên chọn gói nào?',
    answer: 'Muốn dùng mạng cả tháng, hãy xem mức data của ngày bận nhất rồi chọn gói có hạn mức phù hợp. Đối chiếu chi phí cho một chu kỳ và thời điểm cấp lại data trước khi đăng ký.',
    steps: ['Mở thống kê dữ liệu di động trên điện thoại. Nếu thường dùng Wi-Fi ở nhà, hãy đo riêng một ngày ra ngoài làm việc hoặc đi học.', 'Chọn gói theo dung lượng dùng chung. Nếu thường gọi cho khách hàng, xem cả số phút gọi ngoại mạng và giới hạn mỗi cuộc.', 'Mở My Viettel hoặc Viettel Tammi với đúng số cần dùng. Đối chiếu các ưu đãi dành cho số đó, giá, thời hạn và điều kiện gia hạn. Chỉ dùng mạng sau khi nhận xác nhận thành công.'],
  },
  'gói-combo-viettel-data-thoại-rẻ-nhất': {
    title: 'Cách chọn gói combo Viettel tiết kiệm cả data và phút gọi',
    answer: 'Kiểm tra số phút gọi nội mạng và ngoại mạng trong kỳ gần nhất. Một gói có ít phút ngoại mạng có thể khiến bạn trả thêm dù vẫn còn nhiều phút nội mạng.',
    steps: ['Chia cuộc gọi thành nhóm ngắn và nhóm dài. Kiểm tra gói miễn phí theo số phút đầu mỗi cuộc hay theo tổng phút của cả chu kỳ.', 'Tính chi phí dự kiến bằng giá gói cộng phần gọi vượt ưu đãi theo biểu cước của thuê bao. So sánh trên cùng khoảng thời gian.', 'Nếu chủ yếu gọi video qua ứng dụng, hãy ưu tiên dung lượng data. Kiểm tra dịch vụ gọi nào được ưu đãi trước khi xác nhận.'],
  },
  'gói-cước-4g-viettel-không-giới-hạn-dung-lượng': {
    title: 'Gói 4G Viettel không giới hạn dung lượng áp dụng cho những gì?',
    answer: 'Hãy đọc phạm vi ưu đãi. Một gói miễn data cho ứng dụng cụ thể vẫn có thể trừ dung lượng chung khi bạn mở liên kết bên ngoài ứng dụng.',
    steps: ['Tách dung lượng tốc độ cao dùng chung khỏi phần ưu đãi riêng cho từng ứng dụng.', 'Kiểm tra điều gì xảy ra khi hết hạn mức. Tìm quy định về việc ngừng truy cập, đổi tốc độ hoặc tính cước phát sinh của chính gói bạn chọn.', 'Nếu cần phát Wi-Fi cho máy tính, hỏi rõ điều kiện chia sẻ mạng và thử một phiên làm việc ngắn để đo lượng dữ liệu thực tế.'],
  },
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
const referenceSites = new Set([
  'xaydungchinhsach.chinhphu.vn',
  'congbaocdn.chinhphu.vn',
  'www.twilio.com',
  'giavere.dsvn.vn',
  'lienquan.garena.vn',
  'digibankm5.vietcombank.com.vn',
  'wiki.teltonika-gps.com',
  'speedtest.vn',
  'help.netflix.com',
  'support.spotify.com',
  'support.microsoft.com',
  'vr.com.vn',
  'learn.microsoft.com',
  'www.tp-link.com',
  'service-provider.tp-link.com',
]);
export function articleInfo(entry:Entry) {
  const body = entry.body?.trim() ?? '';
  const incomplete = /^---\s*\n(?:title|description):/.test(body) && !/\n---(?:\n|$)/.test(body);
  const h1 = body.match(/^#\s+(.+)$/m)?.[1]?.trim();
  const guide = Object.hasOwn(guides, entry.slug) && /đại lý(?:\/CTV)? chính thức/i.test(body) ? guides[entry.slug] : undefined;
  const historical = /^b4-review-/.test(entry.slug);
  const title = guide?.title || entry.data.title || h1 || entry.slug.replace(/-/g,' ').replace(/^./, c=>c.toUpperCase());
  const archive = historical || !!entry.data.description?.startsWith('Thông tin được đối chiếu từ nguồn Viettel, cập nhật');
  const subject = title.replace(/[.?!]+$/, '');
  const summary = guide?.answer ?? summaries[entry.slug] ?? (archive
    ? subject + '. Xem điều kiện tại ngày viết và kiểm tra lại ưu đãi trên My Viettel trước khi chọn gói.'
    : entry.data.description || subject + '. Xem hướng dẫn, các bước kiểm tra và lưu ý khi sử dụng dịch vụ trên thuê bao Viettel.');
  const citations = new Set<string>();
  for (const m of body.matchAll(/(?<!!)\[[^\]\n]+\]\((https:\/\/[^\s)]+)\)/g)) {
    try {
      const url = new URL(m[1]);
      if ((referenceSites.has(url.hostname) || url.hostname === 'support.reolink.com' || url.hostname === 'baochinhphu.vn' || /(^|\.)(viettel\.vn|vietteltelecom\.vn|viettelstore\.vn|apple\.com|google\.com|samsung\.com|gov\.vn|oppo\.com|mi\.com)$/i.test(url.hostname))
        && !url.username && !url.password && url.pathname !== '/') citations.add(url.href);
    } catch { /* malformed Markdown link */ }
  }
  const displayTitle = historical ? title.split(/[:?]/)[0] + ' (tư liệu theo ngày viết)' : title;
  return {title: displayTitle, summary: historical ? displayTitle + '. Xem thông số đã ghi nhận và cách đối chiếu điều kiện hiện áp dụng cho SIM của bạn.' : summary, guide, archive: archive || (!entry.data.date && !entry.data.updatedDate && /(?:2024|2025|[0-9]đ|[0-9] đồng)/i.test(body)), incomplete, citations: guide || incomplete ? [] : [...citations]};
}
