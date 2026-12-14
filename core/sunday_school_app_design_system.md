---
name: "Sunday School App — Design System"
description: "Warm, playful, and modern mobile design system for a church Sunday School management app with pure white surfaces, soft pastel cards, and deep indigo typography."
---

# Sunday School App — Design Specification (`design.md`)

## 1. Overview
A simple, lightweight mobile app for managing a church Sunday School. Designed to be fast and easy for teachers to use on Sunday mornings without unnecessary complexity.

### Core Modules
1. **Attendance (Absensi):** Quick one-tap check-in for kids.
2. **Kids & Parents:** Combined student directory with instant parent contact (WhatsApp / Call).
3. **Materi (Lessons):** Weekly Bible stories, verses, and teaching guides.
4. **Teachers:** Simple teacher directory and Sunday teaching schedule.

---

## 2. Visual Design System
Inspired by a warm, playful, and friendly learning-app aesthetic—clean white surfaces paired with soft pastel cards and deep indigo typography.

### Color Palette
| Role | Name | Hex Code | Usage |
| :--- | :--- | :--- | :--- |
| **Background** | Pure White | `#FFFFFF` | Main screen background |
| **Surface / Subtle** | Soft Lavender | `#F4F3FF` | Summary banners, search inputs |
| **Primary Text** | Deep Indigo | `#231F52` | Headings, names, primary labels |
| **Secondary Text** | Muted Slate | `#6E6B8A` | Subtitles, dates, helper text |
| **Primary Accent** | Vibrant Purple | `#7B61FF` | Primary CTA buttons, active nav icons |
| **Pastel 1 (Attendance)** | Soft Purple | `#A895FF` | Attendance card & badges |
| **Pastel 2 (Kids)** | Mint Green | `#7BE0AD` | Kids & Parents card, "Present" state |
| **Pastel 3 (Materi)** | Soft Coral | `#FF9E9E` | Materi card & highlights |
| **Pastel 4 (Teachers)** | Warm Yellow | `#FFE07D` | Teachers card, featured lesson banner |

```yaml
colors:
  soft-lavender: "#F4F3FF"
  deep-indigo: "#231F52"
  muted-slate: "#6E6B8A"
  vibrant-purple: "#7B61FF"
  pastel-purple: "#A895FF"
  pastel-mint: "#7BE0AD"
  pastel-coral: "#FF9E9E"
  pastel-yellow: "#FFE07D"
  light:
    primary: "#6344F5"
    on-primary: "#FFFFFF"
    primary-container: "#F4F3FF"
    on-primary-container: "#231F52"
    surface: "#FFFFFF"
    on-surface: "#231F52"
    on-surface-variant: "#6E6B8A"
    surface-container-low: "#F4F3FF"
    surface-container: "#EBE8FF"
    outline: "#D8D4F2"
```

### Typography
- **Font Family:** Rounded, friendly sans-serif (e.g., *Nunito*, *Plus Jakarta Sans*, or *Quicksand*).
- **Screen Titles:** `22px` – `24px`, Bold (`700`), Deep Indigo (`#231F52`).
- **Card Titles:** `16px` – `18px`, Bold (`700`).
- **Body / Subtitles:** `13px` – `14px`, Regular/Medium (`400`–`500`), Muted Slate (`#6E6B8A`).

```yaml
typography:
  headline-lg:
    fontFamily: "Nunito"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Nunito"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Nunito"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Nunito"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.1px
```

### Shape & Layout
- **Card Border Radius:** `20px` – `24px` (large, soft corners).
- **Buttons & Pills:** Full pill (`999px` radius).
- **Screen Padding:** `16px` – `20px` horizontal padding.
- **Grid Gap:** `12px` – `16px` between cards.
- **Shadows:** Very soft, diffused shadows (`0 4px 16px rgba(35, 31, 82, 0.06)`).

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 24px
  3xl: 32px

rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 24px
  full: 9999px
```

### Elevation & Depth
Visual hierarchy uses tonal pastel surfaces and clean white backgrounds rather than heavy borders. Floating elements (such as the bottom navigation bar and featured cards) use very soft, diffused ambient shadows (`0 4px 16px rgba(35, 31, 82, 0.06)`).

### Motion & Micro-interaction
Interactions are crisp, friendly, and immediate so Sunday morning check-ins feel effortless.

```yaml
motion:
  tap-feedback:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

