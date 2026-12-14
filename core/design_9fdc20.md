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
### Typography
- **Font Family:** Rounded, friendly sans-serif (e.g., *Nunito*, *Plus Jakarta Sans*, or *Quicksand*).
- **Screen Titles:** `22px` – `24px`, Bold (`700`), Deep Indigo (`#231F52`).
- **Card Titles:** `16px` – `18px`, Bold (`700`).
- **Body / Subtitles:** `13px` – `14px`, Regular/Medium (`400`–`500`), Muted Slate (`#6E6B8A`).
### Shape & Layout
- **Card Border Radius:** `20px` – `24px` (large, soft corners).
- **Buttons & Pills:** Full pill (`999px` radius).
- **Screen Padding:** `16px` – `20px` horizontal padding.
- **Grid Gap:** `12px` – `16px` between cards.
- **Shadows:** Very soft, diffused shadows (`0 4px 16px rgba(35, 31, 82, 0.06)`).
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