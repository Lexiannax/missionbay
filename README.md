# Mission Bay Community News: how this website works

This is the code and content for **[missionbaynews.us](https://missionbaynews.us)**, the resident-run news site for Mission Bay in San Leandro. You do not need to be a programmer to help. Most changes are made in the online editor, and the site rebuilds itself.

> **This repository is public.** Anyone on the internet can read every file and its history. Never put resident names, phone numbers, emails, meeting notes with names, newsletter PDFs, or the library password here.

---

## 1. The short version

| You want to... | Do this |
| --- | --- |
| Write or edit an article | Go to **missionbaynews.us/admin/**, sign in with GitHub, choose **Articles** |
| Add an event | Editor → **Events** |
| List a new newsletter issue | Editor → **Newsletter issues** (the PDF itself goes in the private library, see section 4) |
| Change a phone number or resource | Editor → **Lists & settings → Resources & contacts** |
| Fix the Rights, About or Flood pages | Editor → **Pages** |
| Put the site in maintenance mode | Edit `src/data/site-status.json` and set `"maintenance": true` |

After you press **Publish** in the editor, the live site updates in about 5 minutes. The site also rebuilds by itself **every 3 hours** to refresh weather, headlines and the clubhouse calendar.

---

## 2. Where things live

| Folder or file | What it holds |
| --- | --- |
| `src/content/articles/` | News articles, one text file each |
| `src/content/events/` | Events |
| `src/content/newsletters/` | One small file per newsletter issue (title, date, public or residents only) |
| `src/content/pages/` | Longer pages: About, Your Rights, emergency plans, flood information |
| `src/data/` | Lists and switches: resources, senior numbers, activity calendar, photos, ad settings |
| `src/pages/` | The page layouts (home page, contact, accessibility, languages and so on) |
| `src/components/` | Reusable pieces, such as the weather strip and the Read Aloud button |
| `src/styles/global.css` | Colors, fonts and the overall look |
| `public/photos/` | Park photos used on the home page and Photos page |
| `public/uploads/` | Public PDFs and images (city decisions, emergency plan checklists) |
| `public/library/` | **Encrypted** resident-only newsletters. Unreadable without the password |
| `public/admin/` | The online editor |
| `scripts/` | Small programs that fetch headlines and weather when the site builds |
| `.github/workflows/deploy.yml` | Builds and publishes the site on every change and every 3 hours |

### Useful switches in `src/data/`

| File | What it controls |
| --- | --- |
| `site-status.json` | Maintenance mode on or off |
| `ads.json` | The Google AdSense publisher ID. Also feeds `/ads.txt` |
| `review-hold.json` | While `hold` is `true`, sensitive and link-list pages stay out of Google search during the AdSense review |
| `resident-links.json` | Web addresses of the sign-up Google Form, the contact Google Form and the library |
| `activity-calendar.json` | The monthly clubhouse calendar shown as "This week at the clubhouse" |
| `senior-resources.json` | The Senior Resource Guide (tap-to-call numbers) |

---

## 3. Writing for the site

- Keep it calm, practical and checked. Say where a fact came from and link the source.
- If something is one person's account and not confirmed, say so.
- Don't name a resident or use their photo without their OK and the editor's.
- **Every photo, map or picture from somewhere else needs a credit and a source link:** who made it, who holds it, where you found it, and why we may use it (public domain, a license or permission). Use the Photo credit and Photo source boxes, or a caption under the picture. If you cannot find who owns it, do not use it.
- Every photo needs a short description for people who can't see it (the editor has a box for it).
- Plain language helps everyone, including neighbors who read English as a second language.

---

## 4. The residents' newsletter library and its password

**How it works.** The page at **/residents/library/** has a real password. Every resident-only newsletter PDF is encrypted before it goes on the site, so strangers and search engines only see scrambled files. The visitor's own browser unlocks them when the right password is typed. No Google account is needed.

**How residents get the password.**
1. A resident fills in the sign-up Google Form (linked from **/join/**). The form's web address is `joinFormUrl` in `src/data/resident-links.json`.
2. The form answers go to the editor's Google account (open Google Forms, choose the form, then **Responses**).
3. A volunteer checks the name and street against the resident list, then emails the password.

**Where the password is kept.** Not in this repository. It is in the editor's private folder `1-Website/library-tools/READ_ME_FIRST.txt` on the editor's computer. Ask the editor for it.

**Adding a new month** uses `add-issue.mjs` in that same private folder, with the current password. **Changing the password** re-encrypts every issue with `encrypt-library.mjs`. Do that only if the password got out, and remember that anyone who had the old one may already have downloaded earlier issues.

The unencrypted PDFs are kept in the private repository `Lexiannax/missionbay-resident-library` as the master copy.

---

## 5. How volunteers can help

- **Writers and photographers:** send stories, club news and photos through the **/contact/** page by the 10th of the month.
- **Translators:** check the drafts on **/in-your-language/** (Spanish, Chinese, Tagalog, Vietnamese). They were drafted with AI and need a native speaker.
- **Sign-up checkers:** confirm new residents and send the library password.
- **Calendar keeper:** update `activity-calendar.json` each month (Brenda Gianni compiles the calendar).
- **Proofreaders:** read new articles before they are published.

---

## 6. For people who code

```
npm install
npm run dev            # preview at http://localhost:4321
npm run build          # fetch headlines and weather, then build into dist/
npm run build:offline  # build without fetching anything
```

The site is built with [Astro](https://astro.build) and hosted on GitHub Pages. Changes go through a pull request; the editor reviews and merges.
