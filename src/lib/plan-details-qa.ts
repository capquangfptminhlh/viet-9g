import type { VerifiedPackage } from '../data/verified-package';
import usage from '../data/plan-usage.json';
import review from '../data/plan-source-review.json';
import { reviewedCatalog } from './plan-review';
import { dailyGB } from './plan-match';

export interface PlanAnswer {
  id: string;
  question: string;
  answer: string;
  link?: [string, string];
}

const format = (n:number) => n.toLocaleString('vi-VN');
const price = (n:number) => format(n) + 'đ';

// Scope of the TV360 benefit on each offer's own detail page. Never infer a tier from another plan.
const tvScopes: Record<string,string> = {
  SD100: 'Viettel nêu tặng dịch vụ TV360, chưa liệt kê kênh hoặc giải cụ thể trong mô tả SD100.',
  SD120: 'Mô tả SD120 có các giải thể thao độc quyền và kho phim. Nếu bạn cần một trận cụ thể, thử mở trang trận đấu khi đã đăng nhập.',
  '5G160': 'Quyền lợi gồm thể thao và phim phát trên TV360. Muốn xem lại một giải đã kết thúc, hãy kiểm tra riêng quyền xem lại.',
  '5GMAX200': 'Gói có truyền hình trực tuyến và kho phim. Tốc độ kết nối ưu tiên không quyết định những kênh bạn được mở.',
  C150S: 'Có tặng dịch vụ TV360. Tài khoản CapCut Standard đi kèm không cho biết bạn xem được kênh nào trên TV360.',
  '30N': 'Viettel nêu truyền hình và phim. Phần phút gọi, nhắn tin của 30N không xác định các giải bóng đá được xem.',
  ST120K: 'Gói nêu quyền xem truyền hình trên ứng dụng TV360. Với phim có yêu cầu mua riêng, hãy xem màn hình xác nhận trước khi phát.',
  ST150K: 'Quyền xem truyền hình trên ứng dụng TV360 được nêu riêng. Chưa có căn cứ từ trang ST150K để khẳng định toàn bộ phim đều được mở.',
  '5G280B': 'Phiên bản đặc biệt gồm phim chiếu rạp, kho phim và thể thao độc quyền. Khi đi nước ngoài cần kiểm tra cả giới hạn phát theo khu vực.',
  '5G330B': 'Quyền lợi phiên bản đặc biệt gồm phim chiếu rạp, phim mới và thể thao độc quyền. Kiểm tra trận sắp diễn ra trong lịch phát.',
  '5G380B': 'Phiên bản đặc biệt có thể thao độc quyền, phim mới và phim chiếu rạp. Kiểm tra quyền xem từng tựa phim trước khi chọn bản có tính phí.',
  '5G480B': 'Viettel mô tả phiên bản đặc biệt có phim chiếu rạp, phim mới và thể thao độc quyền. Nếu chiếu lên TV, cần xác nhận quyền xem trên đúng thiết bị.',
  '5G29': 'Viettel nêu quyền xem phim trên TV360. Trang gói chưa xác nhận các trận thể thao trong ba ngày bạn đi xa.',
  '5G50': 'Có các giải thể thao và phim trên TV360. Nếu chuyến đi kéo dài quá năm ngày, hãy xem thời hạn quyền lợi trước khi lên lịch xem.',
  '5GVS80': 'Mô tả gói có bóng đá Cúp C1, Serie A và Bundesliga. Kiểm tra lịch phát và quyền mở đúng trận trong tuần gói còn hiệu lực.',
  '3T5G160': 'Gói có thể thao và phim trên TV360. Khi xem một giải kéo dài nhiều tháng, hãy so ngày thi đấu với mốc kết thúc gói.',
  '6SD100': 'Gói tặng dịch vụ TV360. Thời hạn 180 ngày của gói data chưa xác nhận từng kênh hay tựa phim được mở trong suốt kỳ.',
  '6T5G150': 'Có thể thao độc quyền và kho phim trên TV360. Phần chuyển vùng của gói không xác nhận bạn được xem từ mọi quốc gia.',
  '12SD100': 'Trang gói nêu tặng dịch vụ TV360 nhưng chưa ghi hạng dịch vụ cụ thể. Kiểm tra quyền lợi hiện trên tài khoản khi chọn một kênh.',
  '12SD120': 'Quyền lợi gồm thể thao độc quyền và kho phim. Hãy xem thông báo trên đúng sự kiện, nhất là khi lịch thi đấu đổi mùa.',
  '12T5G150': 'Có kho phim và các giải thể thao độc quyền. Kiểm tra phạm vi xem trong nước và ở nơi đến trước chuyến công tác.',
  '12C150S': 'Viettel tặng dịch vụ TV360 nhưng chưa nêu danh sách kênh trong mô tả. Chữ Standard chỉ tài khoản CapCut đi kèm.',
  '12C230P': 'Có tặng dịch vụ TV360. Chữ Pro đi với CapCut, vì thế hãy kiểm tra riêng hạng dịch vụ TV360 của thuê bao.'
};

