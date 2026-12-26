import type { VerifiedPackage } from '../data/verified-package';
import { reviewedBasis } from './reviewed-cost';
import { periodCost, supportsUsage } from './period-cost';

type Example = {
  title: string;
  context: string;
  days: number;
  budget: number;
  ordinary: number;
  peak: number;
  codes: [string, string];
  guide?: [string, string];
};

const budgetGuide: [string, string] = ['goi-4g-viettel-50k-70k-mot-thang', 'Kiểm tra ưu đãi tháng khi chỉ có 50K hoặc 70K'];
const dayGuide: [string, string] = ['cách-đăng-ký-4g-viettel-1-ngày-siêu-tốc-giá-rẻ', 'Kiểm tra giờ hết hạn của gói một ngày'];

// The numbers here describe a reader's hypothetical needs. All plan terms come from the reviewed catalog.
export const examples: Record<string, Example> = {
  '/posts/cách-đăng-ký-4g-viettel-1-ngày-siêu-tốc-giá-rẻ': {
    title: 'Tải một tệp 600 MB hôm nay, gói 5K có đủ?',
    context: 'Tính riêng tệp cần tải, chưa kể bản đồ và các ứng dụng chạy ngầm. Nếu đã có data, hãy trừ phần còn dùng được trước khi so gói.',
    days: 1, budget: 5000, ordinary: 600, peak: 600, codes: ['ST5K', '5G10'],
  },
  '/posts/goi-4g-viettel-50k-70k-mot-thang': {
    title: 'Nếu dùng 1 GB mỗi ngày suốt 30 ngày',
    context: 'Thử giữ nguyên ngân sách 70.000đ. Mua lặp lại một gói tuần để phủ hết tháng có thể khiến bạn trả cả kỳ cho vài ngày cuối.',
    days: 30, budget: 70000, ordinary: 1000, peak: 1000, codes: ['5G70', 'SD90'],
  },
  '/posts/gói-cước-4g-viettel-không-giới-hạn-dung-lượng': {
    title: 'Mở liên kết ngoài ứng dụng, cần bao nhiêu data chung?',
    context: 'Giả sử bạn thường dùng 1 GB mỗi ngày ngoài ứng dụng được ưu đãi, riêng ngày tải tài liệu cần tổng cộng 2 GB. Chỉ tính phần data chung trong ví dụ này.',
    days: 30, budget: 90000, ordinary: 1000, peak: 2000, codes: ['SD90', 'SD100'],
  },
  '/posts/cú-pháp-kiểm-tra-dung-lượng-data-4g-viettel-còn-lại': {
    title: 'Nếu hôm nay còn thiếu 400 MB',
    context: 'Ví dụ, tệp cần gửi là 600 MB nhưng gói hiện có chỉ còn 200 MB. Trước khi mua thêm, hỏi Viettel xem hai gói có thể dùng cùng nhau và gói nào bị trừ trước.',
    days: 1, budget: 5000, ordinary: 400, peak: 400, codes: ['ST5K', '5G10'], guide: dayGuide,
  },
  '/posts/cach-huy-gia-han-4g-viettel': {
    title: 'Sau khi gói cũ hết hạn, dùng mạng hai ngày hết bao nhiêu?',
    context: 'Giả sử bạn cần 400 MB mỗi ngày trước khi về nhà. So tiền mua hai kỳ ngắn với một kỳ dài hơn. Chỉ tính từ lúc gói cũ đã hết hiệu lực.',
    days: 2, budget: 10000, ordinary: 400, peak: 400, codes: ['ST5K', 'ST15K'], guide: dayGuide,
  },
  '/posts/gói-4g-viettel-rẻ-nhất-cho-học-sinh-sinh-viên': {
    title: 'Học ở trường một tuần, có một buổi nộp video',
    context: 'Sáu ngày cần 500 MB mỗi ngày. Ngày nộp bài dùng tổng cộng 4 GB. Nếu gói chia data theo ngày, hãy kiểm tra riêng hôm nộp video.',
    days: 7, budget: 30000, ordinary: 500, peak: 4000, codes: ['ST30K', 'ST5K'], guide: budgetGuide,
  },
  '/posts/đăng-ký-mạng-viettel-tháng-ưu-đãi-khủng-nhất': {
    title: 'So một tháng dùng đều với việc mua gói từng ngày',
    context: 'Nếu mỗi ngày bạn chỉ dùng 500 MB, đừng chỉ so giá của lần mua đầu tiên. Hãy tính đủ 30 ngày cần mạng.',
    days: 30, budget: 90000, ordinary: 500, peak: 500, codes: ['ST5K', 'SD90'], guide: budgetGuide,
  },
  '/posts/đăng-ký-sd90-viettel': {
    title: 'SD90 có đủ cho ngày làm việc từ xa?',
    context: 'Giả sử ngày thường bạn dùng 700 MB, còn một ngày gọi video cần tổng cộng 1.800 MB. Hãy kiểm tra riêng ngày đó trước khi đổi mã.',
    days: 30, budget: 90000, ordinary: 700, peak: 1800, codes: ['SD90', 'SD100'], guide: budgetGuide,
  },
  '/goi-cuoc/st5k-1-ngay': {
    title: 'Cần 450 MB hôm nay và 800 MB ngày mai',
    context: 'Nếu chỉ nhìn tổng dung lượng hai ngày, bạn có thể bỏ qua giới hạn của ngày thứ hai. Trước khi so tiền, hãy xác nhận giờ kết thúc kỳ đầu.',
    days: 2, budget: 15000, ordinary: 450, peak: 800, codes: ['ST5K', 'ST15K'], guide: dayGuide,
  },
  '/goi-cuoc/sd90': {
    title: 'Một ngày cần 2 GB có làm thay đổi lựa chọn?',
    context: 'Nếu 29 ngày chỉ cần 1 GB mỗi ngày, riêng hôm họp cần 2 GB, tổng tháng là 31 GB. Gói cấp theo ngày vẫn phải đủ cho hôm họp.',
    days: 30, budget: 90000, ordinary: 1000, peak: 2000, codes: ['SD90', 'SD100'], guide: budgetGuide,
  },
};

export function usageExample(path: string, plans: readonly VerifiedPackage[]) {
  if (!Object.hasOwn(examples, path)) return null;
  const example = examples[path];
  const rows = example.codes.flatMap(code => {
    const plan = plans.find(p => p.category === 'data' && p.code === code);
    const row = plan && reviewedBasis(plan);
    if (!row) return [];
    const cost = periodCost(row, example.days, example.budget);
    if (!cost) return [];
    return [{ ...cost, enough: supportsUsage(row, example.days, example.ordinary, example.peak) }];
  });
  return rows.length === example.codes.length ? { ...example, rows } : null;
}
