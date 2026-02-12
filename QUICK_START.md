## 🚀 QUICK START - Run Backend with Swagger

### 1️⃣ First Time Setup (If needed)

```bash
cd D:\Awarasoft\ToDoprojectC_Sharp\ToDo.BackEnd
dotnet restore
dotnet build
```

### 2️⃣ Start the Backend

```bash
cd D:\Awarasoft\ToDoprojectC_Sharp\ToDo.BackEnd
dotnet run
```

You should see output like:
```
info: Microsoft.Hosting.Lifetime[14]
      Now listening on: http://localhost:5000
```

### 3️⃣ Open Swagger UI

Open your web browser and go to:

**👉 http://localhost:5000**

You'll see the Swagger UI with all API documentation!

---

## 🧪 Test an Endpoint in Swagger

1. In Swagger UI, find **"GET /api/todo"**
2. Click on it to expand
3. Click **"Try It Out"** button
4. Click **"Execute"**
5. See the response!

---

## 📚 Documentation Files

Read these files for detailed information:

1. **IMPLEMENTATION_SUMMARY.md** - Overview of what was completed
2. **API_DOCUMENTATION.md** - Complete API reference
3. **SWAGGER_SETUP_GUIDE.md** - Setup details and tips

---

## ⚠️ If Build Fails

If you see file lock errors, kill any running dotnet processes:

**On Windows:**
```bash
taskkill /F /IM dotnet.exe
```

Then try building again:
```bash
cd ToDo.BackEnd
dotnet clean
dotnet restore
dotnet build
```

---

## 🔧 Troubleshooting

| Issue | Solution |
|-------|----------|
| "Port 5000 already in use" | Kill processes: `taskkill /F /IM dotnet.exe` |
| "Swagger not loading" | Make sure backend is running on http://localhost:5000 |
| "Build fails" | Run `dotnet clean` then `dotnet restore` then `dotnet build` |
| "Can't connect to database" | Database auto-creates on first run |

---

## ✅ You're All Set!

Everything is configured and ready to go. Start the backend and visit Swagger to explore the API! 🎉
