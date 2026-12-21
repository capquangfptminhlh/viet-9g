// Historical Markdown includes planning notes. Keep this confined to ordinary prose:
// no rewrites in headings, attributes, external references or code samples.
const notes = /(?:canonical|owner|meta description|intent|search job|SERP|\bSEO\b|ranking|\bKD\b|\bK0\b|\bCTA\b|run này|user job|service entity|landing|đã được phê duyệt)/i;

function prose(text:string):string {
  return text
    .replace('trang canonical của từng gói','trang chi tiết từng gói')
    .replace('hãy so các owner đó trước','hãy so sánh hai gói đó trước')
    .replace('Bài này là canonical owner cho intent ', 'Bài này hướng dẫn về ')
    .replace(/Bài này (?:chỉ sở hữu|sở hữu riêng|chỉ xử lý|xử lý riêng|tập trung vào đúng|tập trung riêng vào) (?:search job|intent) /gi, 'Bài này đề cập đến ')
    .replace('Bài này giữ đúng một search job: ', 'Hướng dẫn này áp dụng khi ')
    .replace('APN là search job dữ liệu riêng; xem ', 'Xem ')
    .replace('đó là intent riêng. Xem ', 'hãy xem ')
    .replace('đây là intent khác với số dư tài khoản chính', 'hãy kiểm tra riêng với số dư tài khoản chính')
    .replace(' để không trộn intent kích hoạt với intent đổi thiết bị','')
    .replace('đó là intent khác và cần kiểm tra', 'cần kiểm tra')
    .replace(' — đây là search job khác với đổi thiết bị đang dùng eSIM','')
    .replace('thì đây không phải cùng một search job.', 'thì mỗi trường hợp có cách thực hiện riêng.')
    .replace('đó là search job khác: ', 'hãy xem ')
    .replace('sẽ phù hợp hơn với intent xử lý lỗi đó','sẽ giúp bạn xử lý lỗi này')
    .replace('Việc tách hai search job này giúp tránh xử lý quá mức: ', 'Hãy phân biệt hai trường hợp sau. ')
    .replace(/một search job (khác|riêng)/g,'một vấn đề $1')
    .replace(' để tránh trộn hai intent với nhau','')
    .replace('search job quan trọng ở đây là', 'điều bạn cần làm là')
    .replace('Đây là search job khác với việc chỉ mua data, nên nên so nhu cầu liên lạc trước khi chọn.', 'Hãy tính cả nhu cầu gọi trước khi chọn gói.')
    .replace('canonical owner này cần được cập nhật lại', 'hãy kiểm tra lại thông tin mới nhất')
    .replace('owner theo model', 'hướng dẫn cho đúng mẫu máy')
    .replace('Hai model cùng cluster eSIM/5G nhưng là hai entity thiết bị khác nhau.', 'Flip8 và Fold8 là hai mẫu máy khác nhau.')
    .replace('trong khi Fold8 có canonical owner riêng', 'vì thông số của Fold8 có thể khác')
    .replace('Nếu search job của bạn là','Nếu bạn cần')
    .replace('Điều này là bằng chứng mạnh cho search job', 'Thông tin này giúp trả lời câu hỏi')
    .replace(', có search intent theo entity riêng','')
    .replace('không phải cùng search job và không phải lý do để suy ra', 'không đủ để suy ra')
    .replace(' để theo đúng owner','')
    .replace('theo đúng search job hỗ trợ', 'theo các bước sau')
    .replace('Nguồn và SERP được kiểm tra', 'Nguồn được kiểm tra')
    .replace('Đó là các search job và luồng dịch vụ khác nhau.', 'Mỗi dịch vụ có cách sử dụng riêng.')
    .replace('owner này được giới hạn vào nhu cầu của','bài viết này dành cho')
    .replace('Đây là search job khác với đấu giá băng tần. ', '')
    .replace('Đây là hai intent khác nhau.', 'Hãy phân biệt hai trường hợp này.')
    .replace('là một search job riêng và cần', 'cần')
    .replace(', là owner cho intent thương mại và đăng ký gói.', '.')
    .replace('URL hiện tại chỉ xử lý ', 'Bài này hướng dẫn ')
    .replace('intent hỗ trợ khi đăng ký gặp lỗi', 'cách xử lý lỗi đăng ký')
    .replace(', là canonical owner cho intent thương mại/entity của gói.', '.')
    .replace(/\b(?:owner|canonical(?: owner)?)(?: troubleshooting)?(?: riêng| chuyên biệt)?(?=[:\s])/g,'hướng dẫn')
    .replace('và không khẳng định ranking, lượt tìm kiếm hay tỷ lệ chuyển đổi','')
    .replace('hoặc chỉ số SEO','')
    .replace('traffic/ranking hoặc ', '')
    .replace('Không có số liệu search volume/KD/CPC/ranking nào được suy đoán trong bài này.','')
    .replace(/, search volume, KD, CPC, ranking và traffic potential/g, '')
    .replace('trong K0 của run này','tại thời điểm kiểm tra')
    .replace('trong K0 run này','tại thời điểm kiểm tra')
    .replace(/run này/g,'lần kiểm tra này')
    .replace('hai user job khác nhau','hai nhu cầu khác nhau')
    .replace('service entity','dịch vụ')
    .replace(/(?:Website|Website này) giữ nguyên luồng đăng ký đã được phê duyệt/, 'Cú pháp đăng ký qua website')
    .replace('Tuy nhiên, bài này không thay đổi luồng đăng ký đã được phê duyệt của website. ', '')
    .replace('CTA đăng ký trên website vẫn giữ nguyên', 'Cú pháp đăng ký qua website')
    .replace('Luồng CTA của website được khóa theo dạng','Cú pháp đăng ký qua website')
    .replace('Có với các landing đang bật CTA của website','Có với các trang gói đang có nút đăng ký')
    .replace('Website dùng hợp đồng CTA', 'Website dùng cú pháp')
    .replace('Nếu CTA không áp dụng','Nếu nút đăng ký không áp dụng')
    .replace('Nếu bạn đăng ký qua luồng đã được phê duyệt trên website, CTA vẫn là', 'Khi đăng ký qua website, hãy kiểm tra cú pháp')
    .replace('Đây là hợp đồng CTA của website. ', '')
    .replace('landing thương mại', 'trang giới thiệu')
    .replace('một landing trên website','một trang gói trên website')
    .replace(/ \.$/,'.');
}

