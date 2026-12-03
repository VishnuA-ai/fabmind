# Testing Guide

Backend tests:

```powershell
cd backend
python -m pytest app/tests -q
```

Frontend checks:

```powershell
cd frontend
npm run typecheck
npm run build
```
