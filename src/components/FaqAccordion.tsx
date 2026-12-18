import React from 'react';
import type { FAQItem } from '../types';

const FAQS: FAQItem[] = [
  {
    question: 'Làm sao để biết gói cước có áp dụng cho thuê bao của tôi?',
    answer: 'Đăng nhập My Viettel bằng chính số điện thoại cần dùng. Mở mục gói cước, chọn gói và đọc điều kiện áp dụng trước khi xác nhận.',
  },
  {
    question: 'Cú pháp đăng ký trên website được gửi đến số nào?',
    answer: 'Khi có gói đã được xác minh, nút đăng ký trên TraCuuGoiCuoc.com soạn sẵn cú pháp MÃ_GÓI GB gửi 290. Việc thuê bao có đủ điều kiện và gói có được kích hoạt hay không do Viettel xác nhận tại thời điểm gửi.',
  },
  {
    question: 'Tôi có thể kiểm tra dung lượng còn lại như thế nào?',
    answer: 'Trong My Viettel, chọn đúng thuê bao và xem chi tiết gói đang dùng. Kiểm tra cả dung lượng còn lại và thời điểm cấp lại data để tránh nhầm hạn mức ngày với tổng dung lượng của cả kỳ.',
  },
];

export default function FaqAccordion() {
  const schemaFAQ = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <section id="faq" className="mx-auto max-w-4xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFAQ) }} />
      <h2 className="text-2xl font-bold text-slate-900">Câu hỏi thường gặp về gói cước Viettel</h2>
      <p className="my-3 text-sm text-slate-600">Các câu hỏi dưới đây giúp bạn kiểm tra điều kiện đăng ký và dung lượng còn lại.</p>
      {FAQS.map(faq => (
        <details key={faq.question} className="border-b border-slate-200 bg-white px-5">
          <summary className="cursor-pointer py-4 font-semibold text-slate-900">{faq.question}</summary>
          <p className="pb-5 leading-7 text-slate-700">{faq.answer}</p>
        </details>
      ))}
    </section>
  );
}
