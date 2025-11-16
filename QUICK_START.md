# Quick Start Guide - Remote Jobs Portal

## 🚀 How to Run the Application

### **Method 1: Double-Click (Easiest)**
1. Navigate to the project folder: `D:\avinash_files\remo-job`
2. Double-click `index.html`
3. It will open in your default web browser
4. **Note:** Some browsers may block API calls when opening files directly. If you see errors, use Method 2 instead.

---

### **Method 2: Using Python Server (Recommended)**

#### If you have Python installed:

**Option A: Use the batch file**
1. Double-click `start-server.bat`
2. Your browser will open automatically at `http://localhost:8000`

**Option B: Use PowerShell script**
1. Right-click `start-server.ps1` → "Run with PowerShell"
2. Your browser will open automatically at `http://localhost:8000`

**Option C: Manual command**
1. Open PowerShell or Command Prompt
2. Navigate to the project folder:
   ```powershell
   cd D:\avinash_files\remo-job
   ```
3. Run the server:
   ```powershell
   python -m http.server 8000
   ```
4. Open your browser and go to: `http://localhost:8000`
5. Press `Ctrl+C` to stop the server when done

---

### **Method 3: Using Node.js (if you have Node.js installed)**

1. Install http-server globally (one-time):
   ```powershell
   npm install -g http-server
   ```

2. Navigate to project folder:
   ```powershell
   cd D:\avinash_files\remo-job
   ```

3. Start the server:
   ```powershell
   http-server -p 8000
   ```

4. Open browser: `http://localhost:8000`

---

### **Method 4: Using PHP (if you have PHP installed)**

1. Navigate to project folder:
   ```powershell
   cd D:\avinash_files\remo-job
   ```

2. Start the server:
   ```powershell
   php -S localhost:8000
   ```

3. Open browser: `http://localhost:8000`

---

## 📋 How to Use the Portal

1. **Search for Jobs**: 
   - Enter keywords in the search box (e.g., "Python", "Marketing", "Design")
   - Press Enter or click "Search Jobs"

2. **Filter by Region**: 
   - Select a region from the dropdown (USA, Canada, UK, etc.)

3. **Filter by Industry**: 
   - Choose an industry category (Marketing, Development, etc.)

4. **Adjust Results**: 
   - Select how many jobs to display (10-100)

5. **View Jobs**: 
   - Browse the job cards
   - Click "Read more" to expand job descriptions
   - Click "View Job →" to open the job posting

---

## ⚠️ Troubleshooting

### **CORS Errors**
If you see CORS errors when opening `index.html` directly:
- **Solution:** Use Method 2 (Python server) or any other server method

### **Python Not Found**
If you get "python is not recognized":
- **Solution 1:** Install Python from [python.org](https://www.python.org/downloads/)
- **Solution 2:** Use Method 1 (double-click) and ignore CORS warnings if they appear
- **Solution 3:** Use Method 3 (Node.js) or Method 4 (PHP)

### **Jobs Not Loading**
- Check your internet connection
- Open browser Developer Tools (F12) → Console tab to see errors
- Verify the Jobicy API is accessible

### **Port 8000 Already in Use**
- Use a different port:
  ```powershell
  python -m http.server 8080
  ```
- Then open: `http://localhost:8080`

---

## 🎯 Recommended Method

**For best results, use Method 2 (Python Server)** - it avoids CORS issues and provides the best experience.

---

## 📞 Need Help?

- Check the browser console (F12) for error messages
- Ensure all files are in the same folder:
  - `index.html`
  - `styles.css`
  - `script.js`
  - `README.md`

---

**Happy job hunting! 🚀**

