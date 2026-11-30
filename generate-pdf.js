import fs from "fs";
import path from "path";
import { marked } from "marked";
import puppeteer from "puppeteer-core";

const executablePath = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const projectDir = "/Users/harshjindal/BOOKSTOREAPP/bookStoreApp";
const reportMdPath = path.join(projectDir, "PROJECT_REPORT.md");
const screenshotsDir = path.join(projectDir, "screenshots");
const outputPdfPath = path.join(projectDir, "BookStore_Software_Engineering_Project_Report.pdf");
const artifactDir = "/Users/harshjindal/.gemini/antigravity/brain/336b0187-33cd-49c2-9b00-b2c039ad21fd";
const artifactPdfPath = path.join(artifactDir, "BookStore_Software_Engineering_Project_Report.pdf");

// Helper to convert image to base64
function getBase64Image(filePath) {
  if (fs.existsSync(filePath)) {
    const data = fs.readFileSync(filePath);
    return `data:image/png;base64,${data.toString("base64")}`;
  }
  return "";
}

async function generatePDF() {
  console.log("Reading Markdown report...");
  let markdown = fs.readFileSync(reportMdPath, "utf-8");

  // Replace image references with base64 data URIs
  const imageMap = {
    "01-home-hero.png": getBase64Image(path.join(screenshotsDir, "01-home-hero.png")),
    "02-free-books-section.png": getBase64Image(path.join(screenshotsDir, "02-free-books-section.png")),
    "03-login-modal.png": getBase64Image(path.join(screenshotsDir, "03-login-modal.png")),
    "04-signup-page.png": getBase64Image(path.join(screenshotsDir, "04-signup-page.png")),
    "05-course-catalog.png": getBase64Image(path.join(screenshotsDir, "05-course-catalog.png")),
  };

  // Replace image links in markdown
  for (const [filename, base64] of Object.entries(imageMap)) {
    // Matches ![...](screenshots/filename) or ![...](/Users/.../filename)
    const regex = new RegExp(`!\\[(.*?)\\]\\([^)]*?${filename}\\)`, "g");
    markdown = markdown.replace(regex, `![$1](${base64})`);
  }

  // Configure marked renderer for Mermaid
  const renderer = new marked.Renderer();
  const originalCodeRenderer = renderer.code.bind(renderer);

  renderer.code = function ({ text, lang }) {
    if (lang === "mermaid") {
      return `<div class="mermaid-wrapper"><pre class="mermaid">${text}</pre></div>`;
    }
    return originalCodeRenderer({ text, lang });
  };

  marked.setOptions({
    renderer: renderer,
    gfm: true,
    breaks: false,
  });

  const parsedHtml = marked.parse(markdown);

  const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Software Engineering Mini Project Report - Harsh Jindal</title>
  <script src="https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js"></script>
  <style>
    @page {
      size: A4;
      margin: 18mm 15mm 20mm 15mm;
      @bottom-right {
        content: counter(page);
      }
    }

    * {
      box-sizing: border-box;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      font-size: 10.5pt;
      line-height: 1.6;
      color: #1e293b;
      background-color: #ffffff;
      margin: 0;
      padding: 0;
    }

    /* Cover Page */
    .cover-page {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      min-height: 85vh;
      text-align: center;
      border: 3px double #0284c7;
      padding: 40px 25px;
      margin-bottom: 50px;
      page-break-after: always;
      background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
    }

    .cover-univ {
      font-size: 13pt;
      font-weight: 700;
      color: #475569;
      text-transform: uppercase;
      letter-spacing: 2px;
      margin-bottom: 12px;
    }

    .cover-subject {
      font-size: 15pt;
      font-weight: 800;
      color: #0284c7;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      margin-bottom: 25px;
      border-bottom: 2px solid #0284c7;
      padding-bottom: 8px;
      display: inline-block;
    }

    .cover-title {
      font-size: 23pt;
      font-weight: 900;
      color: #0f172a;
      line-height: 1.3;
      margin: 25px 0 20px 0;
      max-width: 90%;
    }

    .cover-subtitle {
      font-size: 12pt;
      color: #64748b;
      margin-bottom: 40px;
      font-weight: 500;
    }

    .cover-meta {
      width: 85%;
      margin-top: 35px;
      border-top: 1px solid #cbd5e1;
      padding-top: 25px;
      display: flex;
      justify-content: space-between;
      text-align: left;
    }

    .cover-meta-col {
      font-size: 10.5pt;
      line-height: 1.7;
    }

    .cover-meta-col strong {
      color: #0f172a;
    }

    .cover-badge {
      display: inline-block;
      background: #0284c7;
      color: white;
      font-size: 9pt;
      padding: 4px 14px;
      border-radius: 9999px;
      font-weight: 600;
      text-transform: uppercase;
      margin-top: 25px;
    }

    /* Headings */
    h1 {
      font-size: 18pt;
      font-weight: 800;
      color: #0f172a;
      border-bottom: 2px solid #0284c7;
      padding-bottom: 6px;
      margin-top: 35px;
      margin-bottom: 15px;
      page-break-after: avoid;
    }

    h2 {
      font-size: 14pt;
      font-weight: 700;
      color: #1e293b;
      margin-top: 25px;
      margin-bottom: 12px;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 4px;
      page-break-after: avoid;
    }

    h3 {
      font-size: 11.5pt;
      font-weight: 700;
      color: #0369a1;
      margin-top: 20px;
      margin-bottom: 8px;
      page-break-after: avoid;
    }

    h4 {
      font-size: 10.5pt;
      font-weight: 700;
      color: #334155;
      margin-top: 15px;
      margin-bottom: 6px;
      page-break-after: avoid;
    }

    p {
      margin-top: 0;
      margin-bottom: 12px;
      text-align: justify;
    }

    ul, ol {
      margin-top: 0;
      margin-bottom: 14px;
      padding-left: 24px;
    }

    li {
      margin-bottom: 5px;
    }

    /* Tables */
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 18px 0;
      font-size: 9.5pt;
      page-break-inside: avoid;
    }

    th, td {
      border: 1px solid #cbd5e1;
      padding: 7px 10px;
      text-align: left;
    }

    th {
      background-color: #0f172a;
      color: #ffffff;
      font-weight: 700;
      font-size: 9.5pt;
    }

    tr:nth-child(even) {
      background-color: #f8fafc;
    }

    /* Diagrams & SVGs */
    .mermaid-wrapper {
      margin: 20px 0;
      padding: 15px;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      text-align: center;
      page-break-inside: avoid;
    }

    .mermaid svg {
      max-width: 100% !important;
      height: auto !important;
    }

    /* Screenshots */
    img {
      max-width: 95%;
      height: auto;
      display: block;
      margin: 18px auto;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      page-break-inside: avoid;
    }

    /* Code Blocks */
    pre:not(.mermaid) {
      background: #f1f5f9;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      padding: 10px 14px;
      font-size: 9pt;
      overflow-x: auto;
      margin: 12px 0;
      page-break-inside: avoid;
    }

    code {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 9pt;
      background-color: #f1f5f9;
      padding: 2px 5px;
      border-radius: 4px;
      color: #0369a1;
    }

    pre code {
      background: none;
      padding: 0;
      color: #1e293b;
    }

    blockquote {
      border-left: 4px solid #0284c7;
      background-color: #f0f9ff;
      padding: 10px 16px;
      margin: 15px 0;
      color: #0369a1;
      border-radius: 0 6px 6px 0;
    }

    hr {
      border: 0;
      border-top: 1px solid #e2e8f0;
      margin: 25px 0;
    }

    /* Page Breaks */
    .page-break {
      page-break-after: always;
    }
  </style>
