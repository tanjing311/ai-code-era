# AI代码纪元 - 本地部署指南

## 快速启动

### 方式一：Node.js 简易模式（推荐，最简单）

**macOS / Linux:**
```bash
cd deploy
chmod +x start.sh
./start.sh
```

**Windows:**
```cmd
cd deploy
start.bat
```

打开浏览器访问: http://localhost:8080

---

## 自定义端口

```bash
# macOS / Linux
./start.sh -p 3000

# Windows
start.bat -p 3000
```

---

## 绑定自定义域名

### 步骤 1：使用 Nginx 模式启动

```bash
./start.sh -n -d your-domain.com
```

### 步骤 2：修改 hosts 文件（本地测试）

**macOS / Linux:**
```bash
sudo echo "127.0.0.1 your-domain.com" >> /etc/hosts
```

**Windows:**
以管理员身份编辑 `C:\Windows\System32\drivers\etc\hosts`，添加：
```
127.0.0.1  your-domain.com
```

### 步骤 3：访问

http://your-domain.com

---

## 启用 HTTPS

### 使用 Let's Encrypt 免费证书（推荐）

```bash
# 安装 certbot
# macOS:
brew install certbot

# Ubuntu:
sudo apt install certbot python3-certbot-nginx

# 申请证书
certbot --nginx -d your-domain.com

# 自动续期（certbot 会配置好定时任务）
```

### 手动配置 SSL

1. 准备证书文件（`.crt` 和 `.key`）
2. 修改 `deploy/nginx.conf` 中的 SSL 配置路径
3. 启动：
```bash
./start.sh -n -d your-domain.com -s
```

---

## 高级配置

### 组合参数

```bash
# 重新构建 + Nginx + 自定义域名 + HTTPS
./start.sh -b -n -d ai-code-era.com -s

# 重新构建 + Node.js + 端口 80
./start.sh -b -p 80
```

### 使用 Docker 部署

```bash
# 构建镜像
cd ..
docker build -t ai-code-era .

# 运行容器
docker run -d -p 8080:80 --name ai-code-era ai-code-era

# 访问 http://localhost:8080
```

### 使用 PM2 守护进程（生产环境）

```bash
# 安装 PM2
npm install -g pm2

# 使用 PM2 启动 serve
pm2 start "npx serve -s dist -l 8080" --name "ai-code-era"

# 设置开机自启
pm2 startup
pm2 save
```

---

## 常见问题

**Q: 端口被占用怎么办？**
```bash
# 查看占用端口的进程
lsof -i :8080

# 杀掉进程或更换端口
./start.sh -p 3000
```

**Q: 如何停止服务？**
- Node.js 模式：按 `Ctrl+C`
- Nginx 模式：`sudo nginx -s stop`
- PM2：`pm2 stop ai-code-era`

**Q: 如何更新网站内容？**
```bash
# 重新构建
npm run build

# 重启服务（Node.js 模式直接重启，Nginx 模式重新复制文件）
./start.sh -b
```

---

## 文件说明

| 文件 | 说明 |
|------|------|
| `start.sh` | macOS / Linux 启动脚本 |
| `start.bat` | Windows 启动脚本 |
| `nginx.conf` | Nginx 配置文件模板 |
