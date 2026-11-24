# SAÉ 5.REAL.01-Front - Advanced Development

## Installation

```bash
git clone https://example.invalid
cd sae5-01-front
npm install
```

## Running

```bash
npm run dev
```

The application is available at http://localhost:5173.

The front-end needs the API from the [back-end repository](https://example.invalid) running at the address set in `VITE_API_URL` (`.env`, by default https://127.0.0.1:8000). Follow its README to start it, then open https://127.0.0.1:8000 once in the browser to accept the local certificate.

## Run with Docker

The whole project, back and front, can run with Docker only. The compose file is in the back repository: clone both repositories in the same folder, then follow the "Run with Docker" section of the back README.

The front is then built and served on port 8080 of the machine, for example http://localhost:8080. Its Apache forwards `/api` and `/uploads` to the back container, so the same image works on any machine or server without setting an address. The code is copied into the image, so a change is only visible after a new `docker compose up --build`.

## Commands

### You can use these different commands to maintain consistent code quality across the project.

```bash
npm run lint
```

Checks the code with ESLint (including Prettier formatting).

```bash
npm run format:check
```

Checks CSS files with Stylelint.

## Code Fixing

```bash
npm run lint:fix
```

Automatically fixes what ESLint can fix.

```bash
npm run format
```

Formats all files with Prettier.

## Code quality

Checks run automatically on every commit, as GrumPHP does on the back-end. They are installed by `npm install`, with no extra step.

Before each commit, on the staged files only:

| Files                                  | Check                    |
| -------------------------------------- | ------------------------ |
| `.ts`, `.tsx`                          | ESLint, then Prettier    |
| `.css`                                 | Stylelint, then Prettier |
| `.js`, `.mjs`, `.json`, `.md`, `.html` | Prettier                 |

What can be fixed automatically is fixed and added to the commit. Any other error cancels the commit: fix it, then commit again.

The commit message must follow Conventional Commits, with a subject of 150 characters at most:

```bash
git commit -m "feat(login): add the login page"
```

A message such as `update` is rejected.

To check the whole project by hand:

```bash
npm run lint
npm run format:check
```

