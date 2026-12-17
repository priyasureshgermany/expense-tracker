# பணப்பை (Panappai) — offline euro expense tracker

Single-file web app. No build step, no server, no required dependencies.
Open `index.html` in any browser, or host the file anywhere static.

*பணப்பை* is Tamil for "money bag / purse" — the app's name.

## What it does

- **Budget periods run the 15th to the 14th**, not calendar months — so a
  period reads as e.g. *15 Aug – 14 Sept*. Every total, filter, chart and the
  ◀ ▶ navigation follows that cycle.
- **Three views**, switched by the tab bar fixed along the bottom of the screen:
  **Dashboard** (charts), **வரவு செலவு** (the date-by-date ledger) and
  **Shopping cart** (grocery checklists).
- **Accounts.** Entries can name the account the money moved through, so you
  know where a payment came from or where income landed. Bank Transfer income
  records both ends. See *Your profile and accounts* below.
- **Dashboard chart.** *This period* compares income, planned expense and
  actual expense; each bar is tappable for a plain-English explanation of the
  number. (Groceries and Misc buffer charts used to sit alongside it — budget
  envelopes cover both per category and with real drawdown, so they were
  duplicate views and have gone.)
- **Foldable panels.** Everything on the dashboard below the tiles — *Money in,
  money out*, *Budget*, *Period health* and *Where the money goes* — collapses to
  its title when you tap it, and stays that way next time. Each carries its own
  mark — money going both ways, the envelope budgets are kept in, a pulse, the
  pie from Reports — with the fold arrow to the left of it. The four are one
  panel repeated: the same card, the same title, the same gap beneath it, and
  the same height once folded.
- **An occurrence remembers its slot.** `slot` is the date the schedule asked
  for; `date` is where the entry actually sits. They start equal and part only
  when one is moved by hand. `materialise()` keys on the slot, so paying a bill
  early and dating it accordingly no longer leaves the original day looking
  unfilled — which used to put the same bill in a period twice and move **Net
  this period** with it. Occurrences from before this carry no slot; their date
  stands in, which is what it meant for every one that had not been moved.
- **A rule's schedule is `freq` and `anchor`, nothing else.** Saving a rule
  used to rebuild every future occurrence whichever field had been touched,
  which silently put a date moved by hand — a bill paid two days early — back
  on the schedule. Leave those two alone and the dates are left alone too;
  the occurrences are updated where they stand. Change one and the dates are
  rebuilt, which is what changing a schedule means, but it asks first and
  offers to keep them.
- **Automatic or manual**, on every recurring entry. An **automatic** one is
  taken by the bank without you — a standing order or direct debit; a
  **manual** one you pay yourself each time. Entries born of a rule carry a
  green **A** or an amber **M** in the ledger, in the report table and on the
  rule itself, so the ones still wanting doing stand out. Rules that predate the setting read as
  manual: labelling a payment you must make yourself as taken care of is how
  one gets missed, so the default errs that way.
- **Period health**, five periods with this one in the middle and two either
  side, scrolling if they do not all fit. A period with nothing in it reads as
  "No data" rather than being left out, which is what keeps this one centred.
  Coloured on (income − expenses) ÷ income:
  - 🔴 **Red** — expenses exceed income
  - 🟠 **Orange** — a thin buffer, under 5% surplus
  - 🟡 **Yellow** — a comfortable 5–15% surplus
  - 🟢 **Green** — a healthy 15%+ surplus
- **A colourful, tactile feel** throughout — rich category colours, gradient
  buttons, a count-up animation on the headline figures, a small confetti burst
  when you mark something paid, and a soft fade between views.
- **Custom categories.** The built-in list is a starting point — the dashed
  **+ New category** chip at the end of the category list in a new entry adds
  your own, for income or expenses. They work everywhere the built-ins do:
  entries, recurring rules, budgets and charts. A new one is given the colour
  that sits furthest from every colour already in use, duplicate
  names are refused, and a category already used by an entry can't be deleted
  until those entries are retagged.
