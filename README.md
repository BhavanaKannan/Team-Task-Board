# Team Task Board

A beginner-friendly application for learning JavaScript, Node.js, VS Code, GitHub Copilot, and Git collaboration.

Build a working foundation together, develop features in teams, and combine contributions through pull requests, code reviews, and merges.

## About the Application

The Team Task Board lets users add and view tasks.

Each task contains:
- A unique ID.
- A title.
- A status: `todo` or `done`.

The workshop starts with a basic application. Teams then add search, status filtering, task statistics, and visual improvements.

**Storage:** Tasks are stored in server memory. Refreshing the browser does not erase them, but restarting the server resets them. There is no database or user authentication.

## Technology

| Technology | Purpose |
|---|---|
| JavaScript | Application logic in the browser and server |
| Node.js | Runs JavaScript on the server |
| Express | Serves the page and handles API requests |
| HTML | Defines the page structure |
| CSS | Styles the page |
| dotenv | Loads local configuration from `.env` |
| nodemon | Restarts the server during development |
| Git and GitHub | Version control and collaboration |
| GitHub Copilot | Helps generate, explain, and debug code |

## Prerequisites

Install:
- Node.js LTS, including npm.
- Git.
- Visual Studio Code.
- A modern browser.

You also need a GitHub account and access to GitHub Copilot in VS Code.

Check your installation:

```bash
node --version
npm --version
git --version
```

Each command should display a version number.

## Getting Started

### 1. Clone the repository

Replace the example URL with this repository's URL:

```bash
git clone https://github.com/YOUR-OWNER/YOUR-REPOSITORY.git
cd YOUR-REPOSITORY
```

Open the cloned folder in VS Code.

### 2. Install packages

```bash
npm install
```

This installs the dependencies declared in `package.json`.

### 3. Configure the port

Copy `.env.example` to a new file named `.env` in the project root.

Its contents should be:

```dotenv
PORT=3000
```

Do not commit `.env`. Commit `.env.example` so teammates know which settings are needed.

### 4. Start the application

For development, with automatic server restarts:

```bash
npm run dev
```

To run without automatic restarts:

```bash
npm start
```

Open:

```text
http://localhost:3000
```

Stop the server with **Ctrl+C** in the terminal.

**Note:** nodemon restarts the server when files change. Refresh the browser yourself to see page changes.

## Project Structure

```text
task-board/
├── public/
│   ├── index.html             # Page structure
│   ├── css/
│   │   └── styles.css         # Page appearance
│   └── js/
│       ├── app.js            # Browser events and API calls
│       └── features/
│           ├── search.js
│           ├── status-filter.js
│           └── summary.js
├── server.js                  # Express server and API routes
├── tasks.js                   # Task class and in-memory storage
├── package.json               # Dependencies and commands
├── package-lock.json          # Resolved dependency versions
├── .env.example               # Example configuration
├── .gitignore                 # Files excluded from Git
└── README.md
```

After installation, `node_modules/` contains downloaded packages. Do not edit or commit this folder.

## How the Application Works

```text
User submits a task
        |
        v
Browser JavaScript sends POST /api/tasks
        |
        v
Express receives the request
        |
        v
Server validates and stores the task
        |
        v
Server sends a JSON response
        |
        v
Browser updates the displayed task list
```

The browser is the **client**. The Node.js application is the **server**.

`localhost` means your computer. Port `3000` is where this application listens for requests.

## API

### GET /api/tasks

Returns the task list as JSON.

Example task:

```json
{
  "id": "example-task-id",
  "title": "Prepare workshop slides",
  "status": "todo"
}
```

### POST /api/tasks

Creates a task.

Example request body:

```json
{
  "title": "Prepare workshop slides"
}
```

Expected behaviour:
- A valid title creates a task with status `todo`.
- A successful creation returns HTTP `201`.
- A missing, non-string, or whitespace-only title returns HTTP `400`.

The base app does not include editing task statuses. Include sample tasks with both statuses for the filter and summary activities.

## Workshop Plan

### Day 1: Build and Understand

