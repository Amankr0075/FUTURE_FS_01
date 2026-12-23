# Aman Kumar Portfolio

A responsive, animated portfolio for Aman Kumar, a B.Tech Computer Science Engineering student and Full Stack Web Developer. The site presents projects, skills, education, certifications, contact details, and a targeted one-page resume generator.

Live site: https://amankr0075.github.io/FUTURE_FS_01/

## Highlights

- Modern dark and light themes with an interactive particle scene and reduced-motion support.
- Responsive About, Skills, Projects, Education, Certifications, Resume, and Contact sections.
- Interactive project cards, academic record, certification ledger, and professional footer.
- EmailJS contact form with validation.
- Shared portfolio-view and resume-download counters in the footer.

## Resume Builder

The Download Resume action opens a Resume Studio where visitors can choose content for a compact, print-ready A4 resume:

- Projects with pointwise descriptions based on the reference resume.
- Certifications automatically ordered newest first.
- Achievements and experience entries.
- Individual technical skills grouped under Programming Languages, Frameworks & Libraries, Databases, DSA & Core CS, and Tools & Platforms.

If no skills are selected, the generator uses the default Technical Skills format from `public/resume.html`. The generated resume uses Times New Roman and the supplied reference layout. View Resume opens a read-only version without the download bar.

## Tech Stack

- React 19 and Vite
- CSS3 and Framer Motion
- EmailJS
- CountAPI-compatible shared counters
- GitHub Pages

## Run Locally

```bash
git clone https://github.com/Amankr0075/FUTURE_FS_01.git
cd FUTURE_FS_01
npm install
npm run dev
```

The development server is available at `http://localhost:3000`.

## Production and Deployment

```bash
npm run build
npm run preview
npm run deploy
```

`npm run deploy` builds the project and publishes `dist` to the `gh-pages` branch.

## Contact

- Email: [amankumar3432k@gmail.com](mailto:amankumar3432k@gmail.com)
- LinkedIn: https://www.linkedin.com/in/amanxelon
- GitHub: https://github.com/Amankr0075
- LeetCode: https://leetcode.com/u/amankr0075/

## License

For educational, professional, and portfolio purposes.
