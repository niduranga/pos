#!/bin/bash

# Configuration
FRONTEND_DIR="frontend"
BACKEND_DIR="backend"
DIST_DIR="$FRONTEND_DIR/dist"
PUBLIC_DIR="$BACKEND_DIR/public"

echo "🚀 Starting Anti-Gravity Build Process..."

# 1. Install Dependencies (Optional/Cached)
# echo "📦 Checking dependencies..."

# 2. Build Frontend
echo "🏗️  Building Frontend..."
cd $FRONTEND_DIR && npm run build && cd ..

# 3. Deploy to Laravel Public
echo "🚚 Moving build to Laravel Public..."
if [ ! -d "$PUBLIC_DIR" ]; then
    mkdir -p "$PUBLIC_DIR"
fi

# NOTE: We keep index.php and other Laravel-specific public files
# Clear only the sub-directories/files that were NOT there initially from Laravel
# Safest: Use mindepth to avoid deleting the public directory itself
find "$PUBLIC_DIR" -mindepth 1 -not -name 'index.php' -not -name '.htaccess' -not -name 'robots.txt' -not -name 'favicon.ico' -not -name 'storage' -exec rm -rf {} +

# Copy fresh build to public
# NOTE: We skip index.html from Vite because Laravel web.php serves the file directly
# or we can name it frontend.html and serve it
cp -r $DIST_DIR/* $PUBLIC_DIR/

# Special: Rename index.html to frontend.html or similar if needed to avoid conflicts
# But Laravel doesn't have an index.html, it has a public/index.php.
# So if Vite builds index.html, it will live in public/index.html.
# Web server (Nginx/Apache) usually prioritizes index.html over index.php.
# If so, the Laravel catch-all won't be hit, which is GOOD (faster).
# But for API routes, we need index.php.

echo "✅ Build Complete! System available at your PHP server port."