- Explore VS Code.
- Initialise a Node.js project.
- Install packages with npm.
- Start an Express server.
- Learn variables, functions, classes, arrays, and modules.
- Connect the browser to the API.
- Use breakpoints to inspect a request.
- Create a team feature branch.

### Homework: Build a Team Feature

Spend approximately **30–60 minutes** on your assigned feature.

The shared base includes the necessary page elements and wired-up placeholder functions. Preserve their existing names, parameters, and exports.

| Team | Feature | File | Acceptance criteria |
|---|---|---|---|
| A | Search | `public/js/features/search.js` | Match titles without case sensitivity; blank search returns all tasks |
| B | Status filter | `public/js/features/status-filter.js` | Support All, To do, and Done |
| C | Summary | `public/js/features/summary.js` | Display total, completed, and remaining counts, including an empty list |
| D | Design | `public/css/styles.css` | Improve readability, button clarity, status visibility, and narrow-screen layout |

Search and status filtering must work together. Summary counts always describe **all tasks**, not only visible results.

### Team Rules

- Use one feature branch per team.
- Change only your assigned files.
- Do not change the API or task property names.
- Do not add packages or refactor unrelated code.
- Do not commit `.env` or `node_modules/`.
- Review and run Copilot-generated code before committing.
- Push your branch, but do not merge it before Day 2.

Bring:
- A screenshot of your feature.
- Two examples you checked, including an edge case.
- A short explanation of your changes.
- Any questions or difficulties.

### Day 2: Review and Combine

- Demonstrate each team's feature.
- Open pull requests into `main`.
- Review the changed code.
- Leave feedback and update a pull request.
- Approve and merge contributions.
- Pull the combined application locally.
- Demonstrate a prepared merge conflict.
- Introduce CI and, if time permits, deployment.

## Git Workflow

Before starting, make sure your working tree has no unfinished changes:

```bash
git status
git switch main
git pull origin main
```

Create your assigned branch. For example:

```bash
git switch -c feature/search
```

After implementing and checking the feature:

```bash
git status
git add public/js/features/search.js
git commit -m "Add task title search"
git push -u origin feature/search
```

Replace the branch name and file path with those assigned to your team.

On Day 2, open a pull request on GitHub with:
- A description of what changed.
- How you checked it.
- A screenshot if the appearance changed.

After your changes are committed and the pull request is merged:

```bash
git switch main
git pull origin main
```

**Remember:** A commit records changes locally. A push shares commits on GitHub. A pull request proposes merging them into another branch.

## Working with Copilot

Use small, specific requests that explain the expected behaviour and boundaries.

Example:

> Implement case-insensitive task title search in
> public/js/features/search.js. Preserve the existing function
> signature. Empty or whitespace-only searches should return all
> tasks. Do not mutate the input array, edit other files, install
> packages, or refactor unrelated code. Explain your changes.

Useful follow-up prompts:
- “Explain this function in beginner-friendly language.”
- “What happens when the task list is empty?”
- “Help me understand this error before changing the code.”
- “Suggest examples I should check manually.”

Never paste passwords, tokens, confidential data, or other secrets into prompts.

## Debugging

1. Stop any running server.
2. Open the VS Code Command Palette.
3. Select **Debug: Create JavaScript Debug Terminal**.
4. Run `npm start` in that terminal.
5. Set a breakpoint inside the task-creation function.
6. Submit a task in the browser.
7. Inspect variables, step through the code, and continue execution.

Use browser Developer Tools → **Network** to inspect API requests and responses.

## Troubleshooting

| Problem | What to check |
|---|---|
| `node` or `npm` is not recognised | Install Node.js LTS and restart VS Code |
| A package cannot be found | Run `npm install` in the folder containing `package.json` |
| Port is already in use | Stop your other server, or change `PORT` in `.env` and restart |
| Browser cannot connect | Confirm the server is running and use the port shown in the terminal |
| Messages disappear | Restarting the server resets in-memory data |
| Changes are not visible | Save the files, check terminal errors, and refresh the browser |
| GitHub rejects a push | Check repository access and which account Git is authenticating with |