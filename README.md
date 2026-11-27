# SOLIA — Extra Virgin Olive Oil Storefront

<p align="center">
  <b>Nền tảng thương mại điện tử dầu ô-liu Địa Trung Hải theo phong cách biên tập thủ công (Mediterranean Deli Counter)</b><br>
  <i>Sunlit, Hand-Set Editorial Storefront for Extra Virgin Olive Oil</i>
</p>

<p align="center">
  <a href="https://github.com/ngyenpaul31may/SOLIA"><img src="https://img.shields.io/badge/Repo-SOLIA-3c422e?style=flat-square&logo=github" alt="Repository"></a>
  <img src="https://img.shields.io/badge/Package-solia--olive--oil-9eef80?style=flat-square" alt="Package">
  <img src="https://img.shields.io/badge/Branch-main-blue?style=flat-square" alt="Branch">
  <img src="https://img.shields.io/badge/Tech-React%2019%20%C2%B7%20TypeScript%20%C2%B7%20Tailwind%20v4%20%C2%B7%20Vite-d1e030?style=flat-square" alt="Tech Stack">
  <a href="https://ngyenpaul31may.github.io/SOLIA/"><img src="https://img.shields.io/badge/Deploy-GitHub%20Pages-fbd535?style=flat-square&logo=githubpages" alt="GitHub Pages"></a>
</p>

<p align="center">
  <img src="public/images/product-trio.jpg" alt="SOLIA Olive Oil Collection" width="640" />
</p>

---

## Giới thiệu & Thành phần giao diện chính (About & UI Highlights)

**SOLIA** (`solia-olive-oil`) — ghép từ **Sol** (nắng Địa Trung Hải) và **Olea** (cây ô-liu) — là storefront thương mại điện tử xây dựng bằng **React 19, TypeScript, Tailwind CSS v4 và Vite**, bám sát hệ thống thiết kế trong [`DESIGN.md`](DESIGN.md) với bảng màu ấm tự nhiên, đường viền mảnh Olive Ink (`#3c422e`), không đổ bóng (zero drop shadow) và nhịp điệu dàn trang editorial.

- **Fixed Editorial Navbar:** Thanh điều hướng cố định chuyển mượt từ trong suốt trên hero sang nền Linen Cream (`#fff4ec`) khi cuộn, tích hợp thanh tìm kiếm trực tiếp sản phẩm & công thức, modal Account và pill `Cart [N]`.
- **Full-Viewport Cooking Video Hero (`#top`):** Khung hình đầu tiên chiếm trọn `100svh` gồm video nấu ăn lặp mượt (`public/videos/hero-cooking.mp4`), nút Play/Pause, CTA `SHOP NOW` và thanh **Harvest Ticker Strip** (`Alentejo, Portugal · October – January`).
- **Editorial Promo Carousel (`#promo`):** Dải màu full-bleed 50/50 chuyển nền giữa Squeeze Bottle Green (`#9eef80`), Mustard Sun (`#fbd535`) và Buttery Peach (`#f6e6d9`), kèm điều khiển mũi tên `← | →` và nút thêm nhanh vào giỏ.
- **Scroll-Reactive Olive Drop Story (`#about`):** Minh họa SVG vẽ tay Olive Ink (vòi ô-liu `*DRIP*`, người thu hoạch, cặp ô-liu cười) với giọt dầu trượt dọc theo thao tác cuộn trang.
- **Product Showcase & Slide-Over Cart (`#shop`):** Logo trưng bày tràn ngang màn hình, 3 sản phẩm chủ lực (**Drizzle**, **Sizzle**, **Frizzle**) + mục mở rộng **Shop All** (**The Trio**, **Potato Chips**), và ngăn kéo giỏ hàng với thanh tiến trình miễn phí vận chuyển `$50`.
- **Fun Facts & Scattered Cooking Verbs (`#glog`):** Mục Fun Fact tương tác và dải xanh `SO MANY WAYS TO GRAZA` với marquee chạy ngang, cụm 7 động từ nấu ăn (`Sear`, `Fry`, `Grill`, `Roast`, `Bake`, `Garnish`, `Knead`) tự động đổi ảnh món ăn & mở **Recipe Modal**.
- **Olive Grove, Social Strip & Newsletter Footer (`#story`):** Ảnh vườn ô-liu full-bleed kèm thẻ thu hoạch nổi, dải 6 ảnh social và footer đăng ký bản tin có kiểm tra email phía client.

