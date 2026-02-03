# Class Intro — Super Simple Run Guide

This app runs in a web browser. You can launch it in one easy step!:

1. **Docker** — works the same on any computer.




### Docker 

### Step 1: Install Docker
- Go to Docker’s website and install **Docker Desktop**.
- After installing, open Docker Desktop once and wait for it to say it’s running.

### Step 2: Open a terminal
- **Windows:** Start Menu → type **PowerShell** → open it
- **Mac:** Applications → Utilities → **Terminal**

### Step 3: Go to the project folder
Type this (replace the path if your folder is in a different place):
```bash
cd "C:\Users\chris\OneDrive\Documents\Coding Projects\classIntro"
```

### Step 4: Build the app
```bash
docker build -t class-intro .
```

### Step 5: Run the app
```bash
docker run --rm -p 3000:3000 class-intro
```

### Step 6: Open it in your browser
Go to:
```
http://localhost:3000
```


## If it doesn’t open

Try these quick fixes:

- Make sure you typed **`http://localhost:3000`** (not `localhost/3000`). Just made that mistake, lol
- Close other apps using port 3000.
- If the terminal shows errors, copy them and ask for help.

---

## How to stop it

- In the terminal window, press **Ctrl + C**.

