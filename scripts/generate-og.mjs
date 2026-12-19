import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public", "og");

async function dataUri(filePath, mime) {
  const buffer = await readFile(filePath);
  return `data:${mime};base64,${buffer.toString("base64")}`;
}

const portrait = await dataUri(
  path.join(root, "public", "images", "thomas-canavan.jpg"),
  "image/jpeg",
);
const lantern = await dataUri(
  path.join(root, "public", "images", "lantern-logo.png"),
  "image/png",
);

const fonts = `
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500;600&family=Newsreader:opsz,wght@6..72,600;6..72,700&family=Plus+Jakarta+Sans:wght@500;600&display=swap" rel="stylesheet" />
`;

const sharedCss = `
  :root {
    --navy: #0F2439;
    --limestone: #F6F4EE;
    --brass: #C69A45;
    --ink: #142033;
    --muted: #4b596b;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body { font-family: "Plus Jakarta Sans", sans-serif; }
  .kicker {
    font-family: "IBM Plex Mono", monospace;
    font-size: 18px;
    font-weight: 600;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--brass);
  }
  .rule {
    width: 88px;
    height: 4px;
    background: var(--brass);
    margin: 28px 0 22px;
  }
  .footer {
    font-family: "IBM Plex Mono", monospace;
    font-size: 18px;
    letter-spacing: 0.04em;
  }
  .lantern { height: 92px; width: auto; display: block; }
`;

function portraitCard({ headline, subtitle, footer }) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    ${fonts}
    <style>
      ${sharedCss}
      body { background: var(--limestone); color: var(--navy); }
      .card {
        width: 1200px;
        height: 630px;
        display: grid;
        grid-template-columns: 1fr 470px;
      }
      .copy {
        padding: 52px 48px 44px 56px;
        display: flex;
        flex-direction: column;
      }
      .brand {
        display: flex;
        align-items: center;
        gap: 18px;
        margin-bottom: 36px;
      }
      .wordmark {
        font-family: "Newsreader", Georgia, serif;
        font-size: 28px;
        font-weight: 600;
        letter-spacing: -0.03em;
        color: var(--navy);
      }
      h1 {
        font-family: "Newsreader", Georgia, serif;
        font-size: 64px;
        font-weight: 700;
        line-height: 1.02;
        letter-spacing: -0.035em;
        color: var(--navy);
        max-width: 12ch;
      }
      h1.long { font-size: 54px; max-width: 11ch; }
      .subtitle {
        font-size: 24px;
        line-height: 1.4;
        color: var(--muted);
        max-width: 24ch;
        font-weight: 500;
      }
      .footer { margin-top: auto; color: var(--navy); }
      .photo {
        position: relative;
        background: var(--navy);
        overflow: hidden;
      }
      .photo img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: 51% 16%;
      }
      .photo::after {
        content: "";
        position: absolute;
        inset: 0 auto 0 0;
        width: 8px;
        background: var(--brass);
      }
    </style>
  </head>
  <body>
    <div class="card">
      <div class="copy">
        <div class="brand">
          <img class="lantern" src="${lantern}" alt="" />
          <div class="wordmark">Thomas Canavan</div>
        </div>
        <h1 class="${headline.length > 18 ? "long" : ""}">${headline}</h1>
        <div class="rule"></div>
        <p class="subtitle">${subtitle}</p>
        <p class="footer">${footer}</p>
      </div>
      <div class="photo">
        <img src="${portrait}" alt="" />
      </div>
    </div>
  </body>
</html>`;
}

function editorialCard({ kicker, headline, subtitle, footer }) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    ${fonts}
    <style>
      ${sharedCss}
      body { background: var(--navy); color: var(--limestone); }
      .card {
        width: 1200px;
        height: 630px;
        padding: 52px 64px 44px;
        display: flex;
        flex-direction: column;
        border: 10px solid #0b1c2c;
        box-shadow: inset 0 0 0 1px rgba(198, 154, 69, 0.35);
      }
      .top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 48px;
      }
      .lantern { height: 98px; }
      h1 {
        font-family: "Newsreader", Georgia, serif;
        font-size: 72px;
        font-weight: 700;
        line-height: 1.02;
        letter-spacing: -0.035em;
        color: var(--limestone);
        max-width: 16ch;
      }
      .subtitle {
        font-size: 26px;
        line-height: 1.4;
        color: #d9d3c6;
        max-width: 34ch;
        font-weight: 500;
      }
      .footer { margin-top: auto; color: var(--brass); }
    </style>
  </head>
  <body>
    <div class="card">
      <div class="top">
        <img class="lantern" src="${lantern}" alt="" />
        <p class="kicker">${kicker}</p>
      </div>
      <h1>${headline}</h1>
      <div class="rule"></div>
      <p class="subtitle">${subtitle}</p>
      <p class="footer">${footer}</p>
    </div>
  </body>
</html>`;
}

const cards = [
  {
    file: "home.png",
    html: portraitCard({
      headline: "Thomas Canavan",
      subtitle:
        "Public testimony, civic calendar, and community updates in Montgomery County.",
      footer: "thomascanavan.org",
    }),
  },
  {
    file: "about.png",
    html: portraitCard({
      headline: "Meet Thomas Canavan",
      subtitle:
        "Olney resident, civic volunteer, and Montgomery County Recreation and Parks Advisory Board member.",
      footer: "thomascanavan.org/about",
    }),
  },
  {
    file: "issues.png",
    html: editorialCard({
      kicker: "On the record",
      headline: "Issues &amp; Public Testimony",
      subtitle:
        "Testimony and PDFs from the County Council, Planning Board, and Maryland General Assembly.",
      footer: "thomascanavan.org/issues",
    }),
  },
  {
    file: "calendar.png",
    html: editorialCard({
      kicker: "Public meetings",
      headline: "Civic Calendar",
      subtitle:
        "Upcoming Montgomery County public meetings and community workshops.",
      footer: "thomascanavan.org/calendar",
    }),
  },
  {
    file: "contact.png",
    html: editorialCard({
      kicker: "Get in touch",
      headline: "Contact &amp; Updates",
      subtitle:
        "Reach out or subscribe for hearing and meeting updates.",
      footer: "thomascanavan.org/contact",
    }),
  },
];

await mkdir(outDir, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-setuid-sandbox", "--font-render-hinting=none"],
});

try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });

  for (const card of cards) {
    await page.setContent(card.html, { waitUntil: "load", timeout: 60000 });
    await page.evaluate(() => document.fonts.ready);
    await new Promise((resolve) => setTimeout(resolve, 250));
    await page.evaluate(async () => {
      const images = [...document.images];
      await Promise.all(
        images.map((image) =>
          image.complete
            ? Promise.resolve()
            : new Promise((resolve, reject) => {
                image.onload = resolve;
                image.onerror = reject;
              }),
        ),
      );
    });
    const output = path.join(outDir, card.file);
    await page.screenshot({ path: output, type: "png", clip: { x: 0, y: 0, width: 1200, height: 630 } });
    console.log(`Wrote ${output}`);
  }
} finally {
  await browser.close();
}