function cycle(p: VerifiedPackage): string {
  const {code, durationDays:d, priceVnd:v} = p;
  if (d === 1) return 'Hạn chót là 24 giờ ngày đăng ký. Mua lúc 22 giờ còn khoảng hai tiếng đến mốc đó. Sáng hôm sau, kiểm tra gia hạn trước khi dùng.' +
    (code === 'ST5K' ? ' Viettel nêu bảo lưu phần dung lượng còn lại khi gia hạn thành công.' : '');
  if (d < 30) return `Viettel công bố kỳ ${d} ngày. Với chuyến đi ${d} ngày ${d-1} đêm, so giờ về với hạn ghi trên xác nhận kích hoạt, nhất là khi mua từ tối hôm trước. Chưa thể lấy số ngày nhân 24 để cam kết giờ hết hạn.${['ST15K','ST30K'].includes(code)?' Gói được bảo lưu lưu lượng còn lại khi gia hạn thành công.':''}`;
  if (d > 30) return `Dự trù ${price(v)} cho cả ${d} ngày ngay khi đăng ký. Chia cho ${d/30} kỳ 30 ngày được ${price(v/(d/30))} mỗi kỳ để so chi phí. Đây là phép chia giá trọn gói, không phải lịch đóng tiền hàng tháng. Theo dõi xác nhận gia hạn sau ${d} ngày.${d===360?' Kỳ đầu ngắn hơn một năm 365 ngày đúng 5 ngày.':''}`;
  const base = 'Thuê bao trả trước tính 30 ngày từ khi đăng ký thành công, kể cả khi mua giữa hay cuối tháng. Đọc ngày và giờ kết thúc trong xác nhận.';
  if (code === 'SD90') return base + ' Tháng Hai có 28 ngày vẫn tính đủ 30 ngày cho trả trước. Thuê bao trả sau gia hạn khi hết tháng.';
  if (['SD120','SD150','5GMAX200'].includes(code)) return base +
    ` Trả sau tính theo tháng. Ngày 20 chưa thuộc mức giảm. Đăng ký từ ngày 21 đến cuối tháng tính ${price(v/2)} cho tháng đó. Khi hết tháng, gói gia hạn có thể phát sinh cước tháng mới. Mức nửa cước này chỉ ghi cho trả sau.`;
  if (['ST120K','ST150K'].includes(code)) return base + ' Thuê bao trả sau gia hạn vào cuối tháng, kể cả khi kích hoạt giữa tháng.';
  return base + ' Trang gói ghi gia hạn sau 30 ngày, chưa nêu chu kỳ riêng cho trả sau. Xác nhận điều kiện trên số trả sau trước khi chọn.';
}

function calls(p:VerifiedPackage): string | undefined {
  const outside = p.benefits.find(s=>/^\d+ phút gọi ngoại mạng/.test(s));
  if (!outside) return;
  const inside = p.benefits.find(s=>/^\d+ phút gọi nội mạng/.test(s));
  let cap = inside ? inside + ' Phần phút gọi này tính cho cả kỳ, không cấp lại mỗi ngày.' : '';
  if (p.benefits.some(s=>s.includes('20 phút'))) {
    cap = 'Với cuộc nội mạng 25 phút, chỉ 20 phút đầu thuộc ưu đãi, 5 phút sau nằm ngoài mức này.' +
      (p.benefits.some(s=>s.includes('1.000 phút')) ? ' Tổng phút nội mạng ưu đãi tối đa 1.000 phút, kể cả khi mỗi cuộc dưới 20 phút.' : '');
  }
  return `Trong ${p.durationDays} ngày có ${outside} ${cap} Khi dùng hết phút ngoại mạng, kiểm tra giá gọi của chính số đang dùng trước cuộc tiếp theo. Mô tả gói chưa cho biết đơn giá vượt mức của từng thuê bao.`;
}