</head>
<body>

  <!-- Cover Page -->
  <div class="cover-page">
    <div class="cover-univ">Software Engineering Mini Project Assignment</div>
    <div class="cover-subject">Course Code: SE-CS301</div>
    <div class="cover-title">ONLINE BOOKSTORE &amp; DIGITAL LEARNING COURSE MANAGEMENT SYSTEM</div>
    <div class="cover-subtitle">A Full-Stack MERN Architecture with Dynamic Route Guarding, Containerization, and Testing Verification</div>

    <div class="cover-meta">
      <div class="cover-meta-col">
        <strong>Submitted By:</strong><br>
        <strong>Student Name:</strong> Harsh Jindal<br>
        <strong>Academic Session:</strong> 2026–2027<br>
        <strong>Assignment Type:</strong> Individual Mini Project
      </div>
      <div class="cover-meta-col">
        <strong>Technology Stack:</strong><br>
        Frontend: React 18, Vite, TailwindCSS<br>
        Backend: Node.js, Express.js<br>
        Database: MongoDB / Mongoose<br>
        DevOps: Docker Compose, Nginx
      </div>
    </div>

    <div class="cover-badge">Verified Academic Project Report</div>
  </div>

  <!-- Main Report Content -->
  <div class="report-content">
    ${parsedHtml}
  </div>

  <script>
    mermaid.initialize({
      startOnLoad: true,
      theme: 'neutral',
      securityLevel: 'loose',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      fontSize: 11
    });
  </script>
</body>
</html>`;

  const tempHtmlPath = path.join(projectDir, "temp_report.html");
  fs.writeFileSync(tempHtmlPath, fullHtml);
  console.log("Written temporary HTML:", tempHtmlPath);

  console.log("Launching headless browser to compile PDF...");
  const browser = await puppeteer.launch({
    executablePath,
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--allow-file-access-from-files"],
  });

  const page = await browser.newPage();
  await page.goto(`file://${tempHtmlPath}`, { waitUntil: "networkidle0" });

  // Wait for Mermaid SVGs to render
  console.log("Rendering Mermaid diagrams...");
  await page.evaluate(async () => {
    if (window.mermaid) {
      await window.mermaid.run();
    }
  });
  await new Promise((resolve) => setTimeout(resolve, 3000));

  console.log("Generating A4 PDF...");
  await page.pdf({
    path: outputPdfPath,
    format: "A4",
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: `<div style="font-size: 8pt; color: #94a3b8; width: 100%; text-align: right; padding-right: 15mm; font-family: sans-serif;">Online BookStore Project Report — Harsh Jindal</div>`,
    footerTemplate: `<div style="font-size: 8pt; color: #94a3b8; width: 100%; display: flex; justify-content: space-between; padding-left: 15mm; padding-right: 15mm; font-family: sans-serif;">
      <span>Software Engineering Mini Project (MERN)</span>
      <span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span>
    </div>`,
    margin: {
      top: "20mm",
      bottom: "20mm",
      left: "15mm",
      right: "15mm",
    },
  });

  await browser.close();

  // Copy to artifacts directory
  if (fs.existsSync(outputPdfPath)) {
    fs.copyFileSync(outputPdfPath, artifactPdfPath);
  }

  // Clean up temporary HTML
  if (fs.existsSync(tempHtmlPath)) {
    fs.unlinkSync(tempHtmlPath);
  }

  console.log("PDF Generation Completed!");
  console.log("Saved at:", outputPdfPath);
  console.log("Artifact at:", artifactPdfPath);
}

generatePDF().catch((err) => {
  console.error("Failed to generate PDF:", err);
  process.exit(1);
});
