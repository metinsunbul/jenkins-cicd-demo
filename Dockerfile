FROM node:26-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 3000
CMD ["node", "app.js"]

# Satır Satır Dockerfile Açıklaması

# • FROM node:26-alpine: Uygulamanın çalışması için temel imaj olarak hafif yapılı Alpine Linux tabanlı Node.js 26 sürümünü kullanır.
# • WORKDIR /app: Konteyner içinde çalışma dizinini /app olarak ayarlar; sonraki tüm komutlar bu klasör içinde çalışır.
# • COPY package*.json ./: package.json ve package-lock.json dosyalarını konteynerdeki /app dizinine kopyalar (bağımlılıkları önbellekleme avantajıyla hızlı kurmak için).
# • RUN npm ci --omit=dev: package-lock.json dosyasını baz alarak yalnızca üretim (production) için gerekli paketleri temiz bir şekilde kurar (devDependencies hariç tutulur). (Not: Genellikle çift tire ile --omit=dev şeklinde yazılır; tek tire kullanımı npm sürümüne göre uyarı verebilir veya göz ardı edilebilir).
# • COPY . .: Bilgisayarınızdaki proje kaynak kodlarının tamamını konteynerdeki /app dizinine kopyalar.
# • EXPOSE 3000: Konteynerin çalışma zamanında 3000 portunu dinlediğini belgeler.
# • CMD ["node", "app.js"]: Konteyner başlatıldığında node app.js komutunu çalıştırarak uygulamayı ayağa kaldırır.