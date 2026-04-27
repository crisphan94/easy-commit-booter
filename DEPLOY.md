# 🚀 HƯỚNG DẪN DEPLOY LÊN VERCEL

## Bước 1: Push code lên GitHub

```bash
# Đã init git rồi, giờ tạo repo trên GitHub
# 1. Truy cập: https://github.com/new
# 2. Tên repo: easy-commit-booter
# 3. Public
# 4. Không init README (đã có rồi)
# 5. Create repository

# Sau đó chạy:
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/easy-commit-booter.git
git push -u origin main
```

## Bước 2: Deploy trên Vercel

### 2.1. Import Project

1. Truy cập: https://vercel.com/new
2. Click "Import Git Repository"
3. Chọn repo `easy-commit-booter`
4. Click "Import"

### 2.2. Configure Project

**Project Name:** `easy-commit-booter`

**Framework Preset:** Next.js (tự động detect)

**Build Command:** `pnpm build`

**Install Command:** `pnpm install`

### 2.3. Environment Variables

Click "Environment Variables" và thêm:

```env
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
NEXTAUTH_URL=https://easy-commit-booter.vercel.app
NEXTAUTH_SECRET=wH2QEQ3EiP+XPRw1r9foKBx/JUeH5aMRJqqBTATsSwU=
```

**⚠️ CHÚ Ý:** Chưa có GitHub Client ID/Secret? → Đọc tiếp Bước 3

### 2.4. Deploy

Click "Deploy" và đợi khoảng 2-3 phút.

Sau khi deploy xong, bạn sẽ có URL: `https://easy-commit-booter.vercel.app`

---

## Bước 3: Tạo GitHub OAuth App

### 3.1. Tạo OAuth App

1. Truy cập: https://github.com/settings/developers
2. Click tab "OAuth Apps"
3. Click "New OAuth App"

### 3.2. Điền thông tin

```
Application name: Easy Commit Booster

Homepage URL: https://easy-commit-booter.vercel.app

Authorization callback URL: https://easy-commit-booter.vercel.app/api/auth/callback/github
```

⚠️ **Callback URL phải chính xác!** Nếu sai, OAuth sẽ không hoạt động.

### 3.3. Lấy Credentials

1. Click "Register application"
2. Copy **Client ID**
3. Click "Generate a new client secret"
4. Copy **Client Secret** (chỉ hiển thị 1 lần!)

---

## Bước 4: Cập nhật Environment Variables trên Vercel

1. Vào project trên Vercel
2. Settings → Environment Variables
3. Thêm/Update:
   ```
   GITHUB_CLIENT_ID=paste_client_id_here
   GITHUB_CLIENT_SECRET=paste_client_secret_here
   ```
4. Click "Save"
5. Redeploy: Deployments → ... → Redeploy

---

## Bước 5: Test

1. Truy cập: https://easy-commit-booter.vercel.app
2. Click "Connect with GitHub"
3. Authorize app
4. Nhập số commits
5. Generate!

---

## 🎉 XONG!

Bây giờ app đã live và sẵn sàng cho users sử dụng!

### 📋 Checklist:

- ✅ Code đã push lên GitHub
- ✅ Deploy trên Vercel
- ✅ GitHub OAuth App đã tạo
- ✅ Environment variables đã set
- ✅ App hoạt động

---

## 🐛 Troubleshooting

### Lỗi: "Configuration required"

→ Chưa set environment variables. Vào Vercel Settings → Environment Variables

### Lỗi: "Callback URL mismatch"

→ GitHub OAuth callback URL phải là:
`https://easy-commit-booter.vercel.app/api/auth/callback/github`

### Lỗi: Build failed

→ Kiểm tra logs trên Vercel. Thường là thiếu dependencies.

---

## 📱 Custom Domain (Optional)

Muốn domain riêng? (ví dụ: commitbooster.com)

1. Mua domain
2. Vercel Settings → Domains
3. Add domain và config DNS

---

Made with ❤️ by Easy Commit Booster
