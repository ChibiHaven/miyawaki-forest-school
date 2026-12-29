# Content review checklist

This preview is **not** ready for public publication. Items below need MFS confirmation, permission, or source files.

## Supplied brand package

- [x] `MFS_Web_Assets.zip` was supplied and unzipped into `source/mfs-web-assets/`. The raw zip is kept in `source/`, not in the public build.
- [x] Official tree symbol is `source/mfs-web-assets/brand/mfs-logo-tree.png`, listed in the package manifest. The header and footer use that file. It was not redrawn, recoloured, or cropped. The school name is separate text, as the package README requires.
- [x] Three pillar icons from the package replaced the generated pillar placeholders.
- [x] Nine poster photographs replaced the previous hero image and gallery placeholders. The homepage hero uses `mfs-forest-group-hero.webp`. No hero video was supplied.
- [ ] **Publication approval is still required** for the logo, icons, and photographs. The package README says not to publish images until permissions are confirmed. Several photographs show identifiable adults and children.
- [ ] The original poster PDF `MFS 60 x 160 cm.pdf` itself was still not uploaded. The extracted package is the source now used for logo, icons, and photographs.
- [ ] Poster QR code is stored only in `source/mfs-web-assets/brand/poster-qr-code.png`. It decodes to `https://qrdynamic.app/gotowebv2?id=15df21f7-e8da-47c4-ab4a-6f2953fe0f0f`, which redirects through a QR Dynamic interstitial. The destination was not confirmed, so the QR is not shown as an active link.
- [ ] A separate cartoon image mentioned in chat was not present at the given path and is not listed in the package manifest. It was not used. The official symbol is the package file above.
- [ ] No approved hero video was supplied.
- [x] MFS Channel embeds the verified public Facebook reel `https://www.facebook.com/reel/1618033533447084` without autoplay, and keeps a clear link to that reel. The video is not downloaded and the Facebook thumbnail is not copied into the repo.
- [x] MFS Channel still links to the checked YouTube video `https://youtu.be/-6ekhHHlWIg` (public oEmbed title: The 1st International Symposium on Miyawaki Forests 2026 in Thailand, Sustainability Expo). That video is linked, not embedded.

## Domain and contact

- [ ] Site-map PDF spells the domain `www.miyawakiforestshool.com` (missing “c” in “school”). Do not adopt that or any other domain until MFS confirms it. Preview uses a configurable `PUBLIC_SITE_URL` and `noindex`.
- [ ] Postal address conflict:
  - E-book history (printed p. 11): Ban Mai San Pa Hiang, **Huai Sak** Subdistrict, Mueang Chiang Rai District.
  - E-book contact (printed p. 23): 326 Moo 25, **Khua Wiang** Subdistrict, Mueang Chiang Rai District.
  - Campus map caption: Huai Sak, Mueang Chiang Rai District.
  - Asset README repeats that the poster and e-book disagree on the subdistrict.
  - Public pages show district/province only. No map pin is published.
- [ ] Phone `+66 65 662 4199` and `facebook.com/MiyawakiForestSchool` appear in the e-book and the asset README. Confirm they are current.
- [ ] Site-map contact labels “Thai / Japan / US / ZH” are ambiguous. No international offices or personnel were invented.
- [x] MFS Channel lists the official Facebook page `https://www.facebook.com/MiyawakiForestSchool` from the site data, master prompt, asset README, e-book, and Facebook content JSON. No other social accounts were added.
- [ ] The Facebook page URL itself currently redirects unsigned visitors to a login wall. A public post on that page still identifies “MFS Miyawaki Forest School”. The channel link uses the supplied official URL.

## Facts and wording

