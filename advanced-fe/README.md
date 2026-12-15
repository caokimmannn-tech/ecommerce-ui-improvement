# Advanced FrontEnd — Nhóm 2
Cao Thị Kim Mẫn

Mở index.html bằng Live Server (VS Code). Cần Internet để tải Bootstrap 3.4.1, jQuery, xZoom và Bootstrap Star Rating từ CDN.

## Minh chứng
1. ecommerce.html: chụp danh mục, giảm giá góc trái, New/Best Seller góc phải, thanh tồn kho, đánh giá sao. Thử tìm kiếm, lọc danh mục, thêm giỏ.
2. ecommerce-detail.html: bấm sản phẩm, chọn ảnh nhỏ, rê chuột lên ảnh để zoom; chụp lúc zoom. Thử đánh giá sao và nhận xét.
3. ecommerce-status.html: chụp giỏ sau khi thêm sản phẩm. Đây là mô phỏng, không thanh toán thật.
4. LMS: mở trang môn học thật, mở toàn bộ chủ đề, F12 > Console. Kiểm tra typeof window.jQuery. Nếu undefined, thử nạp bằng đoạn dưới, đợi thông báo rồi dán lms.js. Không chạy nếu không hiểu code; script chỉ đọc trang và các bài tập cùng nguồn, không sửa dữ liệu. Nếu CSP chặn CDN hoặc selector khác, cần điều chỉnh theo DOM thật.

```js
const jq = document.createElement('script');
jq.src = 'https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js';
jq.onload = () => console.log('jQuery đã tải');
document.head.appendChild(jq);
```

Chụp Console có bài thứ 5 và bảng chủ đề, bài tập, deadline. Nếu ngày không tìm thấy, kiểm tra trang bài tập thật; không tự điền ngày giả.
5. game.html: Bắt đầu, dùng mũi tên xuống để bay. Chụp Level 1, 2 (5 điểm), 3 (20), 4 (40), Victory (50) nếu đạt được. Chụp game.js thể hiện interval và keydown. Cải tiến: khoảng cách rộng, gia tốc nhỏ và jQuery setInterval, tạm dừng, kỷ lục.

## Nguồn
- PDF Bài thực hành Advanced FrontEnd của TS Nguyễn Mạnh Tuấn.
- Hướng dẫn Bootstrap: https://drive.google.com/file/d/1PO0UX2Wnx7u4Q1acoCDxlQumsNo0hO8s/view
- https://payalord.github.io/xZoom/
- https://github.com/kartik-v/bootstrap-star-rating
- Game cải tiến theo mô hình DOM, jQuery và setInterval của https://freetuts.net/viet-game-flappy-bird-don-gian-voi-html-css-va-jquery-713.html

Dữ liệu sản phẩm và hình SVG là minh họa. Chưa kiểm tra trên LMS thật hoặc trình duyệt có CDN.
