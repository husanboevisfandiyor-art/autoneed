/* =========================================================
   Сборка картинок-превью для Telegram/соцсетей и иконки для iPhone.
   Запуск (из папки сайта):   node tools/make-og.js
   Рисует браузером Edge (или Chrome) в фоновом режиме:
     assets/og-ru.png, assets/og-uz.png  — 1200×630
     assets/apple-touch-icon.png          — 180×180
   ========================================================= */
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const out = path.join(root, "assets");
fs.mkdirSync(out, { recursive: true });

const browsers = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
];
const browser = browsers.find((b) => fs.existsSync(b));
if (!browser) { console.error("Не найден Edge или Chrome"); process.exit(1); }

const fileUrl = (p) => "file:///" + path.join(root, p).replace(/\\/g, "/");
function shot(page, w, h, file) {
  const target = path.join(out, file);
  execFileSync(browser, [
    "--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run",
    "--force-device-scale-factor=1", `--window-size=${w},${h}`,
    "--virtual-time-budget=8000", `--screenshot=${target}`, page,
  ], { stdio: "ignore", timeout: 60000 });
  console.log("✓", path.relative(root, target), fs.statSync(target).size, "байт");
}

shot(fileUrl("tools/og/og.html"), 1200, 630, "og-ru.png");
shot(fileUrl("tools/og/og.html") + "?lang=uz", 1200, 630, "og-uz.png");
shot(fileUrl("tools/og/icon.html"), 180, 180, "apple-touch-icon.png");
