#!/usr/bin/env bash
# ============================================================
# AI代码纪元 - 本地部署启动脚本
# 支持: macOS / Linux / WSL
# ============================================================

set -e

# 颜色输出
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 配置
PORT=${PORT:-8080}
DIST_DIR="$(cd "$(dirname "$0")/.." && pwd)/dist"
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

# 显示帮助信息
show_help() {
    echo ""
    echo -e "${BLUE}AI代码纪元 - 本地部署工具${NC}"
    echo ""
    echo "用法: ./start.sh [选项]"
    echo ""
    echo "选项:"
    echo "  -p, --port <端口>      指定服务端口 (默认: 8080)"
    echo "  -n, --nginx            使用 Nginx 部署（需安装 Nginx）"
    echo "  -d, --domain <域名>    绑定自定义域名（配合 --nginx 使用）"
    echo "  -s, --ssl              启用 HTTPS（配合 --nginx 使用，需先配置证书）"
    echo "  -b, --build            先执行 npm run build 再部署"
    echo "  -h, --help             显示帮助信息"
    echo ""
    echo "示例:"
    echo "  ./start.sh                          使用 Node.js 启动，端口 8080"
    echo "  ./start.sh -p 3000                  使用 Node.js 启动，端口 3000"
    echo "  ./start.sh -n                       使用 Nginx 部署"
    echo "  ./start.sh -n -d ai-code.local      使用 Nginx + 自定义域名"
    echo "  ./start.sh -b -p 80                 重新构建，端口 80"
    echo ""
}

# 解析参数
USE_NGINX=false
DOMAIN=""
USE_SSL=false
DO_BUILD=false

while [[ $# -gt 0 ]]; do
    case $1 in
        -p|--port)
            PORT="$2"
            shift 2
            ;;
        -n|--nginx)
            USE_NGINX=true
            shift
            ;;
        -d|--domain)
            DOMAIN="$2"
            shift 2
            ;;
        -s|--ssl)
            USE_SSL=true
            shift
            ;;
        -b|--build)
            DO_BUILD=true
            shift
            ;;
        -h|--help)
            show_help
            exit 0
            ;;
        *)
            echo -e "${RED}未知选项: $1${NC}"
            show_help
            exit 1
            ;;
    esac
done

