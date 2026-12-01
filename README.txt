KELASH PORTFOLIO (Navy, White and Gold)
=======================================
WHERE IS WHAT
  index.html      ALL content, split into 10 clearly commented sections
                  (Navigation, Home, About, Skills, Education, Projects,
                  Certificates, Contact, Footer, Image viewer).
                  Open it and search "SECTION 6" etc. Each section has a comment
                  saying what to change.
  css/style.css   design and colors (colors at the top, table of contents inside)
  js/main.js      animations and behaviour (you do not need to edit it)
  images/         profile.jpg
  images/certificates/  certificate-1.jpg ... certificate-7.jpg
  images/projects/      project-1.jpg ... project-4.jpg
  files/          put your CV PDF here

HOW TO UPDATE
  Pictures : replace the file with your picture using the SAME name (.jpg),
             or change the name in the <img src="..."> line in index.html.
  Text     : edit it directly in index.html inside the section.
  New card : copy one whole project <article> or certificate <button> block.
  CV       : put files/Kelash-CV.pdf and delete the word "hidden" in Section 2.

GOOGLE FORM
  The form is embedded in Section 8. It shows once the site is online
  (GitHub Pages, Netlify). If blank when opened from your computer, use the
  "Open the form" button.

FREE HOSTING
  Netlify Drop (app.netlify.com/drop): drag the whole folder.
  GitHub Pages: upload the files to a repository, then Settings > Pages.

PROJECT LINKS (live demo + source code)
  1. Upload each project to its own GitHub repository (Public) and turn on
     Settings > Pages for it. Repo names used by default:
     qr-code-generator, receipt-generator, interactive-map-pk, student-smart-planner
     (change data-repo in index.html if your names differ).
  2. In index.html, Section 6, write your username: data-github="your-username"
  3. Done. Both buttons on every card work by themselves.

PUT THE PORTFOLIO ONLINE SO EVERYONE CAN SEE IT
  Create a GitHub repository named  your-username.github.io  and upload all files.
  Link: https://your-username.github.io

NEW FEATURES (where to edit)
  SEO / share preview : top of index.html (<head>). Replace YOUR-USERNAME 3 times after going live.
  WhatsApp button     : bottom of index.html, just before the <script> line.
  Experience          : index.html, Section 5 (second timeline).
  Project filter      : index.html, Section 6 (buttons above the cards).
  Social links        : index.html, Section 8 (Facebook and LinkedIn, replace YOUR-PROFILE).

DATA SCIENCE FOCUS (first priority)
  index.html, Section 2B: goal text, Excel list and the 6-card learning path.
  Edit the Excel list so it matches what you really did. Change a card badge
  (now / next / plan) as you learn Python, SQL, and so on.
  Frontend Developer stays as the second skill (Hero, About, Skills, Projects).