export function planQuestions(p: VerifiedPackage): PlanAnswer[] {
  const {code, priceVnd, durationDays:d, benefits} = p;
  const example = usage.find(x=>x.code===code);
  const record = review.checks.find(x=>x.verified && x.url===p.sourceUrl && x.ref===example?.ref);
  if (!reviewedCatalog || !example || !record || record.days!==d || record.price!==priceVnd ||
      record.quota!==p.dataLimit || !benefits.some(x=>x.includes('gia hạn'))) return [];
  const result: PlanAnswer[] = [];
  const add = (id:string, question:string, answer:string, link?:PlanAnswer['link']) =>
    result.push({id, question, answer, link});
  const daily = dailyGB(p.dataPerDay);
  add('vi-du-su-dung',example.question,example.answer);
  if (daily) {
    add('data-con-lai',`Data ${code} chưa dùng hết hôm nay có cộng sang ngày mai?`,
      `Viettel nêu mức ${p.dataPerDay} nhưng chưa xác nhận cộng dồn qua ngày trong mô tả ${code}. Nếu còn 0,5 GB tối nay, hãy dự trù ${format(daily)} GB cho ngày mai. Chỉ tính ${format(daily+0.5)} GB khi số dư của chính gói xác nhận mức đó. Không lấy tổng ${format(daily*d)} GB của ${d} ngày trả trước để dùng một lần. Xem mốc cấp tiếp trong thông báo và đối chiếu số dư sau mốc đó, tránh mặc định cứ nửa đêm là có data mới.`);
  }
  if (p.dataAllowance && !daily && d>1) {
    const gb = Number(p.dataAllowance.match(/^(\d+) GB$/)?.[1]);
    if (gb>=2) add('data-ca-ky',`Dùng 2 GB ngay ngày đầu, ${code} còn bao nhiêu?`,
      `${code} có ${gb} GB dùng chung trong ${d} ngày. Nếu chưa phát sinh lưu lượng khác, hết ngày đầu còn ${gb-2} GB cho ${d-1} ngày sau. Bạn có thể dùng hết phần chung ngay trong ngày đầu. Khi đó không còn data của kỳ này cho hôm sau.`);
  }
  if (benefits.some(s=>s.includes('TV360')) && tvScopes[code]) {
    add('noi-dung-tv360',`${code} xem được gì trên TV360 và có tốn data?`,
      tvScopes[code] + ' Quyền xem và miễn lưu lượng là hai điều kiện riêng. Đăng nhập bằng số có gói, đối chiếu hạng TV360 đang dùng với chính sách data. Nếu chưa rõ, dự trù cả dung lượng xem.',
      ['/posts/tv360-viettel-co-ton-data-4g-5g-khong','Phân biệt cách tính data TV360 theo hạng dịch vụ']);
  }
  if (code==='5G22' && benefits.some(s=>s.includes('Imuzik'))) {
    add('imuzik-het-han','Hết 5G22, nhạc chờ Imuzik có tiếp tục tính phí?',
      'Trang 5G22 xác nhận có nhạc chờ Imuzik và kỳ gia hạn ba ngày của gói. Chưa thấy nêu phí riêng của Imuzik sau khi 5G22 hết hạn. Kiểm tra danh sách dịch vụ trên số của bạn, xem Imuzik có ngày gia hạn và mức cước độc lập hay không. Nếu có khoản trừ, đối chiếu tên dịch vụ và thời điểm với lần gia hạn 5G22 rồi nhờ Viettel xác nhận trước khi hủy.');
  }
  const capcut = benefits.find(s=>s.includes('CapCut'));
  if (capcut) add('quyen-capcut','Nhận tài khoản CapCut thế nào, tải video có bị trừ data?',
    `${capcut} Mở tin xác nhận quyền lợi trên SIM, kiểm tra tài khoản liên kết và hạng hiển thị sau kích hoạt. Nếu chưa có hướng dẫn nhận, hỏi Viettel trước khi mua thêm tài khoản riêng. Trang ${code} chưa xác nhận miễn lưu lượng tải video nên hãy tính tệp tải lên vào ngân sách data.`,
    ['/posts/goi-5g-viettel-capcut','Kiểm tra tài khoản và quyền lợi CapCut']);
  const voice = calls(p);
  if (voice) add('phut-goi','Phút ngoại mạng và nội mạng được tính thế nào?',voice,
    ['/posts/kiem-tra-phut-goi-khuyen-mai-viettel-ktll-195','Xem phút gọi còn lại']);
  if (benefits.some(s=>s.includes('MCA')) && code!=='5G160')
    add('cuoc-goi-nho','MCA trong gói này dùng làm gì?',
      `MCA là dịch vụ thông báo cuộc gọi nhỡ. Khi gọi lại số trong thông báo, hãy kiểm tra ưu đãi thoại còn lại trên SIM. Riêng việc có MCA trong ${code} chưa xác nhận cuộc gọi lại được miễn cước.`);
  add('han-su-dung',d>30?'Khi nào trả tiền và gia hạn?':d===1?'Mua buổi tối có dùng đủ 24 tiếng?':d<30?'Mua từ tối hôm trước có đủ cho chuyến đi?':'Mua giữa tháng hay cuối tháng thì bao giờ gia hạn?',cycle(p));
  const after = code==='ST120K' ? 'Viettel nêu hết lưu lượng sẽ ngừng truy cập theo ST120K.' :
    ['ST15K','ST30K'].includes(code) ? 'Khi hết dung lượng, việc truy cập phụ thuộc vào gói Internet khác đang dùng nếu có.' :
    `Mô tả ${code} chưa xác nhận một mức cước chung khi hết data. Kiểm tra xem SIM còn gói khác hay được phép dùng ngoài gói trước khi kết nối tiếp.`;
  add('tra-cuu-data',`Kiểm tra riêng dung lượng ${code} ở đâu, hết có bị trừ thêm tiền?`,
    `Trong mục My Viettel trên Tammi, chọn số đang dùng, mở phần gói cước và data. Tìm đúng dòng ${code}, xem số dư, hạn sử dụng và từng ưu đãi khác. Bộ đếm của điện thoại có thể gộp nhiều nguồn data. ${after}`,
    ['/posts/cú-pháp-kiểm-tra-dung-lượng-data-4g-viettel-còn-lại','Các cách đối chiếu số dư data']);
  add('kiem-tra-sim',`SIM mới có đủ điều kiện mua ${code} khi đã có ${price(priceVnd)}?`,
    `Tuổi SIM và số dư riêng lẻ chưa đủ để kết luận. Mở danh sách gói dành cho số của bạn, tìm ${code} và đối chiếu giá ${price(priceVnd)}, ${p.dataLimit}${daily?'':' cả kỳ'} và hạn trả trước ${d===1?'đến 24 giờ ngày đăng ký':d+' ngày'}. Xem giờ hết hạn trên xác nhận kích hoạt. Nếu thiếu mã hoặc nhận báo ngoài đối tượng, nhờ Viettel kiểm tra điều kiện của số và gói đang dùng trước khi nạp thêm.`,
    ['/posts/tra-cuu-goi-cuoc-viettel-theo-so-dien-thoai','Kiểm tra theo số điện thoại']);
  add('sim-nhan-goi','Dùng hai SIM, chưa nhận xác nhận thì có gửi lại?',
    `Chưa nên gửi lại. SIM gửi yêu cầu phải là số bạn muốn dùng ${code}. Kiểm tra tin phản hồi, khoản trừ và trạng thái gói trên chính số ấy. Máy có thể vẫn lấy data từ SIM vật lý dù eSIM đã có gói. Chọn lại dòng dữ liệu di động trước khi dùng.`,
    ['/posts/dung-esim-va-sim-vat-ly-viettel-cung-luc','Kiểm tra SIM gửi tin và SIM cấp data']);
  return result;
}
