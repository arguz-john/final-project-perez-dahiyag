## Entry 1: Nov 25, 2026
- **User story:** Project Planning & US1–US7 Setup
- **What I asked:** I shared our REAR Studio user stories, asked if we should include a sign-in/profile page, and asked to add graphic elements like shapes and GIFs.
- **What the AI suggested:** Suggested 4 core pages without a sign-in page, split our user stories so each has one clear action, and advised adding basic shapes and icons while skipping GIFs to keep the app achievable without a backend.
- **What I changed or rejected, and why:** I agreed to drop the sign-in page and GIFs so we can focus on core features that work offline/on GitHub Pages. I also asked to keep the user stories clean without mentioning other brand names.
- **How I tested it:** Reviewed all 7 user stories (US1–US7) to make sure each follows the "As a student, I want... so that..." format and has one main action.
- **What I learned:** Splitting compound user stories (those with "and") makes features easier to build and test later, and keeping scope realistic prevents unfinished projects.
## Entry 2: Nov 25, 2026
- **User story:** Documentation & Acceptance Criteria (US1–US7)
- **What I asked:** I asked for help writing testable acceptance criteria for all 7 user stories, filling in the Target Users section of README.md, and pushing my updated files to GitHub.
- **What the AI suggested:** Provided Given-When-Then acceptance criteria covering normal actions and error cases (such as invalid custom dimensions and empty canvas exports), drafted Target Users for students and beginner creators, and gave step-by-step Git commands.
- **What I changed or rejected, and why:** I reviewed the minimum canvas size (100px) and edge cases to make sure they match what our app will actually check, and organized the README sections to fit our 4 planned pages.
- **How I tested it:** Checked every acceptance criterion (AC1.1–AC7.2) to confirm it can be tested as pass or fail, and verified on GitHub that README.md, user-story.md, and acceptance-criteria.md were all pushed cleanly.
- **What I learned:** Good acceptance criteria describe visible user behavior instead of code logic, and changes in VS Code must be saved before running git add and git commit.
## Entry 3: Nov 26, 2026
- **User story:** US1 (Select a standard canvas size format) and Homepage design
- **What I asked:** I asked for a step-by-step plan for US1, advice on whether to use `<div>`, `<canvas>` or SVG, and then the code for `studio.html`, `styles.css`, and `script.js`. I also asked for a homepage like a screenshot I shared, with a blue and white theme.
- **What the AI suggested:** Planned US1 around preset sizes and one `applySize` function. It recommended a hybrid: `<div>` for layout, SVG for the design, and a hidden `<canvas>` only for export. It wrote the studio page code and a homepage with a sidebar, search bar, size tiles, and a blue gradient and dotted background.
- **What I changed or rejected, and why:** I asked about combining all three technologies instead of picking one. I skipped features from the screenshot that need accounts or AI (Classroom, Brand, "Continue designing") because they are outside our 7 user stories. [Add anything else you changed.]
- **How I tested it:** [Fill in: clicked each preset and checked the canvas and label changed (AC1.1), checked the test shape stayed visible when switching sizes (AC1.2), and checked phone view had no sideways scrolling.]
- **What I learned:** Design size (real width and height) is separate from display size (how big it looks on screen). One `applySize` function should handle every size change so US2 can reuse it, and each technology should have only one job.