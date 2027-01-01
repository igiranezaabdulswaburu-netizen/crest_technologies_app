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

4. Configure the local Firebase and Gemini environment variables (see **Backend setup** below).
5. Start the frontend and backend together:

   ```powershell
   npm run dev
   ```

6. Open the local URL printed in the terminal (usually `http://localhost:5173`).

To check the production build and lint the source:

```powershell
npm run build
npm run lint
npm test
```

## Test the website

- Use the navigation links and calls to action to move between page sections.
- Use the language selector to switch between English, French, and Kinyarwanda. The selected language is saved in the browser.
- At a narrow viewport, open and close the hamburger menu and follow a link.
- In **Our Services**, choose **Request this service** and confirm that the inquiry form selects that service.
- Submit the inquiry form empty to check required-field validation. Then complete the required fields, choose a preferred contact method, and accept the consent checkbox. The form stores the inquiry through the Express API in MongoDB and sends a best-effort Formspree email notification.
- Confirm the inquiry success message is announced accessibly; verify MongoDB storage and Formspree notifications separately before launch.
- Check the site at mobile and desktop widths, navigate by keyboard, test visible focus indicators, and verify reduced-motion behavior for the hero video.
- Package cards are examples only; scope, timeline, and pricing must be agreed with the client.
- Portfolio entries are labeled as illustrative concepts, not verified client projects or measured results. The trust section does not present invented testimonials.
- Privacy and website terms are available from the footer in English, French, and Kinyarwanda. They are drafts and must be reviewed and updated with the registered business details before the website is published.
- Sign-up and sign-in pages are available at `/sign-up` and `/sign-in`. Once Firebase is configured, they support email/password and Google sign-in, email verification, password reset, and sign-out. Firebase Authentication owns user accounts; MongoDB stores inquiry records.
- The protected `/admin/users` page lists Firebase accounts and lets the configured administrator enable, disable, or delete accounts.
- Use the floating chat widget to ask about Crest services. It sends messages to the local/Render Express API and does not save chat history.

## Backend setup (Node.js, MongoDB, Firebase Auth + Gemini)

This project uses a Node.js/Express backend in `server/`. It serves the production Vite build, stores project inquiries in MongoDB, and proxies chatbot requests to Gemini. Firebase Authentication manages sign-up/sign-in and basic user profile data; MongoDB is for inquiry records, not user passwords or chat history.

### Local configuration

1. In Firebase Console, create a project and add a Web app. Enable **Email/Password** and **Google** under **Authentication → Sign-in method**. Add `localhost` and the deployed Render hostname under **Authentication → Settings → Authorized domains**.
2. In MongoDB Atlas, create or select a cluster, create a database user with `readWrite` access to the `crest` database, and allow the server's IP under **Network Access**. Copy the Atlas connection string and replace its username, password, and cluster host locally. URL-encode special characters in the database password.
3. Copy `.env.example` to `.env`. Set the Firebase Web app values and fill in `MONGODB_URI` and `MONGODB_DB=crest`. Keep the MongoDB URI private: do not use a `VITE_` variable, put it in frontend source, commit `.env`, or send it in chat. Run `npm run db:setup` to create `crest.inquiries`; the command is safe to rerun.
4. In Firebase Console, create a service account private key for the project and keep it outside source control. Set `FIREBASE_SERVICE_ACCOUNT_PATH=./service-account.json` and place the downloaded key at that ignored local path; the server uses it to verify signed-in inquiry requests. Set `ADMIN_EMAIL` to your verified Firebase account email to enable `/admin/users`; only this email can manage accounts. Never put the service account key in frontend code or commit it.
5. Create a Gemini API key in Google AI Studio and confirm that its Google Cloud project can use the Generative Language API. Set `GEMINI_API_KEY` in `.env` to that key. The chat defaults to `gemini-3.5-flash-lite` with minimal thinking; optionally set `GEMINI_MODEL` to another supported model. Never expose the Gemini key to frontend code.
6. Run `npm run dev`. Vite serves the site on port 5173 and proxies `/api` requests to Express on port 3001. Restart after changing `.env`. `http://localhost:3001/api/health` reports whether Gemini and MongoDB settings are present; create/sign in to a Firebase account, then submit a test inquiry to confirm token verification and storage.

The APIs validate input, limit chat and inquiry requests per IP, apply security headers, and send CORS headers only for origins in `CLIENT_ORIGINS`. CORS is a browser policy, not authentication. Rate limits are in-memory and suitable for a single Render instance; use a shared store before scaling. Inquiry submissions require a Firebase sign-in; each MongoDB record includes the Firebase UID and verified account email. Inquiry records contain personal contact details, so restrict database access and define a retention/deletion process before launch. The admin API verifies Firebase ID tokens and only allows `ADMIN_EMAIL`; it will not disable or delete that configured administrator.

### Deploy to Render

Create a Node Web Service from this project with:

- **Build command:** `npm install && npm run build`
- **Start command:** `npm start`
- Set the four `VITE_FIREBASE_...` values, `FIREBASE_PROJECT_ID`, `CLIENT_ORIGINS`, `GEMINI_API_KEY`, `MONGODB_URI`, `MONGODB_DB`, and `ADMIN_EMAIL` in the service’s environment settings. Add the Firebase service-account JSON as a Render secret file and set `FIREBASE_SERVICE_ACCOUNT_PATH` to its mounted path. Set `CLIENT_ORIGINS` to the exact public HTTPS origin of the deployed site, such as `https://crest-app.onrender.com`.

Do not commit `.env` files, service-account credentials, or Gemini secrets. `.gitignore` excludes local environment files. Configure Firebase’s Google provider and authorized production domain before testing sign-in. Rotate and restrict the Google Maps API key previously shared in chat; it is not used by this app’s map embed, Firebase Auth, or Gemini. Test `/api/health`, email sign-up/verification, Google sign-in, password reset, chat errors, and the deployed form/WhatsApp links.

## Inquiry storage and email delivery

Users must sign in or register before the inquiry form is available. The Express API verifies the Firebase ID token, then saves the request with the Firebase UID and account email before attempting the Formspree notification. A successful database insert is the source of truth; an email notification failure does not discard the saved inquiry. In Formspree, verify the recipient email, configure notifications, and review spam protection and allowed-domain settings. The app does not expose a public endpoint for reading inquiries; manage them through authorized MongoDB Atlas access.

## Company details still needed

The inquiry form is the email contact path; confirm the recipient address and notifications in the Formspree dashboard. The WhatsApp contact is configured in `src/data/company.js`. Add a public business email or address only if Crest wants to publish verified details. Crest Games was provided as the registered business name, but the jurisdiction and privacy contact are still needed. Review the draft privacy notice and terms in `src/data/legalContent.js` with complete business details and an appropriate legal adviser before publishing.

The footer links to the supplied Instagram profile. Add other social profiles only after confirming their exact URLs. Replace sample portfolio concepts and the testimonial placeholder only with approved, accurate client work and quotes. Update the English, French, and Kinyarwanda text together when changing public-facing copy.

## Hosting and domain

The website has not been deployed; the domain and hosting provider have not yet been chosen. Choose both, publish the Vite production build, and configure the provider to serve `index.html` for the site's root URL and the `/sign-in`, `/sign-up`, and `/admin/users` paths. Before launch, add the chosen canonical URL and a full absolute Open Graph preview image URL to `index.html`; these depend on the final domain and an approved image. Verify the live Formspree flow and WhatsApp link on the published domain before launch.
