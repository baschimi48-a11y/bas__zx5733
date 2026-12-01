TRABAP website for GitHub Pages

Upload index.html, style.css, script.js, logo.jpg into the root of your GitHub repository.
Then Settings > Pages > Deploy from a branch > main > /(root).

Updates in this version:
- Spotify track embed: https://open.spotify.com/track/5JULPd2oCK3Tz0kafLQSvl
- Application form accepts profile photo uploads (max 700 KB).
- Application form includes Instagram handle or profile URL.
- Admin application list displays applicant Instagram.
- Approving an application adds the member photo and Instagram link to the member directory.
- Member directory displays clickable Instagram links.

Important limitations:
This is a static front-end demo. Applications and members are stored in each visitor's own browser localStorage, not shared with the site owner or other visitors. The sample admin password is visible in script.js and is not secure. For real shared applications/admin management, connect a backend/database and proper authentication.
Spotify embeds cannot be forced to autoplay with sound; visitors may need to tap Play in the Spotify player.
