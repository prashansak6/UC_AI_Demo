# Phase 1: Setup Project Structure on Mac - Complete Guide

## What You're Doing
Creating a folder structure that looks like this:
```
urban-recovery-ai/
├── backend/
└── frontend/
```

## Step-by-Step Instructions

### STEP 1: Open Terminal

**Action:**
1. Press `Command + Space` (opens Spotlight Search)
2. Type: `terminal`
3. Press `Enter`

You should now see a terminal window open.

**What it looks like:**
```
Last login: Sun Oct 26 10:48:47 on ttys000
yourname@yourcomputer ~ %
```

The `%` at the end means Terminal is ready for commands.

---

### STEP 2: Navigate to Desktop (Recommended)

**Why Desktop?** Easy to find, easy to access later.

**Action - Type this command:**
```bash
cd Desktop
```

Then press `Enter`

**What happens:**
- Terminal moves you to Desktop folder
- Your prompt changes to show: `yourname@yourcomputer Desktop %`

---

### STEP 3: Create Main Project Folder

**Action - Type this command:**
```bash
mkdir urban-recovery-ai
```

Then press `Enter`

**What this does:**
- `mkdir` = "make directory" (create folder)
- Creates a folder named `urban-recovery-ai`

**Verify it worked:**
- Open Finder
- Go to Desktop
- You should see new folder: `urban-recovery-ai`

---

### STEP 4: Enter the Project Folder

**Action - Type this command:**
```bash
cd urban-recovery-ai
```

Then press `Enter`

**What happens:**
- You're now INSIDE the `urban-recovery-ai` folder
- Your prompt shows: `yourname@yourcomputer urban-recovery-ai %`

**Current location:**
```
~/Desktop/urban-recovery-ai/
```

---

### STEP 5: Create Backend Subfolder

**Action - Type this command:**
```bash
mkdir backend
```

Then press `Enter`

**What this does:**
- Creates `backend` folder inside `urban-recovery-ai`

**Verify:**
```
~/Desktop/urban-recovery-ai/
└── backend/
```

---

### STEP 6: Create Frontend Subfolder

**Action - Type this command:**
```bash
mkdir frontend
```

Then press `Enter`

**What this does:**
- Creates `frontend` folder inside `urban-recovery-ai`

**Verify:**
```
~/Desktop/urban-recovery-ai/
├── backend/
└── frontend/
```

---

### STEP 7: Verify Structure

**Action - Type this command:**
```bash
ls -la
```

Then press `Enter`

**What you'll see:**
```
total 0
drwxr-xr-x   4 yourname  staff   128 Oct 26 22:50 .
drwx------+ 24 yourname  staff   768 Oct 26 22:48 ..
drwxr-xr-x   2 yourname  staff    64 Oct 26 22:50 backend
drwxr-xr-x   2 yourname  staff    64 Oct 26 22:50 frontend
```

This confirms:
- ✅ `backend` folder exists
- ✅ `frontend` folder exists

---

### STEP 8: Verify in Finder (Visual Check)

**Action:**
1. Open Finder
2. Navigate to Desktop
3. Open the `urban-recovery-ai` folder
4. You should see two empty folders:
   - `backend`
   - `frontend`

---

## Summary of Commands You Just Ran

```bash
cd Desktop                    # Go to Desktop
mkdir urban-recovery-ai      # Create main folder
cd urban-recovery-ai         # Enter main folder
mkdir backend                # Create backend subfolder
mkdir frontend               # Create frontend subfolder
ls -la                       # List what you created
```

---

## Final Structure

```
~/Desktop/urban-recovery-ai/
├── backend/
│   └── (empty - we'll add files next phase)
└── frontend/
    └── (empty - we'll add files next phase)
```

---

## What's Next?

When you're ready for **Phase 2 (Setup Python Backend)**, you'll:
1. Open Terminal again
2. Navigate: `cd ~/Desktop/urban-recovery-ai/backend`
3. Set up Python virtual environment
4. Create Python files

---

## Troubleshooting

### Problem: "command not found: mkdir"
**Solution:** This won't happen on Mac. `mkdir` is built-in.

### Problem: Can't see the folders in Finder
**Solution:**
- In Finder, press `Command + Shift + .` (shows hidden files)
- Or navigate manually: Finder → Desktop → urban-recovery-ai

### Problem: Terminal closed and you can't remember where you are
**Solution:**
Open Terminal again and type:
```bash
cd ~/Desktop/urban-recovery-ai
```

This takes you directly to your project folder from anywhere.

---

## Commands to Remember

| What You Want | Command |
|---|---|
| Go to Desktop | `cd Desktop` |
| Go to project | `cd ~/Desktop/urban-recovery-ai` |
| Go to backend | `cd ~/Desktop/urban-recovery-ai/backend` |
| Go to frontend | `cd ~/Desktop/urban-recovery-ai/frontend` |
| See what's in folder | `ls -la` |
| Create new folder | `mkdir foldername` |
| Current location | `pwd` |

---

## Congrats! 🎉

You've completed **Phase 1**. Your project structure is ready.

**Next step:** Message me when you're ready for Phase 2 (Python Backend Setup)