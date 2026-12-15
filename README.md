# Book Library
React + Vite (JavaScript), React Router HashRouter.

## Run locally
npm install
npm run dev

## Deploy
Push all project files, including .github, to a GitHub repository on the main branch. In Settings > Pages, select GitHub Actions as the source. Run the Deploy to GitHub Pages workflow from Actions if needed.

## Routes
- #/ : Welcome page
- #/books : Four book cards
- #/books/BK02 : Book ID: BK02
- #/books?genre=science : Selected genre: science, with all four cards
- #/books?genre=fiction : Selected genre: fiction, with all four cards
