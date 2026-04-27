# 🚀 Easy Commit Booster

**Boost your GitHub profile with 100+ commits instantly!**

Tự động tạo hàng trăm commits có ý nghĩa lên GitHub repository public của bạn để đạt badge "100+ commits" và làm profile đẹp hơn.

![Next.js](https://img.shields.io/badge/Next.js-14+-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

---

## ✨ Tính năng chính

- ✅ **Siêu đơn giản**: 2 click để connect GitHub, không cần setup phức tạp
- ⚡ **Nhanh chóng**: Tạo 50-500 commits trong vài phút
- 📝 **Có ý nghĩa**: Mỗi commit có message và content thực tế
- 🎯 **Tự động 100%**: Tạo repo mới, push commits, không cần làm gì thêm
- 🚀 **Redirect ngay**: Tự động chuyển đến repo sau khi hoàn thành
- 💅 **UI đẹp**: Responsive, dark mode support

---

## 🎯 Dành cho ai?

- 👨‍💻 Developers muốn profile GitHub đẹp hơn
- 🎓 Students cần đạt requirement "100+ commits"
- 💼 Job seekers muốn profile ấn tượng
- 🏆 Achievement hunters muốn các badges GitHub

---

## 🚀 Quick Start

### Cho Users (Chỉ 3 bước!)

1. **Truy cập app**: https://easy-commit-booter.vercel.app
2. **Click "Connect with GitHub"** → Authorize
3. **Chọn số commits** → Click "Generate"
4. ✅ **Done!** Commits đã hiện trên profile của bạn

### Cho Developers (Setup local)

```bash
# 1. Clone & Install
git clone https://github.com/YOUR_USERNAME/easy-commit-booter.git
cd easy-commit-booter
pnpm install

# 2. Setup environment
cp .env.example .env.local
# Điền GITHUB_CLIENT_ID và GITHUB_CLIENT_SECRET

# 3. Run
pnpm dev
```

**📖 Hướng dẫn chi tiết setup:** [README.md](#setup-local) ở dưới

**🚀 Hướng dẫn deploy lên Vercel:** [DEPLOY.md](DEPLOY.md)

---

## 🛠️ Tech Stack

| Technology   | Purpose                     |
| ------------ | --------------------------- |
| Next.js 14+  | App framework (App Router)  |
| TypeScript   | Type safety                 |
| NextAuth.js  | GitHub OAuth authentication |
| Octokit      | GitHub API client           |
| Tailwind CSS | Styling                     |
| Vercel       | Deployment                  |

---

## 📸 Screenshots

### Landing Page

User chỉ cần click "Connect with GitHub"

### Dashboard

Chọn số commits và generate

### Success

Tự động redirect đến repo với commits mới

---

## 🔐 Bảo mật & Privacy

- ✅ **OAuth chuẩn**: Sử dụng GitHub OAuth, không lưu password
- ✅ **Scope tối thiểu**: Chỉ yêu cầu `public_repo` và `user:email`
- ✅ **Session-based**: Token trong session, không log ra ngoài
- ✅ **No data collection**: Không lưu trữ dữ liệu user
- ✅ **Open source**: Code public, audit được

---

## 📋 Setup Local Development

### 1. Prerequisites

- Node.js 18+
- pnpm (hoặc npm/yarn)
- GitHub account

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Tạo GitHub OAuth App

1. Truy cập: https://github.com/settings/developers
2. Click **"OAuth Apps"** → **"New OAuth App"**
3. Điền thông tin:
   ```
   Application name: Easy Commit Booster
   Homepage URL: http://localhost:3000
   Authorization callback URL: http://localhost:3000/api/auth/callback/github
   ```
4. Click **"Register application"**
5. Copy **Client ID**
6. Click **"Generate a new client secret"** → Copy **Client Secret**

### 4. Setup Environment Variables

```bash
cp .env.example .env.local
```

Mở `.env.local` và điền:

```env
GITHUB_CLIENT_ID=paste_your_client_id_here
GITHUB_CLIENT_SECRET=paste_your_client_secret_here
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=wH2QEQ3EiP+XPRw1r9foKBx/JUeH5aMRJqqBTATsSwU=
```

### 5. Run Development Server

```bash
pnpm dev
```

Mở: http://localhost:3000

---

## 🚀 Deploy to Production

**📖 Xem hướng dẫn chi tiết:** [DEPLOY.md](DEPLOY.md)

**Tóm tắt:**

1. Push code lên GitHub
2. Import vào Vercel
3. Set environment variables
4. Update GitHub OAuth callback URL
5. Deploy!

---

## 💡 Cách hoạt động

```mermaid
graph LR
    A[User] -->|Click Connect| B[GitHub OAuth]
    B -->|Authorize| C[App gets token]
    C -->|User inputs| D[Commits count + Repo name]
    D -->|Click Generate| E[Create repo]
    E --> F[Generate commits]
    F --> G[Push to GitHub]
    G --> H[Redirect to repo]
```

**Flow chi tiết:**

1. User OAuth với GitHub → App nhận access token
2. App tạo hoặc dùng repo public có sẵn
3. Tạo các file markdown có nội dung (`daily-notes/day-X.md`)
4. Mỗi commit có message rõ ràng: "Day X: Learning progress update"
5. Push tất cả commits lên GitHub
6. Redirect user đến repo

---

## 🐛 Troubleshooting

| Lỗi                      | Giải pháp                                           |
| ------------------------ | --------------------------------------------------- |
| "Configuration required" | Chưa set environment variables                      |
| "Callback URL mismatch"  | Kiểm tra lại callback URL trong GitHub OAuth App    |
| "401 Unauthorized"       | Token hết hạn, logout và login lại                  |
| "Error creating commits" | Tên repo không hợp lệ hoặc bị rate limit            |
| Rate limiting (429)      | GitHub API: 5000 req/hour. Đợi hoặc giảm số commits |

---

## 📈 Roadmap

- [ ] Spread commits over multiple days (backdate)
- [ ] Choose commit content type (code snippets, notes, journal)
- [ ] Preview repo before creating
- [ ] Analytics dashboard
- [ ] Delete repo option after done
- [ ] Support private repos (optional)

---

## 🤝 Contributing

Contributions welcome!

```bash
# Fork → Clone → Create branch
git checkout -b feature/amazing-feature
git commit -m "Add amazing feature"
git push origin feature/amazing-feature
# Open Pull Request
```

---

## 📝 License

MIT License - Free to use and modify

---

## ⭐ Support

Nếu project này hữu ích, hãy cho 1 star! ⭐

---

Made with ❤️ by crisphan
