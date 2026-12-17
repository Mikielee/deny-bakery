# Deny's Bakes

The website for Deny's home-baked biscotti and cookies in Singapore.

Live demo: https://denysbakes.vercel.app

It is a plain website: no app to install, no build step, no monthly software. Change a file, save it, and the site updates.

## Make your own copy (about 5 minutes)

1. Make a free GitHub account at https://github.com if you don't have one.
2. On this page, click the green **Use this template** button, then **Create a new repository**. Give it a name, for example `denys-bakes`. This makes a copy that is fully yours.
3. Go to https://vercel.com and click **Sign up**, then **Continue with GitHub**.
4. In Vercel, click **Add New**, then **Project**, pick your new repository and click **Deploy**. Leave every setting as it is.
5. About a minute later you get your own web address. From then on, every change you save on GitHub goes live by itself.

## Change prices, names and descriptions

Everything on the menu lives in one small file: **`menu.js`**.

1. Open `menu.js` on GitHub and click the pencil icon to edit.
2. Change what you need. Prices are written in cents, so `1600` means S$16 and `850` means S$8.50.
   - `s` is the 60g price, `l` is the 120g price, `each` is the price of one cookie.
   - `note` is the description, `has` is the allergen line.
3. Click **Commit changes**. The site updates in about a minute.

## Swap in your own photos

Photos are in the **`img`** folder. To replace one, upload a new photo with **exactly the same file name** and it takes the old one's place.

| File | Where it shows |
|---|---|
| `f-cranberry.webp`, `f-almond.webp`, `f-yuzu.webp`, `f-apricot.webp`, `f-savoury.webp` | Biscotti in the shop |
| `c-choc.webp`, `c-macadamia.webp` | Cookies |
| `deny-tray.webp` | "Hi, I'm Deny" section |
| `people.webp` | "From gift bags to a home bakery" section |
| `r-hello.webp`, `r-laugh.webp`, `r-love.webp`, `r-shock.webp` | Deny's faces in the bag bar and reward pop-ups |
| `d-*.webp` | The red doodle characters |

Square photos work best for the biscotti and faces. Keep each photo under about 300 KB so the site stays fast on phones (https://squoosh.app shrinks them for free, choose WebP).

The current food photos and Deny's portraits are AI-made stand-ins. Swap them for real photos of your bakes before launch.

## What's in this folder

| File or folder | What it is |
|---|---|
| `index.html` | The whole page: words, layout, animation and the reward game |
| `menu.js` | Your menu and prices |
| `bag.js` | How the bag adds up, the 6-cookie minimum, the S$50 MRT nudge, and the order form link |
| `img/` | Photos and doodles |
| `frames/` | The cookie-pulling animation, as 45 photos |
| `video/` | The kopi pool video and the cheering clip |
| `fonts/` | The script font for "Deny's" |

## Things to decide before launch

- **Rewards:** the S$25 handwritten note and the S$80 two free cookies are suggestions. Only the S$50 MRT meet-up is your current policy. To change them, search `index.html` for `LEVELS`.
- **Ordering:** "Continue to order form" opens your Google Form, but the bag does not carry over yet, so customers pick again in the form.
- **Font licence:** the script font (CS Baylora Drawn) is a paid font. Check your licence covers using it on a website.
- **Search engines:** the page is hidden from Google while it is a demo. When you are ready, remove the line `<meta name="robots" content="noindex,nofollow">` near the top of `index.html`.
