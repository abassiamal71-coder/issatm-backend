# ISSATM Backend API

## 🔐 LOGIN

POST http://localhost:3000/login

### Body:
{
  "email": "admin@gmail.com",
  "password": "1234"
}

### Response:
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "role": "admin"
}

---

## 📢 ANNONCES

### 🔍 GET ALL
GET http://localhost:3000/annonces

Headers:
Authorization: eyJhbGciOiJIUzI1NiIs...

---

### ➕ ADD ANNONCE (ADMIN)
POST http://localhost:3000/annonces

Body:
{
  "title": "Examen",
  "content": "Math lundi"
}

Headers:
Authorization: eyJhbGciOiJIUzI1NiIs...

---

## 📍 PRESENCE

### ➕ MARK PRESENCE
POST http://localhost:3000/presence

Headers:
Authorization: eyJhbGciOiJIUzI1NiIs...

---

### 🔍 GET PRESENCE
GET http://localhost:3000/presence

Headers:
Authorization: eyJhbGciOiJIUzI1NiIs...

---

## 📊 DASHBOARD (STUDENT)

GET http://localhost:3000/student/dashboard

Headers:
Authorization: eyJhbGciOiJIUzI1NiIs...

---

## 👨‍💼 USERS (ADMIN)

### 🔍 GET USERS
GET http://localhost:3000/users  

### ➕ ADD USER
POST http://localhost:3000/users  

### ❌ DELETE USER
DELETE http://localhost:3000/users/:id  

Headers:
Authorization: eyJhbGciOiJIUzI1NiIs...

---

## 🎯 IMPORTANT

1. اعمل login  
2. خذ token من response  
3. استعمل نفس token في كل request  

⚠️ ملاحظة:
التوكن يتبدل كل مرة تعمل login (ما تستعملش نفسو ديما)

---

## 👤 TEST USERS

admin@gmail.com / 1234  
teacher@gmail.com / 1234  
student@gmail.com / 1234  