- [ ] English brand line uses the poster/package wording **PLANTING FORESTS = CULTIVATING PEACE**, pending editorial approval. E-book body text uses “Planting Forests = Planting Peace”.
- [ ] E-book earlier sections describe **five** dimensions; later section, site map, poster package, and master spec specify **six**. The site uses six consistently.
- [ ] “The Trusted” on the site map has no clear context. Homepage presents the three pillars instead of awards or partners. The awards photograph is shown only as a gallery image, not as a partner claim.
- [ ] “140 Rai” lacks confirmed meaning. It is not published as a verified forest-area measurement.
- [ ] Plantation figures (22,620 seedlings, 211 species-list records, 9,210 m², status as of 1 November 2026) are cited with scope caveats. They include landscape/enrichment planting and are not presented as current exclusive Miyawaki totals.
- [ ] Species list is a planting record, not seed-bank stock. Two table rows had habit glued to the scientific name in extracted text and were restored from the page image: no. 86 and no. 205.
- [ ] Exact course content, times, costs, eligibility, and status.
- [ ] Proposed 2027 onsite months and online dates from the site map are stored as **tentative**. Site-map online date text also contains duplicated particles (“ที ที”) and should be checked against the original spreadsheet.
- [ ] International Symposium (7–10 November 2026) is past as of the project decision date and is shown only as archive, not as upcoming.
- [ ] FAQ answers were not supplied.
- [ ] SDG list (3, 4, 6, 10, 11, 13, 14, 15, 16, 17) is taken from the site map. Official goal names, evidence, and usage of UN marks still need verification. The site does not claim UN affiliation or endorsement.
- [ ] Six-step Miyawaki planting process is a site-map topic only; the supplied e-book does not state MFS’s official six steps, so no method article was invented.
- [ ] Founder biography is limited to e-book statements. No credentials or quotations in the founder’s voice were added. Poster photographs that include a monk are not labelled as a confirmed founder portrait.

## Media permissions

- [ ] All package photographs show identifiable people. Several include children. They are on this local preview for review and marked pending approval. Do not publish them until MFS confirms permission.
- [ ] Aerial photograph cropped from the e-book cover remains on the gallery page. Publication approval pending.
- [ ] Illustrated campus map from e-book printed page 13. Not used as a GPS pin. Approval pending.
- [x] The empty channel placeholder image was replaced by the verified Facebook reel embed. Facebook photos were not copied or hotlinked.
- [x] The user supplied the public reel `https://www.facebook.com/reel/1618033533447084` for Channel. Channel shows that embed or link, plus the public title and caption from the video page. This is not a separate confirmed article.
- [ ] The Facebook JSON review-queue item `school-anthem` is still not published as its own article.
- [ ] Facebook import (`MFS_Facebook_Content.json`) is draft preview content. Chinese and Japanese translations still need native review.
- [ ] Book of Abstracts link `https://claude.ai/artifact/8uEdh7bjxUNr3JPAB9oJvp#p8` could not be confirmed as a public document (Cloudflare challenge / unreadable artifact shell). It remains a labelled reference, not an active CTA.
- [ ] Facebook photo and album URLs redirected to login or could not be confirmed as public resources. They remain labelled source references only.
- [ ] Internal reviewQueue items not published as separate articles: december-15-image-album; miyawaki-book-launch; school-anthem; seed-bank; image-rights-and-translations. The supplied Channel reel is shown only in Channel.
- [ ] Public download of the e-book PDF, poster PDF, and asset zip is not approved. Source files stay in `source/` and are not in the public build.

## Operations

- [ ] Course registration remains closed. No application form is enabled.
- [x] The homepage news section keeps the short symposium archive summary and a link to News. Detailed Facebook records stay on the relevant subpages.
- [x] Courses and activities are grouped as Onsite Courses and Online Courses. E-books stay a separate learning resource.
- [ ] Seed and seedling requests remain closed.
- [ ] Privacy policy text has not been approved. The privacy page states that no personal data is collected.
- [ ] Chinese and Japanese copy is draft and needs fluent review. (No public site banner; this checklist item only.)
- [ ] Thai and English editorial review of homepage copy.

## Design tokens

- [ ] Site palette still uses the existing tokens `#084D32`, `#078A36`, `#92B85A`, `#F5F2E8`, `#17362A`.
- [ ] Asset README gives approximate poster fills: `#038D33`, `#F2F1EB`, `#F3FADC`, `#E4F2D2`, `#FFFFFF`. These are recorded as complementary samples, not official brand guidelines, and they have not replaced the current design system.
