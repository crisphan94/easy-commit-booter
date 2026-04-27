# 🚀 Easy Commit Booster

Tool giúp bạn tự động tạo nhiều commits lên GitHub repository để boost profile của bạn!

## ✨ Tính năng

- 🔐 Đăng nhập với GitHub OAuth
- ⚡ Tạo từ 50-500 commits tự động
- 📝 Mỗi commit có nội dung và message có ý nghĩa
- 🎯 Tự động tạo repo mới hoặc sử dụng repo có sẵn
- 🚀 Chuyển hướng trực tiếp đến repo sau khi hoàn thành
- 💅 UI đẹp, responsive với Tailwind CSS

## 🛠️ Tech Stack

- **Next.js 14+** (App Router)
- **TypeScript**
- **NextAuth.js** (GitHub OAuth)
- **Octokit** (GitHub API)
- **Tailwind CSS**

## 📋 Yêu cầu

- Node.js 18+
- npm hoặc yarn
- GitHub account

## 🚀 Hướng dẫn cài đặt

### 1. Clone project

```bash
cd easy-commit-booter
```

### 2. Cài đặt dependencies

```bash
pnpm install
```

### 3. Tạo GitHub OAuth App

1. Truy cập: https://github.com/settings/developers
2. Click **"New OAuth App"**
3. Điền thông tin:
   - **Application name**: `Easy Commit Booster`
   - **Homepage URL**: `http://localhost:3000`
   - **Authorization callback URL**: `http://localhost:3000/api/auth/callback/github`
4. Click **"Register application"**
5. Lưu lại **Client ID** và tạo **Client Secret**

### 4. Setup environment variables

Tạo file `.env.local` trong thư mục root:

```bash
cp .env.example .env.local
```

Cập nhật file `.env.local`:

```env
GITHUB_CLIENT_ID=your_github_client_id_here
GITHUB_CLIENT_SECRET=your_github_client_secret_here

NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_random_secret_key_here
```

Để tạo `NEXTAUTH_SECRET`:

```bash
openssl rand -base64 32
```

### 5. Chạy development server

```bash
pnpm dev
```

Mở trình duyệt và truy cập: http://localhost:3000

## 📖 Cách sử dụng

1. **Đăng nhập**: Click nút "Connect with GitHub"
2. **Authorize**: Cho phép app truy cập GitHub của bạn
3. **Cấu hình**:
   - Nhập tên repository (mặc định: `learning-journey-2026`)
   - Chọn số lượng commits (50-500)
4. **Generate**: Click nút "Generate Commits"
5. **Hoàn thành**: Đợi quá trình tạo commits và tự động chuyển đến repo

## 🎯 Cách hoạt động

1. App tạo hoặc sử dụng repo public trên GitHub của bạn
2. Tạo các file markdown với nội dung có ý nghĩa (`daily-notes/day-X.md`)
3. Mỗi commit có message mô tả rõ ràng (ví dụ: "Day 1: Learning progress update")
4. Tất cả commits được push lên GitHub ngay lập tức
5. Tự động redirect đến repo sau khi hoàn thành

## 🚀 Deploy lên Vercel

### 1. Push code lên GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin your-github-repo-url
git push -u origin main
```

### 2. Deploy trên Vercel

1. Truy cập: https://vercel.com
2. Import repository từ GitHub
3. Thêm Environment Variables:
   - `GITHUB_CLIENT_ID`
   - `GITHUB_CLIENT_SECRET`
   - `NEXTAUTH_URL` (URL production của bạn)
   - `NEXTAUTH_SECRET`
4. Click Deploy

### 3. Cập nhật GitHub OAuth App

Sau khi deploy, cập nhật callback URL:

- **Homepage URL**: `https://your-app.vercel.app`
- **Authorization callback URL**: `https://your-app.vercel.app/api/auth/callback/github`

## ⚠️ Lưu ý

- App yêu cầu quyền `public_repo` để tạo commits
- Chỉ tạo commits vào repository public
- Tránh tạo quá nhiều commits trong thời gian ngắn (có thể bị rate limit)
- Access token được lưu trong session, không bị log ra ngoài

## 🔒 Bảo mật

- ✅ Token được lưu trong session (httpOnly cookies)
- ✅ Không log sensitive information
- ✅ Sử dụng environment variables cho secrets
- ✅ Validate inputs trước khi xử lý

## 🐛 Troubleshooting

### Lỗi: "Error creating commits"

- Kiểm tra GitHub token còn hiệu lực
- Đảm bảo tên repo hợp lệ (không có ký tự đặc biệt)
- Thử giảm số lượng commits

### Lỗi: "401 Unauthorized"

- Đăng xuất và đăng nhập lại
- Kiểm tra GitHub OAuth App credentials

### Rate Limiting

- GitHub API có giới hạn: 5000 requests/hour
- App tự động delay giữa các commits để tránh rate limit

## 📝 License

MIT License - Tự do sử dụng và chỉnh sửa

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## 📧 Liên hệ

Nếu có vấn đề hoặc câu hỏi, vui lòng tạo issue trên GitHub.

---

Made with ❤️ by Easy Commit Booster Team
