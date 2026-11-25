# SAÉ 5.REAL.01-Front - Advanced Development

Player application of Re'Quest, a treasure hunt application for the computer science department of the IUT of Reims. This React application, designed phone first, lets players take part in the hunts. It talks to the API of the [back-end repository](https://example.invalid), which holds every game rule (score, timer, penalties, crews). Designers and administrators work in the back-end, not here.

## Features

### Pages

| Page             | Access        | Role                                                       |
| ---------------- | ------------- | ---------------------------------------------------------- |
| Home             | Everyone      | Presents Re'Quest and leads to the hunts                   |
| How it works     | Everyone      | Explains the steps of the game                             |
| Hunts            | Everyone      | Lists the hunts, with a filter by difficulty               |
| Hunt leaderboard | Everyone      | Ranks the players who finished a hunt                      |
| Login, sign up   | Visitors only | Creates an account or logs in                              |
| Hunt start       | Logged in     | Presents a hunt and starts it                              |
| Crew room        | Logged in     | Creates, joins and manages a crew, then starts a crew hunt |
| Riddle           | Logged in     | Shows the current riddle and takes the answer              |
| End of hunt      | Logged in     | Shows the result of the player, riddle by riddle           |
| Profile          | Logged in     | Edits the player's information and lists their hunts       |

A visitor who opens a page reserved for logged in players is sent to the login page, then brought back to the page they wanted.

### Accounts

- Sign up, login and logout. The API returns a JWT token, kept in the browser so the player stays logged in, and sent with every protected request.
- The profile lets the player change their name, email and password, and lists the hunts they played with their status.
- The password rules (12 characters, one capital letter, one special character) are shown and checked while the player types.

### Choosing a hunt

- Each hunt shows its picture, difficulty and estimated duration.
- A hunt that is not open yet is listed greyed out, with its opening date. A hunt that closes too soon to be finished is hidden.
- A private hunt asks for its access code before starting.

### Playing

```
hunt start ──> riddle (timer running) ──> right answer ──> "next riddle" screen
                   ^                                            │
                   └────── player launches the next riddle ─────┘
                                                                │
                                last riddle solved ──> end of hunt page
```

- The riddle page shows the riddle, the player's progress in the hunt and a running timer.
- The answer form depends on the type of riddle:

| Type            | How the player answers                    |
| --------------- | ----------------------------------------- |
| Text            | Types the answer                          |
| Multiple choice | Picks one choice                          |
| QR code         | Scans the QR code with the phone's camera |
| GPS             | Sends their current position              |

- A wrong text or multiple choice answer adds a time penalty. A wrong QR code or GPS answer costs nothing: the player simply tries again.
- Between two riddles, the hunt is **paused automatically** when the player leaves the screen or switches app, and resumed when they come back. The timer never runs while nobody is playing.
- Score = time spent on the riddles + penalties. The lower the score, the better the rank.

### Crews

Each hunt shows whether it is played solo or in crews. A crew hunt is not started from the hunt start page but from the **crew room**, where the player:

- creates a crew, or joins one from the list with the code a friend gave them;
- sees the members, and the crew code with a copy button to share it;
- leaves the crew (if the founder leaves, another member becomes founder; if they were alone, the crew is deleted);
- as founder, renames the crew, changes its code, removes a member or hands the founder role to another member;
- starts the hunt for themselves. From then on the crew is **locked**: nobody can join, leave or change it, and the room says so.

The API already provides a crew leaderboard, but no page shows it yet.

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

The front is then built and served on port 8080 of the machine, for example http://localhost:8080. Its Apache forwards `/api` and `/uploads` to the back container, so the same image works on any machine or server without setting an address. The code is copied into the image, so a change is only visible after a new `docker compose --profile full up --build` in the back.

On an IUT computer (not a VM), this full launch usually fails because some of its ports are already taken by other processes (see the back README). On these computers, run the front with `npm run dev` instead.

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

