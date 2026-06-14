<div align="center">
  <h1>Màn hình trực quan hóa dữ liệu</h1>
  <p>Dự án màn hình lớn trực quan hóa bản đồ 3D dựa trên Three.js + React 19 + ECharts</p>
  <p>Bao gồm các tính năng: render bản đồ 3D, đường bay viền, quét sáng cạnh, liên kết đa biểu đồ</p>

<p>
    <a href="https://github.com/knight-L/sc-datav/pulls">
      <img src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square" alt="PRs Welcome">
    </a>
    <a href="https://react.dev/">
      <img src="https://img.shields.io/badge/React-19.1.1-61dafb?style=flat-square&logo=react" alt="React">
    </a>
    <a href="https://threejs.org/">
      <img src="https://img.shields.io/badge/Three.js-0.181.2-black?style=flat-square&logo=three.js" alt="Three.js">
    </a>
    <a href="https://www.typescriptlang.org/">
      <img src="https://img.shields.io/badge/TypeScript-5.9.3-3178c6?style=flat-square&logo=typescript" alt="TypeScript">
    </a>
    <a href="https://github.com/knight-L/datav/stargazers">
      <img src="https://img.shields.io/github/stars/knight-L/datav?style=flat-square" alt="GitHub stars">
    </a>
    <a href="https://github.com/knight-L/datav/network/members">
      <img src="https://img.shields.io/github/forks/knight-L/datav?style=flat-square" alt="GitHub forks">
    </a>
  </p>
</div>

## Xem trước

| [Đường dẫn xem trước](https://knight-l.github.io/sc-datav/#/demo0) | [Đường dẫn xem trước](https://knight-l.github.io/sc-datav/#/demo1) |
| ------------------------------------------------------- | ------------------------------------------------------- |
| ![demo1](./public/demo_0.jpg)                           | ![demo2](./public/demo_1.jpg)                           |

| [Đường dẫn xem trước](https://knight-l.github.io/sc-datav/#/demo2) | [Đường dẫn xem trước](https://knight-l.github.io/sc-datav/#/demo3) |
| ------------------------------------------------------- | ------------------------------------------------------- |
| ![demo3](./public/demo_2.jpg)                           | ![demo4](./public/demo_3.jpg)                           |

## Công cụ tải ảnh bản đồ viền

[https://github.com/knight-L/sat-hunter](https://github.com/knight-L/sat-hunter)

## Tính năng

1. **Trực quan hóa bản đồ 3D**: Render bản đồ 3D dựa trên Three.js, hiệu ứng đường bay viền, hiệu ứng quét sáng cạnh
2. **Hiển thị bản đồ cấp tỉnh**: Thể hiện chính xác đường viền địa lý 34 tỉnh/thành Việt Nam
3. **Liên kết đa biểu đồ**: Nhiều hình thức trực quan hóa dữ liệu như biểu đồ cột, biểu đồ đường
4. **Thiết kế responsive**: Hỗ trợ thích ứng đa kích thước màn hình
5. **Bảng điều khiển debug thời gian thực**: Sử dụng Leva để điều chỉnh tham số thời gian thực

## Công nghệ sử dụng

Đây là ứng dụng màn hình lớn trực quan hóa dữ liệu dựa trên công nghệ Web hiện đại, bao gồm:

- **Framework chính**: React 19 + TypeScript
- **Công cụ build**: Vite (phiên bản Rolldown)
- **Trực quan hóa 3D**: Three.js + @react-three/fiber + @react-three/drei
- **Trực quan hóa dữ liệu**: ECharts
- **Xử lý dữ liệu địa lý**: D3-geo
- **Thư viện hoạt ảnh**: GSAP
- **Thư viện style**: Styled-components
- **Công cụ debug**: Leva
- **Bố cục thích ứng**: autofit.js

## Cấu trúc thư mục

```
src/
├── assets/             # Tài nguyên tĩnh
│   ├── sc.json         # Dữ liệu địa lý 34 tỉnh/thành Việt Nam
│   └── sc_outline.json # Dữ liệu đường viền Việt Nam
├── components/         # Component dùng chung
│   ├── chart.tsx       # Component biểu đồ
│   └── seamVirtualScroll.tsx # Component cuộn ảo
├── hooks/              # Custom Hooks
├── pages/SCDataV/      # Trang màn hình dữ liệu
│   ├── index.tsx       # Entry trang
│   ├── scMap.tsx       # Component bản đồ
│   ├── flyLine.tsx     # Component đường bay
│   ├── chart1.tsx      # Biểu đồ 1
│   ├── chart2.tsx      # Biểu đồ 2
│   ├── chart3.tsx      # Biểu đồ 3
│   └── content.tsx     # Component bố cục nội dung
└── App.tsx             # Component gốc ứng dụng
```

## Hướng dẫn phát triển

### Yêu cầu môi trường

- Node.js >= 18
- PNPM >= 8

### Cài đặt dependencies

```bash
pnpm install
```

### Chạy môi trường phát triển

```bash
# Khởi động server phát triển
pnpm dev
```

### Build và triển khai

```bash
# Build phiên bản production
pnpm build

# Xem trước kết quả build
pnpm preview
```

## Nguồn dữ liệu

- **Dự án gốc**: [knight-L/sc-datav](https://github.com/knight-L/sc-datav) — Màn hình trực quan hóa dữ liệu Three.js + React
- **Dữ liệu địa lý hành chính Việt Nam**: [zuydd/vn-geo](https://github.com/zuydd/vn-geo) — Danh sách tỉnh/thành phố và xã/phường sau sáp nhập 2025
- **Dữ liệu GIS ranh giới tỉnh**: [adminvsrm/GISData](https://github.com/adminvsrm/GISData) — GeoJSON ranh giới hành chính 34 tỉnh/thành (Post-2025)
