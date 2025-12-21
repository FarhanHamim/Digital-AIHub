# Troubleshooting 404 Errors for Next.js Chunks

## Issue
Getting 404 errors for Next.js static chunks:
- `app-pages-internals.js`
- `main-app.js`
- `app/page.js`
- `app/error.js`
- `app/not-found.js`

## Solution Steps

### 1. Clear Next.js Cache
```powershell
# Stop all Node processes
Get-Process | Where-Object {$_.ProcessName -eq "node"} | Stop-Process -Force

# Remove .next directory
Remove-Item -Path ".next" -Recurse -Force

# Restart dev server
npm run dev
```

### 2. Clear Browser Cache
**Chrome/Edge:**
1. Press `Ctrl + Shift + Delete`
2. Select "Cached images and files"
3. Click "Clear data"
4. Hard refresh: `Ctrl + Shift + R` or `Ctrl + F5`

**Firefox:**
1. Press `Ctrl + Shift + Delete`
2. Select "Cache"
3. Click "Clear Now"
4. Hard refresh: `Ctrl + Shift + R` or `Ctrl + F5`

**Safari:**
1. Press `Cmd + Option + E` to clear cache
2. Hard refresh: `Cmd + Shift + R`

### 3. Try Incognito/Private Mode
Open the site in incognito/private mode to bypass cache:
- Chrome/Edge: `Ctrl + Shift + N`
- Firefox: `Ctrl + Shift + P`
- Safari: `Cmd + Shift + N`

### 4. Check Dev Server Status
Make sure the dev server is running:
```powershell
# Check if port 3000 is in use
netstat -ano | findstr :3000

# Or check Node processes
Get-Process | Where-Object {$_.ProcessName -eq "node"}
```

### 5. Restart Dev Server Properly
```powershell
# Stop the server (Ctrl+C in terminal where it's running)
# Then restart:
npm run dev
```

### 6. Verify Next.js Configuration
Check `next.config.js` for any issues:
- Ensure no conflicting configurations
- Verify image domains are correct
- Check redirects are properly configured

### 7. Check for Port Conflicts
If port 3000 is already in use:
```powershell
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F

# Or use a different port
npm run dev -- -p 3001
```

### 8. Reinstall Dependencies (if needed)
```powershell
# Remove node_modules and package-lock.json
Remove-Item -Path "node_modules" -Recurse -Force
Remove-Item -Path "package-lock.json" -Force

# Reinstall
npm install

# Restart dev server
npm run dev
```

## Common Causes

1. **Browser Cache**: Old chunk references cached in browser
2. **Stale Build**: `.next` directory has outdated files
3. **Port Conflict**: Another process using port 3000
4. **Dev Server Not Ready**: Server still compiling when page loads
5. **File System Issues**: Windows file locking preventing file access

## Prevention

1. Always stop the dev server properly (Ctrl+C)
2. Clear `.next` directory before major changes
3. Use hard refresh (Ctrl+Shift+R) when seeing issues
4. Keep browser dev tools open to monitor network requests

## Still Having Issues?

1. Check the terminal where `npm run dev` is running for errors
2. Check browser console for detailed error messages
3. Verify Node.js version: `node --version` (should be 18+)
4. Verify Next.js is properly installed: `npm list next`

