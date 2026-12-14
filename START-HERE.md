# START HERE — UniPlan in three days

## 1. Create your GitHub repository
1. Sign in to GitHub.
2. Create a **public** repository named `uniplan` (or use the name you prefer).
3. Do not add a README or `.gitignore` on GitHub because this project already contains them.
4. Extract this starter folder and open it in VS Code.

## 2. Start the Docker app and create `yarn.lock`
Make sure Docker Desktop is running, then open a terminal in the project root and run:

```sh
docker compose up -d
```

Open `http://localhost:5173`.

Wait for the `app` service to finish `yarn install`. Check it with `docker compose logs -f app`. This first install creates `yarn.lock`; keep that file in Git.

## 3. Create the first Git commit and push

```sh
git init
git add .
git commit -m "Create UniPlan project foundation"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/uniplan.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. Make sure `yarn.lock` is included in the commit; the GitHub Pages workflow uses `yarn install --immutable`.

## 4. Check the build

```sh
bin/check
```

## 5. Publish to GitHub Pages
1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under Build and deployment, choose **GitHub Actions** as the source.
4. Push changes to `main` and open the **Actions** tab.
5. When the workflow succeeds, copy the published URL into `README.md`.

## 6. Your work checklist
- [ ] Confirm the topic is accepted by the professor.
- [ ] Open and review all 11 mockup PNGs; make any needed edits in Excalidraw.
- [ ] Run the project in Docker.
- [ ] Inspect each implemented screen at 375px and 1280px.
- [ ] Run `bin/check` and record the real result.
- [ ] Deploy and open the GitHub Pages URL.
- [ ] Track real work sessions in Toggl and export the report.
- [ ] Complete the 5 AI-log sessions honestly.
- [ ] Make regular commits with clear messages.
- [ ] Practice explaining the files and code for the 10-minute presentation.

**Important:** this is a starter, not a claim that the project has already been tested or deployed. You must run it, verify it and record what actually happened.
