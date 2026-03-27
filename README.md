# NutriNut - Website Hạt Dinh Dưỡng

Website bán hạt dinh dưỡng với 6 giao diện thiết kế, tối ưu SEO, responsive trên mọi thiết bị.

## Cấu trúc dự án

```
hat_dinh_duong_web/
├── index.html              # Trang chủ
├── gioi-thieu.html         # Giới thiệu thương hiệu
├── san-pham.html           # Danh mục sản phẩm (12 sản phẩm, bộ lọc)
├── chi-tiet-san-pham.html  # Chi tiết sản phẩm (Hạt Macadamia)
├── blog.html               # Kiến thức dinh dưỡng (9 bài viết)
├── combo-qua-tang.html     # Combo & Quà tặng (9 combo/hộp quà)
├── lien-he.html            # Liên hệ & Đăng ký đại lý
├── chinh-sach.html         # Chính sách (giao hàng, đổi trả, thanh toán, bảo mật)
├── css/
│   └── style.css           # Toàn bộ CSS + 6 theme
├── js/
│   └── main.js             # JavaScript tương tác
├── images/                 # Thư mục ảnh (thay placeholder bằng ảnh thật)
└── README.md
```

## 6 Giao diện (Theme)

Chuyển đổi theme bằng nút 🎨 trên thanh điều hướng. Theme được lưu vào localStorage.

| # | Tên | Mô tả | Màu chính |
|---|-----|-------|-----------|
| 1 | **Organic** | Tự nhiên dễ bán | Xanh lá oliu, kem nhạt, nâu hạt |
| 2 | **Premium** | Cao cấp sang trọng | Xanh rêu đậm, vàng champagne, nâu đậm |
| 3 | **Trẻ Trung** | Hiện đại năng động | Xanh sage, cam đất nhạt, be sáng |
| 4 | **Rustic** | Mộc mạc ấm áp | Nâu đất, xanh rêu nhạt, cam gạch |
| 5 | **Tropical** | Nhiệt đới tươi mới | Xanh lá tươi, vàng mango, cam nhạt |
| 6 | **Dark** | Tối giản sang trọng | Đen than, vàng gold, trắng |

## Tính năng

- **6 theme màu sắc** - chuyển đổi realtime, lưu lựa chọn
- **SEO tối ưu** - meta tags, Open Graph, Twitter Cards, JSON-LD structured data, canonical URLs
- **Responsive** - tương thích mọi thiết bị (mobile, tablet, desktop)
- **Bộ lọc sản phẩm** - theo danh mục, mục đích, khoảng giá
- **Tab sản phẩm** - mô tả, thành phần, cách dùng, bảo quản
- **Form liên hệ** - validation, feedback trực quan
- **Scroll animations** - fade-in, slide effects
- **Thanh tiến trình đọc** - scroll indicator
- **Marquee** - danh sách sản phẩm chạy tự động
- **Back to top** - nút về đầu trang
- **Menu mobile** - hamburger menu responsive

## Cách sử dụng

1. Mở `index.html` trong trình duyệt
2. Hoặc dùng Live Server (VS Code extension) để xem với auto-reload
3. Thay các emoji placeholder bằng ảnh sản phẩm thật trong thư mục `images/`

## Trang web bao gồm

### Trang chủ
- Banner hero với slogan và thống kê
- Lợi ích sản phẩm (4 blocks)
- Sản phẩm nổi bật (4 cards)
- Quy trình chất lượng (4 bước)
- Đánh giá khách hàng
- CTA + đăng ký email
- Bài viết blog mới nhất

### Giới thiệu
- Câu chuyện thương hiệu
- Lý do chọn nguyên liệu
- Timeline quy trình (chọn lọc → rang sấy → đóng gói)
- Chứng nhận (HACCP, ISO, VSATTP, Organic)

### Sản phẩm
- 12 sản phẩm với đầy đủ thông tin
- Bộ lọc: danh mục, mục đích, giá
- Filter tags tương tác

### Chi tiết sản phẩm
- Gallery ảnh
- Thông tin chi tiết (giá, khối lượng, xuất xứ, bảo quản)
- Chọn số lượng
- 4 tab nội dung
- Sản phẩm liên quan

### Blog
- 9 bài viết về dinh dưỡng
- Bài viết nổi bật
- Phân loại theo chủ đề

### Combo & Quà tặng
- Combo dùng thử
- Combo healthy hàng ngày
- Hộp quà biếu cao cấp

### Liên hệ
- Thông tin liên hệ (hotline, Zalo, email, mạng xã hội)
- Form liên hệ với validation
- Bản đồ placeholder
- Đăng ký đại lý

### Chính sách
- Sidebar navigation sticky
- Giao hàng, đổi trả, thanh toán, bảo mật

## Công nghệ

- HTML5 semantic
- CSS3 (Custom Properties, Grid, Flexbox, Animations)
- Vanilla JavaScript (ES6+)
- Không phụ thuộc framework/library bên ngoài