- **Budget envelopes** ("What's left to spend") for money spent bit by bit. A
  planned entry is one dated amount that's either pending or settled — right
  for rent, wrong for a €200 grocery allowance spent across a dozen trips. Set
  a per-period amount for a category and every expense in it draws the
  envelope down:
  - Each envelope shows spent, left, a percentage and a bar, going yellow near
    the limit, orange when well ahead of an even spend, red once over.
  - The card foots with how much is used against how far through the period
    you are — 60% spent 30% of the way in is the thing worth noticing.
  - Tap an envelope to see every spend against it with dates, and to add
    another in two taps — amount, optional note, done.
  - A shop saved in the **Shopping cart** lands in *Groceries — German* or
    *Groceries — Indian* automatically, by store.
  - **EMI** is deliberately not budgetable: a fixed amount on a known date is
    a recurring entry, not an envelope drawn down unpredictably.
  - One envelope can be the **catch-all** (*Everything else counts against*).
    Any expense that isn't a recurring bill and has no budget of its own is
    drawn from it, while keeping its real category on the entry — so a Buffer
    absorbs Education, a card payment or a one-off shop without you having to
    retag anything.
- **Budgets count as expected spending.** Whatever is still unspent in a budget
  is added to Expenses and subtracted from Net this period, since it's money
  already committed — no need to pre-enter dated entries for spending that
  happens unpredictably. The catch-all is the exception: as the cushion, only
  what's actually been spent from it counts.
- **Planned vs. filled** — every entry is either *planned* (still to come) or
  *filled* (settled). Swipe a row left to mark it paid (or a paid one back to
  planned); swipe right for Delete. A paid row carries a ✓ Paid badge
  (Received, Transferred) where the tick used to be. Both swipes, and a delete from
  inside the entry, can be taken back with **Undo** in the message that
  follows, for about six seconds.
- **Expected at the end of the period.** Under *In the account now*: what the
  accounts should hold on the 14th — the balance now, plus income still planned
  this period, less bills still to pay, less what is left in the budgets (not
  the catch-all, which is the cushion). Tap it for the breakdown; the line is
  exactly the sum of its parts.
- **The balance beside the ledger** (வரவு செலவு › All) — a row of cards pinned
  under the period, one per bank account and each a single line of name and
  amount, shows what each account held as of the entry at the top of the
  screen, which is marked. At the top of the list that is today's balance;
  scrolling down takes the entries above off again, so an expense paid from
  Deutsche Bank changes Deutsche Bank's figure and nothing else. A planned entry moves nothing, and
  the bar says *Balance before* rather than *Balance after* beside one.
  Transfers and other periods are not listed but still count.
- **Search** (வரவு செலவு) — the box under the tabs searches every period: note,
  category (English or German), account, date, or amount typed as 12,99 · 12.99
  · 1.180,00. Every word must match. Amounts are not searched while the eye
  hides them. × or Escape goes back to the period.
- **Copy as a new entry** (inside an entry) — the same kind, category,
  accounts, amount and note, dated today, open for changes; nothing is added
  until Save.
- **Year summary** (Reports › Year) — one calendar year, 1 January to 31 December, for
  the Steuererklärung: settled income and expenses (no planned entries, no
  transfers) by category, the lines adding up to the totals. Categories that
  often matter carry a hint naming the form (Werbungskosten, Anlage KAP, §35a
  …) — a starting point, not tax advice. *Download as CSV* gives that year's
  entries for a Steuerberater.
- **Savings goals** (Settings › Accounts, and on the dashboard once there is one) — a name, a
  target and, if you like, a date. Put money in or take it out; with a date the
  goal says what to put aside each month (what is missing over the months left,
  this one included). Goals are your own record of money set aside and do not
  move *In the account now*. Stored in the book as `goals`, so they travel with
  backups and sync; *Start over* keeps them.
- **Bills & subscriptions** (Settings) — every repeating expense with its rhythm,
  next date and A/M, and what it comes to per month and per year; a quarterly
  bill counts as a third of itself a month. Totals on top, paused ones listed
  but not counted.
- **Recurring entries** at weekly / monthly / every-2-months / quarterly /
  every-6-months / yearly intervals. Future occurrences appear automatically as
  planned entries, 12 months ahead.
- **Bank CSV import** (Settings → Import a bank statement) for Commerzbank and Deutsche Bank exports, plus most other
  German bank formats. Handles `;` and `,` delimiters, German (`1.234,56`) and
  English (`1,234.56`) number formats, `Betrag` single-column and `Soll`/`Haben`
  two-column layouts, UTF-8 and Windows-1252 encodings. Duplicate rows are
  detected on re-import.
- **Auto-categorisation** by merchant name (REWE, Telekom, Deutsche Bahn, …).
- **Dark and light themes**, following the system or forced in Settings.
- **Installable as an app** (PWA) — add it to your home screen or desktop, and
  it keeps working offline. On Chrome/Edge/Android an in-app banner offers an
  install button; on iOS Safari it shows the "Add to Home Screen" steps
  instead, since iOS has no programmatic install prompt.
