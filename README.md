# ATMAX STUDIOS

Streaming web app — https://atmaxstudios.com

- [About ATMAX STUDIOS](https://atmaxstudios.com/about.html)
- [Privacy Policy](https://atmaxstudios.com/privacy.html)
- [Terms of Service](https://atmaxstudios.com/terms.html)

Contact: atmaxstudios@gmail.com

## Saved stages

Named points we can always return to.

| Name | Date | Branch | What the site was |
|---|---|---|---|
| **Dropin Before Notifications** | 31 Dec 2026 | `stage-dropin-before-notifications` | Dropin with the turning driver map and recorded voice, but no phone notifications. After this stage customers, drivers and the office can turn on notifications (`supabase/delivery_push.sql`, function `send_push`), the driver and office pages have their own Home Screen icons, and people stay signed in on weak internet. Going back to this stage only removes the buttons; the database part can stay. |
| **Dropin North Up** | 31 Dec 2026 | `stage-dropin-north-up` | The Dropin driver map always has north at the top and one zoom, with the phone's own voice. After this stage the map turns with the driver, zooms in before turns, shows an arrow on the junction, corrects the compass while driving, and speaks with recorded directions (`delivery/voice.json`). |
| **Films First** | 23 Dec 2026 | `stage-films-first` | The site before booking. The front page is the film home. Pages: Films, Top rated, Cast & crew, Production houses, genres, My list, Watched, Profiles, Login, Admin, Creator, About, Privacy, Terms, Sign & Fill. No `/book/`, no welcome screen. |
| **Booking Opens** | 23 Dec 2026 | `stage-booking-opens` | Films First, plus the booking pages at `/book/` and the team dashboard at `/book/admin/`. Nothing on the front page links to them yet, and search engines are told to skip them. |
| **Two Doors** | 23 Dec 2026 | `stage-two-doors` | Booking Opens, plus the welcome screen on the front page: Book a shoot (`/book/`) or Watch films (the film home). Film links, sign-in, payments and TVs skip it. |
| **Found on Google** | 23 Dec 2026 | `stage-found-on-google` | Two Doors, plus one About page for both sides, a page for filmmakers, a page for NGOs, new Google titles, and booking pages open to Google. |
| **Full House** | 23 Dec 2026 | `stage-full-house` | Found on Google, plus a film home that fits a small catalogue: each film once, its cast and crew, and links to earn from a film or book a shoot. No "Coming soon" boxes. The normal rows return at 6 films. |
| **Open Call** | 23 Dec 2026 | `stage-open-call` | Full House, plus the live Creator Program: Overview, Open Roles and Fund a film at `/filmmakers/`, a Creator Program screen in the admin, and film money released in five parts. The database part is in `supabase/creator_program.sql`. |
| **Moving Pictures** | 23 Dec 2026 | `stage-moving-pictures` | Open Call, plus: the home banner plays the trailer without sound, then the photo, then the next film; title pictures; separate Coming soon and In the making rows; ATMAX takes no cut of film funding (`supabase/title_picture_and_no_cut.sql`). |
| **Main Feature** | 23 Dec 2026 | `stage-main-feature` | Moving Pictures, plus: a clear details screen on the banner, upright posters that open wide, genre rows from 6 films, Book a shoot removed from the streaming side (it stays on the first screen), and the wide Creator Program strip above the footer. |
| **Picture House** | 23 Dec 2026 | `stage-picture-house` | New film player and paused screen, TV freeze fixes (one video at a time, no page copies, remote follows the open box, Back button), new verified seal. |
| **Control Room** | 23 Dec 2026 | `stage-control-room` | Picture House, plus: the simple admin (menu, overview, step-by-step film form), tracking dashboard for views and money, and film stills. |
| **Film Fund** | 23 Dec 2026 | `stage-film-fund` | Control Room, plus: booking emails with PDF invoices for clients, quote requests, a live preview of the real site, and creators raising money: the form at `/filmmakers/raise/`, approval and signing, and a page for each film. |
| **Before the TV Diet** | 23 Dec 2026 | `stage-before-tv-memory` | Film Fund, plus donors choosing what to support and the Films in production row. After this stage, TVs get a still logo, a later trailer that is cleared when not needed, small photo copies and a preview that loads only when asked. |
| **WhatsApp Required** | 23 Dec 2026 | `stage-whatsapp-required` | TVs use less memory. Bookings still need a WhatsApp number and email is optional. After this stage, email is required and WhatsApp is optional (`supabase/booking_email_required.sql`). |
| **Quote by Hand** | 23 Dec 2026 | `stage-quote-by-hand` | Email required, and the first email lists what the client chose. After this stage: Send quote, and clients accept the price on their booking page (`supabase/booking_quotes.sql`). |
| **Old Footer Photo** | 24 Dec 2026 | `stage-old-footer-photo` | Send quote is live. The Creator Program footer still has the single portrait. After this stage it shows the film crew photo (`assets/welcome/crew2.jpg`). |
| **Names by Admin** | 30 Dec 2026 | `stage-as-by-admin` | Only the admin adds character names, and pages show YAABA films only. After this stage cast and crew send their own character names and films from elsewhere (checked against Wikidata) for approval. Database change: `characters_and_other_films`. |
| **Roles Only** | 30 Dec 2026 | `stage-roles-only` | Cast and crew show only their role, in one list. After this stage cast members can have a character name ("as"), background characters are marked, and film pages show Cast and Crew apart. |
| **Badge Button** | 26 Dec 2026 | `stage-badge-button` | In Admin, Cast and crew, the badge sits beside the name and is changed with "Verify" and "Remove badge" buttons. After this stage it has its own column with an on and off switch. |
| **Pop-up Pages** | 26 Dec 2026 | `stage-popup-pages` | Creators and production houses edit their page in a pop-up, and "This is me" is only in the rating pop-up. After this stage `/creator/` (My page) and `/house/` (My house) are full pages, and every person and production house page has a "This is me" or "Edit my page" button (`supabase/claimed_pages.sql`). |
| **Many Reds** | 26 Dec 2026 | `stage-many-reds` | The film side mixes several reds and an orange highlight. After this stage it uses one YAABA red (#C8101E) and white, as in the brand guide. To go back, also set in Look and feel: accent #ff9447, second colour #e21d1d. |
| **Plain Play** | 26 Dec 2026 | `stage-plain-play` | Play buttons still use the ordinary triangle, and films open with the short YAABA logo. After this stage the play sign is the A of the logo on its side, and before a film the logo turns into the icon. |
| **Handed Down** | 26 Dec 2026 | `stage-handed-down` | The line under the YAABA logo is still "African stories, handed down" and footers say YAABA is owned by ATMAX STUDIOS. After this stage the line is "Stories To Be Told" and footers say Powered by ATMAX STUDIOS. |
| **First Pictures** | 26 Dec 2026 | `stage-first-pictures` | The films still have their first posters and banners. After this stage each film has a matching set in `assets/films/` and the phone banner is taller. To go back, also run `supabase/first_pictures.sql`. |
| **Bare Watch Text** | 26 Dec 2026 | `stage-bare-watch-text` | "Free to watch" and "Watch from GH₵3" are plain text under each film. After this stage they are rounded watch buttons with the price in a red tag, and prices have commas (GH₵1,000). |
| **One Name** | 26 Dec 2026 | `stage-one-name` | The film side is still called ATMAX STUDIOS, with the red AMS square and the old opening. After this stage the film side is YAABA (`brand/yaaba.js`, `yaaba-intro.js`, `assets/yaaba-*.svg`) and ATMAX STUDIOS stays on bookings and legal pages. To go back, also set in settings: brand ATMAX STUDIOS, logo https://atmaxstudios.com/assets/ams-logo.png, lh 40. |
| **Before Private Films** | 28 Dec 2026 | `stage-before-private-films` | Films play only from links (YouTube, Drive, Vimeo) or Supabase uploads. After this stage admins can upload a private copy to Mux in Films, Video, test it, then give it to viewers (`supabase/mux_private_films.sql`, `supabase/functions/mux`). |
| **Second Phone Blocked** | 26 Dec 2026 | `stage-second-phone-blocked` | A second phone is signed out with a short message and only the admin can unlock the account. After this stage a pop-up explains the one-phone rule and lets the viewer switch (`supabase/switch_phone.sql`). |
| **Dark Profile Page** | 26 Dec 2026 | `stage-dark-profile-page` | The Who is watching page is still dark with orange squares, and the admin sees every viewer there. After this stage it has the red glass look and shows only your own profiles. |
| **Old Comments** | 24 Dec 2026 | `stage-old-comments` | The film page has the More button. In the comments, the name and the words are on one line, with no pictures and no replies. |
| **Short Description** | 24 Dec 2026 | `stage-short-description` | GH₵ amounts stand out and the Donate button matches. The description on the film page is cut at three lines, and the cards for people are white with a "Verified" label. |
| **Plain Prices** | 24 Dec 2026 | `stage-plain-prices` | The menu stays on top. GH₵ amounts look like normal text, and the Donate button and its pop-up are green with mixed button shapes. |
| **Menu Scrolls Away** | 24 Dec 2026 | `stage-menu-scrolls-away` | All pages share one layout, but the menu of the main film page scrolls away with the page. After this stage it stays on top. |
| **Mixed White Pages** | 24 Dec 2026 | `stage-mixed-white-pages` | The film pages have the red glass look. The Creator Program, About, Privacy, Terms and not-found pages still have their own different menus, logos and footers. After this stage they are white with the same menu, panels and footer as the film pages (`assets/frame.css`, `seo/frame.py`). |
| **White Film Pages** | 24 Dec 2026 | `stage-white-film-pages` | Home button is live. The film, people, genre and production house pages are still plain white with the small round tick. After this stage they have the red glass look and the gold badge of the main film site. |
| **No Home Button** | 24 Dec 2026 | `stage-no-home-button` | Crew photo footer is live. The film pages have no Home button; only the ATMAX STUDIOS name leads home. |
