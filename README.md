# 🚀 Team Task Board - Learning Project

A beginner-friendly, production-ready full-stack application for learning JavaScript, Node.js, Express, Git collaboration, and professional development practices. Each of your 7 team members builds one feature independently, then merges contributions through Git workflow.

**Perfect for**: Learning full-stack development, Git collaboration, real-world coding practices, and teamwork.

---

## 📖 Table of Contents

| For | Read This | Time |
|-----|-----------|------|
| **Quick Setup** | [⚡ Quick Start](#-quick-start-2-minutes) | 2 min |
| **Understanding Project** | [🏗️ Architecture](#-architecture-overview) + [📁 Structure](#-project-structure) | 10 min |
| **Team Member** | [👥 For Each Team Member](#-for-each-team-member) + [FEATURES.md](FEATURES.md) | 20 min |
| **Team Lead** | [👨‍💼 For Team Lead](#-notes-for-team-lead) + [FAQ](#common-team-lead-questions) | 15 min |
| **Git Workflow** | [🔄 Git Workflow](#-git-workflow) | 10 min |
| **API Reference** | [🌐 REST API](#-rest-api-endpoints) | 5 min |
| **Troubleshooting** | [🐛 Troubleshooting](#-troubleshooting) | As needed |

---

## ⚡ Quick Start (2 Minutes)

```bash
# 1. Install dependencies
npm install

# 2. Create environment file
cp .env.example .env

# 3. Start the application
npm run dev

# 4. Open browser
# → http://localhost:3000
```

✅ Application is running! You should see the Task Board dashboard.

---

## 📋 What You're Building

**Team Task Board** is a task management application where:
- Users create, edit, delete, and organize tasks
- Each task has: title, description, status (todo/done), priority (low/medium/high)
- Tasks are saved to a JSON file (no database needed)
- 7 team members each build one feature independently
- Features merge together through Git workflow

---

## 🏗️ Application Architecture

The application follows a **professional 3-layer architecture** pattern:

```
┌──────────────────────────────────┐
│   Frontend (UI Layer)            │
│   • HTML structure               │
│   • CSS styling                  │
│   • 7 JavaScript features        │
│     (team members build these)   │
└──────────────────────────────────┘
            ↓↑ REST API
┌──────────────────────────────────┐
│   Backend (Server Layer)         │
│   • Express server               │
│   • API endpoints                │
│   • Request handlers             │
└──────────────────────────────────┘
            ↓↑ Read/Write
┌──────────────────────────────────┐
│   Services & Data Layer          │
│   • Business logic               │
│   • JSON file storage            │
└──────────────────────────────────┘
```

**Why This Architecture?**
- Professional separation of concerns
- Mirrors real-world applications
- Easy to test and maintain
- Scalable as the app grows
- Shows industry best practices

---

## 📁 Project Structure

```
Team-Task-Board/
├── src/                                # Backend code (DO NOT MODIFY)
│   ├── server.js                       # Express server entry point
│   ├── services/
│   │   └── taskService.js              # Business logic for tasks
│   ├── controllers/
│   │   └── taskController.js           # HTTP request handlers
│   └── routes/
│       └── taskRoutes.js               # API endpoint definitions
│
├── public/                             # Frontend code
│   ├── index.html                      # Main HTML page (ready)
│   ├── css/
│   │   └── styles.css                  # Styling (ready)
│   └── js/
│       ├── app.js                      # Core app logic (DO NOT MODIFY)
│       └── features/                   # Features (team builds these)
│           ├── search.js               # Feature 1: Search tasks
│           ├── status-filter.js        # Feature 2: Filter by status
│           ├── priority-display.js     # Feature 3: Show priority colors
│           ├── priority-selector.js    # Feature 4: Set task priority
│           ├── task-edit.js            # Feature 5: Edit task modal
│           ├── task-delete.js          # Feature 6: Delete with modal
│           └── status-toggle.js        # Feature 7: Toggle task status
│
├── data/
│   └── tasks.json                      # Persistent data storage
│
├── package.json                        # Dependencies and npm scripts
├── .env.example                        # Environment variables template
├── .gitignore                          # Files excluded from Git
├── FEATURES.md                         # Detailed feature requirements
└── README.md                           # This file
```

---

## 🛠️ Technology Stack

| Technology | Purpose | Version |
|---|---|---|
| **Node.js** | JavaScript runtime | 14+ |
| **Express** | Web framework for HTTP routing | 4.18+ |
| **UUID** | Generate unique task IDs | 9.0+ |
| **dotenv** | Load environment variables | 16.0+ |
| **nodemon** | Auto-restart server (development only) | 2.0+ |

---

## 🌐 REST API Endpoints

All endpoints are **complete and ready** for your frontend team to use:

| Method | Endpoint | Purpose |
|--------|----------|---------|
| `GET` | `/api/health` | Server health check |
| `GET` | `/api/tasks` | Get all tasks |
| `POST` | `/api/tasks` | Create new task (`title`, optional `description`, optional `priority`) |
| `GET` | `/api/tasks/:id` | Get specific task by ID |
| `PUT` | `/api/tasks/:id` | Update task (title, description, status, priority — validated) |
| `DELETE` | `/api/tasks/:id` | Delete task |
| `GET` | `/api/tasks/search/:query` | Search tasks by title/description |
| `GET` | `/api/tasks/stats` | Get task statistics (total, completed, etc.) |

**Base URL**: `http://localhost:3000`

**Response Format** (all endpoints):
```json
{
  "success": true,
  "data": { /* task object or array */ },
  "message": "Operation successful"
}
```

---

## 👥 Team Assignments (7 Features)

Each team member builds **one complete feature** independently:

| Member | Feature | File | Difficulty | Lines of Code |
|--------|---------|------|------------|---------------|
| 1 | 🔍 Search Functionality | `search.js` | ⭐ Easy | 50-100 |
| 2 | 📋 Status Filter | `status-filter.js` | ⭐ Easy | 50-100 |
| 3 | 🎨 Priority Display | `priority-display.js` | ⭐ Easy | 30-60 |
| 4 | 🎯 Priority Selector | `priority-selector.js` | ⭐⭐ Medium | 100-150 |
| 5 | ✏️ Task Edit Modal | `task-edit.js` | ⭐⭐ Medium | 150-200 |
| 6 | 🗑️ Task Delete Modal | `task-delete.js` | ⭐⭐ Medium | 150-200 |
| 7 | ✅ Status Toggle | `status-toggle.js` | ⭐ Easy | 50-100 |

**Key Points for Team Members**:
- ✅ **Backend is complete** - You only build the frontend
- ✅ **Features are independent** - Work simultaneously without conflicts
- ✅ **Starter templates provided** - Each file has TODO comments guiding you
- ✅ **Full API access** - All 8 endpoints ready for your features
- ✅ **Learn Git workflow** - Create branches, commits, and pull requests

---

## 📖 Detailed Feature Requirements

**→ See `FEATURES.md` for complete feature specifications**

Each feature has:
- Clear objective and requirements
- Acceptance criteria (testing checklist)
- API endpoints to use
- Simple implementation hints
- Common mistakes to avoid
- Testing instructions

---

## 🔐 Backend Status & Team Scope

### ✅ Backend is 100% Complete
- Express server fully configured
- All 8 API endpoints implemented and tested
- Business logic complete
- JSON data persistence working
- Error handling in place
- **Status**: Production-ready, locked for modifications

### ❌ Do NOT Modify Backend Code
Team members should **NOT change**:
- `src/server.js`
- `src/services/taskService.js`
- `src/controllers/taskController.js`
- `src/routes/taskRoutes.js`

**Why?**
1. Backend is complete and working
2. Features only need frontend work
3. Modifying backend could break other features
4. Learning focus is frontend/UI development
5. Easier merge/conflict resolution

### ✅ Team Modifies Frontend Only
You can modify:
- `public/js/features/*.js` (required - build your features here)
- `public/index.html` (optional - add elements if needed)
- `public/css/styles.css` (optional - enhance styling)

---

## 📚 For Each Team Member

### Before Starting

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Team-Task-Board
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Read documentation** (20 minutes total):
   - This README.md (architecture, tech stack)
   - FEATURES.md → Your specific feature section
   - Look at your feature file (e.g., `search.js`)

4. **Create a feature branch**
   ```bash
   git checkout -b feature/member1-search
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open in browser**: `http://localhost:3000`

### During Development

Each feature file has:
- ✅ **Clear goal** - What you need to build
- ✅ **What you need to do** - Step-by-step instructions in English
- ✅ **Acceptance criteria** - Testing checklist
- ✅ **Implementation hints** - Hints (not code examples)
- ✅ **TODO comments** - Exact locations where you code
- ✅ **Testing instructions** - How to verify it works
- ✅ **Common mistakes** - What to avoid

**Key Rule**: After making changes, call `renderTasks()` to refresh the UI.

### After Completing Your Feature

1. **Test thoroughly** using the acceptance criteria
2. **Create commits** with clear messages
   ```bash
   git add .
   git commit -m "Feature: Search functionality - implement search bar and results"
   ```
3. **Push to your branch**
   ```bash
   git push origin feature/memberX-featurename
   ```
4. **Create a Pull Request (PR)** on GitHub
   - Add description of changes
   - Reference the feature file
5. **Wait for code review** (team lead will review)
6. **Address feedback** if any
7. **Merge to main branch** once approved

---

## 🚀 npm Scripts

| Script | Command | Purpose |
|--------|---------|---------|
| **dev** | `npm run dev` | Start server with auto-reload (development) |
| **start** | `npm start` | Start server without auto-reload (production) |

**During Development**:
```bash
npm run dev    # Recommended - auto-restarts on file changes
```

**For Testing**:
```bash
npm start      # Single run, then stops
```

---

## 🔄 Git Workflow

### Complete Git Flow for Each Feature

```
1. Create branch
   git checkout -b feature/memberX-featurename

2. Make changes to your feature file
   public/js/features/your-feature.js

3. Create commits as you work
   git add .
   git commit -m "Clear message about your changes"

4. Push to GitHub
   git push origin feature/memberX-featurename

5. Create Pull Request (PR) on GitHub
   - Add description
   - Request review

6. Address feedback and make updates
   git add .
   git commit -m "Address PR feedback"
   git push origin feature/memberX-featurename

7. Merge to main branch
   (Team lead or maintainer clicks "Merge PR")

8. Pull latest changes locally
   git checkout main
   git pull origin main
```

### Git Best Practices

✅ **DO**:
- Create a new branch for your feature
- Write clear commit messages
- Push regularly (don't work offline for weeks)
- Create small, focused commits
- Ask questions if unsure

❌ **DON'T**:
- Modify backend code (`src/` folder)
- Push directly to main branch
- Modify other team members' features
- Commit node_modules or .env
- Force push without approval

---

## 📊 Task Data Structure

Each task object contains:

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Complete project setup",
  "description": "Initialize repository and configure tools",
  "status": "done",
  "priority": "high",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T14:45:00Z"
}
```

**Fields**:
- `id` - Unique identifier (UUID, generated automatically)
- `title` - Task name (required)
- `description` - Detailed description
- `status` - Either `"todo"` or `"done"`
- `priority` - One of `"low"`, `"medium"`, or `"high"`
- `createdAt` - ISO timestamp (auto-set when created)
- `updatedAt` - ISO timestamp (updated when modified)

---

## 🧪 Testing Your Features

### Manual Testing Checklist

For each feature, test these scenarios:

1. **Create a task**
   - Add a task with all fields
   - Verify it appears in the list

2. **Your specific feature**
   - Follow acceptance criteria in FEATURES.md
   - Test normal cases
   - Test edge cases (empty input, special characters, etc.)

3. **Other features still work**
   - Don't break existing functionality
   - Verify create task still works
   - Verify other features still work

4. **Page refresh**
   - Reload the browser
   - Verify tasks still appear (data persisted)

5. **Error cases**
   - What happens with invalid input?
   - How does the app respond?
   - Are errors logged to console?

---

## 🐛 Troubleshooting

### "npm: command not found"
Install Node.js from https://nodejs.org/

### "Port 3000 already in use"
Another app is using port 3000. Either:
- Close the other app, or
- Change PORT in `.env` file

### "Module not found" error
Run `npm install` to install dependencies

### "Cannot find module 'express'"
Delete `node_modules` folder and run `npm install` again

### Tasks don't save after refresh
Verify `data/tasks.json` file exists and is writable

### Feature not working
1. Check browser console for errors (F12)
2. Check server console for errors
3. Verify API endpoint is correct
4. Check if `renderTasks()` is called after changes
5. Verify backend is running

---

## 📞 Getting Help

### For Technical Issues
1. Check the console for error messages (F12 in browser)
2. Read your feature file carefully (has hints!)
3. Check FEATURES.md for your feature
4. Ask team lead or other team members

### For Git Issues
Refer to Git workflow section above, or ask team lead

### For Backend Issues
Report to team lead - backend should not be modified

---

## 🎓 Learning Outcomes

By completing this project, you'll learn:

✅ **Frontend Development**
- HTML structure
- CSS styling and responsive design
- Vanilla JavaScript (no frameworks)
- DOM manipulation
- Event handling
- API integration

✅ **Backend Concepts**
- Node.js and Express basics
- REST API design
- Request/response handling
- Data persistence
- Error handling

✅ **Professional Development**
- 3-layer architecture pattern
- Code organization and structure
- Separation of concerns
- Modular code design

✅ **Git & Collaboration**
- Creating branches
- Making commits
- Creating pull requests
- Handling merge conflicts
- Code review process
- Working with a team

✅ **Debugging & Problem Solving**
- Reading error messages
- Using browser dev tools
- Logging and debugging
- Testing your code

---

## 🎯 Project Timeline

**Phase 1 (1-2 weeks)**: Team builds 7 features
- Each member works independently on their feature
- Features merge through Git workflow
- Learning focuses on frontend, Git, and teamwork

**Phase 2 (Optional, Future)**: Backend extensions
- If team wants advanced features (auth, categories, etc.)
- Backend can be extended
- More learning opportunities

---

## 📄 Additional Documentation

- **FEATURES.md** - Detailed feature requirements and specifications

---

## ✅ Project Checklist

Before sharing with your team:

- [x] Backend code complete (Express, API endpoints, services)
- [x] Frontend UI complete (HTML, CSS, app.js)
- [x] Feature starter templates ready (7 files with TODOs)
- [x] Package dependencies configured
- [x] .env.example created
- [x] .gitignore properly configured
- [x] README.md (this file) complete and comprehensive
- [x] FEATURES.md with detailed feature specs
- [x] Application tested and working
- [x] Repository ready to push

---

## 📝 Notes for Team Lead

### Recommended First Steps

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit: Complete Team Task Board project"
   git push origin main
   ```

2. **Share with team**
   - Send GitHub repository link
   - Each member clones the repo
   - Each member reads this README.md

3. **Kick-off meeting** (30 minutes)
   - Explain the project and learning goals
   - Assign each member their feature
   - Demo how the app works
   - Walk through Git workflow expectations

4. **Monitor progress**
   - Check GitHub for PRs
   - Review code and provide feedback
   - Help with merge conflicts
   - Guide learning, don't just fix issues

### Common Team Lead Questions

**Q: Can team members modify the backend?**  
A: No - backend is locked. Features only use frontend code.

**Q: What if two members have merge conflicts?**  
A: Conflicts shouldn't happen (independent features), but if they do, guide resolution.

**Q: What if a member can't finish their feature?**  
A: That's okay - project teaches learning, not perfection. Help them understand and try again.

**Q: Can team members help each other?**  
A: Yes! Collaboration is good. But each member should code their own feature.

---

## 📄 License

This is a learning project. Use freely for educational purposes.

---

**Last Updated**: 2026-12-15  
**Status**: ✅ Ready for Team  
**Next Step**: Push to GitHub and share with team members! 🚀