function cleanBlock(block:string, tag:string, body:string) {
  if (!notes.test(body)) return block;
  // Drop whole notes only for the exact shapes found in earlier articles. Preserve
  // mixed content, especially dates, qualifiers and any inline references.
  if (!/<(?!\/?(?:em|strong|code)>)/i.test(body)) {
    if (/^(?:Đây là cùng một search job với hướng dẫn chọn mạng|Search job “Android roaming|Đây là <strong>comparison intent|Bài viết này chỉ cập nhật cách <strong>tra cứu tài khoản|Các giá trị về volume, KD|Các số liệu như search volume|Các giá trị search volume|(?:search )?volume, KD, CPC|Việc tách (?:theo model|model-specific owner)|Các bài model-specific xử lý capability|Luồng đăng ký của website vẫn giữ nguyên hợp đồng CTA|URL này giữ vai trò <strong>troubleshooting|Bài này được retarget thành trang hỗ trợ lỗi)/.test(body)) return '';
    if (body.startsWith('Để tránh hai URL cùng nhắm một intent.')) return '<p>Trang gói tập trung thông tin giá, ưu đãi và điều kiện đăng ký.</p>';
    body = body
      .replace(/^<strong>Meta description:<\/strong>\s*/i,'')
      .replace(/(?:\s+|^)(?:Search volume|Các (?:chỉ số|giá trị) volume|Volume), KD, CPC, ranking và traffic potential [^.]*\.$/,'')
      .replace(/ Vì website đã có URL phục vụ đúng intent [^.]*\.$/,'')
      .replace(/ Đây là cùng một search job với lỗi .*?hợp nhất vào canonical này thay vì tách thành một bài mới\.$/,'')
      .replace('Bài viết không tự tạo search volume, KD, CPC, ranking, traffic potential hoặc điều kiện thuê bao chưa được Viettel xác nhận.', 'Kiểm tra điều kiện trên số thuê bao của bạn.');
  }
  body=body
    .replace(/ Bài đó là canonical owner của intent hỗ trợ người dùng về dừng 2G; bài hiện tại chỉ sở hữu intent <strong>[^<]+<\/strong>\.$/, '')
    .replace(/(<a href="\/goi-cuoc\/sd(?:120|90)\/?">)landing (SD(?:90|120))<\/a>/g,'$1trang gói $2</a>')
    .replace(/(<a href="\/posts\/bat-volte-khi-roaming-viettel\/?">)owner VoLTE roaming Viettel<\/a>/g,'$1hướng dẫn VoLTE khi chuyển vùng Viettel</a>');
  return '<'+tag+'>'+body.replace(/<a\b[^>]*>[\s\S]*?<\/a>|<code\b[^>]*>[\s\S]*?<\/code>|<[^>]*>|[^<]+/gi, token=>token.startsWith('<')?token:prose(token))+'</'+tag+'>';
}

export function readerCopy(raw:string):string {
  return raw.replace(/<pre\b[^>]*>[\s\S]*?<\/pre>|<(p|li)>((?:(?!<(?:ul|ol|p|li)\b)[\s\S])*?)<\/\1>/gi,
    (block, tag, body)=>tag ? cleanBlock(block,tag,body) : block);
}
