import type { VerifiedPackage } from './verified-package';

export type PackageHubSlug = 'data' | 'mang-xa-hoi' | 'combo' | '5g' | 'chu-ky-dai';

export interface PackageHub {
  slug: PackageHubSlug;
  title: string;
  description: string;
  question: string;
  checks: string[];
  guides: [string, string][];
  matches: (pkg: VerifiedPackage) => boolean;
}

export const packageHubs: readonly PackageHub[] = [
  {
    slug: 'data',
    title: 'Gói cước 4G Viettel theo ngày, tuần, tháng và cách đăng ký',
    description: 'So sánh giá và dung lượng gói 4G Viettel 1 ngày, 1 tuần và 1 tháng (30 ngày). Tính chi phí theo số ngày cần dùng và kiểm tra điều kiện trước khi đăng ký.',
    question: 'Cách đăng ký 4G Viettel qua tin nhắn',
    checks: [
      'Mở Viettel Tammi, vào mục My Viettel và chọn đúng số cần dùng. Kiểm tra gói đang có, data còn lại và các gói thuê bao được phép đăng ký.',
      'Bấm mã gói trong bảng để mở trang chi tiết. Đối chiếu giá, dung lượng, giờ hết hạn và cách gia hạn với thông tin Viettel hiển thị cho số của bạn.',
      'Nếu chọn đăng ký qua đại lý, bấm nút soạn tin trên trang chi tiết. Kiểm tra SIM gửi, mã gói và đầu số trước khi gửi.',
      'Chờ Viettel xác nhận kích hoạt đúng gói rồi mới dùng data. Nếu chưa có xác nhận, kiểm tra gói đang hoạt động trong My Viettel trước khi gửi lại.',
    ],
    guides: [
      ['my-viettel-1-10-2026-chuyen-sang-tammi', 'Tìm mục My Viettel trong Viettel Tammi'],
      ['cú-pháp-kiểm-tra-dung-lượng-data-4g-viettel-còn-lại', 'Kiểm tra data còn lại'],
      ['kiem-tra-toc-do-mang-my-viettel', 'Đo tốc độ mạng bằng My Viettel'],
    ],
    matches: (pkg) => pkg.category === 'data',
  },
  {
    slug: 'mang-xa-hoi',
    title: 'Gói mạng xã hội Viettel',
    description: 'Hãy đối chiếu tên ứng dụng và loại hoạt động được ưu đãi. Khi mở một đường dẫn ra ngoài ứng dụng, bạn có thể phải dùng dung lượng thông thường.',
    question: 'Gói mạng xã hội có bao gồm mọi truy cập không?',
    checks: ["Tách hạn mức dùng cho ứng dụng khỏi data dùng cho các trang khác.", "Kiểm tra điều kiện khi xem video, gọi qua mạng hoặc mở liên kết ngoài.", "Nếu đang có một gói khác, xem hai ưu đãi có dùng cùng lúc được không."],
    guides: [["huy-gia-han-mxh100-dai-han-viettel", "Kiểm tra gia hạn MXH100 dài hạn"], ["tv360-viettel-co-ton-data-4g-5g-khong", "Xem TV360 có trừ data không?"]],
    matches: (pkg) => pkg.category === 'social',
  },
  {
    slug: 'combo',
    title: 'Gói combo Viettel',
    description: 'Chọn gói cước data và gọi Viettel theo số phút nội mạng, ngoại mạng và lượng GB bạn dùng. Kiểm tra điều kiện từng cuộc gọi trước khi đổi gói.',
    question: 'Khi nào nên chọn combo thoại và data?',
    checks: ["Xác định bạn thường gọi trong mạng Viettel hay sang mạng khác.", "Xem giới hạn từng cuộc gọi và tổng phút trong cả kỳ.", "So sánh phần data còn lại với lượng bạn thường dùng trong tháng."],
    guides: [["kiem-tra-phut-goi-khuyen-mai-viettel-ktll-195", "Kiểm tra số phút gọi còn lại"], ["viettel-co-4g-nhung-khong-goi-duoc-sau-tat-2g", "Có 4G nhưng không gọi được"]],
    matches: (pkg) => pkg.category === 'combo' && (!pkg.code.toUpperCase().startsWith('5G') || pkg.benefits.some(b=>b.includes('ngoại mạng'))),
  },
  {
    slug: '5g',
    title: 'Gói 5G Viettel',
    description: 'Chỉ chọn gói cước chưa đủ để đảm bảo kết nối 5G. Bạn cần kiểm tra thiết bị, SIM đang dùng để truy cập mạng, cài đặt di động và vùng phủ sóng.',
    question: 'Đăng ký gói 5G có đủ để dùng mạng 5G không?',
    checks: ["Kiểm tra điện thoại có hỗ trợ 5G và đã chọn đúng SIM dữ liệu.", "Xem chế độ mạng và kiểm tra vùng phủ sóng tại nơi sử dụng.", "Đối chiếu dung lượng, chu kỳ và ưu đãi thoại của gói trước khi đăng ký."],
    guides: [["sim-4g-viettel-co-dung-duoc-5g-khong", "SIM 4G có dùng được 5G không?"], ["loi-khong-dang-ky-duoc-mang-5g-viettel", "Xử lý khi không kết nối được 5G"]],
    matches: (pkg) => pkg.code.toUpperCase().includes('5G'),
  },
  {
    slug: 'chu-ky-dai',
    title: 'Gói chu kỳ dài Viettel',
    description: 'Chia tổng số tiền trả trước cho số chu kỳ để biết chi phí trung bình mỗi kỳ. Chỉ nên so sánh trực tiếp khi các kỳ có cùng số ngày và quyền lợi tương đương.',
    question: 'Làm sao so sánh chi phí gói nhiều chu kỳ?',
    checks: ["Xác định số tiền cần trả ngay và tổng số ngày sử dụng.", "Kiểm tra thời điểm cấp lại data trong từng chu kỳ.", "Đọc kỹ điều kiện gia hạn, hủy và quyền lợi còn lại khi thay đổi gói."],
    guides: [["cach-huy-gia-han-4g-viettel", "Phân biệt hủy gói và dừng gia hạn"], ["cach-kiem-tra-tai-khoan-chinh", "Kiểm tra số dư trước khi đăng ký"]],
    matches: (pkg) => pkg.category === 'long_term',
  },
];

export function getPackageHub(slug: string): PackageHub | undefined {
  return packageHubs.find((hub) => hub.slug === slug);
}

/** Static paths are deliberately limited to the fixed hub list, never package IDs. */
export function getPackageHubPaths(packages: readonly VerifiedPackage[] = []) {
  const packageIds = new Set(packages.map((pkg) => pkg.id.toLowerCase()));
  const duplicateSlug = packageHubs.find((hub) => packageIds.has(hub.slug));
  if (duplicateSlug) {
    throw new Error(`package hub URL collision: ${duplicateSlug.slug}`);
  }
  return packageHubs.map((hub) => ({ params: { category: hub.slug } }));
}

/** The caller supplies verified offers; this module never reads the legacy catalog. */
export function groupPackagesForHub(hub: PackageHub, packages: readonly VerifiedPackage[]): VerifiedPackage[] {
  return packages.filter(hub.matches);
}
