# Intern POC

Bu çalışma, üç günlük hazırlık sürecinde incelenen backend, frontend, Docker ve temel güvenlik konularını küçük bir örnekte birleştirmek için hazırlandı.

## Kullanılan teknolojiler

- .NET 8 Web API
- Entity Framework Core
- PostgreSQL
- Docker Compose
- React
- TypeScript
- Vite
- Tailwind CSS

## Proje yapısı

```text
intern-poc
├── backend
│   └── InternPoc.Api
├── frontend
└── docker-compose.yml
```

## Backend

Backend tarafında basit bir Product API oluşturuldu. Controller, Service ve Repository katmanları ayrı tutuldu.

Endpointler:

```text
GET    /api/products
GET    /api/products/{id}
POST   /api/products
PUT    /api/products/{id}
DELETE /api/products/{id}
```

## Frontend

Frontend tarafında React ve TypeScript ile basit bir ürün listeleme sayfası oluşturuldu. State kullanımıyla ürün ekleme ve silme işlemleri arayüz üzerinden denenebilir.

## Docker ile çalıştırma

Ana klasörde şu komut çalıştırılır:

```bash
docker compose up --build
```

Backend Swagger arayüzü:

```text
http://localhost:5000/swagger
```

## Frontend çalıştırma

```bash
cd frontend
npm install
npm run dev
```

Frontend adresi:

```text
http://localhost:5173
```

## Notlar

- Veritabanı bilgileri doğrudan frontend koduna yazılmadı.
- Backend connection string bilgisi Docker Compose üzerinden environment variable olarak verildi.
- Frontend tarafında API adresi `.env` dosyası üzerinden değiştirilebilir.
- Proje geliştirme sürecinde küçük ve anlaşılır commitler atılması hedeflendi.
