# PiXELL-River Financial Employee and Organization App

Full Stack Development labs, extended from Lab 3.2.

## Folders

- `apps/frontend`: React, Vite and TypeScript
- `apps/backend`: Express and TypeScript
- `shared/types`: Employee, Department and Role TypeScript types

## Local setup

1. Run `npm install` from the project root.
2. Copy the `.env.example` files to `.env` in both apps.
3. Run `npm run dev` from the project root.
4. Open the local Vite URL shown in the terminal.

The back-end uses port 3000, and Vite normally uses port 5173.

Run `npm run build` to check both applications.

Lab 4.1 uses temporary data in the back-end. Lab 4.2 adds PostgreSQL and Prisma.

## Lab 5.1

Set VITE_CLERK_PUBLISHABLE_KEY in apps/frontend/.env to the publishable key from Clerk.
In apps/backend/.env, set CLERK_JWT_KEY to the PEM public key from the same Clerk application.
Set FRONTEND_URL to the address of the React app without a trailing slash.

Visitors can read both lists. Log in from the navigation or the message under either list to add an entry. Log out from the navigation when finished.

## Lab 5.2 - Organization page

### What I wanted to change

On the Organization page, all the names and roles were displayed in one long list. If I wanted to get to the form to add a role, I had to scroll past everyone first. I wanted to split the list into smaller pages and show six people at a time. I also wanted a new role to be easy to find after saving it.

### What tools I used

I used React state to keep track of the page number and the roles on that page. I added the page number to the request sent to Express. In the back-end I used skip and take in Prisma. For example, on page two, Prisma skips the first six records and gets the next six. I used count to work out how many pages there are.

### How it affects the user

The user can click Next and Previous to go through the list. The page number shows where they are, and the Next button is disabled when they reach the last page. When someone adds a role, the app goes back to the first page. The newest role shows up at the top so they can check the name and role right away.

### How it changed my understanding of the app

One thing I had to consider was how to check if a role was already taken. A role might be on page three while the user is on page one. Checking only the six roles on the screen would miss it. This helped me understand why the back-end still needs to check the full list before saving a new role.
