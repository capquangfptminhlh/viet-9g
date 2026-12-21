import { expect, it } from 'vitest';
import { readerCopy } from '../../src/lib/article-reader-copy';

it('retains source notes and dates, removing only internal tracking text',()=>{
  const date = '<strong>Đối chiếu lại nguồn chính thức ngày 19/10/2026.</strong>';
  expect(readerCopy('<p>'+date+' Search volume, KD, CPC, ranking và traffic potential giữ <strong>UNKNOWN</strong>.</p>'))
    .toBe('<p>'+date+'</p>');
  expect(readerCopy('<p><strong>Meta description:</strong> Kiểm tra thông tin thuê bao</p>'))
    .toBe('<p>Kiểm tra thông tin thuê bao</p>');
  expect(readerCopy('<ul><li>volume, KD, CPC, ranking và traffic potential.</li><li>Giá gói</li></ul>'))
    .toBe('<ul><li>Giá gói</li></ul>');
});

it('preserves IDs, heading text, external links, code and unaffected prose',()=>{
  const sample = '<h2 id="owner">owner ghi chú</h2><p>Chọn đúng SIM.</p><p><a href="https://www.viettel.vn/?intent=data">owner riêng</a> <code>search job</code></p><pre><p>owner riêng</p></pre>';
  expect(readerCopy(sample)).toBe(sample);
  const a='<a href="/posts/huong-dan">Hướng dẫn dùng 4G</a>';
  expect(readerCopy('<p>Xem owner riêng '+a+'.</p>')).toBe('<p>Xem hướng dẫn '+a+'.</p>');
});
