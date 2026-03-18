# Implement `POST /api/admin/staff` (fixes 405 on “Add staff”)

Cloud Run logs show:

`POST /api/admin/staff HTTP/1.1" 405 Method Not Allowed`

**Cause:** The `unified-backend` router exposes **GET** on `/api/admin/staff` only. **POST is not registered**, so FastAPI returns 405.

**Fix (backend):** Add a POST handler on the same prefix as your existing staff list route.

---

## Contract (matches admin frontend)

**`POST /api/admin/staff`**  
**Auth:** `Authorization: Bearer <admin|superAdmin JWT>`

**Body (JSON):**

```json
{
  "email": "user@example.com",
  "name": "Full Name",
  "role": "Support Staff",
  "platforms": ["astrology", "vastu"],
  "temporaryPassword": "optional; if omitted backend may generate or email reset"
}
```

**Success (200/201):** Same envelope as rest of API:

```json
{
  "success": true,
  "data": {
    "id": "<userId or staff id>",
    "email": "...",
    "name": "...",
    "role": "...",
    "status": "active"
  }
}
```

**Errors:** `{ "success": false, "error": { "code": "...", "message": "..." } }`

---

## FastAPI sketch (adapt to your app)

```python
from pydantic import BaseModel, EmailStr
from typing import Optional, List

class CreateStaffBody(BaseModel):
    email: EmailStr
    name: str
    role: str
    platforms: Optional[List[str]] = None
    temporaryPassword: Optional[str] = None

@router.post("/staff", status_code=201)  # same router prefix as GET /staff, e.g. /api/admin
async def create_staff(body: CreateStaffBody, current_user: User = Depends(require_admin)):
    # 1. Create user with role mapped from body.role -> admin/superAdmin/etc.
    # 2. Set password: body.temporaryPassword or generated temp password
    # 3. Persist platform access if your model supports it
    # 4. Return { "success": True, "data": { "id": "...", ... } }
    ...
```

Ensure **no duplicate route** only allows GET; POST must be on the same path.

---

## After deploy

Redeploy `unified-backend` to Cloud Run. The admin app (`createStaff` → `POST /api/admin/staff`) will work without frontend changes.