- **Amounts hidden by default.** Every figure shows as `••••` until you tap the
  eye button in the top bar, so the app can be opened in public without the
  numbers on show. The choice is remembered.
- **Money already in the account.** The dashboard always shows a running
  balance from settled income minus settled expenses. Optionally set what the
  account holds today in **Settings** and it counts forward from there instead.
  Planned entries are excluded either way — they haven't touched the bank yet.
- **App lock** — a 4-digit PIN (the default) or a **username and password**,
  chosen under **Settings → App lock → Log in with**. It asks again after 5
  minutes idle and whenever the app is reopened, not only on a cold start.
  Pair it with a **security question**: the PIN is stored only as a salted hash,
  the password as a slow salted hash (PBKDF2), and neither can be shown back,
  so answering the question leads to setting a new one. The lock screen is a branded full-bleed gradient with the
  app name and a fan of euro notes. This locks the *screen* only; it does not
  encrypt the data itself, so it's a deterrent for a shared device, not real
  cryptographic security.
- **From the barcode scanner** — the scanner app on the same site
  (`/barcode-scanner/`) can put a scanned product on the shopping list (German
  or Indian stores) or log it as a euro expense. It leaves them in a
  `panappai.inbox` key in localStorage; this app takes them when it opens or
  comes back to the front, once unlocked, and offers Undo. Works between two
  browser tabs; iPhone Home Screen icons each keep their own storage.
- **Shop suggestions** — typing a description offers the usual shops (Lidl,
  REWE, Penny, dm, Teddy, Woolworth, C&A, H&M, Primark, Jaffna, Spiceland);
  picking one replaces the word being typed and, on a new entry, sets the
  shop's category.
