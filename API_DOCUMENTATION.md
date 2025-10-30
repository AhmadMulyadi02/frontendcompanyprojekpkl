# PT Gawai Mutu Digital - API Documentation

## Panduan Integrasi Backend untuk Frontend

Dokumen ini berisi spesifikasi lengkap API yang diperlukan untuk mengintegrasikan backend dengan frontend React.js yang telah dibuat.

---

## 1. Struktur Proyek Backend

### Teknologi yang Direkomendasikan
- **Framework**: Node.js + Express.js
- **Database**: MySQL
- **ORM**: Sequelize atau Prisma
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Joi atau Yup
- **Documentation**: Swagger/OpenAPI

### Struktur Folder
\`\`\`
backend/
├── src/
│   ├── config/
│   │   ├── database.js
│   │   └── environment.js
│   ├── controllers/
│   │   ├── productController.js
│   │   ├── teamController.js
│   │   ├── blogController.js
│   │   └── contactController.js
│   ├── models/
│   │   ├── Product.js
│   │   ├── Team.js
│   │   ├── Blog.js
│   │   └── Contact.js
│   ├── routes/
│   │   ├── products.js
│   │   ├── team.js
│   │   ├── blog.js
│   │   └── contact.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── validation.js
│   │   └── errorHandler.js
│   └── app.js
├── .env
├── .env.example
└── server.js
\`\`\`

---

## 2. Database Schema

### Tabel: Products (Produk/Layanan)
\`\`\`sql
CREATE TABLE products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  image_url VARCHAR(255),
  category VARCHAR(100),
  price DECIMAL(10, 2),
  features JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
\`\`\`

### Tabel: Team (Tim)
\`\`\`sql
CREATE TABLE team (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  position VARCHAR(255) NOT NULL,
  bio TEXT,
  image_url VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(20),
  social_links JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
\`\`\`

### Tabel: Blog (Berita/Artikel)
\`\`\`sql
CREATE TABLE blog (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  content TEXT NOT NULL,
  excerpt VARCHAR(500),
  featured_image VARCHAR(255),
  author_id INT,
  category VARCHAR(100),
  tags JSON,
  published BOOLEAN DEFAULT FALSE,
  published_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (author_id) REFERENCES team(id)
);
\`\`\`

### Tabel: Contact (Pesan Kontak)
\`\`\`sql
CREATE TABLE contact (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  subject VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('new', 'read', 'replied') DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
\`\`\`

---

## 3. API Endpoints

### Base URL
\`\`\`
Development: http://localhost:5000/api
Production: https://api.gawaimutu.com/api
\`\`\`

### CORS Configuration
\`\`\`javascript
// Pastikan CORS dikonfigurasi untuk mengizinkan frontend
const corsOptions = {
  origin: ['http://localhost:3000', 'https://gawaimutu.com'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
};
\`\`\`

---

## 4. Products API

### GET /products
Mendapatkan daftar semua produk/layanan

**Query Parameters:**
- `page` (optional): Nomor halaman (default: 1)
- `limit` (optional): Jumlah item per halaman (default: 10)
- `category` (optional): Filter berdasarkan kategori

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Web Development",
      "description": "Aplikasi web modern dan responsif",
      "image_url": "https://...",
      "category": "development",
      "price": 5000000,
      "features": ["React", "Node.js", "MySQL"],
      "created_at": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 6
  }
}
\`\`\`

### GET /products/:id
Mendapatkan detail produk spesifik

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Web Development",
    "description": "Aplikasi web modern dan responsif dengan teknologi terkini",
    "image_url": "https://...",
    "category": "development",
    "price": 5000000,
    "features": ["React", "Node.js", "MySQL", "Responsive Design"],
    "created_at": "2024-01-15T10:30:00Z"
  }
}
\`\`\`

### POST /products (Admin Only)
Membuat produk baru

**Request Body:**
\`\`\`json
{
  "title": "Mobile App Development",
  "description": "Aplikasi mobile native dan cross-platform",
  "image_url": "https://...",
  "category": "mobile",
  "price": 7000000,
  "features": ["iOS", "Android", "React Native"]
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "message": "Produk berhasil dibuat",
  "data": {
    "id": 7,
    "title": "Mobile App Development",
    ...
  }
}
\`\`\`

### PUT /products/:id (Admin Only)
Mengupdate produk

**Request Body:**
\`\`\`json
{
  "title": "Mobile App Development",
  "description": "Updated description",
  "price": 8000000
}
\`\`\`

### DELETE /products/:id (Admin Only)
Menghapus produk

---

## 5. Team API

### GET /team
Mendapatkan daftar semua anggota tim

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Ahmad Wijaya",
      "position": "Backend Developer",
      "bio": "Berpengalaman dalam Node.js dan database design",
      "image_url": "https://...",
      "email": "ahmad@gawaimutu.com",
      "phone": "+62812345678",
      "social_links": {
        "linkedin": "https://linkedin.com/in/ahmad",
        "github": "https://github.com/ahmad"
      }
    }
  ]
}
\`\`\`

### GET /team/:id
Mendapatkan detail anggota tim spesifik

### POST /team (Admin Only)
Membuat anggota tim baru

**Request Body:**
\`\`\`json
{
  "name": "Dita Kusuma",
  "position": "Frontend Developer",
  "bio": "Expert dalam React dan UI/UX Design",
  "image_url": "https://...",
  "email": "dita@gawaimutu.com",
  "phone": "+62812345679",
  "social_links": {
    "linkedin": "https://linkedin.com/in/dita",
    "github": "https://github.com/dita"
  }
}
\`\`\`

### PUT /team/:id (Admin Only)
Mengupdate anggota tim

### DELETE /team/:id (Admin Only)
Menghapus anggota tim

---

## 6. Blog API

### GET /blog
Mendapatkan daftar artikel blog

**Query Parameters:**
- `page` (optional): Nomor halaman
- `limit` (optional): Jumlah item per halaman
- `category` (optional): Filter berdasarkan kategori
- `published` (optional): Hanya artikel yang dipublikasikan (true/false)

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Panduan Transformasi Digital untuk UKM",
      "slug": "panduan-transformasi-digital-untuk-ukm",
      "excerpt": "Transformasi digital bukan lagi pilihan...",
      "featured_image": "https://...",
      "author": {
        "id": 1,
        "name": "Ahmad Wijaya"
      },
      "category": "digital-transformation",
      "tags": ["digital", "transformasi", "ukm"],
      "published_at": "2024-01-15T10:30:00Z",
      "created_at": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 15
  }
}
\`\`\`

### GET /blog/:slug
Mendapatkan artikel blog berdasarkan slug

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Panduan Transformasi Digital untuk UKM",
    "slug": "panduan-transformasi-digital-untuk-ukm",
    "content": "Transformasi digital adalah proses...",
    "excerpt": "Transformasi digital bukan lagi pilihan...",
    "featured_image": "https://...",
    "author": {
      "id": 1,
      "name": "Ahmad Wijaya",
      "position": "Backend Developer"
    },
    "category": "digital-transformation",
    "tags": ["digital", "transformasi", "ukm"],
    "published_at": "2024-01-15T10:30:00Z",
    "created_at": "2024-01-15T10:30:00Z"
  }
}
\`\`\`

### POST /blog (Admin Only)
Membuat artikel blog baru

**Request Body:**
\`\`\`json
{
  "title": "Panduan Transformasi Digital untuk UKM",
  "slug": "panduan-transformasi-digital-untuk-ukm",
  "content": "Transformasi digital adalah proses...",
  "excerpt": "Transformasi digital bukan lagi pilihan...",
  "featured_image": "https://...",
  "author_id": 1,
  "category": "digital-transformation",
  "tags": ["digital", "transformasi", "ukm"],
  "published": true
}
\`\`\`

### PUT /blog/:id (Admin Only)
Mengupdate artikel blog

### DELETE /blog/:id (Admin Only)
Menghapus artikel blog

---

## 7. Contact API

### POST /contact
Mengirim pesan kontak (Public)

**Request Body:**
\`\`\`json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+62812345678",
  "subject": "Inquiry tentang Web Development",
  "message": "Saya tertarik dengan layanan web development Anda..."
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "message": "Pesan Anda telah dikirim. Kami akan menghubungi Anda segera.",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "status": "new",
    "created_at": "2024-01-15T10:30:00Z"
  }
}
\`\`\`

### GET /contact (Admin Only)
Mendapatkan daftar semua pesan kontak

**Query Parameters:**
- `page` (optional): Nomor halaman
- `limit` (optional): Jumlah item per halaman
- `status` (optional): Filter berdasarkan status (new, read, replied)

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+62812345678",
      "subject": "Inquiry tentang Web Development",
      "message": "Saya tertarik dengan layanan web development Anda...",
      "status": "new",
      "created_at": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 45
  }
}
\`\`\`

### GET /contact/:id (Admin Only)
Mendapatkan detail pesan kontak spesifik

### PUT /contact/:id (Admin Only)
Mengupdate status pesan kontak

**Request Body:**
\`\`\`json
{
  "status": "replied"
}
\`\`\`

### DELETE /contact/:id (Admin Only)
Menghapus pesan kontak

---

## 8. Error Handling

Semua error response mengikuti format berikut:

\`\`\`json
{
  "success": false,
  "message": "Deskripsi error",
  "error": {
    "code": "ERROR_CODE",
    "details": "Detail error jika ada"
  }
}
\`\`\`

### HTTP Status Codes
- `200 OK`: Request berhasil
- `201 Created`: Resource berhasil dibuat
- `400 Bad Request`: Request tidak valid
- `401 Unauthorized`: Autentikasi diperlukan
- `403 Forbidden`: Akses ditolak
- `404 Not Found`: Resource tidak ditemukan
- `500 Internal Server Error`: Error server

---

## 9. Authentication & Authorization

### JWT Token
Semua endpoint yang memerlukan autentikasi harus mengirimkan JWT token di header:

\`\`\`
Authorization: Bearer <token>
\`\`\`

### Admin Endpoints
Endpoint yang ditandai "(Admin Only)" memerlukan:
1. JWT token yang valid
2. User dengan role "admin"

### Contoh Request dengan Auth
\`\`\`javascript
const response = await fetch('http://localhost:5000/api/products', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIs...'
  },
  body: JSON.stringify({
    title: 'New Product',
    description: 'Product description'
  })
});
\`\`\`

---

## 10. Frontend Integration Examples

### Fetch Products
\`\`\`javascript
// app/services/page.tsx
const fetchProducts = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/products');
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error('Error fetching products:', error);
  }
};
\`\`\`

### Submit Contact Form
\`\`\`javascript
// components/contact-form.tsx
const handleSubmit = async (formData) => {
  try {
    const response = await fetch('http://localhost:5000/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });
    const data = await response.json();
    if (data.success) {
      // Show success message
    }
  } catch (error) {
    console.error('Error submitting form:', error);
  }
};
\`\`\`

### Fetch Blog Posts
\`\`\`javascript
// app/blog/page.tsx
const fetchBlogPosts = async (page = 1) => {
  try {
    const response = await fetch(
      `http://localhost:5000/api/blog?page=${page}&published=true`
    );
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error('Error fetching blog posts:', error);
  }
};
\`\`\`

---

## 11. Environment Variables

### Backend (.env)
\`\`\`
NODE_ENV=development
PORT=5000
DATABASE_URL=mysql://user:password@localhost:3306/gawai_mutu
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:3000,https://gawaimutu.com
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
\`\`\`

### Frontend (.env.local)
\`\`\`
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
\`\`\`

---

## 12. Deployment

### Backend Deployment Options
- **Render**: https://render.com
- **Railway**: https://railway.app
- **Heroku**: https://heroku.com
- **AWS**: https://aws.amazon.com
- **DigitalOcean**: https://digitalocean.com

### Frontend Deployment
- **Vercel**: https://vercel.com (Recommended)
- **Netlify**: https://netlify.com
- **GitHub Pages**: https://pages.github.com

---

## 13. Testing

### API Testing Tools
- **Postman**: https://postman.com
- **Insomnia**: https://insomnia.rest
- **Thunder Client**: VS Code Extension

### Sample Postman Collection
Buat collection di Postman dengan requests untuk semua endpoints di atas.

---

## 14. Security Best Practices

1. **Input Validation**: Validasi semua input dari user
2. **SQL Injection Prevention**: Gunakan parameterized queries
3. **CORS**: Konfigurasi CORS dengan benar
4. **Rate Limiting**: Implementasikan rate limiting untuk API
5. **HTTPS**: Gunakan HTTPS di production
6. **Environment Variables**: Jangan commit secrets ke repository
7. **Password Hashing**: Hash password dengan bcrypt
8. **JWT Expiration**: Set expiration time untuk JWT tokens

---

## 15. Support & Maintenance

Untuk pertanyaan atau masalah integrasi, hubungi:
- Email: dev@gawaimutu.com
- Slack: #backend-support
- Documentation: https://docs.gawaimutu.com

---

**Last Updated**: January 2024
**Version**: 1.0
