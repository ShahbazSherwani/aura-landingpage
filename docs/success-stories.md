# Public Success Stories

Spices Retail Business Expansion has explicit owner-authorized publicationStatus: "published" in data/success-stories.ts. It renders on the public homepage, including Vercel production, without preview environment flags. Push this change through the existing GitHub/Vercel workflow.

Verification and consent metadata remain unchanged. Publication is a website display decision; it does not create financial, investment or verification records. This data does not feed campaign APIs or platform statistics.

## Other stories

Unpublished examples retain local/protected-preview controls. DEMO_SUCCESS_STORIES_ENABLED=false does not hide explicitly published entries. Set this campaign's publicationStatus to "draft" to remove it from public view. Real stories retain the existing completion, consent and testimonial/media approval requirements.

## Media

Approved MP4/WebM or HTTPS direct video uses native controls, optional English/Bengali WebVTT, metadata-only preload and no autoplay. With no source, enlarged vault artwork appears without video placeholder labels. Written testimonials, full-story dialog and native multi-story carousel remain available.

## Validation

node --experimental-strip-types --test tests/success-stories.test.mjs
npm run build
git diff --check

Production HTML is checked for the campaign section and AP 500,000.