---

## Hệ thống nhận diện & Design Tokens (`DESIGN.md`)

| Token | Giá trị | Vai trò |
| :--- | :--- | :--- |
| `--color-olive-ink` | `#3c422e` | Toàn bộ văn bản, icon và đường viền `1px` (không dùng đen thuần/xám trung tính) |
| `--color-linen-cream` | `#fff4ec` | Nền trang mặc định & bề mặt pill/modal |
| `--color-buttery-peach` | `#f6e6d9` | Dải nội dung ấm & thẻ phụ |
| `--color-squeeze-bottle-green` | `#9eef80` | Dải editorial tràn màn hình (công thức & cụm từ khóa) |
| `--color-mustard-sun` | `#fbd535` | Dải editorial nổi bật (`BACK IN STOCK`) |
| `--color-evoo-yellow-green` | `#d1e030` | Màu nhấn duy nhất cho CTA chính |

---

## Cấu trúc thư mục (Repository Structure)

```text
SOLIA/
├── .github/
│   └── workflows/
│       └── deploy.yml        # CI/CD kiểm thử, build & deploy tự động lên GitHub Pages
├── public/
│   ├── images/               # 16 ảnh nhiếp ảnh biên tập (hero, sản phẩm, công thức, vườn ô-liu)
│   └── videos/
│       └── hero-cooking.mp4  # Video nấu ăn nền Hero (1280×720 H.264)
├── src/
│   ├── components/           # Navbar, HeroSection, PromoCarouselBand, FreshDropStory, ProductShowcase, ...
│   ├── data/
│   │   └── grazaData.ts      # Dữ liệu sản phẩm, slides, fun facts, công thức & liên kết
│   ├── utils/
│   │   └── cart.ts           # Logic giỏ hàng thuần (thêm/sửa/xóa, tính freeship $50)
│   ├── App.tsx               # Lắp ráp toàn bộ section & quản lý state
│   └── index.css             # Tailwind v4 @theme & CSS custom properties từ DESIGN.md
├── tests/
│   └── sanity.test.mjs       # Test tự động giỏ hàng, media assets & quy tắc DESIGN.md
├── DESIGN.md                 # Tài liệu quy chuẩn thiết kế gốc
├── index.html                # Entry HTML + Google Fonts
├── package.json              # Package solia-olive-oil
└── vite.config.ts            # Cấu hình Vite (`base: './'` tương thích GitHub Pages)
```

---

## Lộ trình phát triển (Roadmap)

- [x] Khởi tạo dự án Vite + React 19 + TypeScript + Tailwind CSS v4 theo `DESIGN.md`.
- [x] Hoàn thiện 10 section giao diện tương tác, video nấu ăn Hero `100svh`, bộ SVG vẽ tay & 16 ảnh biên tập.
- [x] Hoàn thiện giỏ hàng (`CartDrawer`), tìm kiếm trực tiếp, `RecipeModal` và bộ kiểm thử tự động (`npm test`).
- [x] Cấu hình GitHub Actions triển khai tự động lên GitHub Pages (`.github/workflows/deploy.yml`).
- [ ] Tích hợp backend thanh toán & quản lý tài khoản thực tế.

---

## Cài đặt & Sử dụng (Getting Started)

```bash
git clone https://github.com/ngyenpaul31may/SOLIA.git
cd SOLIA
npm install
npm run dev
```

Các lệnh hỗ trợ khác:

```bash
npm test         # Chạy kiểm thử giỏ hàng, media & guardrails DESIGN.md
npm run build    # Kiểm tra TypeScript & đóng gói production vào dist/
npm run preview  # Xem trước bản build production
```

---

## Liên kết (Repository & Live Demo)

- **GitHub:** [ngyenpaul31may/SOLIA](https://github.com/ngyenpaul31may/SOLIA)
- **Live Demo (GitHub Pages):** [https://ngyenpaul31may.github.io/SOLIA/](https://ngyenpaul31may.github.io/SOLIA/)
