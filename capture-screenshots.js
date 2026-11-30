import puppeteer from "puppeteer-core";
import fs from "fs";
import path from "path";

const executablePath = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const screenshotsDir = "/Users/harshjindal/BOOKSTOREAPP/bookStoreApp/screenshots";
const artifactDir = "/Users/harshjindal/.gemini/antigravity/brain/336b0187-33cd-49c2-9b00-b2c039ad21fd";

async function capture() {
  const browser = await puppeteer.launch({
    executablePath,
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
    defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 2 },
  });

  const page = await browser.newPage();

  console.log("Navigating to Home page...");
  await page.goto("http://127.0.0.1:5173", { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 1000));

  // 1. Home Hero
  const file1 = path.join(screenshotsDir, "01-home-hero.png");
  await page.screenshot({ path: file1 });
  console.log("Saved:", file1);

  // 2. Free Books Section (scroll down)
  await page.evaluate(() => {
    window.scrollTo({ top: 600, behavior: "instant" });
  });
  await new Promise((r) => setTimeout(r, 1000));
  const file2 = path.join(screenshotsDir, "02-free-books-section.png");
  await page.screenshot({ path: file2 });
  console.log("Saved:", file2);

  // 3. Login Modal
  await page.evaluate(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const modal = document.getElementById("my_modal_3");
    if (modal) modal.showModal();
  });
  await new Promise((r) => setTimeout(r, 800));
  const file3 = path.join(screenshotsDir, "03-login-modal.png");
  await page.screenshot({ path: file3 });
  console.log("Saved:", file3);

  // 4. Signup Page
  await page.goto("http://127.0.0.1:5173/signup", { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 800));
  const file4 = path.join(screenshotsDir, "04-signup-page.png");
  await page.screenshot({ path: file4 });
  console.log("Saved:", file4);

  // 5. Courses Catalog (authenticated)
  await page.evaluate(() => {
    localStorage.setItem(
      "Users",
      JSON.stringify({
        _id: "demo123",
        fullname: "Alex Johnson",
        email: "alex@example.com",
      })
    );
  });
  await page.goto("http://127.0.0.1:5173/course", { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 1500));
  const file5 = path.join(screenshotsDir, "05-course-catalog.png");
  await page.screenshot({ path: file5 });
  console.log("Saved:", file5);

  await browser.close();

  // Copy to artifact directory
  [
    "01-home-hero.png",
    "02-free-books-section.png",
    "03-login-modal.png",
    "04-signup-page.png",
    "05-course-catalog.png",
  ].forEach((name) => {
    const src = path.join(screenshotsDir, name);
    const dest = path.join(artifactDir, name);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, dest);
    }
  });

  console.log("All screenshots captured and copied successfully!");
}

capture().catch((err) => {
  console.error("Error capturing screenshots:", err);
  process.exit(1);
});
