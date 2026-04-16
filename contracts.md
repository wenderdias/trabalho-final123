# Contracts - Wender Portfolio

## Backend Integration Plan

### 1. Contact Form Integration

**Current State (MOCK):**
- Contact form in `/app/frontend/src/pages/Home.jsx`
- Form data: `{ name, email, message }`
- Mock submission shows toast notification
- No data persistence

**Backend Implementation:**

#### API Endpoint
```
POST /api/contact
```

**Request Body:**
```json
{
  "name": "string (required, min 2 chars)",
  "email": "string (required, valid email)",
  "message": "string (required, min 10 chars)"
}
```

**Response Success (201):**
```json
{
  "success": true,
  "message": "Mensagem enviada com sucesso!",
  "contact_id": "uuid"
}
```

**Response Error (400):**
```json
{
  "success": false,
  "error": "Erro de validação",
  "details": {}
}
```

---

#### MongoDB Model
**Collection:** `contacts`

**Schema:**
```json
{
  "id": "uuid (auto-generated)",
  "name": "string",
  "email": "string",
  "message": "string",
  "timestamp": "datetime (auto-generated)",
  "status": "string (default: 'new')",
  "ip_address": "string (optional)"
}
```

---

### 2. Frontend Changes Required

**File:** `/app/frontend/src/pages/Home.jsx`

**Changes:**
1. Remove mock submission
2. Add axios POST to `/api/contact`
3. Handle loading state
4. Handle success/error responses
5. Show appropriate toast messages

**Before (Mock):**
```javascript
const handleSubmit = (e) => {
  e.preventDefault();
  toast({
    title: "Mensagem Enviada!",
    description: "Obrigado por entrar em contato...",
  });
  setFormData({ name: '', email: '', message: '' });
};
```

**After (Real API):**
```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);
  
  try {
    const response = await axios.post(`${API}/contact`, formData);
    
    toast({
      title: "Mensagem Enviada!",
      description: "Obrigado por entrar em contato. Responderei em até 24 horas.",
    });
    
    setFormData({ name: '', email: '', message: '' });
  } catch (error) {
    toast({
      title: "Erro ao enviar",
      description: error.response?.data?.error || "Tente novamente mais tarde.",
      variant: "destructive"
    });
  } finally {
    setIsSubmitting(false);
  }
};
```

---

### 3. Backend Files to Modify/Create

**Modify:**
- `/app/backend/server.py` - Add contact endpoint

**No new files needed** - Using existing structure

---

### 4. Testing Checklist

- [ ] Backend: Test POST /api/contact with valid data
- [ ] Backend: Test validation (empty fields, invalid email)
- [ ] Backend: Verify data saved to MongoDB
- [ ] Frontend: Test form submission success
- [ ] Frontend: Test form validation
- [ ] Frontend: Test error handling
- [ ] Frontend: Test loading state
- [ ] Integration: Full end-to-end flow

---

### 5. Portfolio Data (Mock.js)

**Status:** KEEP AS IS
- Portfolio projects in `/app/frontend/src/data/mock.js`
- No backend needed for portfolio display
- All images already on CDN
- Frontend-only display working perfectly

**NO CHANGES NEEDED** for portfolio data.

---

## Summary

**Backend Work:**
- Add 1 new endpoint: POST /api/contact
- Add 1 new model: Contact
- Add validation logic

**Frontend Work:**
- Update handleSubmit in Home.jsx
- Add loading state
- Improve error handling

**Estimated Time:** ~15 minutes
**Risk Level:** Low (simple CRUD operation)
