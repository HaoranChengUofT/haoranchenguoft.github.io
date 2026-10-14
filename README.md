# Haoran Cheng academic website

A responsive static website prepared for **HaoranChengUofT** and GitHub Pages.

Planned address: https://haoranchenguoft.github.io/

## Preview

Open `index.html` in Chrome, Edge, Firefox, or Safari. The complete website works locally without an installation or a build step. Keep the `assets` folder, `styles.css`, `revisions.css`, and `script.js` alongside `index.html`.

The package also includes `review/Haoran-Cheng-Website-Preview.html`, a self-contained preview with embedded photos and styling. You can open that single file without keeping other files alongside it. The `review` folder is optional and does not need to be uploaded to GitHub.

The website has six sections in this order: About, Research, Teaching, Publications, Data products, and Contact. Publication search, category filters, photo enlargement, photo and student-comment slideshows, keyboard controls, and mobile navigation are implemented in `script.js`. All slideshows offer previous, next, and play/pause controls, pause on pointer hover and keyboard focus, and start paused when reduced motion is preferred. All principal content remains readable when JavaScript is disabled.

## Publish to GitHub Pages

1. Sign in to GitHub as `HaoranChengUofT`.
2. Create a new **public** repository named `haoranchenguoft.github.io`.
3. Upload the website files and the complete `assets` folder to the repository root, on the `main` branch. `index.html` must be at the root, not inside an additional folder. Keep the `.nojekyll` file when uploading by Git.
4. In the repository, go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then **main** and **/ (root)**, and save.
5. Wait for GitHub's Pages deployment to succeed. The public address will be https://haoranchenguoft.github.io/.

The repository and deployment have **not** been created by this package. The GitHub account connection was verified separately; repository creation and deployment remain outstanding while the draft is being revised.

GitHub guidance:

- https://docs.github.com/en/pages/quickstart
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Update the site

- Text and publication records: edit `index.html`.
- Colours, spacing, typography, and responsive layouts: edit `styles.css` and `revisions.css`.
- Photo captions in enlarged views: edit the `photos` object in `script.js`.
- Replace the downloadable CV at `assets/haoran-cheng-cv.docx` with a newer public CV, keeping the filename. The current download is an unmodified copy of the supplied September 2026 CV, including its contact information.
- The GUFGVC enquiry button opens a data enquiry email. The interactive Earth Engine App is embedded below the dataset description and also has a full-window link.
- Update manuscript statuses when they change. Publication years are omitted from the visible bibliography.

## Student feedback word cloud

Files:

- `assets/teaching-word-cloud.png`: 1600 × 860 raster figure, used on the website.
- `assets/teaching-word-cloud.svg`: scalable vector version.
- `assets/teaching-word-frequencies.csv` and `.json`: displayed term counts.

The figure uses **all 25 written comment responses** from the two institutional qualitative questions, across the Summer 2024 and Winter 2025 GGR437 evaluations (14 and 11 comments, respectively). It does not use the questionnaire prompts or repeat comments from other report sections. Twenty-five comments do not imply twenty-five distinct students.

Text is converted to lowercase; common filler words, names, and generic course and instructor labels are removed. Selected singular/plural and verb variants are combined (for example, `lectures` → `lecture`, `helped/helps` → `help`, `understand/understood` → `understanding`). `Office hours` is counted as a phrase. Only terms appearing at least twice are shown. Font size is `round(29 + 100 × count / maximum_count)`; colour is decorative. Terms are not selected by sentiment. A word cloud cannot show whether a term occurs in a positive comment or a criticism.

The evaluation PDFs and complete raw student comments are **not** included in the public website. The site includes nine verified anonymous student excerpts, displayed in three panels with ten-second rotation, and fourteen quantitative evaluation items. Response-versus-invited counts are omitted from the public page as requested. Raw evaluations remain in the original source folder.

The teaching section retains a brief public introduction, course experience, student feedback, and evaluation results. The detailed teaching-statement priorities and practice bullets are omitted. Instructor, teaching assistant, guest lecturer, and mentoring experience remain visible. The award and tutorial photographs accompany the teaching assistant record.

## Citation counts

Counts appear as compact, plain text beside the journal details, without citation-count links or provider labels. The three Elsevier papers show 69, 197, and 189 citations, respectively, following Haoran's manual ScienceDirect checks supplied on 13 October 2026. The Wiley paper retains its 22-citation Crossref snapshot. Provenance is retained in `assets/citation-counts.json`. All paper titles are plain text, without hyperlinks.

## Data products

GUFGVC is described using the supplied CV. Its illustration shows a continuous fractional green vegetation cover scale, rather than discrete vegetation classes. The endmember-product panel is omitted until its description and access details are ready. Manuscript submission destinations are omitted from the website text.

The public App URL supplied by Haoran is embedded in a responsive, lazy-loaded iframe:

https://globalfcovervalidation.projects.earthengine.app/view/isprscongress2026demo

An "Open full App" link is always available beside the embed. The App requires an internet connection, including when opening the standalone preview. Its remote loading could not be verified in the restricted QA environment (`ERR_NETWORK_ACCESS_DENIED`); no Earth Engine credentials or API keys are included in the website.

## Photos

All fourteen main photographs are included as optimised WebP images. The opening slideshow includes AGU 2025 among seven images and runs from 2023 to 2026 and rotates every 2.5 seconds. Photographer credits supplied in the original filenames are preserved in captions. Resizing, orientation correction, and WebP compression remove embedded photo metadata; the originals are untouched. The website applies display crops to gallery thumbnails; enlarged views retain the complete photographs. All eleven images in `D:\CV\Photos\Collection` appear in the classroom mosaic, cropped and enlarged individually with CSS to emphasize Haoran and varied teaching moments while reducing empty seating.

## Technical notes

No third-party fonts, analytics, frameworks, API keys, or server components are required for the static website. The Earth Engine iframe loads the external App separately. Metadata and sitemap target the planned GitHub Pages address. Page content follows the supplied CV and a brief teaching introduction. Detailed teaching-statement content is excluded. Text sizes are increased throughout, with visible small text at least 14 px and most body copy 17–21 px. The revised site was checked at eight viewport widths from 320 to 1440 px, including carousel controls, reduced-motion behaviour, image decoding, publication filtering, and no-JavaScript content.

Third-round revisions tighten paragraph leading and vertical spacing throughout while retaining the larger fonts. The TA Award institution is Department of Geography, Geomatics and Environment, University of Toronto. Elsevier citation snapshots follow Haoran's manual ScienceDirect checks.

The lab dinner photograph uses the latest supplied replacement. The teaching assistant and guest lecture frame rotates among GGR335, GGR278 (credit Jenny Cui), and SAGE (credit Jack Cheng), every 2.5 seconds, with thumbnails, previous/next, play/pause, keyboard controls, and photo enlargement. The award photograph remains beside the award.

The Arid Land Geography paper title is plain text. Core institutional evaluation items Ins01–Ins05 are explicitly coded and shaded; Ins06 (overall learning experience) is outside the composite. Composite means 4.4/5 and 4.6/5 appear in a prominent score panel and highlighted table row. The supplied drone clip is encoded as MP4 and shown at the bottom of Contact, with muted inline autoplay when it enters view, looping, native controls, and reduced-motion support. The self-contained preview embeds the video and poster.

The decorative offset outline behind the rotating hero photo frame has been removed.
