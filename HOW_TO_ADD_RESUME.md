# 📄 How to Add Your Resume

## 📍 Location

Place your resume PDF file at:

```
public/assets/resume.pdf
```

## 🚀 Step-by-Step Instructions

### **Option 1: Using File Explorer (Windows)**

1. Navigate to your project folder:
   ```
   C:\Users\PIYUSH BAJPAI\OneDrive\Desktop\PORTFOLIO-PIYUSH
   ```

2. Open the `public` folder (create it if it doesn't exist)

3. Open the `assets` folder (create it if it doesn't exist)

4. Copy your resume PDF file and rename it to `resume.pdf`

5. The final path should be:
   ```
   public/assets/resume.pdf
   ```

### **Option 2: Using Command Line**

```bash
# Navigate to project root
cd "C:\Users\PIYUSH BAJPAI\OneDrive\Desktop\PORTFOLIO-PIYUSH"

# Create folders if they don't exist
mkdir -p public/assets

# Copy your resume file (replace "path/to/your/resume.pdf" with actual path)
copy "path\to\your\resume.pdf" public\assets\resume.pdf
```

## ✅ Verification

After adding your resume:

1. **Check the file exists:**
   - File should be at: `public/assets/resume.pdf`
   - File name must be exactly: `resume.pdf` (case-sensitive)

2. **Test the download link:**
   - Run `npm run dev`
   - Visit `http://localhost:3000/resume`
   - Click "Download PDF Resume" button
   - The PDF should download

3. **Verify file size:**
   - Recommended: Keep under 2MB for fast loading
   - If larger, consider compressing the PDF

## 📝 Current Resume Page Setup

The resume page (`app/resume/page.tsx`) is already configured to:
- Display a download button linking to `/assets/resume.pdf`
- Show your professional summary
- Display skills and achievements
- Include a contact CTA

The link in the code is:
```tsx
href="/assets/resume.pdf"
```

This automatically points to `public/assets/resume.pdf` in Next.js.

## 🔧 Troubleshooting

### **Resume not downloading?**

1. **Check file path:**
   - Must be: `public/assets/resume.pdf`
   - Not: `public/resume.pdf` or `assets/resume.pdf`

2. **Check file name:**
   - Must be exactly: `resume.pdf`
   - Case-sensitive: `Resume.pdf` won't work

3. **Check file exists:**
   ```bash
   # Verify file exists
   dir public\assets\resume.pdf
   ```

4. **Restart dev server:**
   - Stop the server (Ctrl+C)
   - Run `npm run dev` again

### **File too large?**

Use an online PDF compressor:
- [SmallPDF](https://smallpdf.com/compress-pdf)
- [ILovePDF](https://www.ilovepdf.com/compress-pdf)
- [PDF24](https://tools.pdf24.org/en/compress-pdf)

## 📋 Resume Best Practices

- ✅ **File Format**: PDF only
- ✅ **File Size**: Under 2MB
- ✅ **File Name**: `resume.pdf` (lowercase)
- ✅ **Content**: Keep it updated with latest experience
- ✅ **Design**: Professional, clean, ATS-friendly

## 🎯 Next Steps

After adding your resume:

1. ✅ Test the download link works
2. ✅ Verify PDF opens correctly
3. ✅ Check mobile responsiveness
4. ✅ Update resume content on the page if needed
5. ✅ Deploy and test on production

---

**Quick Command to Check:**
```bash
# Check if file exists
if (Test-Path "public\assets\resume.pdf") { Write-Host "✅ Resume found!" } else { Write-Host "❌ Resume not found" }
```

