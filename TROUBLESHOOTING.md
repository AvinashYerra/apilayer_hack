# Troubleshooting Guide - "No Jobs Found" Issue

## Quick Fixes

### 1. **Check if you're using a local server**
If you opened `index.html` directly by double-clicking it, you might encounter CORS (Cross-Origin Resource Sharing) errors.

**Solution:** Use a local web server instead:
- Double-click `start-server.bat` 
- Or run: `python -m http.server 8000`
- Then open: `http://localhost:8000`

### 2. **Check Browser Console**
1. Open your browser's Developer Tools (Press `F12`)
2. Go to the **Console** tab
3. Look for any error messages
4. Check what the API response looks like

### 3. **Test the API Directly**
Open this URL in your browser to test if the API is working:
```
https://jobicy.com/api/v2/remote-jobs?count=10
```

You should see JSON data. If you see an error or empty array, the API might be down.

### 4. **Clear Filters**
Make sure all filters are set to default:
- **Search Keywords**: Leave empty
- **Region**: Select "All Regions"
- **Industry**: Select "All Industries"
- **Number of Jobs**: 20

Then click "Search Jobs"

### 5. **Check Internet Connection**
Make sure you have an active internet connection. The app fetches data from the Jobicy API.

---

## Debugging Steps

### Step 1: Open Browser Console
1. Press `F12` to open Developer Tools
2. Click on the **Console** tab
3. Refresh the page
4. Look for messages that start with:
   - `Fetching from URL:`
   - `API Response:`
   - `Error fetching jobs:`

### Step 2: Check the API URL
In the console, you should see a log like:
```
Fetching from URL: https://jobicy.com/api/v2/remote-jobs?count=20
```

Copy this URL and paste it directly in your browser's address bar. You should see JSON data.

### Step 3: Verify Response Format
In the console, check the `API Response:` log. The response should be:
- An array of job objects, OR
- An object containing an array of jobs

### Step 4: Common Issues

#### Issue: CORS Error
**Error Message:** `Access to fetch at '...' from origin 'null' has been blocked by CORS policy`

**Solution:** Use a local web server (see Quick Fix #1)

#### Issue: Network Error
**Error Message:** `Failed to fetch` or `NetworkError`

**Solution:** 
- Check your internet connection
- Check if the Jobicy API is accessible: https://jobicy.com
- Try again later (API might be temporarily down)

#### Issue: Empty Response
**Error Message:** `No jobs found in response: []`

**Solution:**
- The API might not have jobs matching your filters
- Try removing all filters
- Try different search terms
- Check if the API is working: https://jobicy.com/api/v2/remote-jobs?count=10

#### Issue: Wrong Response Format
**Error Message:** `No jobs found in response: {...}`

**Solution:** 
- Check the console for the actual response structure
- The code should handle different formats, but if you see a specific structure, let me know

---

## Testing the API Manually

### Using Browser
1. Open: https://jobicy.com/api/v2/remote-jobs?count=10
2. You should see JSON data with job listings

### Using PowerShell
```powershell
Invoke-WebRequest -Uri "https://jobicy.com/api/v2/remote-jobs?count=10" | Select-Object -ExpandProperty Content
```

### Using cURL (if installed)
```bash
curl "https://jobicy.com/api/v2/remote-jobs?count=10"
```

---

## Still Not Working?

1. **Check the Console Logs:**
   - Open Developer Tools (F12)
   - Go to Console tab
   - Look for error messages
   - Copy the error message and the API response

2. **Verify Files:**
   Make sure all these files are in the same folder:
   - `index.html`
   - `styles.css`
   - `script.js`

3. **Try a Different Browser:**
   - Chrome
   - Firefox
   - Edge

4. **Check API Status:**
   - Visit: https://jobicy.com
   - See if the website is accessible

5. **Contact:**
   If none of the above works, check the browser console and share:
   - The error message
   - The API response (if any)
   - What URL was being called

---

## Expected Behavior

When working correctly:
1. Page loads and shows "Loading remote jobs..."
2. After 1-2 seconds, job cards appear
3. You see "X Jobs Found" at the top
4. Job cards display with company logos, titles, descriptions, etc.

---

## Quick Test Checklist

- [ ] Using a local server (not opening file directly)
- [ ] Internet connection is active
- [ ] Browser console shows no CORS errors
- [ ] API URL is correct: `https://jobicy.com/api/v2/remote-jobs?count=20`
- [ ] API returns data when tested directly in browser
- [ ] All filters are cleared/reset to default
- [ ] Browser is up to date

