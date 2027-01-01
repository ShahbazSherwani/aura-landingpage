# Success Stories and borrower testimonials

Placement: immediately after CampaignCarousel in app/page.tsx. All existing sections,
the live carousel, global tokens, fonts, CTA destinations and authentication remain
unchanged. This feature makes no financial/API calls and contributes no platform
statistics. There are no new application routes or packages.

## Local demonstration

Run with DEMO_SUCCESS_STORIES_ENABLED=true in an uncommitted .env.local, then
npm run dev -- --hostname 127.0.0.1 --port 3001.
Open http://127.0.0.1:3001/#success-stories.
The flag defaults false; restart/rebuild after configuration changes. Query
parameters never enable a story. Only local development hosts are accepted.

## Internal staging

Use Vercel preview context (VERCEL_ENV=preview) and both:
DEMO_SUCCESS_STORIES_ENABLED=true
DEMO_SUCCESS_STORIES_ACCESS_PROTECTED=true

The second flag is an OPERATOR ASSERTION, not an access-control implementation.
Set it only after the hosting layer already enforces Deployment Protection for
authorized internal users before serving HTML. No sign-in flow or authentication
code is added or changed. If deployment access protection is unavailable, leave
the second flag false and use localhost. Do not use a public staging preview.
This task does not configure or deploy staging.

The server excludes examples in production contexts and on the Aurora production
hostnames, including accidentally promoted preview configurations. A request-time
host check is used only while the demo flag is on. With the default flag off the
page retains its existing static-rendering opportunity. Excluded example data is
not serialized into client props. Rebuild production with both flags false; never
reuse a demonstration preview as a public production artifact.

## Data and publication approval

Curate data/success-stories.ts. Demo status is permanent metadata, not a flag-driven
conversion into a verified campaign. The first example is Rakib's Bangladesh spices
business: AP 500,000 target, AP 500,000 funded, 100%. No investor counts, funding
dates, returns or repayment terms are supplied or invented.

A real story needs isDemo=false, verificationStatus=verified,
borrowerConsentStatus=approved and testimonialApprovalStatus=approved, a complete
funding target and an approved English testimonial. Set mediaApprovalStatus=approved
whenever media is present. Review campaign, funding, testimonial and publication
consent outside this presentation feature; no backend verification is implied.
With demos disabled, only eligible verified stories render; if none qualify, the
entire section is omitted.

## Approved media

Set videoUrl to a local /testimonials/name.mp4 or .webm, or an approved HTTPS direct
video file (not a social-video webpage). Set videoThumbnail to an approved poster,
and englishSubtitles / bengaliSubtitles to WebVTT files. Cross-origin video/track
servers must allow anonymous CORS. No audio autoplays; media preloads metadata only.
Native controls provide play/pause, seeking, volume, subtitles and fullscreen.
A failed source leaves the transcript accessible. Without a video source there
is no play button: the site shows a branded preview or approved static thumbnail.
The bundled gold vault remains a small brand element, never a borrower portrait.
Add no artificial borrower photographs or unrelated testimonial footage.

English is the initial testimonial language. The compact selector changes only
its associated quotation/transcript. The scoped Bengali font stack does not
replace the site's global fonts.

## Multiple stories and accessibility

A single story is one large two-column feature (media first on mobile), without
arrows. Additional eligible data entries enable native scroll-snap slides, the same
mechanism and CSS track used by Live Campaigns, with touch scrolling, keyboard
arrows and previous/next controls. There is no autoplay or second carousel library.
Read Full Story uses a native modal dialog in existing Card-like surfaces: focus
containment, Escape/close/backdrop dismissal, focus restoration and mobile scrolling.
Reduced-motion preferences disable the new transitions; all colors and fonts stay
scoped to existing site tokens.

## Validation

npm run build
npm run lint
node --experimental-strip-types --test tests/success-stories.test.mjs

Browser tests and screenshots cover 1920, 1440, 1366, 1024, 768, 390 and 375 CSS
pixels, modal/language controls, demo-off/production exclusion, single/multiple
stories and video playback with disposable silent test footage. Test media is not
a borrower testimonial and is never included in curated production data.