echo ""
echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}  AI代码纪元 - 本地部署启动工具${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""

# 先执行构建（如果需要）
if [ "$DO_BUILD" = true ]; then
    echo -e "${YELLOW}[1/4] 正在构建项目...${NC}"
    cd "$(dirname "$0")/.."
    if ! command -v npm &> /dev/null; then
        echo -e "${RED}错误: 未找到 npm，请先安装 Node.js${NC}"
        exit 1
    fi
    npm run build
    echo -e "${GREEN}构建完成！${NC}"
    echo ""
fi

# 检查 dist 目录是否存在
if [ ! -d "$DIST_DIR" ]; then
    echo -e "${RED}错误: 未找到 dist 目录${NC}"
    echo -e "${YELLOW}请先运行: npm run build${NC}"
    echo -e "${YELLOW}或使用 -b 参数自动构建${NC}"
    exit 1
fi

# Nginx 部署模式
if [ "$USE_NGINX" = true ]; then
    echo -e "${YELLOW}[2/4] 使用 Nginx 部署模式${NC}"
    
    if ! command -v nginx &> /dev/null; then
        echo -e "${RED}错误: 未找到 Nginx${NC}"
        echo -e "${YELLOW}请安装 Nginx:${NC}"
        echo "  macOS:    brew install nginx"
        echo "  Ubuntu:   sudo apt install nginx"
        echo "  CentOS:   sudo yum install nginx"
        exit 1
    fi
    
    # 复制 dist 到 Nginx 目录
    NGINX_ROOT="/var/www/ai-code-era"
    echo -e "${YELLOW}[3/4] 复制文件到 Nginx 目录...${NC}"
    sudo mkdir -p "$NGINX_ROOT"
    sudo cp -r "$DIST_DIR"/* "$NGINX_ROOT/"
    echo -e "${GREEN}文件已复制到 $NGINX_ROOT${NC}"
    
    # 生成 Nginx 配置
    NGINX_CONF="/usr/local/etc/nginx/servers/ai-code-era.conf"
    if [ "$(uname)" = "Linux" ]; then
        NGINX_CONF="/etc/nginx/conf.d/ai-code-era.conf"
    fi
    
    echo -e "${YELLOW}[4/4] 配置 Nginx...${NC}"
    
    # 根据参数生成配置
    SERVER_NAME="localhost"
    if [ -n "$DOMAIN" ]; then
        SERVER_NAME="$DOMAIN"
    fi
    
    SSL_CONFIG=""
    if [ "$USE_SSL" = true ]; then
        SSL_CONFIG="
    listen       443 ssl http2;
    ssl_certificate     /etc/ssl/certs/ai-code-era.crt;
    ssl_certificate_key /etc/ssl/private/ai-code-era.key;
    ssl_protocols       TLSv1.2 TLSv1.3;"
    fi
    
    sudo tee "$NGINX_CONF" > /dev/null <<EOF
server {
    listen       80;
    server_name  $SERVER_NAME;
    $SSL_CONFIG
    root   $NGINX_ROOT;
    index  index.html;

    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json image/svg+xml;

    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot|otf|mp4|webm)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
        access_log off;
    }

    location / {
        try_files \$uri \$uri/ /index.html;
    }

    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
}
EOF
    
    # 测试并重载 Nginx
    if sudo nginx -t; then
        sudo nginx -s reload
        echo -e "${GREEN}Nginx 配置成功！${NC}"
        echo ""
        echo -e "${GREEN}========================================${NC}"
        echo -e "${GREEN}  网站已启动${NC}"
        echo -e "${GREEN}========================================${NC}"
        echo ""
        if [ "$USE_SSL" = true ]; then
            echo -e "  HTTPS: ${YELLOW}https://$SERVER_NAME${NC}"
        else
            echo -e "  HTTP:  ${YELLOW}http://$SERVER_NAME${NC}"
        fi
        echo ""
        if [ "$SERVER_NAME" != "localhost" ]; then
            echo -e "${YELLOW}提示: 请确保 $SERVER_NAME 已指向本机 IP${NC}"
            echo -e "      修改 /etc/hosts 添加: 127.0.0.1 $SERVER_NAME"
        fi
    else
        echo -e "${RED}Nginx 配置测试失败${NC}"
        exit 1
    fi

# Node.js 简易部署模式
else
    echo -e "${YELLOW}[2/4] 使用 Node.js 简易模式${NC}"
    
    # 检查 Node.js
    if ! command -v node &> /dev/null; then
        echo -e "${RED}错误: 未找到 Node.js${NC}"
        echo -e "${YELLOW}请先安装 Node.js: https://nodejs.org${NC}"
        exit 1
    fi
    
    # 安装 serve（如果没有）
    if ! command -v serve &> /dev/null; then
        echo -e "${YELLOW}[3/4] 正在安装 serve...${NC}"
        npm install -g serve
    fi
    
    echo -e "${YELLOW}[4/4] 启动服务...${NC}"
    echo ""
    echo -e "${GREEN}========================================${NC}"
    echo -e "${GREEN}  网站已启动${NC}"
    echo -e "${GREEN}========================================${NC}"
    echo ""
    echo -e "  本地访问: ${YELLOW}http://localhost:$PORT${NC}"
    echo -e "  网络访问: ${YELLOW}http://$(hostname -I 2>/dev/null | awk '{print $1}' || echo '你的IP'):$PORT${NC}"
    echo ""
    echo -e "  ${BLUE}按 Ctrl+C 停止服务${NC}"
    echo ""
    
    # 启动 serve
    serve -s "$DIST_DIR" -l "$PORT" --no-clipboard
fi
