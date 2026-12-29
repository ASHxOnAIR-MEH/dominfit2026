# domainfit — Healthcare Brand Narrative & Content Strategy (v1.0)

**Status:** Editorial & Conversion Copy Specification Complete (Zero Application Code Modified)  
**Grounded In:** [AUDIT.md](file:///c:/Users/ASHIK/Desktop/DR.RAGESH%20S/AUDIT.md), [DESIGN_SYSTEM.md](file:///c:/Users/ASHIK/Desktop/DR.RAGESH%20S/DESIGN_SYSTEM.md), [src/chapters.ts](file:///c:/Users/ASHIK/Desktop/DR.RAGESH%20S/src/chapters.ts), [src/App.tsx](file:///c:/Users/ASHIK/Desktop/DR.RAGESH%20S/src/App.tsx), [src/BookingModal.tsx](file:///c:/Users/ASHIK/Desktop/DR.RAGESH%20S/src/BookingModal.tsx), [src/config.ts](file:///c:/Users/ASHIK/Desktop/DR.RAGESH%20S/src/config.ts), and visual inspection of all 10 animated chapters across `360×800`, `390×844`, `430×932`, and `1440×900`.  
**Clinical Governance:** Zero doctors, qualifications, statistics, testimonials, or unverified medical claims invented. `CLINICAL_ROLES` remains `[]` until verified information is supplied.

---

## 1. Brand Voice & Editorial Principles

### 1.1 The Voice of `domainfit`
`domainfit` speaks like a **thoughtful, unhurried clinician sitting beside you** — warm enough to put you at ease on a tired Tuesday evening, clear enough to respect your intelligence, and disciplined enough never to overpromise.

| Pillar | What It Sounds Like | What We Strictly Avoid |
|---|---|---|
| **Human Recognition** | *"Better health starts where you are."* | Guilt, urgency traps, or "no excuses" gym rhetoric. |
| **Conversational Clarity** | Plain, natural English (`15–22` word sentences, active verbs). | Dense clinical jargon, acronyms, or stiff corporate phrasing. |
| **Clinical Integrity** | Describing *how* care is structured (coaching, habits, clinical oversight). | Exaggerated outcomes, miracle transformations, or invented evidence. |
| **Editorial Restraint** | One clear thought per chapter; distinct vocabulary on every screen. | Generic AI filler (*"unlock your potential"*, *"holistic journey"*, *"elevate"*). |

### 1.2 Quantitative & Typographic Standards Verified
- **Headline length:** Every chapter headline is **4–7 words** (well within the `4–9` word standard).
- **Supporting paragraph length:** Every chapter paragraph is **15–22 words** (well within the `12–25` word standard).
- **Verified `[1, 1]` two-line wrapping:** Every two-line `title: [line1, line2]` split below was pixel-tested against self-hosted `CreatoDisplay-Black.woff` in headless Chromium across **`360×800`, `390×844`, `430×932`, and `1440×900`** — confirming **zero unintended 3-line or 4-line soft wraps** inside animated line masks (fixing Chapter 04's previous 3-line wrap).
- **Brand & spelling consistency:** Lowercase **`domainfit`** everywhere (resolving the legacy `domainfit` vs `Domain Fit` split); consistent British/International spelling (`personalised`, `counsellor`, `programme`); non-breaking spaces (`&nbsp;`) before final short words (`one day at a&nbsp;time.`) to prevent single-word orphans.

---

## 2. Connected Storytelling Arc (Mapped to Existing Animation)

Rather than forcing a rigid abstract checklist onto mismatched drawings, the ten emotional beats are woven directly into the **actual visual progression** of `stickman-v2/scene-01..10` and the closing `#orientation` invitation:

| Stage | Emotional Beat | Animated Scene on Screen | Narrative Shift |
|---|---|---|---|
| **Ch 01** | **Recognition** | Slumped on oak bench → lifts gaze with quiet hope (`scene-01`) | Health doesn't require starting over; it begins right where you sit today. |
| **Ch 02** | **Understanding** | At home desk speaking on laptop with waving counsellor (`scene-02`) | Before any plan is made, someone listens to your life without judgement. |
| **Ch 03** | **Awareness & Personalised Guidance** | Sitting 1-to-1 with coach reviewing strength & cardio sheet (`scene-03`) | Clear awareness of where your body stands turns guesswork into a shared plan. |
| **Ch 04** | **Purposeful Action** | Standing tall pressing signature triangle dumbbells (`scene-04`) | Structured five-day movement paced for sustainability, not exhaustion. |
| **Ch 05** | **Mindful Living** | Cross-legged on sage mat in warm window light (`scene-05`) | Thirty-five quiet minutes each week give your nervous system room to rest. |
| **Ch 06** | **Nutrition** | Preparing fresh cucumber & tomato salad in home kitchen (`scene-06`) | Real nourishment built around familiar meals from your own kitchen. |
| **Ch 07** | **Healthy Habits** | Ticking the 4th green checkmark on a clean wall board (`scene-07`) | Small, repeatable daily actions compound quietly one day at a time. |
| **Ch 08** | **Everyday Challenges** | Moving calendar dot from `WED` to `THU` with smiling coach (`scene-08`) | When busy weeks happen, your plan flexes with you instead of breaking. |
| **Ch 09** | **Earned Wellbeing** | Returning to the Ch 01 oak bench in golden sunlight, beaming (`scene-09`) | Full-circle return: feeling steadier, stronger, and quietly confident every day. |
| **Ch 10** | **Professional Support** | Member & coach welcomed around table by three clinicians (`scene-10`) | Reassurance that clinical experts guide how your personal coaching operates. |
| **Closing** | **Taking the First Step** | Calm home orientation call illustration (`#orientation`) | A gentle, zero-pressure invitation to begin with a free 15-minute conversation. |

---

## 3. Original vs. Revised Master Comparison (All 10 Chapters)

| Ch | Original Headline & Supporting Copy | Revised Eyebrow, Headline & Supporting Copy | Word Counts |
|---:|---|---|---|
| **01** | **Start where you are**<br>A coach, a plan, and support that fits your everyday life. | `01 / 10 · STARTING POINT`<br>**Better health starts where you are.**<br>Personal coaching, daily habits, and clinical guidance—shaped calmly around the life you already live. | Headline: **6w**<br>Body: **15w** |
| **02** | **Free 15-minute online orientation**<br>Meet a counsellor from home and talk through what you want to work on. | `02 / 10 · FIRST CONVERSATION`<br>**Let’s start with a free orientation.**<br>Connect online from home for fifteen unhurried minutes with a counsellor who listens to your health, routine, and priorities. | Headline: **6w**<br>Body: **19w** |
| **03** | **One-to-one coaching for your goals**<br>Choose a goal with your coach and shape the plan together. | `03 / 10 · PERSONAL GUIDANCE`<br>**Clear goals, shaped with your coach.**<br>Understand where your body stands today, talk through what feels realistic, and build your personal programme step by step. | Headline: **6w**<br>Body: **19w** |
| **04** | **Personalised workouts, five days a week**<br>Mobility, cardio and strength, built around your week. | `04 / 10 · GUIDED MOVEMENT`<br>**Guided workouts, five days a week.**<br>Tailored mobility, cardio, and strength sessions paced around your energy—so regular movement feels sustainable rather than exhausting. | Headline: **6w**<br>Body: **18w** |
| **05** | **Weekly Mental Sanctuary**<br>Set aside 35 minutes for a guided meditation. | `05 / 10 · MINDFUL LIVING`<br>**Make quiet room for a calmer mind.**<br>Health is more than physical effort. Set aside thirty-five unhurried minutes each week for guided meditation and mental rest. | Headline: **7w**<br>Body: **19w** |
| **06** | **Your kitchen, your nutrition plan**<br>Build a customised nutrition plan around the food you prepare at home. | `06 / 10 · EVERYDAY NUTRITION`<br>**Nourishing food from your own kitchen.**<br>No rigid fad diets or unfamiliar menus—just practical nutrition shaped around the everyday meals you already cook at home. | Headline: **6w**<br>Body: **20w** |
| **07** | **Daily habit tracking**<br>See the habits you’ve completed, one day at a time. | `07 / 10 · HEALTHY HABITS`<br>**Small daily habits that quietly add up.**<br>Focus on a few clear actions each day—sleep, hydration, and movement—so steady routines take root one day at a&nbsp;time. | Headline: **7w**<br>Body: **21w** |
| **08** | **Regular follow-ups and feedback**<br>When your week changes, you and your coach can adjust the plan. | `08 / 10 · REAL-LIFE FLEXIBILITY`<br>**Care that adapts when weeks change.**<br>Busy workdays and unexpected detours are normal. Through regular check-ins, you and your coach adjust your schedule without guilt. | Headline: **6w**<br>Body: **19w** |
| **09** | **Healthy and happy**<br>Feel more confident in your everyday routine. | `09 / 10 · LASTING WELLBEING`<br>**Healthy, steady, and quietly confident.**<br>When movement, rest, and nourishment work together, wellbeing stops feeling forced—and becomes your natural everyday rhythm. | Headline: **5w**<br>Body: **17w** |
| **10** | **The clinical advisory panel**<br>Meet the clinicians who help guide how Domain Fit supports you. | `10 / 10 · CLINICAL OVERSIGHT`<br>**Personal coaching, clinically guided.**<br>Behind your coach stands a multidisciplinary clinical advisory panel, quietly guiding how domainfit supports your care safely. | Headline: **4w**<br>Body: **17w** |

---

## 4. Chapter-by-Chapter Editorial & Visual Specification

### Chapter 01 — Recognition (*Starting Point*)
- **Existing headline:** `Start where / you are`
- **Revised eyebrow:** `01 / 10 · STARTING POINT`
- **Revised headline (6 words, `<h1>`):** `Better health starts where you are.`
- **Revised supporting paragraph (15 words):** `Personal coaching, daily habits, and clinical guidance—shaped calmly around the life you already live.`
- **Intended emotional response:** Immediate relief and self-recognition. The visitor feels met without judgement and sees clinical credibility established right on the first screen.
- **Relevant animation pose:** `scene-01` (Reel `0..101`, `p: 0.000..0.088`). Member sits quietly on the wooden bench with shoulders slightly dropped (`frame-019`) and gradually straightens up with a gentle, hopeful upward smile (`frame-110`).
- **Recommended mobile line wrapping (`[1, 1]` verified at `360–1440px`):**
  ```ts
  title: ['Better health starts', 'where you are.']
  ```
- **CTA:**
  - Primary button: **`Book Free 15-Min Orientation`**
  - Micro-reassurance line below button: **`Online from home · No obligation`**
  - *(Design coordination: hide the duplicate sticky header button on mobile while `p <= 0.08` so this single CTA anchors the hero cleanly.)*

---

### Chapter 02 — Understanding (*First Conversation*)
- **Existing headline:** `Free 15-minute / online orientation`
- **Revised eyebrow:** `02 / 10 · FIRST CONVERSATION`
- **Revised headline (6 words, `<h2>`):** `Let’s start with a free orientation.`
- **Revised supporting paragraph (19 words):** `Connect online from home for fifteen unhurried minutes with a counsellor who listens to your health, routine, and priorities.`
- **Intended emotional response:** Psychological safety. The visitor understands that the orientation is an attentive human conversation from the comfort of home, not an intimidating assessment or sales call.
- **Relevant animation pose:** `scene-02` (Reel `102..221`, hold around `p: 0.170..0.208`). Bench transitions into a calm home desk with a hanging plant; the member sits at a laptop speaking with a friendly waving counsellor on screen (`frame-120`).
- **Recommended mobile line wrapping (`[1, 1]` verified):**
  ```ts
  title: ['Let’s start with', 'a free orientation.']
  ```
- **CTA:** None inline (keeps the editorial stage uncluttered; compact **`Book Free`** pill is now visible in the sticky header).

---

### Chapter 03 — Awareness & Personalised Guidance (*Personal Guidance*)
- **Existing headline:** `One-to-one coaching / for your goals`
- **Revised eyebrow:** `03 / 10 · PERSONAL GUIDANCE`
- **Revised headline (6 words, `<h2>`):** `Clear goals, shaped with your coach.`
- **Revised supporting paragraph (19 words):** `Understand where your body stands today, talk through what feels realistic, and build your personal programme step by&nbsp;step.`
- **Intended emotional response:** Collaborative clarity and awareness. The visitor feels accompanied by one dedicated professional rather than handed an automated template.
- **Relevant animation pose:** `scene-03` (Reel `222..341`, hold around `p: 0.273..0.300`). Member and coach sit face-to-face across a warm table reviewing a two-panel strength and movement plan (`frame-120`).
- **Recommended mobile line wrapping (`[1, 1]` verified):**
  ```ts
  title: ['Clear goals, shaped', 'with your coach.']
  ```
- **CTA:** None inline.

---

### Chapter 04 — Purposeful Movement (*Guided Movement*)
- **Existing headline:** `Personalised workouts, / five days a week`
- **Revised eyebrow:** `04 / 10 · GUIDED MOVEMENT`
- **Revised headline (6 words, `<h2>`):** `Guided workouts, five days a week.`
- **Revised supporting paragraph (18 words):** `Tailored mobility, cardio, and strength sessions paced around your energy—so regular movement feels sustainable rather than exhausting.`
- **Intended emotional response:** Capable, unhurried confidence. Exercise sounds structured, achievable, and respectful of real energy levels.
- **Relevant animation pose:** `scene-04` (Reel `342..461`, hold around `p: 0.375..0.402`). Member stands tall and steady, smiling while pressing two signature triangle-plate dumbbells (`frame-120`).
- **Recommended mobile line wrapping (`[1, 1]` verified — eliminates the previous 3-line wrap):**
  ```ts
  title: ['Guided workouts,', 'five days a week.']
  ```
- **CTA:** None inline.

---

### Chapter 05 — Mindful Living (*Mental Sanctuary*)
- **Existing headline:** `Weekly Mental / Sanctuary`
- **Revised eyebrow:** `05 / 10 · MINDFUL LIVING`
- **Revised headline (7 words, `<h2>`):** `Make quiet room for a calmer mind.`
- **Revised supporting paragraph (19 words):** `Health is more than physical effort. Set aside thirty-five unhurried minutes each week for guided meditation and mental rest.`
- **Intended emotional response:** Deep exhale and permission to slow down. Elevates `domainfit` beyond physical training into whole-person preventive care.
- **Relevant animation pose:** `scene-05` + `scene-06[0..48]` hold (Reel `462..598`, enter strictly after dumbbells clear at lotus pose `frame-101..120`, with extended reading dwell recommended in `DESIGN_SYSTEM.md`). Member sits cross-legged on a sage mat in warm window light with eyes gently closed.
- **Recommended mobile line wrapping (`[1, 1]` verified):**
  ```ts
  title: ['Make quiet room', 'for a calmer mind.']
  ```
- **CTA:** None inline.

---

### Chapter 06 — Nutrition (*Everyday Nutrition*)
- **Existing headline:** `Your kitchen, / your nutrition plan`
- **Revised eyebrow:** `06 / 10 · EVERYDAY NUTRITION`
- **Revised headline (6 words, `<h2>`):** `Nourishing food from your own kitchen.`
- **Revised supporting paragraph (20 words):** `No rigid fad diets or unfamiliar menus—just practical nutrition shaped around the everyday meals you already cook at&nbsp;home.`
- **Intended emotional response:** Warm familiarity and practicality. Removes anxiety around restrictive dieting and removes the repetitive `"nutrition plan / nutrition plan"` echo in the original copy.
- **Relevant animation pose:** `scene-06` (Reel `599..667`, hold around `p: 0.566..0.598`). Member stands at a bright home kitchen counter with sliced cucumber on a board, cheerfully adding tomato to a fresh bowl (`frame-120`).
- **Recommended mobile line wrapping (`[1, 1]` verified):**
  ```ts
  title: ['Nourishing food from', 'your own kitchen.']
  ```
- **CTA:** None inline.

---

### Chapter 07 — Healthy Habits (*Healthy Habits*)
- **Existing headline:** `Daily habit / tracking`
- **Revised eyebrow:** `07 / 10 · HEALTHY HABITS`
- **Revised headline (7 words, `<h2>`):** `Small daily habits that quietly add up.`
- **Revised supporting paragraph (21 words):** `Focus on a few clear actions each day—sleep, hydration, and movement—so steady routines take root one day at a&nbsp;time.`
- **Intended emotional response:** Quiet momentum and manageability. Turns "tracking" from a chore into small, satisfying daily wins.
- **Relevant animation pose:** `scene-07` (Reel `668..787`, hold around `p: 0.658..0.700`). Member stands beside a clean four-box wall tracker, completing the fourth green checkmark with a marker (`frame-120`).
- **Recommended mobile line wrapping (`[1, 1]` verified; `a\u00A0time.` prevents the single-word orphan seen in audit):**
  ```ts
  title: ['Small daily habits', 'that quietly add up.']
  ```
- **CTA:** None inline.

---

### Chapter 08 — Everyday Challenges (*Real-Life Flexibility*)
- **Existing headline:** `Regular follow-ups / and feedback`
- **Revised eyebrow:** `08 / 10 · REAL-LIFE FLEXIBILITY`
- **Revised headline (6 words, `<h2>`):** `Care that adapts when weeks change.`
- **Revised supporting paragraph (19 words):** `Busy workdays and unexpected detours are normal. Through regular check-ins, you and your coach adjust your schedule without guilt.`
- **Intended emotional response:** Reassurance and forgiveness. Directly addresses the #1 reason people abandon health programmes—real-life interruptions—at the exact visual moment the schedule shifts.
- **Relevant animation pose:** `scene-08` (Reel `788..907`, hold around `p: 0.770..0.805`). Member and coach stand on either side of a `TUE / WED / THU` calendar with the green session marker moved to Thursday, smiling warmly (`frame-120`).
- **Recommended mobile line wrapping (`[1, 1]` verified):**
  ```ts
  title: ['Care that adapts', 'when weeks change.']
  ```
- **CTA:** None inline.

---

### Chapter 09 — Lasting Wellbeing (*Full-Circle Bench Return*)
- **Existing headline:** `Healthy / and happy`
- **Revised eyebrow:** `09 / 10 · LASTING WELLBEING`
- **Revised headline (5 words, `<h2>`):** `Healthy, steady, and quietly confident.`
- **Revised supporting paragraph (17 words):** `When movement, rest, and nourishment work together, wellbeing stops feeling forced—and becomes your natural everyday rhythm.`
- **Intended emotional response:** Grounded joy and earned self-trust. Completes the emotional arc begun on the exact same bench in Chapter 01 without making exaggerated medical or physique claims.
- **Relevant animation pose:** `scene-09` (Reel `908..1027`, hold around `p: 0.870..0.905`). Member walks back onto the wooden bench from Chapter 01, now bathed in warm diagonal morning sunlight, sitting tall with an open, genuine smile (`frame-120`).
- **Recommended mobile line wrapping (`[1, 1]` verified):**
  ```ts
  title: ['Healthy, steady, and', 'quietly confident.']
  ```
- **CTA:** None inline.

---

### Chapter 10 — Professional Support (*Clinical Oversight*)
- **Existing headline:** `The clinical / advisory panel`
- **Revised eyebrow:** `10 / 10 · CLINICAL OVERSIGHT`
- **Revised headline (4 words, `<h2>`):** `Personal coaching, clinically guided.`
- **Revised supporting paragraph (17 words):** `Behind your coach stands a multidisciplinary clinical advisory panel, quietly guiding how domainfit supports your care safely.`
- **Intended emotional response:** Institutional trust and safety. Connects personal coaching directly to clinical governance while staying compact enough (`29vw` column) never to touch the five-person illustration.
- **Relevant animation pose:** `scene-10` (Reel `1028..1148`, hold `p: 0.962..0.980`, clean fade out by `0.996`). Member and coach stand beside a round consultation table as three welcoming clinicians in coats and scrubs gesture warmly (`frame-121`).
- **Recommended mobile line wrapping (`[1, 1]` verified inside narrow `29vw` desktop & `360px` mobile):**
  ```ts
  title: ['Personal coaching,', 'clinically guided.']
  ```
- **Clinical Roles Guardrail:** Keep `CLINICAL_ROLES: string[] = []` empty until verified roles are supplied. Do not render developer placeholder text in production builds.
- **CTA:** None inline (hands off immediately into the `#orientation` closing invitation below).

---

## 5. Conversion, Navigation, Modal & WhatsApp Copy Specification

### 5.1 Document Metadata (`index.html`)
| Element | Original | Revised |
|---|---|---|
| `<title>` | `Domain Fit — Start where you are` | `domainfit — Personal Coaching, Clinically Guided` |
| `<meta name="description">` | `Domain Fit: a coach, a plan, and support that fits your everyday life. Book a free 15-minute online orientation.` | `domainfit pairs one-to-one coaching, daily habits, and clinical oversight around your everyday life. Book a free 15-minute online orientation from home.` |

### 5.2 Header & Navigation (`App.tsx`)
| Element | Original | Revised | Notes |
|---|---|---|---|
| Brand link `aria-label` | `Domain Fit home` | `domainfit home` | Consistent lowercase brand name |
| Nav link 1 | `Programme` | `Programme` | Anchors `#programme` (Ch 02) |
| Nav link 2 | `Clinical panel` | `Clinical Panel` | Anchors `#panel` (Ch 10) |
| Desktop header button | `Book 15 min free Orientation` | **`Book Free 15-Min Orientation`** | Clean title-case pill (`#234F3D`) |
| Mobile scrolled header pill | `Book 15 min free Orientation` | **`Book Free`** | Revealed after hero (`p > 0.08`) to avoid duplicate hero button |
| Mobile chapter menu `aria-label` | *(none)* | `Browse chapters` | `44×44px` accessible trigger |
| Skip link | `Skip to content` | `Skip to main story` | Keyboard first-tab landmark |

### 5.3 Hero CTA (`Chapter 01`)
| Element | Original | Revised |
|---|---|---|
| Primary CTA button | `Book 15 min free Orientation` | **`Book Free 15-Min Orientation`** |
| Sub-CTA micro-reassurance | *(none)* | **`Online from home · No obligation`** |

### 5.4 Closing Orientation Section (`#orientation` in `App.tsx`)
| Element | Original | Revised |
|---|---|---|
| Eyebrow | `Free Online Session` | `TAKE THE FIRST STEP` |
| Headline (`<h2>`) | `Book 15 min free Orientation.` | **`Take the first step, right from home.`** *(7 words, verified `[1, 1]` split: `['Take the first step,', 'right from home.']`)* |
| Supporting paragraph | `Meet a friendly counsellor online from home, talk through your goals, and see how Domain Fit fits your week.` | **`Speak privately online from home with a domainfit counsellor, talk through your goals, and see whether the programme feels right for you.`** *(22 words)* |
| Reassurance bullets *(optional UI list per `DESIGN_SYSTEM.md`)* | *(none)* | • `15 minutes online from home`<br>• `A calm conversation—never a sales pitch`<br>• `Zero payment or obligation required` |
| Primary CTA button | `Book 15 min free Orientation` | **`Book Free 15-Min Orientation`** |
| Image `alt` | `Online 15-minute orientation session with a friendly counsellor on a laptop` | `Illustration of a domainfit member at home speaking on a laptop with a welcoming counsellor` |
| Footer descriptor | *(logo only)* | `domainfit · An initiative of Heracles Fitness` |
| Footer motion toggle | `Switch to static stills` / `Enable scroll animation` | `Switch to static view` / `Enable scroll animation` |

### 5.5 Booking Modal (`BookingModal.tsx`)
| Element | Original | Revised |
|---|---|---|
| Eyebrow *(new optional)* | *(none)* | `FREE 15-MINUTE ORIENTATION` |
| Dialog Title (`<h2>`) | `Book 15 min free Orientation` | **`Let’s arrange your orientation`** *(4 words)* |
| Dialog Subtitle | `Share your details to open a ready-to-send WhatsApp message to +91 82819 80653.` | **`Enter a few details below to open WhatsApp with a message ready for our team at +91 82819 80653.`** *(18 words)* |
| Close button `aria-label` | `Close booking popup` | `Close booking dialog` |
| **Field 1 — Label** | `Name` | **`Full name`** |
| **Field 1 — Placeholder** | `Your full name` | `How should we address you?` |
| **Field 2 — Label** | `Phone number` | **`Mobile or WhatsApp number`** |
| **Field 2 — Placeholder** | `Your mobile number` | `e.g. +91 98765 43210` |
| **Field 3 — Label** | `Address` | **`City or address`** *(maps cleanly to `address` state without feeling intrusive for an online call)* |
| **Field 3 — Placeholder** | `Your city / street address` | `Your city, area, or time zone` |
| **Submit CTA Button** | `Send via WhatsApp` | **`Continue on WhatsApp`** |
| **Privacy & Fallback Note** | *(none)* | `Your details only pre-fill your message and stay private.` |

### 5.6 Calm, Specific Validation Messages
Replace generic blunt error text with polite, actionable guidance linked via `aria-invalid` and `aria-describedby`:

| Condition | Original | Revised Message |
|---|---|---|
| Empty name | *(combined)* | `Please enter your name so our counsellor knows how to greet you.` |
| Empty phone | *(combined)* | `Please enter a mobile or WhatsApp number where we can reach you.` |
| Invalid phone digits (`< 8` digits) | *(none)* | `Please check your number and include at least 8 digits (with country code if outside India).` |
| Empty city / address | *(combined)* | `Please share your city or address so we can suggest a convenient time.` |
| Single-slot summary fallback | `Please enter your name, phone number, and address.` | `Please fill in your name, phone number, and city or address to continue.` |

### 5.7 WhatsApp Continuation Message (`buildWhatsAppBookingUrl` in `config.ts`)

**Original:**
```text
Hello Domain Fit, I would like to book my free 15-minute online orientation.

Name: {name}
Phone: {phone}
Address: {address}
```

**Revised:**
```text
Hello domainfit team, I’d like to book my free 15-minute online orientation.

Name: {name}
Phone: {phone}
Location: {address}

Please let me know a convenient time to connect.
```

---

## 6. Clinical Accuracy & Compliance Checklist

- [x] **No invented clinicians or credentials:** `CLINICAL_ROLES` remains `[]` until customer-verified roles are supplied.
- [x] **No fabricated statistics, clinical trials, patient counts, or testimonials.**
- [x] **No guaranteed medical or weight-loss outcomes.**
- [x] **Exact programme facts preserved:** Free 15-minute online orientation from home (`Ch 02` & `#orientation`), one-to-one personal coaching (`Ch 03`), five-day personalised mobility/cardio/strength workouts (`Ch 04`), 35-minute weekly guided meditation (`Ch 05`), home-kitchen customised nutrition (`Ch 06`), daily habit tracking (`Ch 07`), flexible weekly follow-ups and rescheduling (`Ch 08`), and multidisciplinary clinical advisory guidance (`Ch 10`).
- [x] **Zero application code or animation files modified during this phase.**
