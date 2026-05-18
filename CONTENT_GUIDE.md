# Portfolio Content Guide

Everything you need to update content, swap your photo, add your resume, or add new projects.

---

## Nav Logo

The top-left logo currently shows `<Ajay />` — a stylistic JSX-tag design.

**File:** `components/Nav/Nav.tsx` — line 8

```tsx
<div className={styles.logo}>&lt;Ajay /&gt;</div>
```

Change it to anything you want:

| You want | Replace with |
|---|---|
| Just your name | `Ajay` |
| Initials | `MA` |
| Custom text | Any string |

---

## Profile Photo

The hero section currently shows a placeholder silhouette.

**File:** `components/Hero/Hero.tsx`

**Step 1:** Add your photo to the `public/` folder:
```
public/ajay.jpg   (or .png, .webp)
```

**Step 2:** In `Hero.tsx`, find the `avatarInner` div (around line 35) and replace the silhouette block with a Next.js Image:

```tsx
// Add this import at the top of the file
import Image from 'next/image'

// Replace the entire avatarInner div with:
<div className={styles.avatarInner}>
  <Image
    src="/ajay.jpg"
    alt="M. Ajay"
    width={200}
    height={200}
    style={{ objectFit: 'cover', borderRadius: '50%' }}
    priority
  />
</div>
```

You can also delete the `.silhouette` and `.avatarLabel` CSS rules from `Hero.module.css` once the photo is added.

---

## Resume

The Resume button in the nav links to `/resume.pdf`. Currently it's an empty placeholder.

**Step 1:** Export your resume as a PDF.

**Step 2:** Replace the placeholder file:
```
public/resume.pdf   ← drop your PDF here, same filename
```

That's it — no code changes needed.

---

## About Section

**File:** `components/About/About.tsx`

- **Bio text:** Edit the paragraph inside `<div className={styles.text}>` (around line 23)
- **Skills list:** Edit the `SKILLS` array at the top of the file (line 4):

```tsx
const SKILLS = ['React.js', 'Node.js', 'JavaScript', ...]
```

Add, remove, or reorder skills freely.

---

## Experience Section

**File:** `components/Experience/Experience.tsx`

Edit the `JOBS` array at the top of the file. Each job has:

```tsx
{
  period: 'Jun 2025 – Present\nChennai, India',  // \n = line break
  role: 'Software Development Engineer',
  company: 'Kriyadocs',
  bullets: [
    'First bullet point',
    'Second bullet point',
  ],
},
```

To **add a new job**, copy one object and paste it as the first item in the array (most recent first).

To **update dates or location**, edit the `period` string.

---

## Projects Section

**File:** `components/Projects/Projects.tsx`

Edit the `PROJECTS` array at the top of the file:

```tsx
{
  name: 'Your Project Name',
  badge: null,              // Set to '🏆 1st Place' or any string for a badge, null for none
  desc: 'Short description of the project.',
  stack: ['React', 'Node.js'],   // Tech stack tags
  github: 'https://github.com/Ajay019/your-repo',  // Link to the specific repo
},
```

To **add a project**: add a new object to the array.
To **remove a project**: delete the object.
To **reorder**: move objects up/down in the array.

---

## Education Section

**File:** `components/Education/Education.tsx`

- **Degree, college, year:** Lines 12–14 in the JSX
- **Certifications:** Edit the `CERTS` array at the top of the file:

```tsx
const CERTS = [
  { name: 'Certification Name', org: 'Issuing Org' },
  ...
]
```

---

## Contact Section

**File:** `components/Contact/Contact.tsx`

- **Heading/description:** Edit the `.title` and `.desc` divs (around lines 24–28)
- **Email:** Change `ajay333mal@gmail.com` in the two `<a href="mailto:...">` tags
- **LinkedIn:** Change `linkedin.com/in/ajaym3002` in the href and visible text
- **GitHub:** Change `github.com/Ajay019` in the href and visible text

---

## Page Title & SEO

**File:** `app/layout.tsx`

```tsx
export const metadata: Metadata = {
  title: 'M. Ajay — Software Engineer',
  description: 'Software Engineer at Kriyadocs...',
}
```

Change `title` and `description` to update what appears in browser tabs and search results.

---

## Colors & Theme

**File:** `app/globals.css` — the `:root` block at the top

```css
:root {
  --navy: #0a192f;        /* page background */
  --navy-light: #112240;  /* card backgrounds, borders */
  --navy-mid: #233554;    /* card borders */
  --slate: #8892b0;       /* body text */
  --slate-light: #a8b2d8; /* bullet text */
  --slate-dark: #4a5568;  /* footer text */
  --white: #ccd6f6;       /* headings */
  --teal: #64ffda;        /* accent — links, highlights, cursor */
}
```

Changing `--teal` updates the accent color everywhere at once.

---

## Deploying Updates

After any content change:

```bash
cd /Users/ajay.m/Documents/Ajay/ajay-portfolio

# Stage and commit
git add -A
git commit -m "content: update <what you changed>"

# Push — Vercel auto-deploys within ~1 minute
git push
```

Vercel watches the `main` branch on GitHub and redeploys automatically on every push.

---

## File Map

```
ajay-portfolio/
├── app/
│   ├── globals.css        ← colors, cursor, spotlight styles
│   ├── layout.tsx         ← page title and SEO metadata
│   └── page.tsx           ← assembles all sections (rarely needs editing)
├── components/
│   ├── Nav/Nav.tsx        ← logo text, nav links
│   ├── Hero/Hero.tsx      ← name, subtitle, description, photo
│   ├── About/About.tsx    ← bio text, skills list
│   ├── Experience/        ← jobs array
│   ├── Projects/          ← projects array
│   ├── Education/         ← degree, certifications
│   ├── Contact/           ← email, LinkedIn, GitHub
│   └── Footer/Footer.tsx  ← footer text
├── hooks/                 ← mouse interactions (cursor, tilt, magnetic)
│   └── (do not edit unless changing interaction behavior)
└── public/
    └── resume.pdf         ← drop your PDF here
```
