# Umaigra Tone of Voice & Copywriting Guidelines

This document defines the app-wide tone of voice for all Umaigra copy, UI microcopy, and localized dictionaries (`src/data/landing/` and UI components). All contributors and AI agents should follow these rules when writing or translating content in any language.

---

## 1. Core Voice Principles

- **Clear first, clever second**: State what the feature does and why it helps in plain, scannable language. Avoid vague slogans, filler, and marketing buzzwords.
- **Warm and friendly**: Sound like a helpful, encouraging colleague in a teachers' lounge: approachable, practical, and human, never stiff, bureaucratic, or robotic.
- **Written for teachers**: Busy educators should understand every heading, button, and step in one glance. Focus on classroom outcomes (saving prep time, engaging students, running a quick game) rather than internal product mechanics.
- **Light on technical terms**: You may use familiar, practical terms that teachers already know (such as *PIN code*, *QR code*, *smartboard*, *quiz*, *template*, or *AI*), but do not rely heavily on technical, SaaS, or developer jargon. When a plain everyday word works just as well, use the plain word.

---

## 2. Punctuation & Structure

- **Limit em dashes (`—`)**: Do not use em dashes as a default separator in badges, headings, cards, or descriptions. Prefer periods, commas, colons, or two short sentences. Only use an em dash when no other punctuation reads naturally, and never stack multiple em dashes on the same screen.
  - **Avoid**: `AI Quest Generation — Available Now`
  - **Prefer**: `AI Quest Generation: Available Now` or `Generate quests with AI. Available now.`
  - **Avoid**: `Students join with a PIN — no signup required.`
  - **Prefer**: `Students join with a simple PIN code, with no signup required.`
- **Keep UI strings compact**: Nav items, tabs, pills, and CTA buttons should stay short so translations in longer languages (e.g., German, Italian, Kazakh, Uzbek) fit cleanly without awkward wrapping.
- **Active, concrete verbs**: Use clear action verbs on buttons and steps (*Create Game*, *Choose a Template*, *Share Link*).

---

## 3. Multilingual & Localization Rules

- **Adapt naturally, never word-for-word**: Each locale (`ru`, `en`, `it`, `de`, `kk`, `uz`, `az`, `tg`, and future languages) should read as if it were originally written for teachers in that language.
- **Keep technical terms approachable across languages**: Use the standard classroom or everyday term in the target language rather than forcing literal English tech borrowings when a natural local equivalent exists.
- **Consistent register per language**: Maintain a consistent level of politeness and warmth throughout each dictionary (for example, respectful plural/polite address where standard for teachers, or friendly direct address where natural in that language).
- **Supportive, inclusive framing**: When describing student experiences or special educational needs (SEN / inclusive learning), keep the tone positive, calm, and empowering, emphasizing confidence and stress-free learning.

---

## 4. Quick Checklist for Copy & Translations

1. Would a teacher understand this immediately without re-reading?
2. Is the tone warm, encouraging, and free of corporate or developer jargon?
3. Are em dashes (`—`) avoided in favor of periods, commas, or colons?
4. Are labels and buttons short enough to fit cleanly across desktop and mobile?
5. Does the translation sound natural and idiomatic in the target language?
