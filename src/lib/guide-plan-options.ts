import type { VerifiedPackage } from '../data/verified-package';
import { reviewedBasis } from './reviewed-cost';

// The editorial choice is the comparison to explain. The active catalog controls
// availability, price, duration and quota. Never substitute a similarly named code.
const choices: Record<string, { heading: string; note: string; codes: string[] }> = {
  'cú-pháp-kiểm-tra-dung-lượng-data-4g-viettel-còn-lại': {
    heading: 'Còn 0 GB là hết cả kỳ hay chỉ hết hôm nay?',
    note: 'Với gói ghi GB/kỳ, số dư là phần còn lại của cả kỳ. Nếu ghi GB/ngày, hãy xem thời điểm cấp tiếp theo trên ứng dụng. Dù hai gói có cùng thời hạn, cách cấp dung lượng có thể khác nhau.',
    codes: ['5G20', '5G22', '5G29', '5G30'],
  },
  'gói-4g-viettel-rẻ-nhất-cho-học-sinh-sinh-viên': {
    heading: 'Nếu chỉ cần mạng trong tuần thi',
    note: 'Đếm cả ngày nghỉ giữa hai buổi thi. Chọn kỳ đủ dài để tra đường, xem lịch và nhận thông báo đến buổi cuối. Đây là ví dụ để tính ngân sách, hãy kiểm tra ưu đãi học sinh, sinh viên riêng trên SIM.',
    codes: ['ST15K', 'ST30K'],
  },
  'huong-dan-dang-ky-5g135n-choi-lien-quan': {
    heading: 'Cần mạng vài ngày để dự giải?',
    note: 'Tính riêng dung lượng tải bản cập nhật và phần dùng khi thi đấu. Nếu phải tải nhiều trong ngày đầu, so lượng GB dùng chung cả kỳ với hạn mức từng ngày. Chỉ trừ phần data chơi Liên Quân khỏi dự toán khi Viettel xác nhận ưu đãi cho số của bạn.',
    codes: ['5G50', '5G40', '5G70', '5GVS80'],
  },
  'gói-cước-4g-viettel-không-giới-hạn-dung-lượng': {
    heading: 'Gói nhiều data vẫn có hạn mức mỗi ngày',
    note: 'Đối chiếu lượng data đã dùng trong ngày bận nhất với hạn mức bên dưới. Xem điều kiện sau khi hết data của từng mã, kể cả khi tên gói có chữ MAX.',
    codes: ['30N', '5GMAX200', '5G330B', '5G380B', '5G480B'],
  },
  'đăng-ký-mạng-viettel-tháng-ưu-đãi-khủng-nhất': {
    heading: 'Dùng SD100 hoặc SD150 hằng tháng có nên mua gói dài kỳ?',
    note: 'Lấy tổng tiền chia cho số kỳ 30 ngày để so với cách trả từng lần. Nếu chi phí bình quân bằng nhau, hãy cân nhắc số tiền phải có ngay khi đăng ký và khả năng thay đổi nhu cầu giữa kỳ.',
    codes: ['6SD100', '12SD100', '6SD150', '12SD150'],
  },
  'đăng-ký-sd90-viettel': {
    heading: 'Có số 6 hoặc 12 đứng trước SD90 trong tin nhắn?',
    note: 'Hãy kiểm tra lại toàn bộ mã trước khi xác nhận. Các mã dài hơn có thời hạn và số tiền cần trả trước riêng. Đừng đổi mã để thử khắc phục lỗi đăng ký SD90.',
    codes: ['6SD90', '12SD90'],
  },
  'đăng-ký-sd120-viettel': {
    heading: 'Phân biệt SD120 và 12SD120 khi kiểm tra tin nhắn',
    note: 'Nếu thấy số 12 ở đầu mã, hãy đối chiếu thời hạn và tổng tiền trước khi bấm xác nhận. Nếu chỉ cần một kỳ 30 ngày, dừng thao tác và xem lại mã đã chọn.',
    codes: ['12SD120'],
  },
  'so-sanh-goi-5g135n-va-5g150n-viettel': {
    heading: 'Thấy 6T5G150 thay vì 5G150N thì nên kiểm tra gì?',
    note: 'Đừng bỏ qua phần đầu và cuối mã. Chẳng hạn, nếu thấy 6T5G150 hoặc 12T5G150, hãy đọc tổng tiền cho cả kỳ trước khi so với gói tháng. Các mã dưới đây có điều kiện riêng.',
    codes: ['5G160', '3T5G160', '6T5G150', '12T5G150'],
  },
  'đăng-ký-mxh120-viettel': {
    heading: 'Nếu SIM không có MXH120 và bạn chủ yếu dùng web',
    note: 'Ước tính số GB cần mỗi ngày cho liên kết mở bên ngoài mạng xã hội. So sánh phần data chung của các mã dưới đây và kiểm tra riêng danh sách ứng dụng được ưu đãi.',
    codes: ['SD120', 'ST120K'],
  },
  'đăng-ký-mxh150-viettel': {
    heading: 'Khi không thấy MXH150, xem gì trước khi chọn gói khác?',
    note: 'Nếu thường xem video trên nhiều ứng dụng, hãy so hạn mức data chung. Dù giá bằng nhau, mỗi mã có thể có ưu đãi ứng dụng khác nhau. Xem điều kiện cho số của bạn trên My Viettel.',
    codes: ['SD150', 'ST150K'],
  },
  'đăng-ký-v120b-viettel': {
    heading: 'Vẫn cần cả data và gọi điện khi không có V120B?',
    note: 'Kiểm tra số phút nội mạng, ngoại mạng và thời lượng mỗi cuộc gọi được ưu đãi trên My Viettel. So tổng tiền phải trả ngay nếu chuyển từ gói tháng sang gói dài kỳ.',
    codes: ['C150S', '5G280B', '12C150S', '12C230P'],
  },
};

export function guidePlanOptions(slug: string, offers: readonly VerifiedPackage[]) {
  if (!Object.hasOwn(choices, slug)) return null;
  const { heading, note, codes } = choices[slug];
  const plans = codes.flatMap(code => {
    const plan = offers.find(p => p.code === code);
    return plan && reviewedBasis(plan) ? [plan] : [];
  });
  // The accompanying explanation depends on the entire selection.
  return plans.length === codes.length ? { heading, note, plans } : null;
}
