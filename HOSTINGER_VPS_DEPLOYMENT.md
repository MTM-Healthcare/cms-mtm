# Deploying CMS to Hostinger VPS (Ubuntu)

This guide provides step-by-step instructions on how to deploy this Next.js CMS to a Hostinger Ubuntu VPS using Node.js, PM2, Docker (for MySQL & phpMyAdmin), and Nginx.

## Prerequisites

1. A Hostinger VPS running **Ubuntu 22.04 / 24.04**.
2. Root or `sudo` access to the VPS.
3. Domain name pointed to the VPS IP address (highly recommended for SSL).

## Step 1: Initial Server Setup

SSH into your VPS:
```bash
ssh root@your_vps_ip
```

Update your package lists and install basic dependencies:
```bash
sudo apt update && sudo apt upgrade -y
sudo apt install curl git build-essential nginx ufw -y
```

## Step 2: Install Docker & Docker Compose

Since we are using Docker for the database and phpMyAdmin, we need to install it:
```bash
# Install Docker
sudo apt install apt-transport-https ca-certificates curl software-properties-common -y
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo apt-key add -
sudo add-apt-repository "deb [arch=amd64] https://download.docker.com/linux/ubuntu focal stable"
sudo apt update
sudo apt install docker-ce docker-compose-plugin -y
```

## Step 3: Install Node.js & PM2

Since the project uses Next.js 16, install a modern Node.js version (v20+):
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
```

Install PM2 globally. PM2 is a process manager that will keep your Next.js application running:
```bash
sudo npm install -g pm2
```

## Step 4: Clone the Project & Setup Environment

Navigate to the web directory and download your CMS project:
```bash
cd /var/www
# Replace with your actual git URL or upload the files via SFTP
git clone https://github.com/your-username/apotek-mtm.git
cd apotek-mtm/cms
```

Install the Node.js dependencies:
```bash
npm install
```

Configure your environment variables:
```bash
nano .env
```
Update your `.env` to connect to the MySQL Docker container mapping to port 3307:
```env
# MySQL Database URL mapped to Docker
DATABASE_URL="mysql://root:root@localhost:3307/apotek_mtm"

# NextAuth - Generate a secret using: openssl rand -base64 32
NEXTAUTH_SECRET="your-generated-secret"
# Change to your actual production domain
NEXTAUTH_URL="https://cms.yourdomain.com"

# Supabase Authentication variables
NEXT_PUBLIC_SUPABASE_URL="https://your-supabase-url.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key-from-supabase"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key-from-supabase"
```

## Step 5: Start MySQL & phpMyAdmin via Docker

Run the included Docker Compose configuration to start your database layer:
```bash
docker compose up -d
```
*Note: MySQL will run on port `3307` and phpMyAdmin will be accessible on port `8081`.*

## Step 6: Database Migration & Build

Run Prisma migrations to construct the database schema on MySQL:
```bash
npx prisma generate
npx prisma migrate deploy
```

Build the Next.js application for production:
```bash
npm run build
```

## Step 7: Start Next.js Application with PM2

Start the Next.js application tightly utilizing PM2 on port 3001:
```bash
pm2 start npm --name "apotek-cms" -- run start
```

Ensure the application boots automatically when the VPS reboots:
```bash
pm2 startup
pm2 save
```

## Step 8: Configure Nginx (Reverse Proxy)

Create an Nginx configuration file to map web traffic to your Next.js app. You can also optionally expose phpMyAdmin.

```bash
sudo nano /etc/nginx/sites-available/cms
```

Add the following (replace `cms.yourdomain.com` with your real domain):
```nginx
server {
    listen 80;
    server_name cms.yourdomain.com;

    # Reverse proxy for your Next.js App
    location / {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
    
    # Optional: Reverse proxy for phpMyAdmin
    location /phpmyadmin/ {
        proxy_pass http://localhost:8081/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Enable the site and restart Nginx:
```bash
sudo ln -s /etc/nginx/sites-available/cms /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## Step 9: Secure with SSL
Finally, install Certbot to generate a free SSL certificate from Let's Encrypt:
```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d cms.yourdomain.com
```

Your Next.js App is now running and you can access phpMyAdmin at `http://YOUR_VPS_IP:8081` (or `https://cms.yourdomain.com/phpmyadmin/` if configured in Nginx).