- **Quick add** — the button beside a new entry's description, then one typed or spoken line
  ("12,50 REWE groceries yesterday", "gestern 8,90 Lidl", "salary 3200
  received") fills in the amount, description, category and day; nothing is
  saved until Save. The microphone uses the browser's speech recognition where
  there is one; otherwise the keyboard's own dictation works in the field.
- **Command line** (dashboard, docked at the foot beside the +) — one box to ask or to add.
  A line that starts with a kind (*exp*, *expense*, *income*, *salary*,
  *transfer* …) or gives an amount in euros is **saved straight away**: paid,
  dated today, from the first account in Settings › Accounts, unless the line
  says otherwise ("yesterday", "from cash", "to Giro"). `exp 25 euro on lidl`
  is 25,00 € of *Groceries — German* with the note *Lidl*; `transfer 200 from
  Giro to Cash` moves money between the two. A shop names its category the way
  it does in the entry sheet. A question word or a question mark always asks,
  so "expenses 2026" is never saved as 2.026 €. A line naming a kind but
  missing what it needs (no amount, a transfer with only one account) opens
  the sheet filled in instead. Every save offers **Undo**. The microphone
  listens once and sends what it heard; ? shows examples and opens the full
  list of questions. It replaced the floating Ask bubble.
- **Add-expense shortcut** — `index.html?add=expense` (or `income`, `voice`)
  opens straight on a new entry once unlocked. Settings › Config copies the
  link for the iPhone Shortcuts app; Android offers both from the icon.
- **No-spend days** — a dashboard card counting the period's days with no
  paid expense (bills from repeating entries and transfers don't count),
  against a goal kept on the device, with the current streak and a dot a day.
- **Optional GitHub sync** — see below.

## Shopping lists

The **Shopping cart** tab keeps two checklists — **German stores** and **Indian
stores** — designed for tapping rather than typing:

- **Add items** opens a picker of staples per store, grouped by aisle
  (Molkerei & Eier, Obst & Gemüse, … / Dal & pulses, Spices, …). Tap a chip to
  add it, tap again to remove. A small "Not on the list?" field covers
  anything the catalogue misses.
- **A quantity box** sits beside each item, taking free text so "2", "1kg" and
  "500g" all work. It carries through to the saved purchase.
- **Ticking an item asks for nothing** — no per-item price to fill in while
  you're standing in the shop.
- **One Total bill box** at the end, filled in once when you're done (or
  filled automatically by a receipt scan).
- **Paid from** sits under the purchase date: the account the shop came out of,
  saved on the purchase and on the ledger entry it posts, so a shop lands on the
  right bank in the balances and in a report rather than as an expense from
  nowhere. It defaults to your first account, remembers what you last chose, and
  the row hides itself until you have an account to pick.
- **Save purchase** sits at the end of the page: it files the ticked items
  into *Recent purchases* with a purchase date, leaves anything unbought on
  the list, and can post the total bill to the ledger as a groceries expense.
- **Bookmark a shop to reuse it.** Open a saved purchase and tick **Save this
  shop as a list I can reuse**; only then does a **Save as** field appear, filled
  with a name taken from the store and the date for you to type over. The tick is
  what keeps it and the name is only what it is called, so leaving the name empty
  falls back to the default rather than quietly unsaving it. Saved lists
  then sit at the top of **Add items** for the same store — one tap puts
  everything back on the list, quantities and all, skipping whatever is already
  there. Only the matching store's lists are offered, and they step aside while
  you are searching, a search being a question about one item rather than a list.
- **Recent purchases are tappable** — opening one shows everything bought on
  that trip, with per-item prices where a scan supplied them. The **total and
  the account are editable there**, so a shop saved without either can be
  corrected afterwards: setting a total posts the groceries expense, changing
  either updates that same entry, and clearing the total removes it again
  rather than leaving a €0 row.

### Scanning a receipt

**Scan receipt** (just above Save) takes the **text** of a receipt, pasted in.
It pulls out each priced line, matches it against the list — folding German
umlaut spellings, so `AEPFEL 1KG` finds *Äpfel* — ticks the item and records
its price, and appends anything it can't match to the end of the list. The
**Total bill** box is filled in from the scanned lines. Totals, change and tax
lines are ignored. You see the matched/new breakdown and confirm before
anything is applied.

A **photo** of a receipt works too — tap **Take or choose a photo** above the
text box. Text recognition runs on the device itself via
[Tesseract.js](https://github.com/naptha/tesseract.js), the one external
library the app uses; nothing is uploaded anywhere. It's fetched from a CDN the
first time a photo is scanned, and caches itself for offline use after that.
**Capture or select photo** offers the camera or your gallery — a receipt already
photographed works as well as one taken now. Either way you get a **crop box**: drag it over the item lines and
drag the corners to resize, so only that part is read. A receipt's header and
footer carry digits too, and leaving them out means less to recognise — a
cropped read is roughly a third quicker, and nothing from the shop's address or
the totals can be mistaken for an item.

The recognized text fills the box above for you to check — OCR occasionally
misreads a digit or a squashed word — before pressing **Read receipt** as usual.

## Where the data lives

`localStorage` by default, in the browser on the device you use — nothing is
uploaded unless you turn on GitHub sync.

**`localStorage` is per-browser, not per-device.** Safari and Chrome on the
same phone have completely separate storage, so entries added in one are
invisible in the other, and an app lock set in one doesn't apply to the other.
There is no way for a web page to share storage across browsers. To carry data
over, either use **Settings → Backup → Copy backup to clipboard** and paste it
into the other browser's restore box, or set up GitHub sync in both and use
**Pull onto this device**.

### GitHub sync (optional)

**Settings → GitHub sync** can push a JSON backup file to a repo of your own
when you press Push, called directly from your browser via the GitHub REST
API — no server involved. Because it's a static page, the token has to live
in the browser to make those calls, which means:

- Anyone with access to that browser/device's storage could read the token.
- **Always use a fine-grained personal access token** (GitHub → Settings →
  Developer settings → Personal access tokens → Fine-grained tokens) scoped
  to just this one repository, with **Contents: Read and write** permission
  only — never a classic token with broad `repo` access.
- Treat it like any other secret: don't enable this on a public/shared
  computer, and revoke the token from GitHub if you ever stop using it.

**A push never destroys anything.** Each one is a commit, so the repo holds
every version there has ever been and none can be overwritten — a push adds.
That was always true and entirely invisible, which is why pushing felt like
risking the only copy. **Restore an earlier backup** lists them under the day
they were pushed, twenty at a time with **Show older** for the rest, and reading
one tells you what it holds before you decide:

> It holds 268 entries · 19 repeating · 5 accounts. This device has 12 entries ·
> 3 repeating · 5 accounts, and all of it is replaced.

Restoring takes the repo's copy and sends nothing back, exactly as a pull does.

**A push that would remove a lot says so first.** The existing guard catches a
device that has never pulled; this one catches the same accident on a device
that has, whose data has since been emptied or damaged. The outgoing copy is
compared with what the repo holds and anything that looks like a loss rather
than an edit is put in front of you with the numbers:

> entries: 268 → 2  (266 fewer)
> recurring entries: 19 → 1  (18 fewer)

The test is proportional rather than a flat count — losing five entries out of
three hundred is editing, losing four accounts out of five is a disaster, and a
fixed threshold reads one of those wrong whichever number you pick.

Fill in the token, the repo as `owner/repo`, and a file path (defaults to
`data/panappai-backup.json`), then **Save & enable backup**. Sync is
debounced a few seconds after each change so a burst of edits doesn't fire an
API call per row.

**Push now** uploads immediately. **Pull onto this device** downloads the
backup and *replaces* whatever this browser currently holds — that's how a
second browser or phone catches up, so it asks for a second tap to confirm.

## Bank export instructions

- **Commerzbank:** Banking → Umsätze → Umsatzanzeige → *Exportieren als CSV*
- **Deutsche Bank:** Konto → Umsätze → *Export* → CSV

Direct bank login is deliberately not supported: neither bank offers a public
API for personal accounts, and a static page cannot hold credentials safely.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app — open this |
| `kassenbuch.html` | An older, simpler body-fragment form of the app (used for hosted publishing elsewhere). It still works on calendar months and has **none** of the period/charts/Shop/lock/GitHub-sync features, which need a `<head>` (PWA tags, app-lock pre-paint script) that a body fragment doesn't have |
| `manifest.webmanifest` | PWA manifest — name, icons, standalone display |
| `sw.js` | Service worker — caches the app shell for offline / installed use |
| `icons/` | App icons (192, 512, maskable, apple-touch) |
| `tests/` | Smoke, unit and integration tests, run with `node tests/run.mjs` (see Testing) |
| `tools/make-icons.py` | Draws the icon set — a leather wallet with Sansad Bhavan and a euro tooled into it — and writes every size into `icons/`. Run `python tools/make-icons.py` from the repo root after changing it; needs Pillow |

## Installing it as an app

`index.html` registers a service worker and links a web app manifest, so any
browser that supports PWAs (Chrome, Edge, Android; Safari via "Add to Home
Screen") can install it as a standalone app with its own icon, no browser
chrome, and offline access after the first load. It must be served over
`http(s)://` — service workers don't run from a `file://` URL, so host it on
any static server (GitHub Pages, Netlify, `python -m http.server`, etc.) to get
the install prompt.

## Your profile and accounts

**Settings → Your profile** holds a first name, last name and email. The first
name is the only one that shows: the title bar greets you with
*வணக்கம் ‹first name›* once it's set.

**Settings → Accounts** is the list of places money actually sits — a bank, a
card, cash in a wallet. Every entry can name the account it moved through, so
the ledger answers *where did this come from* rather than only *what was it
for*. An expense asks **Paid from**; income asks **Paid into**. An account still
attached to entries can't be removed until those entries are retagged.

**Bank Transfer** income is the one case with two ends — it's your own money
moving between your own accounts — so it asks **From account** as well as
**To account**. Picking any other income category hides the from-field again.

**The balance month by month.** Under "In the account now" a line runs through
what the accounts held at the end of each of the last twelve months, and today
for this one. Tap a month to read it. It is counted exactly as the figure above
it is, each account from its own snapshot, so its last point is that figure.
A month before a snapshot is worked back from it, and only holds if the entries
before the snapshot are complete, so that stretch is drawn dashed and says so.

## Naming the parts

Every region has a stable name, so a change can be asked for precisely —
"the balance card shows the wrong figure" beats "the blue box at the top".

**Always on**

| Name | What it is |
|---|---|
| Top bar | Brand + greeting (tap to return to this period's dashboard), 👁 show/hide amounts, 🔔 reminders. On the dashboard the app's own mark sits centred between them — positioned on the bar rather than in its flow, so it is centred on the bar itself and cannot squeeze the greeting. |
| Period bar | `‹ 15 Aug – 14 Sept 2026 ›`, plus a **Today** pill once you've navigated away. Frozen below the top bar as you scroll, so which period you are reading stays answered. Its offset is measured from the top bar rather than hard-coded, since the greeting line changes that height. |
| Tab bar | Fixed along the bottom: Dashboard · வரவு செலவு · Shopping cart · More |
| More | A short sheet of three: Reports, What's new, Settings. A red dot on the tab means a newer build is waiting. |
| What's new | The release notes, each line marked with what kind of change it was — a repair, something new, or something existing made better. The version itself, and the update button, stay in **Settings › About**. |
| Reports | Three readings of a stretch of time: a ring of expenses by category, five bars of income against expenses, and every line of it in a table you can filter, sort and export. The range is **1W / 1M / 12M / the year / Flex**, and every one of them **stops at today** and counts only **settled** entries — a report is of what has happened, not of what is planned for the months ahead. Flex is the exception, honouring the two dates you type. The bars count in whatever unit the range implies, take their colour and their lit-when-chosen highlight from the ring, carry values up the side, and tap to read out the income and expense behind a column. Category and account are rows of chips you slide and tap, several at once, and a cross beside the search box clears the lot. Wherever the stretch runs longer than a month, each category shows what it costs a month **over the months it actually ran in** — 500 spent in one August is 500 a month, not 500 ÷ 12 — and a category that ran in one month shows no average at all. |
| Reminders | 🔔 in the top bar: what falls due in the next three days, each with the same tick the ledger has — and the same question about which day it was paid. Ticking one off here drops it from the list without opening it. A bill already settled for its period is not asked for again: judged by the month for a rule that falls at most once in one, and by the date it fell on for weekly and every-28-days, which can legitimately come twice. |
| Add button | The round **+** above the tab bar; tapping it offers Income then Expense |

**Dashboard**, top to bottom

| Name | What it is |
|---|---|
| Balance card | "In the account now" |

Each account carries a mark — a bank or card glyph in a colour held by its
name, kept clear of the other accounts' colours by the same OKLab measure the
categories use. **Settings › Accounts › tap the tile** puts your bank's own logo
there instead: the file is squared to 64px and kept with your data, so it
travels with your backup. Tapping a tile that already carries one asks whether
to change it or take it off. Logos are not fetched or shipped with the app — a
bank's mark is its trademark, and your own copy on your own ledger is yours to
put there, not the app's to distribute.

| Statement | "Net this period", the Income/Expenses tiles and the paid meter |
| Money in, money out | Income vs planned vs actual bars |
| What's left to spend | The budget envelopes |
| Period health | Five periods, this one centred, scrollable |
| Where the money goes | Spending by category |

**வரவு செலவு**: the status tabs (All / Planned / Filled), the type pill
("Showing income only") and the entry rows.

**Shopping cart**: store tabs, **Add items**, the item list, **Scan receipt**,
the save block, **Recent purchases**.

**Sheets** (the panels that slide up): New entry, Bills & subscriptions, Settings,
Budgets, Add items, Scan receipt, Purchase, What’s new, New category.

**Settings** opens on a grid of tiles rather than one long scroll — Your
profile, Accounts, Bills & subscriptions, Starting balance, App lock, Notifications
& appearance, GitHub sync, Data & backup, About. Tapping one opens that pane; ‹
goes back. **Bills & subscriptions** is the exception: it has no settings of its
own, so its tile opens the list itself.

**Everything that repeats** — bills, salary, transfers — is created and changed
on one page, **Bills & subscriptions** (a Settings tile; it replaced
the old *Recurring entries* page). Bills come first with what they cost a month
and a year, then *Repeating income* and *Repeating transfers*, then anything
paused. Tap one to edit it, pause it or delete it; the **+** at the bottom right
adds a new one. Editing rewrites only the occurrences still ahead of you —
anything already ticked off as paid stays exactly as it was. Because cadence
lives here, the entry sheet has no Repeat field.

**Add items** opens on a search box pinned above the staples: type to filter
them by word, or tap **+** to add whatever isn't there. Every staple carries its
own drawing, so the list reads at a glance.

**Scanning a receipt** matches each priced line to something on your list. A shop
prints its own abbreviations, so two ways out are built in: the name on an
unmatched line is editable and re-matches as you type, and an unmatched line can
be dragged onto any item already on the list to merge into it instead of adding a
duplicate. Two lines landing on one item have their prices added together.

**Self transfers** move your own money between your own accounts. They carry an
amount, both accounts and a date — no category, no status — and are deliberately
absent from every dashboard total, since nothing was earned or spent. They show
under **Transfers** in the ledger, and they move the two account balances. Bank
Transfer has been retired from the income categories, which this replaces;
existing entries using it still read correctly.

**Starting balances are per account.** Each account gets its own opening
figure, and **Settings → Accounts** shows what each holds now — that opening
balance plus everything settled that has touched it since. Entries with no
account tagged count on the dashboard but in none of the accounts, which the
Accounts pane says out loud rather than leaving as a discrepancy.

**Deleting all entries and turning off backup ask for your PIN**, when one is
set. Both are irreversible and neither should rest on a double-tap alone.

**Reminders** (Settings → Notifications & appearance, off by default) put a dot on the bell
in the top bar for anything recurring that's due within three days: a green
heart at three days, amber at two, red tomorrow, and a broken heart in a deeper
red once it falls due — today or already past — until you tick it off. The
broken shape carries that on its own, so the state reads without relying on
telling one red from another. A day's reminders count from **5am**, and the dot
clears once you open the bell, returning the next morning. They are in-app only
— the app can't wake itself while closed, so nothing is sent to your phone.

## Nothing goes on one tap

Anything that destroys saved work asks first, in a dialog that names what is
about to go: an entry (with its amount and date), a recurring entry (and how
many planned occurrences go with it), an account (and how many entries lose
their tag), every entry at once, the starting balances, the app lock, and both
directions of the GitHub sync.

Taking an item off a shopping list is the deliberate exception. That list is a
scratch pad you build and prune as you walk round a shop, not saved work, and a
question every time would be in the way.

This replaced a "tap again to confirm" pattern that some of them had and others
did not. Arming a button by making its second tap the same button in the same
place is easy to walk into, and it never said what was at stake.

## Reports

**More › Reports** reads back a stretch of time two ways.

Pick the stretch with **This week**, **This month**, **This year**, **Last 12
months** or **Custom** (two dates). A month and a year can be counted two ways,
and the **Counted by** toggle says which:

| | Calendar | 15th–14th |
|---|---|---|
| This month | 1 – 31 Aug | 15 Aug – 14 Sept |
| This year | 1 Jan – 31 Dec | 15 Dec – 14 Sept |

Calendar is the default, being what a report usually means. The period basis
ties back exactly to what the dashboard shows. A week and a custom stretch have
only one reading, so the toggle hides for those.

**Chart** shows a pie drawn in projection — the circle squashed into
an ellipse with a wall dropped from each slice's outer edge — every slice the
colour that category always is.

A category's colour is a **hue and a depth**, and it needs both. There are 22
expense categories and one hue ring to fit them on, which leaves neighbours a
few degrees apart — Investment and Groceries — German were close enough to read
as a single colour, and a custom category could land on a built-in one exactly.
No rearrangement fixes that, because the ring is not long enough: 22 hues at one
fixed lightness cannot be spread further than about a fifth of what the eye
needs. Depth is the axis that makes them separate, so each category carries a
lightness of its own between 22% and 42% alongside its hue, and the pie builds
its whole gloss stack from that rather than from one lightness shared by every
slice. Distances are measured in OKLab, where a step means roughly the same
amount anywhere — unlike hue degrees, which are nearly invisible in the greens
and obvious in the reds.

The same depth carries into the swatch and the ledger pill, so a category is one
colour everywhere. A category saved before depth existed is given one on load,
placed clear of everything already in use. The slices meet, and the light is applied to the
whole object rather than to each piece: the gradients are laid out in the pie's
own coordinates so the fall of light carries across a boundary, and one sheen is
laid over the top face after every slice is down.

It draws whichever side the rows you are looking at actually have — expenses
when there are any, since that is the usual question, and income when that is
all there is, captioned **Where it went** or **Where it came from** so the two
are never confused. Filtering to income used to leave it blank under a full
table, and so did transfers seen from an account the money only arrived at.

Tapping a slice lights it rather than moving it — a brighter mix of its own
colour, a glow, and a bright rim, with the others falling back. Nothing shifts,
so the sheen stays registered with the surface underneath. A card beneath gives
the name, the amount, the share, how many entries and their average; tap the
slice again to clear it. The legend picks the same slice, so the two never
disagree, and **See these entries** drops into the table filtered to it.

**Details** is every entry, with date, type, category, note, account, income and
expense. Sort by tapping a column. Narrow it with the search box (notes,
categories and accounts), the income/expense/transfer chips, paid vs planned,
and the category and account pickers. The footer totals whatever is left after
filtering.

Income and expenses are totalled separately, and a transfer counts as neither
while you are looking at every account at once: the money has not left, it has
only moved, and counting it both ways would double it. It still appears in the
table, filed under **Bank Transfer**.

**Choose one account** and that changes — seen from a single account a transfer
is plainly money in or money out of it, so one leaving that account counts as an
expense and one arriving counts as income. The row count says so when it
happens. The dashboard and the ledger never count transfers either way.

The tiles, the ring and the table all read the same filtered rows, so what is
summarised is always what is listed.

**Planned is kept apart from settled.** Each tile says how much of its figure
has not happened yet — "incl. 324,99 € planned" — because a total that quietly
mixes what you have paid with what you merely expect is not one you can act on.

### Exporting

Reports do not export. Export PDF and Export Excel were taken out in 3.0.0 as
little used; the whole book still goes out as a CSV from Settings › Data &
backup › Export.

### The report's eye

There is an eye in the report's own header. Reports is a sheet over the page,
so the one in the top bar is behind it and out of reach; without a second one, revealing amounts meant closing the
report, tapping the eye and opening it again. It flips the same setting rather
than a separate one, so the two can never disagree about whether amounts show.

**Choosing things.** There are no native dropdowns. Anywhere you pick one of a
set — account, repeat cadence, account type, which category to budget — the
field shows the current choice, and tapping it opens a list beneath showing
about four rows, with whichever end has more behind it fading out. The popover
flips above the field when there isn't room below.

**Dates** use the app's own calendar rather than the browser's: a rounded month
grid, Monday-first, with the selected day filled, today outlined, and a
**Today** shortcut. It looks the same on every device, which the native control
does not.

## Testing

Three levels, all run against the real page in a fresh headless Chrome (or
Edge), with no dependencies to install:

```bash
node tests/run.mjs
```

| Level | File | What it asks |
|---|---|---|
| Smoke | `tests/smoke.mjs` | Does it load without an error, do its three version numbers agree, does every screen open without the page scrolling sideways, does the body paint in every theme, and is the single-file script free of duplicate functions and stray control bytes? |
| Unit | `tests/unit.mjs` | One function at a time: amounts, dates, ISO weeks, periods, recurring cadences, bank date cells, payee categories, account deltas, the ledger, the balance on a date, report totals, CSV cells, backup parsing. |
| Integration | `tests/integration.mjs` | Pieces together: the figure on screen against the function behind it, adding an entry through the sheet, importing both bank layouts and finding duplicates on re-import, report bars against the rows in them, a backup round trip, German over a new screen. |

`node tests/run.mjs smoke` (or `unit`, `integration`) runs one level, and
`--headed` shows the browser.

The tests use one known book (`tests/fixture.js`): three accounts over eight
months, plus the cases that must not count, which are a planned entry, a
settled entry dated ahead and an entry naming no account. "Today" is pinned to
14 Oct 2026 so every expected figure can be worked out by hand once. Nothing is
saved: the book lives in memory and `save()` is held off while a test runs.

Expected values are worked by hand or taken from an outside reference, never
copied from what the code returned. A test that would pass with the code
removed proves nothing, so a new test should be checked by breaking the code it
covers and watching it fail.

**The pre-commit hook runs all three levels** on any commit that touches more
than markdown or `data/`, and refuses the commit if one fails. Reinstall the
hook after pulling a change to it: `sh tools/install-hooks.sh`.

## Versioning

**Settings → About** shows the deployed version, when it was deployed, and
whether this device is running the latest build or a cached older one.

Versions start at `1.0.0` and move on every release:

| Part | Bumped when |
|---|---|
| **major** | first release in a new calendar month |
| **middle** | first release of a new week (Monday to Sunday) |
| **minor** | every other release |

The week counts, not the day: a week with nothing released on its Monday still
bumps middle on whichever day it first ships. The higher rule wins and resets
the parts below it, so a week that also opens a new month bumps major only.
`version.json` records the date of the last release, which is what makes "first
of the month" and "first of the week" decidable.

`tools/bump-version.mjs` applies this and rewrites `APP_VERSION` / `APP_BUILT`
in `index.html` plus the service worker's cache name, so every release also
invalidates the old cache. A pre-commit hook runs it automatically — install it
once per clone:

```bash
sh tools/install-hooks.sh
```

The hook skips rebases and merges, and commits that only touch `data/` (the
app's own backup pushes) or `tools/`. Use `node tools/bump-version.mjs --dry`
to see what the next version would be without writing anything.

### One version per branch, not per commit

The hook compares `version.json` against **what is released on `origin/main`**,
not against the previous commit. So a branch needs exactly one bump however many
commits it takes, and a round of review feedback no longer costs a version
number. Anything reaching `main` still carries a version `main` has never seen,
which is the guarantee that actually matters.

When more work lands on a branch whose release is already prepared, add to that
version rather than cutting another:

```bash
node tools/bump-version.mjs --amend --note "Found in review"
```

`--amend` refuses when the current version is the released one — nothing has
been prepared on that branch yet, and amending would rewrite the notes of the
live release instead.

One thing worth knowing: if `index.html` or `sw.js` have unstaged edits, the
hook **stops the commit** rather than bumping. It has to stage those two files
after rewriting them, and doing so would otherwise pull unrelated working-tree
changes in with it.
