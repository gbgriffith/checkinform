# Ozwell check-in cards: setup

Members open the card from a link in their 2-week or 60-day email. Their answers go into the
**Ozwell Check-In Responses** Google Sheet. This repository only holds the page; no member answers are stored here.

## Step 1: Connect the Sheet (about 5 minutes)

1. Open the **Ozwell Check-In Responses** Sheet in Google Drive.
2. Go to **Extensions → Apps Script**.
3. Delete what's in the editor, then paste in everything from `apps-script/Code.gs`. Click **Save**.
4. Click **Deploy → New deployment**. Click the gear next to "Select type" and choose **Web app**.
5. Set **Execute as: Me** and **Who has access: Anyone**. Click **Deploy**.
6. Google asks you to authorize. Choose your Ozwell account, then **Advanced → Go to (project) → Allow**.
7. Copy the **Web app URL** (it starts with `https://script.google.com/macros/s/`).

## Step 2: Paste the URL into the card

Send the URL to Claude to add, or do it yourself:

1. In this repository, open `index.html` and click the pencil icon.
2. Find `PASTE_YOUR_WEB_APP_URL_HERE` near the top of the script and replace it with the URL from step 1. Keep the quotes.
3. Click **Commit changes**.

## Step 3: Turn on GitHub Pages

1. In this repository, go to **Settings → Pages**.
2. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to **main**, folder **/ (root)**. Click **Save**.
3. After a minute, the page is live at `https://checkin.ozwellfitness.com/`.

## Step 4: Test it, then use the links

- 2-week card: `https://checkin.ozwellfitness.com/?card=2week`
- 60-day card: `https://checkin.ozwellfitness.com/?card=60day`
- Trial-week card: `https://checkin.ozwellfitness.com/?card=trial` (answers go to the "Trial Check-Ins" tab, created on the first response)

Fill out each card once yourself and check that a row appears in the Sheet. Delete your test rows, then put the links behind the buttons in the emails.

## Changing a question later

Questions live in `index.html` under `CARDS`. If you add or rename a question, tell Claude so the Sheet columns and `Code.gs` stay in step.
