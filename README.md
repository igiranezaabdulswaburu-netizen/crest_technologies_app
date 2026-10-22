# Crest Technologies website

A responsive, single-page company website built with React, Vite, and Lucide icons. It includes Rwanda-focused messaging, service cards, flexible sample engagements, illustrative project concepts, an FAQ, a project inquiry form, and English, French, and Kinyarwanda language options.

## Home page video

The hero background uses a locally hosted, muted looping video focused on a programmer typing at a keyboard. The MP4 and poster image are stored in `public/` so the page does not depend on a third-party video host at runtime. The clip is Mixkit’s [“Hands of a programmer working on his computer”](https://mixkit.co/free-stock-video/hands-of-a-programmer-working-on-his-computer-41640/), provided under the [Mixkit Stock Video Free License](https://mixkit.co/license/#videoFree).

## Run in VS Code on Windows

1. Open the `crest-app` folder in VS Code.
2. Open **Terminal → New Terminal** and select PowerShell.
3. Install the project dependencies:

   ```powershell
   npm install
   ```

4. Start the local development server:

   ```powershell
   npm run dev
   ```

5. Open the local URL printed in the terminal (usually `http://localhost:5173`).

To check the production build and lint the source:

```powershell
npm run build
npm run lint
```

## Test the website

- Use the navigation links and calls to action to move between page sections.
- Use the language selector to switch between English, French, and Kinyarwanda. The selected language is saved in the browser.
- At a narrow viewport, open and close the hamburger menu and follow a link.
- In **Our Services**, choose **Request this service** and confirm that the inquiry form selects that service.
- Submit the inquiry form empty to check required-field validation. Then complete the required fields, choose a preferred contact method, and accept the consent checkbox. The form submits to the configured Formspree endpoint and displays success or actionable error feedback.
- Package cards are examples only; scope, timeline, and pricing must be agreed with the client.
- Portfolio entries are labeled as illustrative concepts, not verified client projects or measured results. The trust section does not present invented testimonials.
- Privacy and website terms are available from the footer in English, French, and Kinyarwanda. They are drafts and must be reviewed and updated with the registered business details before the website is published.

## Inquiry form email delivery

The inquiry form sends submissions to the Formspree endpoint configured in `src/data/company.js`. The endpoint is public in browser code and is not a secret. In the Formspree dashboard, verify the recipient email, configure notifications, and review the available spam protection and allowed-domain settings before publishing. Formspree must accept the submission for the website to show success; failed requests show an error so visitors can retry.

## Company details still needed

The inquiry form is the email contact path; confirm the recipient address and notifications in the Formspree dashboard. The WhatsApp contact is configured in `src/data/company.js`. Add a public business email or address only if Crest wants to publish verified details. Crest Games was provided as the registered business name, but the jurisdiction and privacy contact are still needed. Review the draft privacy notice and terms in `src/data/legalContent.js` with complete business details and an appropriate legal adviser before publishing.

The footer links to the supplied Instagram profile. Add other social profiles only after confirming their exact URLs. Replace sample portfolio concepts and the testimonial placeholder only with approved, accurate client work and quotes. Update the English, French, and Kinyarwanda text together when changing public-facing copy.

## Hosting and domain

The website has not been deployed; the domain and hosting provider have not yet been chosen. Choose both, publish the Vite production build, and configure the provider to serve `index.html` for the site's root URL. Verify the live Formspree flow and WhatsApp link on the published domain before launch.