### Voice & Content Strategy
- **Tone:** Warm, encouraging, and practical—written for busy volunteer teachers on Sunday morning.
- **Greeting & Copy:** Friendly personal greetings (`Hi, Kak Sarah! 👋`), clear counts (`24 / 30 Kids Present`), and concise two-word subtitles (`Quick check-in`, `Student directory`).

---

## 3. Navigation Structure
A clean, fixed **4-Tab Bottom Navigation Bar** on a white background:
1. **Home** (Dashboard)
2. **Attendance** (Quick Check-in)
3. **Kids** (Kids & Parents Directory)
4. **Materi** (Weekly Lessons)
*(Teachers is accessible directly from the Home Dashboard 2×2 grid to keep the bottom bar uncluttered.)*

---

## 4. Screen Specifications
### 4.1 Home / Dashboard
- **Header:** Teacher avatar, greeting (`Hi, Kak Sarah! 👋`), date/service subtitle, notification bell.
- **Attendance Summary Banner:** Soft lavender card showing `Today's Attendance: 24 / 30 Kids Present` with a horizontal progress bar.
- **2×2 Pastel Menu Grid:**
  - *Attendance* (Soft Purple) — Quick check-in
  - *Kids & Parents* (Mint Green) — Student directory
  - *Materi* (Soft Coral) — Weekly lessons
  - *Teachers* (Warm Yellow) — Schedule & list
- **This Week's Materi:** Preview card with thumbnail, lesson title, class tag, and arrow button.

### 4.2 Attendance Screen
- **Header:** Back arrow, title `Attendance`, date pill (`Sun, 14 Dec`).
- **Class Filter Pills:** `All`, `Toddlers`, `Primary`, `Juniors`.
- **Search Bar:** `Search kid's name...`
- **Student List:** Avatar, Kid's Name, Age/Class subtitle, and a right-aligned tap-to-toggle pill (`Present ✓` in mint green / `Mark` in light gray).
- **Sticky Bottom CTA:** Full-width purple pill button: `Save Attendance (24 Present)`.

### 4.3 Kids & Parents Directory
- **Header:** Title `Kids & Parents` + circular purple `+` button (Add Kid).
- **Search & Filter:** Search by kid or parent name + class filter chips.
- **Directory Cards:**
  - Top row: Kid's avatar, name, and pastel age/class badge (`6 yrs • Primary`).
  - Divider line.
  - Bottom row: `Parent: [Parent Name]` + two quick-action circular icon buttons (WhatsApp & Phone Call).

### 4.4 Materi (Weekly Lessons)
- **Header:** Title `Materi & Lessons` + `+` button (Add Materi).
- **Featured Card ("THIS SUNDAY"):** Warm yellow card with lesson title, Bible verse, and `Open Materi →` white pill button.
- **All Lessons List:** Vertical list of cards with a pastel date box (`DEC 7`), lesson title, class tag, and attachment indicator (PDF/Guide).

### 4.5 Teachers Screen
- **Header:** Back arrow, title `Teachers`, `+` button.
- **This Sunday's Duty Card:** Soft mint-green card highlighting teachers scheduled for today and their assigned classes.
- **All Teachers List:** Avatar, teacher name, assigned class pill, and quick WhatsApp/Call button.

---

## 5. Simple Data Model
```text
Kids
- id
- name
- birth_date / age
- class_name (Toddlers, Primary, Juniors)
- parent_id (FK -> Parents)
- avatar_url
Parents
- id
- name
- phone_whatsapp
- notes (optional, e.g., allergies)
Teachers
- id
- name
- phone_whatsapp
- assigned_class
- is_on_duty_this_week (boolean)
Materi
- id
- title
- bible_verse
- sunday_date
- target_class
- content_text / attachment_url
Attendance
- id
- sunday_date
- kid_id (FK -> Kids)
- status (present / absent)
- recorded_by_teacher_id (FK -> Teachers)
```

---

## 6. Stitch Generation Notes
- Always upload the reference image on the **first prompt (Dashboard)** to lock in the color palette and rounded card feel.
- Generate all subsequent screens in the **same Stitch thread/project** so typography, spacing, and the bottom navigation bar stay consistent.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Avatar** → `@components/avatar.html` — `avatar-image`, `avatar-editable`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
