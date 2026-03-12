# Frontend Installation Instructions

## Method 1: Automated Fix (Recommended for Windows)

### Simply run the fix script:

```cmd
cd revhire\frontend
fix-vulnerabilities.bat
```

This will:
1. Clean old files
2. Clear npm cache
3. Install dependencies
4. Fix vulnerabilities automatically
5. Show remaining issues

---

## Method 2: Manual Installation

### Step 1: Navigate to frontend directory
```cmd
cd revhire\frontend
```

### Step 2: Clean installation (if you had previous install)
```cmd
rmdir /s /q node_modules
del package-lock.json
npm cache clean --force
```

### Step 3: Install dependencies
```cmd
npm install
```

### Step 4: Fix vulnerabilities
```cmd
npm audit fix
```

### Step 5: Check results
```cmd
npm audit
```

### Step 6: Start application
```cmd
npm start
```

---

## Understanding the Output

### During npm install:

You might see messages like:
```
found 15 vulnerabilities (3 moderate, 12 high)
  run `npm audit fix` to fix them, or `npm audit` for details
```

**This is normal!** Just run the fix command.

### After npm audit fix:

```
fixed 12 of 15 vulnerabilities in 1234 packages
3 vulnerabilities required manual review
```

**This is good!** Most issues are fixed.

### Checking production vulnerabilities:

```cmd
npm audit --production
```

If this shows **0 vulnerabilities**, your production build is secure!

---

## Common Scenarios

### Scenario 1: All vulnerabilities fixed ✅
```
npm audit
found 0 vulnerabilities
```
**Action:** You're good to go! Run `npm start`

### Scenario 2: Only development vulnerabilities remain ⚠️
```
npm audit --production
found 0 vulnerabilities
```
**Action:** Safe for production! Development vulnerabilities don't affect your app.

### Scenario 3: Some vulnerabilities remain 🔧
```
npm audit
found 5 vulnerabilities (2 moderate, 3 high)
```
**Action:** Try force fix (test after!):
```cmd
npm audit fix --force
npm start
```

### Scenario 4: Force fix breaks the app 🚨
```cmd
REM Restore original
git checkout package.json package-lock.json

REM Clean install
rmdir /s /q node_modules
npm install
npm start
```

---

## Troubleshooting

### Problem: npm install fails with permission errors

**Solution:**
```cmd
REM Run as Administrator
REM Or clear npm cache
npm cache clean --force
```

### Problem: Vulnerabilities won't fix

**Check if they're development-only:**
```cmd
npm audit --production
```

If 0 vulnerabilities in production, you're safe!

### Problem: Application won't start after fixing

**Rollback:**
```cmd
git checkout package.json package-lock.json
rmdir /s /q node_modules
npm install
```

### Problem: "Cannot find module" errors

**Reinstall:**
```cmd
rmdir /s /q node_modules
del package-lock.json
npm install
```

---

## What's Been Updated

The `package.json` now includes:

1. **Latest stable Angular 17.3.0** (from 17.0.0)
2. **Updated dependencies** with security patches
3. **Webpack override** to fix common vulnerabilities
4. **Audit fix script** for easy vulnerability fixing

### New scripts available:
```cmd
npm run audit-fix    # Fix vulnerabilities
```

---

## Best Practices

### ✅ DO:
- Run `npm audit` regularly
- Fix vulnerabilities before deploying
- Test after fixing vulnerabilities
- Commit `package-lock.json` to git

### ❌ DON'T:
- Ignore critical vulnerabilities
- Use `--force` without testing
- Delete `package-lock.json` in production
- Skip testing after updates

---

## Quick Reference

### Installation Commands:
```cmd
cd revhire\frontend
npm install                    # Install dependencies
npm audit                      # Check vulnerabilities
npm audit fix                  # Fix automatically
npm audit fix --force          # Force fix (careful!)
npm audit --production         # Check production only
npm start                      # Start application
```

### Cleanup Commands:
```cmd
rmdir /s /q node_modules       # Delete node_modules
del package-lock.json          # Delete lock file
npm cache clean --force        # Clear cache
```

---

## Expected Results

After following these instructions:

✅ Application starts successfully
✅ No critical vulnerabilities in production
✅ All features work correctly
✅ No console errors

---

## Need Help?

1. Check `FIX_VULNERABILITIES.md` for detailed troubleshooting
2. Run the automated script: `fix-vulnerabilities.bat`
3. Check if vulnerabilities are development-only: `npm audit --production`

---

## Summary

**Fastest way to fix:**
```cmd
cd revhire\frontend
fix-vulnerabilities.bat
npm start
```

**Manual way:**
```cmd
cd revhire\frontend
rmdir /s /q node_modules
del package-lock.json
npm cache clean --force
npm install
npm audit fix
npm start
```

Both methods will get you a working application with minimal vulnerabilities!
