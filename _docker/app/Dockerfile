FROM php:8.4.17-fpm

# Установка системных зависимостей
RUN apt-get update && apt-get install -y \
    libpq-dev \
    libpng-dev \
    libzip-dev \
    libonig-dev \
    libxml2-dev \
    zip \
    unzip \
    git \
    curl \
    gnupg \
    && docker-php-ext-install pdo_mysql pdo_pgsql pgsql bcmath gd zip mbstring xml \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/* /tmp/* /var/tmp/*

# Установка Node.js
RUN curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
    && apt-get install -y nodejs \
    && npm install -g npm@latest

# Установка Composer
COPY --from=composer:latest /usr/bin/composer /usr/local/bin/composer

# Настройка окружения
ENV COMPOSER_ALLOW_SUPERUSER=1
ENV NODE_ENV=production

WORKDIR /var/www

# Копирование и установка бэкенд зависимостей
COPY composer.json composer.lock ./
RUN composer install --no-dev --optimize-autoloader --no-interaction

# Копирование и установка фронтенд зависимостей
COPY package.json package-lock.json* webpack.mix.js vite.config.js* ./
RUN npm ci --production

# Копирование проекта
COPY . .

# Компиляция фронтенда для прода
RUN npm run build

# Настройка прав доступа
RUN chown -R www-data:www-data /var/www \
    && chmod -R 775 /var/www/storage \
    && chmod -R 775 /var/www/bootstrap/cache \
    && find /var/www -type f -name "*.sh" -exec chmod +x {} \;

USER www-data

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD php artisan health:check --no-interaction || exit 1

# Expose port
EXPOSE 9000
