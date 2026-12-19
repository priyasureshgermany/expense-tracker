# Release notes

Newest first. One line per change. Written by `tools/bump-version.mjs` on each
release, and shown in the app under **More → What’s new**.

Each line is tagged `fix:`, `new:` or `better:`. The app reads the tag to put an
icon beside it — a repair, something that was not there before, or something
existing made better. Guessing that from the wording alone does not work: “a bar
fixed along the bottom” is not a bug.

## 5.1.16 — 2026-12-19
- fix: Setting a swipe pattern: the fingerprint key shows beside 0 while you set it, as on the lock screen

## 5.1.15 — 2026-12-19
- better: Setting a swipe pattern takes one swipe: swipe once, then the same way again to confirm — no Done to tap. A pattern set before (4 swipes) stays until you change it

## 5.1.14 — 2026-12-19
- better: Swipe to unlock: one swipe is enough — set a single swipe, up, down, left or right, and that swipe opens the app. A one-swipe pattern gets two wrong tries before the PIN is wanted

## 5.1.13 — 2026-12-19
- better: Swipe to unlock happens on the PIN screen itself: swipe your pattern across the keypad — no separate pad — and tapping a number still types the PIN. Setting a pattern up in Settings uses the same screen, with Done and Cancel under the keypad

## 5.1.12 — 2026-12-19
- fix: Lock screen: with no swipe pattern set, 0 and backspace stay in their columns — the empty fingerprint slot keeps its place

## 5.1.11 — 2026-12-19
- new: Swipe to unlock: a fingerprint key beside 0 on the lock screen opens a swipe pad — swipe your pattern of 4 to 8 swipes, up, down, left or right, instead of typing the PIN. Set, change or remove it in Settings › App lock; the PIN is asked first, and five wrong patterns put the swipe key away until the PIN is entered

## 5.1.10 — 2026-12-18
- fix: iPhone: tapping the command line or any text box no longer zooms the app in and leaves it stretched past the screen after the keyboard closes; the dashboard also settles back in place when the keyboard goes

## 5.1.9 — 2026-12-18
- fix: iPhone home-screen app: no strip under the tab bar, the lock screen or the welcome screen. iOS laid out a page no taller than the screen one status bar short; the page is now always that much taller, and on the dashboard that extra cannot be scrolled
- fix: The dashboard checks where its cards end every time it fits itself, so no strip opens under them however the page above changes

## 5.1.8 — 2026-12-18
- fix: No strip left at the foot of the screen on an iPhone home-screen app, the lock and welcome screens included: the dashboard is no longer held still by switching scrolling off, which made iOS size the screen short at start
- fix: The dashboard re-fits when the header's greeting comes or goes, so no gap opens under the cards until you switch tabs

## 5.1.7 — 2026-12-18
- fix: The tab bar is no longer tall with empty space under it on phones with a home bar, and the command line, the + and the toast now stand on its real height — 10px clear of it, the same on every phone

## 5.1.6 — 2026-12-17
- fix: Dashboard: a swipe no longer opens a gap between the chips and the command line — a dashboard that fits on the screen is held still, and its spacing follows the screen as the browser's bars come and go

## 5.1.5 — 2026-12-17
- fix: Dashboard no longer flickers on phones: the browser's bars sliding in and out no longer make the layout redo itself over and over
- better: Latest entries is gone from the dashboard; on a short dashboard the room left goes into the cards, the chips and a little into the gaps, so the first screen still ends at the command line

## 5.1.4 — 2026-12-17
- better: The full helper is called Ask me anything
- fix: Dashboard: the first screen ends at the command line however you have been using it — Latest entries fills the room under the chips with as many of this period's entries as fit, so there is no empty band above the line or below it
- fix: Expenses paid so far stays on one line when amounts are showing

## 5.1.3 — 2026-12-17
- fix: Dashboard: with the example card gone or every panel closed, the command line and the + sit just under the chips instead of leaving an empty band above them
- better: Opening a dashboard panel hides the command line, so the panel has the screen to itself; closing it brings the line back
- better: The command line's help popup has a close button, and slides down or closes with a tap outside it
- new: Open the full helper: a whole screen with the same command line at the foot, mic included — ask, add an expense, income or transfer, or go anywhere from it
- new: Go places by typing or saying them: go calculator, open reports, show health, settings accounts, add expense — on the dashboard and in the helper
- better: Shops remember their category: Lidl, Aldi, Netto, Kaufland and Celik Center go under Groceries — German; Jaffna, Spiceland and Indian shops under Groceries — Indian; and a shop you file your own way twice is filed that way again, in the command line and as you type a description

## 5.1.2 — 2026-12-17
- better: Dashboard: the period bar is now the top row of the Net this period card, at the same width as the cards around it
- better: The microphone in the command line sits in its own circle beside Go, easier to see and tap
- fix: With the + tucked away, the command line lines up with the screen edges and no longer runs into the arrow that brings the + back

## 5.1.1 — 2026-12-17
- better: The dashboard command line is a rounded pill now, lined up with the + and with clear space between them

## 5.1.0 — 2026-12-17
- new: Dashboard command line: type or say one line — exp 25 euro on lidl, income 3200 salary, transfer 200 to cash — and it is saved as paid, dated today, from your first account unless you name another. It sits at the foot of the dashboard beside the +. Anything else is asked of the helper. The ? beside it shows examples.
- better: The floating Ask bubble is gone; the command line on the dashboard does its job.
- better: Every dashboard panel starts closed, Health included.
- better: On the dashboard the period bar sits under In the account now.

## 5.0.3 — 2026-12-02
- better: No-spend and Spending always show, so Health stays the middle chip

## 5.0.2 — 2026-12-02
- better: Health sits in the middle of the dashboard chips and opens with the app

## 5.0.1 — 2026-12-02
- better: The save button names what it saves: Save expense, Save income or Save transfer, changing as you switch.

## 5.0.0 — 2026-12-02
- better: Status follows the kind: Paid for an expense, Received for income, Transferred for a self transfer — in the entry sheet, the badge, the swipe and the message.

## 4.1.1 — 2026-11-19
- better: Savings goals are no longer on the dashboard — no card and no Goals chip. They are still under Settings › Accounts, nothing saved is lost.

## 4.1.0 — 2026-11-19
- better: Dashboard fits on one screen: its panels are now one row of coloured chips under the totals — Money, Budget, Goals, No-spend, Health and Spending. Tap one to open that panel just below; tap it again, or its title, to close.

## 4.0.12 — 2026-11-14
- better: Quick add is now a small button beside Description instead of a row of its own: tap it, then say or type the whole line.
- new: Description suggests your shops as you type — Lidl, REWE, Penny, dm, Teddy, Woolworth, C&A, H&M, Primark, Jaffna, Spiceland — and picking one sets its category.

## 4.0.11 — 2026-11-13
- better: No-spend days: tap a day's dot to see its date and what was spent that day, entry by entry, with any bills shown apart.

## 4.0.10 — 2026-11-13
- new: Quick add: type or say one line, e.g. 12,50 REWE groceries yesterday, and the new entry fills itself in.
- new: Add-expense shortcut: a link that opens straight on a new expense (or listens for one) — copy it in Settings › Config for the iPhone Shortcuts app.
- new: No-spend days on the dashboard: days with nothing spent this period, against a goal, with your current streak.

## 4.0.9 — 2026-11-12
- fix: Update now and the offline copy no longer clear the barcode scanner's offline copy — the two apps share a website.

## 4.0.8 — 2026-11-12
- new: Items you send from the barcode scanner — to the shopping list or as an expense — appear here when you open the app, with Undo.

## 4.0.7 — 2026-11-12
- better: App lock: Face ID / fingerprint unlock is removed — on iPhone it always needed an extra passkey pop-up, slower than the PIN. Anything it stored on this device is cleared.

## 4.0.6 — 2026-11-12
- new: Transactions: swipe left or right on empty space — not on an entry — to move to the next or previous tab (All, Planned, Filled, Transfers).

## 4.0.5 — 2026-11-12
- fix: App lock: the fingerprint / Face ID is never asked for by itself any more, so no passkey pop-up when the app opens — tap the fingerprint key, now left of 0 on the keypad.

## 4.0.4 — 2026-11-12
- fix: App lock on iPhone and iPad: opening the app no longer pops up the Use passkey sheet by itself — tap Use Face ID when you want it.

## 4.0.3 — 2026-11-12
- better: App lock: on an iPhone the fingerprint button and settings say Face ID (or Touch ID on iPhones with a home button).

## 4.0.2 — 2026-11-12
- new: App lock: unlock with your fingerprint, Face ID / Touch ID or Windows Hello — on the lock screen, before deletions, and (iOS 18+, recent Android) to open the encrypted book. Your PIN or password stays as the fallback.

## 4.0.1 — 2026-11-11
- better: Balance bar on the All tab: two bank cards to a screen with the rest a swipe away, and a thinner, fainter outline on the entry at the top.

## 4.0.0 — 2026-11-11
- new: Transactions, All tab: a row of cards pinned under the period shows what each bank account held as of the entry at the top of the screen, which is outlined; scrolling down takes the entries above off again.

## 3.2.7 — 2026-10-31
- better: Savings goals live in Settings › Accounts, not in a tile of their own; the dashboard card shows progress only.

## 3.2.6 — 2026-10-31
- better: More keeps three: Reports, What's new and Settings — Bills & subscriptions lives in Settings, beside Savings goals.

## 3.2.5 — 2026-10-31
- better: Savings goals moved into Settings, beside Bills & subscriptions; the dashboard card stays.

## 3.2.4 — 2026-10-31
- better: Bills & subscriptions replaces Recurring entries: every bill, repeating income and transfer in one place, with + to add.
- better: Year summary moved under Reports, as the Year tab.

## 3.2.3 — 2026-10-31
- new: More › Year summary: a calendar year for the Steuererklärung — settled income and expenses by category, hints where a category often matters, and the year as CSV.

## 3.2.2 — 2026-10-31
- new: Savings goals: a target, an optional date, money put in and taken out, and what to put aside each month — on the dashboard and under More.

## 3.2.1 — 2026-10-31
- new: Search across every period in வரவு செலவு: note, category, account, date or amount.
- new: Copy as a new entry: the same again, dated today, from inside any entry.

## 3.2.0 — 2026-10-31
- new: Undo after a swipe or a delete, for about six seconds.
- new: Expected on the 14th: what the accounts should hold at the end of the period, with the breakdown one tap away.
- new: More › Bills & subscriptions: every repeating expense with what it costs per month and per year.

## 3.1.2 — 2026-10-19
- better: The swipe colours are deeper: a dark red behind Delete and a dark green behind Paid, the same in light and dark mode.

## 3.1.1 — 2026-10-19
- better: Paid rows carry a ✓ Paid badge (Received, Moved) instead of a date, and the helper explains swiping, the balance line, the line chart, your profile and the username & password lock, with ⓘ notes beside them in Settings.

## 3.1.0 — 2026-10-19
- new: Ledger rows swipe: left marks a planned entry paid (or a paid one back to planned), right uncovers Delete. The tick is gone; paid rows say Paid, Received or Moved with the day.

## 3.0.7 — 2026-10-14
- new: Your profile shows your age under the date of birth, worked out fresh each day.

## 3.0.6 — 2026-10-14
- new: App lock can ask for a username and password instead of the 4-digit PIN; the PIN stays the default, and Settings › App lock › Log in with switches between them.

## 3.0.5 — 2026-10-14
- new: Your profile takes a date of birth and a location; the birth-date calendar opens on a year grid so decades back is one tap.

## 3.0.4 — 2026-10-14
- better: Line charts are drawn as smooth curves now, the Reports lines and the balance line both, rounding the corners without ever passing a real figure.

## 3.0.3 — 2026-10-14
- new: The Reports chart has a small switch beside its key to show income and expenses as shaded lines instead of bars; the choice is remembered on this device.

## 3.0.2 — 2026-10-14
- better: The balance line is off by default now; switch it on in Settings › Config › Balance line.

## 3.0.1 — 2026-10-14
- new: A line under In the account now shows the balance at the end of each of the last twelve months; tap a month to read it, and months worked back from a later snapshot are drawn dashed.

## 3.0.0 — 2026-10-14
- better: Reports no longer carry Export PDF and Export Excel; the whole book still exports as CSV from Settings › Data & backup.

## 2.3.11 — 2026-09-27
- better: The wallet on the welcome screen is drawn as one: notes standing inside it, a snap on top, stitching along the front

## 2.3.10 — 2026-09-27
- better: Yesterday plays out across the card: coins leaving a wallet, and the face reacting after they land
- better: The switch beside the figure is peacock, lit against the card rather than cutting across it

## 2.3.9 — 2026-09-27
- new: Data & backup exports every entry as a CSV, in a file Excel opens as it is

## 2.3.8 — 2026-09-27
- better: Save stays on the screen: the entry, recurring and trip expense sheets keep it at the foot
- better: A report's stretch and its Chart or Details sit at the foot of the sheet, in reach while you read
- fix: Flex opens on the stretch you were looking at, not on today to today

## 2.3.7 — 2026-09-27
- better: The calculator keeps its keys at the foot of the screen, with the history above them
- better: Settings are in the order a hand reaches for them, with Accounts and GitHub sync near the bottom

## 2.3.6 — 2026-09-26
- new: The helper knows the calculator, its history, renaming an account, bubbles, a trip kind of your own and what the welcome screen says

## 2.3.5 — 2026-09-26
- better: The calculator's history is kept with your book, so it is in the backup and on your other devices
- fix: The five tabs line up: every glyph on one line, every label in its own column

## 2.3.4 — 2026-09-26
- new: A calculator in the tab bar, with the sums it works out kept in a history on this phone
- better: The face sits on its own line above the sentence about yesterday

## 2.3.3 — 2026-09-26
- better: A face and a line just above the figure say how yesterday went

## 2.3.2 — 2026-09-26
- better: The welcome screen shows yesterday alone, with a switch beside it for this week — whichever you leave it on is what it opens with

## 2.3.1 — 2026-09-26
- new: A small face beside yesterday's spending: pleased under 100 €, not over it

## 2.3.0 — 2026-09-26
- new: The welcome screen says what went out yesterday and so far this week, each tapping through to its own report
- better: It stays half a minute instead of five seconds, and a tap, Escape or the button still cuts it short

## 2.2.20 — 2026-09-20
- fix: The + no longer swallows taps around it — the Period health chips under it work again

## 2.2.19 — 2026-09-20
- better: The Grid or Bubbles choice now covers trip expenses too, not only entries and recurring ones

## 2.2.18 — 2026-09-20
- new: Config › Categories: pick the grid or bubbles for the category picker
- better: Bubbles fit the categories in half the height, naming the one you pick underneath

## 2.2.17 — 2026-09-20
- better: The budget share says what it is a share of again — 5% of Inc — and what is left stays on one line
- new: Tap the dot on Period health for what the colour and the percentage mean
- new: Trips: Misc in place of Other, and a tile for a kind of your own
- fix: The helper's box stays in sight as you type, its suggestions sliding below it
- fix: Deutsch: who is on a trip, who paid for what, and names added or removed

## 2.2.16 — 2026-09-20
- fix: Trip spending lands in the ledger as Trip Expense, not Travel
- new: Rename an account in Settings › Accounts — entries keep their account
- better: Period health names the period on show and dots its health on its own heading, folded or not
- better: A budget's share of income is just the figure, leaving the name its room
- better: Categories are picked as tiles, icon over name in its own colour, four to a row
- fix: Deutsch: what's left in the budget's foot, the accounts line and the install hint

## 2.2.15 — 2026-09-19
- new: Helper in Deutsch: every question and answer in German, and it can be asked in German — "gehalt august", "ausgaben 2026"

## 2.2.14 — 2026-09-19
- new: Config: English or Deutsch — every screen, sheet, message and built-in category in German, dates included; the helper follows next

## 2.2.13 — 2026-09-19
- new: Config: the third tab can hold Trips instead of the shopping list — trips with dates, currency, budget and people, expenses by kind with who paid and who shares, and settle-up
- new: What you pay on a trip goes into the ledger under a new Travel category

## 2.2.12 — 2026-09-19
- new: Config: show and type amounts in euro or rupees; the exchange rate is fetched only when you tap Refresh exchange rate
- better: An entry typed in the other currency shows what it was typed as, small, beneath its amount

## 2.2.11 — 2026-09-19
- new: Where the money goes shows each category as a share of income, and the whole of it in the heading
- new: Settings has a Config tile, third, for currency, trips and language as they arrive; About is a tile like the rest, last

## 2.2.10 — 2026-09-18
- new: Helper: in Explain Net this period, tap Income, Expenses or Net to see every entry behind it
- better: Budget: the heading shows what the budgets come to in euros beside their share of income

## 2.2.9 — 2026-09-18
- fix: A new balance is dated today: the date box used to open on the oldest balance saved, so a figure entered now was counted from August and every entry since added again
- new: Helper: tap an account under "In the account now" to see its snapshot and every entry since, with the balance after each

## 2.2.8 — 2026-09-18
- fix: Helper: a month or year answer counts only what was paid or received, and names the planned entries it leaves out — it now agrees with Reports

## 2.2.7 — 2026-09-16
- better: Icon: the euro is asset-management's lean sign, embossed as a rounded raised gold stroke and clear of the building; the pillars are slimmer

## 2.2.6 — 2026-09-16
- better: A new icon in colour: rainbow pillars on a dark Sansad Bhavan, a gold euro, and a gold edge on a purple-to-teal tile

## 2.2.5 — 2026-09-16
- better: Helper: row names slide away with their chips, so the questions get the full width; a coloured dot on each chip still shows its row

## 2.2.4 — 2026-09-16
- new: Helper: questions in three sliding rows — Explain, Reports and How to — with 49 step-by-step guides that take you to the right screen
- new: Helper: suggestions as you type, so what is answered is always a question it knows
- new: Helper: ask about a month by name with a category, account or kind — "salary for Aug", "expenses in Jan 2025", "spent from Commerzbank in Mar 2025"

## 2.2.3 — 2026-09-16
- fix: Version numbers start a new middle number every week, not only on a week that has a Monday release — September renumbered 2.1.0 to 2.2.2 accordingly

## 2.2.2 — 2026-09-16
- fix: The edge arrow no longer overlaps the bubble: it appears only while its control is tucked away
- better: Swipe the helper bubble left, or the + right, to tuck it off its edge

## 2.2.1 — 2026-09-16
- new: A helper bubble on the dashboard: ask about a figure and it explains it with your own numbers, or opens the report that answers it — all on this phone
- new: The helper bubble and the + can be tucked away by a small arrow at each edge

## 2.2.0 — 2026-09-16
- fix: In the account now counts each account forward from its own snapshot, so snapshotting one no longer double-counts the others
- new: Saved balance snapshots can be deleted

## 2.1.4 — 2026-09-10
- new: The Chart shows the totals for what is picked above the pie — income, expense and transfer, or Planned against income with what remains

## 2.1.3 — 2026-09-10
- new: Planned in Reports: kind chips on two rows, with Both, Manual and Automatic beside Planned
- new: The Planned chart is drawn against Salary and Benefits, with the rest as a green Remaining slice you can tap
- new: Budgets can be a % of income as well as an amount, and show their % of Income

## 2.1.2 — 2026-09-10
- better: The dashboard's Planned expense counts your recurring entries, matching the report; Actual says how much went on one-offs

## 2.1.1 — 2026-09-10
- fix: Planned in reports counts only the recurring expenses — the M and A entries — not every expense

## 2.1.0 — 2026-09-10
- new: Reports have a Planned chip beside Income, Expenses and Transfers: every expense in the month, paid or not
- fix: A plan covers whole months — September no longer comes up short on 12M calendar

## 2.0.42 — 2026-09-06
- new: A month-long report folds by week, headed by its ISO week number — Week 33
- better: The welcome stays up for five seconds
- fix: The grand total no longer sits off the right edge of the table
- fix: A week's report no longer foots itself "2 months"

## 2.0.41 — 2026-09-06
- better: A period fold is headed by the day it opens — 15 Aug — not the whole stretch
- fix: Details folds on the 15th–14th basis too, where it never appeared before
- better: Only reports longer than a month fold; a week crossing a month end no longer does

## 2.0.40 — 2026-09-06
- new: A payday welcome when the app opens: how many days until the wage lands
- new: Details folds by month once a report covers more than one, each with its own totals
- fix: The welcome could stall invisible if it was reopened mid-fade

## 2.0.39 — 2026-09-05
- better: The 200 note is yellow-brown, the colour that series actually is, instead of a gold that sat too close to the 50's orange

## 2.0.38 — 2026-09-05
- better: The banknotes on the lock screen are drawn more convincingly - real proportions, twelve stars, guilloche, a foil stripe, and each note shadowing the one beneath. Same size on screen as before

## 2.0.37 — 2026-09-05
- better: The lock screen goes back to being just the name and the keypad. The mark added in 2.0.36 is gone

## 2.0.36 — 2026-09-05
- better: The app mark is on the lock screen, under the name, drawn from the 512px icon so it stays sharp

## 2.0.35 — 2026-09-05
- new: The data stored on this device can be encrypted with a passphrase. The PIN hides the screen; this makes what is stored unreadable without it
- new: The PIN and the passphrase are separate options, both from App lock. The passphrase opens the app, the PIN comes back from an idle screen

## 2.0.34 — 2026-09-05
- new: Backups can push on their own - after edits settle, when you leave the app, and on opening. Off unless you switch it on, and it stands down rather than send an empty or example book
- better: The app no longer updates itself. It stays on the build you have until you press Update

## 2.0.33 — 2026-09-05
- better: The app icon is blue leather in the artwork itself, so the home screen icon matches the app instead of staying brown
- better: The euro on the mark is bigger and centred in the space below the building

## 2.0.32 — 2026-09-04
- better: Expenses paid so far uses the same two colours as Money in, money out below it - amber for planned, red for paid

## 2.0.31 — 2026-09-04
- better: Expenses paid so far is a light blue bar with a warm fill for what has been paid

## 2.0.30 — 2026-09-04
- better: Expenses paid so far is green for what is planned and red for what has been paid, rather than a blue bar on grey

## 2.0.29 — 2026-09-04
- better: Clearing sorted notes names them rather than counting them, and says how many stay

## 2.0.28 — 2026-09-04
- new: Mark a saved note as sorted, then clear all the sorted ones at once instead of deleting them one at a time
- better: The euro on the mark is larger, and tucks under the bottom step of the building rather than floating below it
- better: The tick-off control is a rounded square, the same as every other checkbox in the app

## 2.0.27 — 2026-09-04
- better: The three tiles on More take less room - 25px off each tile and 26px off the sheet
- fix: The mark stays on the top bar on every panel. It was taken away on the way to transactions or shopping, which left the bar looking like a different app's

## 2.0.26 — 2026-09-04
- fix: The update badge appears without a trip through Settings. The check only ran at boot and inside the About panel, so an app left open across a release never noticed one

## 2.0.25 — 2026-09-04
- fix: The bell shows a count whenever anything is due. It was counting what was unread, using two dates written differently, and between midnight and 5am it ran backwards - opening the bell was what made the badge appear

## 2.0.24 — 2026-09-03
- fix: Cards can hold a starting balance. PayPal is filed as a card, so it never appeared in the list and could not be given the money it actually holds
- fix: The total beside Accounts refreshes when a balance is saved or cleared, instead of sitting on the old figure until you left the pane and came back
- better: Shorter boxes and tighter rows in the starting balance list

## 2.0.23 — 2026-09-03
- better: The eyes in the hide-a-category list lost their boxes. The icon alone says what it is, and two dozen chips made the list read as a form
- better: The mark on the dashboard is half again bigger, sized to the bar it sits in rather than to a fixed number

## 2.0.22 — 2026-09-02
- new: Showing a hidden income category again asks the security question from App lock. Hiding one stays free
- better: No warning bar on the dashboard when a category is hidden

## 2.0.21 — 2026-09-02
- new: Notify this device: a notification on your phone or laptop for anything due tomorrow or today, once per entry per day
- better: A hidden category is now left out of everything rather than blanked. Its entries, budget, slice, bars, exports and reminders all go, so the totals change and the dashboard says so in a bar you can tap to put it back
- new: An info button beside Reminders and beside Keep a category off the screen, which is also where the explanations went so the category list has room to scroll
- better: Reminders stay put in the Notifications panel while the category list scrolls under them

## 2.0.20 — 2026-09-02
- better: Settings panels carry their colour on the left edge only, the same as More. The icon chips and names go back to the accent

## 2.0.19 — 2026-09-02
- fix: The three tiles on More are back to their old type and icons. Three rules setting them were deleted by mistake when the coloured edge went in, so the icons drew at their container size and the titles fell back to a browser default
- better: Light or dark is the plain segmented control again, with no colour of its own

## 2.0.18 — 2026-09-02
- fix: The hueless panel edge is dark on a light background. White was right on a dark card and all but invisible on a light one

## 2.0.17 — 2026-09-02
- fix: The balance card counted entries ticked off ahead of their date. A bill dated next January, settled early, came out of a balance the money was still sitting in
- better: Every panel in Settings and on More carries its own colour down its left edge, drawn from the pie chart's own palette
- better: Light or dark moved out of Notifications and onto More, as three buttons under the three tiles
- new: Any category can be kept off the screen on its own. Hide Salary and its entries, budget row, slice and report lines all read as dots while everything else stays readable
- better: Starting balance moved inside Accounts, which is what it is a fact about
- new: Feedback and Report a bug, each asking one question at a time, saved on the device with a list and a detail view

## 2.0.16 — 2026-09-01
- better: Reports count by the 15th-14th period by default, and that reading now sits first. Calendar months are the second option
- fix: The pie came out of Export PDF cut in half. The shell was still in the flow at a full viewport height, putting a blank page in front of everything, and the sheet is a flex column that Chrome fragments by clipping rather than by breaking
- fix: Exporting from dark mode gave pale grey type on white paper. The print styles forced the background light and left the ink dark

## 2.0.15 — 2026-09-01
- fix: Transfers seen from one account now show in the bar chart. They were skipped outright, so picking Transfers and a bank listed three entries above bars sitting at nothing
- fix: A report of nothing but transfers draws the ring around its larger side. Three transfers into Commerzbank and one out of it drew the ring around the 200 that left and said nothing of the 3.000 that arrived

## 2.0.14 — 2026-09-01
- fix: The bar chart follows the Income, Expenses and Transfers chips too. Filtering to Income left the report reading Expenses 0,00 over a chart still drawing expenses, which is the chart disagreeing with the total above it

## 2.0.13 — 2026-09-01
- fix: Tapping a slice on the ring narrows the bar chart to that category, the same way the chips do. It was only ever a highlight, so the ring showed one category while the bars underneath still showed all of them

## 2.0.12 — 2026-09-01
- fix: The report filters sit above Chart and Details rather than inside Details. They always governed both, so narrowing to a category and switching to Chart left the ring and the bars filtered with no way to see what was on, or to change it

## 2.0.11 — 2026-09-01
- new: The bar chart follows the category and account chips. Pick Groceries and the bars are groceries, month by month, with the caption naming what is being shown. Pick nothing and it is income against expenses as before

## 2.0.10 — 2026-09-01
- fix: The bar chart's monthly bars follow Counted by. They were always calendar months, so on the 15th-14th setting the range and the bars were measuring two different things

## 2.0.9 — 2026-09-01
- better: The starting balance rows are just account names and empty boxes. What each one currently holds is said once, as an In force now snapshot under Clear all balances, alongside the ones saved before it

## 2.0.8 — 2026-09-01
- better: The refresh on the reminders panel is gone. Opening the panel already builds the list afresh, and the schedule is worked out a year ahead on load, so it was a control that could find nothing

## 2.0.7 — 2026-09-01
- new: Saving starting balances keeps a snapshot of what was set and when, listed under Saved before, so a baseline replaced later can still be accounted for
- better: The starting balance boxes start empty and each account says what it currently holds underneath its name. A box left blank leaves that account alone rather than forgetting its figure — clearing is what Clear all balances is for

## 2.0.6 — 2026-09-01
- fix: The slot stamped on each recurring occurrence is written down rather than worked out afresh on every load. Left in memory it was recomputed from whatever date the entry happened to be sitting on, so an entry moved and not otherwise saved came back with the wrong slot and let the duplicate through again

## 2.0.5 — 2026-09-01
- new: A refresh on the reminders panel works the schedule out again and looks once more at what has been settled, for a bill paid somewhere other than here
- fix: A reminder no longer asks for a bill already settled for its period. Paying one by hand used to leave its planned twin still asking, and paying that too is how a ledger stops matching a bank. Weekly and every-28-days entries are judged by the date they fall on rather than the month, so a second one in the same month still shows

## 2.0.4 — 2026-09-01
- new: Reminders can be ticked off where they are. Each one carries the same tick the ledger does, and asks the same question about which day it was paid, rather than sending you into the entry to do it

## 2.0.3 — 2026-09-01
- fix: A recurring entry paid on a different day no longer comes back a second time. Each occurrence remembers the date the schedule asked for, so moving it to the day you actually paid does not leave the original looking unfilled — which is what was putting the same bill in a period twice and moving Net this period with it
- new: Ticking a recurring entry off asks when it was paid, if it is not sitting on today. One tap for the scheduled day, one for today

## 2.0.2 — 2026-09-01
- fix: Saving a recurring entry no longer puts a date you had moved by hand back on the schedule. Correcting an amount or marking one automatic leaves every planned date where it is; only changing how often it repeats, or the date it counts from, rebuilds them, and that asks first
- new: The recurring entries list shows A or M on each one, the same letters its entries carry
- better: On the dark theme the app mark is turned toward the blue the rest of it is built from, rather than sitting on the bar as a tan stain

## 2.0.1 — 2026-09-01
- better: The app's own mark sits in the middle of the top bar on the dashboard

## 2.0.0 — 2026-09-01
- new: Recurring entries say whether they are taken automatically or paid by hand. Entries carry a green A or an amber M in the ledger and in the report table, so the ones still wanting doing stand out
- new: A bank logo can be changed or removed. Tapping a tile that already has one asks which

## 1.2.9 — 2026-08-31
- better: Income, expenses and transfers are colour coded through the report: green, red and blue on the filter chips whether they are on or off, and on the Type column of the table. The same three colours the + button and the ledger already use

## 1.2.8 — 2026-08-31
- fix: Reports count only settled entries. An entry dated last month and still not ticked off is money that has not moved, and a report of what was spent no longer carries it
- fix: The monthly average is back wherever the stretch is longer than a month, and each category is divided by the months it actually ran in. Investment at 500 in one August reads 500 a month, not 500 divided by twelve
- new: Each account carries a mark: a bank or card glyph in a colour of its own, and your bank's logo in its place once you add one. Tap the tile beside an account in Settings to pick the image
- better: Bank names in the ledger are shown in their account's colour
- better: The Income, Expenses and Transfers filters carry the same marks the + button uses

## 1.2.7 — 2026-08-31
- fix: The monthly average is over the months a category actually ran in, not the length of the report. 500 spent on Investment in one August now reads 500, where dividing it by the eight months of the year had said 62,50. A category that ran in only one month shows no average at all
- better: Category and account are rows of chips you slide and tap, several at once, each carrying the colour its slice has
- better: Clearing every filter is a cross beside the search box rather than a bar underneath the list
- better: The bar chart takes its colours and its highlight from the ring: the chosen pair is lit and lifted rather than sitting on a slab of background
- better: Paid and planned are gone from the report filters. A report already stops at today, so the entries in it have happened
- better: The ranges read 1W, 1M, 12M, then the year itself, then Flex

## 1.2.6 — 2026-08-31
- fix: Reports count only what has happened. 1W, 1M, 1Y and 12M all stop at today, so planned entries dated in the months ahead no longer swell the totals. Flex still honours the dates you type
- fix: The monthly average appears only where there is more than one month to average, and is gone from 1M where it was just the total again
- better: The bar chart is deeper green and red, its columns are tappable, and it carries values up the side
- better: The bar chart says Income and Expense rather than In and Out, and tapping a column shows both figures for it

## 1.2.5 — 2026-08-31
- better: The report ranges are 1W, 1M, 1Y, 12M and Flex on a single row
- new: A bar chart of income against expenses over the last five, above the export buttons. It counts in days for 1W, weeks for 1M and months for 1Y and 12M
- new: Category and account can both be filtered to several at once, not just one
- new: Over 1Y and 12M the categories show what each one costs a month as well as in total
- new: A Clear filters button in Details puts every filter back to showing everything

## 1.2.4 — 2026-08-31
- better: The date range stays put at the top while you scroll, under the app bar, on the dashboard and the entry list alike. It was already pinned, but to the same place as the bar above it, so it slid underneath and out of sight

## 1.2.3 — 2026-08-31
- better: Each dashboard panel now carries its own icon, with the fold arrow on the left
- better: Edit on the Budget panel is a button at the bottom of it rather than a small link in the corner
- fix: Period health shows five periods with this one in the middle, two either side, and scrolls. It used to run three back and two forward, then drop anything before the app's first period — so early on it showed three, none of them centred
- better: Net this period sits in a rounded panel like the rest of the dashboard instead of a full-width band

## 1.2.2 — 2026-08-31
- better: Period health sits in a panel like the rest of the dashboard instead of a bare label on the page, and all four panels now share one title style, one gap and one folded height

## 1.2.1 — 2026-08-31
- new: The dashboard panels fold away. Tap the title of Money in, money out, Budget, Period health or Where the money goes to collapse it, and what you fold stays folded next time

## 1.2.0 — 2026-08-31
- fix: Categories that looked like one colour in the report chart now tell apart. Investment and Groceries — German were all but identical, and a custom category could match a built-in one exactly
- better: Chart colours are deeper, and a category keeps its colour everywhere it appears
- fix: Checkboxes follow the theme instead of arriving as a bright white box on a dark card

## 1.1.47 — 2026-08-30
- better: Keeping a shop as a reusable list is asked inside that shop rather than offered on every row of Recent purchases, and the name only appears once you have ticked to keep it.

## 1.1.46 — 2026-08-30
- new: A past shop can be bookmarked and reused: the bookmark beside a row in Recent purchases keeps it as a list, and saved lists sit at the top of Add items for that store, one tap to put everything back with its quantities.
- fix: The purchase note box and the line explaining what a total does shared an id, so that explanation was written into the box and its own line stayed blank.
- fix: The Earlier backups list had taken the class names Recent purchases was already using, which left the store badge on a saved shop as grey text instead of a coloured pill.

## 1.1.45 — 2026-08-30
- better: Each ledger row names the account it moved through, beside its category.
- fix: Forgot PIN looked dead. It was answering in a toast, and a toast is drawn under the lock screen, so nothing ever arrived. It answers on the lock screen now, and says what to do when no security question was set rather than offering no way out.
- new: A note on a saved purchase, under Paid from, which becomes the ledger entry's note. Correctable afterwards like its total and account.
- new: The Accounts pane totals every account beside its heading.
- better: The untagged-entries line says what they come to and opens to list them, and tapping one opens that entry to set its account.
- new: An account name opens a report of that account over the period the dashboard is showing.

## 1.1.44 — 2026-08-29
- fix: The report's chart was hard-wired to expenses, so it sat empty under a full table whenever you filtered to income, or to transfers seen from an account the money only arrived at. It now draws whichever side the rows have, captioned Where it went or Where it came from.

## 1.1.43 — 2026-08-29
- fix: See these entries came up empty when the slice was transfers seen from one account. It asked for expenses, and a transfer is not one — the chart had counted it as money out of that account, which is a different question.

## 1.1.42 — 2026-08-29
- new: An eye in the Reports header shows or hides the amounts without leaving the report. It flips the same setting the one in the top bar does.

## 1.1.41 — 2026-08-29
- better: The list of earlier backups is grouped by the day it was pushed, with a count per day, and rows carry just the time. Twenty load at a time, with Show older for the rest. Nothing is discarded.

## 1.1.40 — 2026-08-29
- new: Restore an earlier backup, under GitHub sync: every push you have ever made, newest first, each openable to see what it holds before restoring it.
- new: A push that would remove a lot of what the backup holds now says so first, with the numbers, and can be cancelled.

## 1.1.39 — 2026-08-29
- fix: Eight planned occurrences dated to a month that does not exist — 2026-13-01 and the like — are cleared out. A month-arithmetic bug wrote them in August and fixing it stopped new ones without removing the old, since occurrences are only ever added.
- fix: A date that cannot exist can no longer be written at all, and a skip keyed to one is dropped with it.

## 1.1.38 — 2026-08-29
- new: A shop records which account it was paid from. Paid from sits under the purchase date, and the account is saved on the purchase and on the ledger entry it posts.
- better: The account on a saved purchase can be corrected later, like its total, and the linked ledger entry follows.

## 1.1.37 — 2026-08-29
- new: Anything that destroys saved work now asks first, in a dialog that names what is about to go — an entry, a recurring entry, an account, every entry at once, the balances, the app lock, and both directions of sync.
- fix: Clearing the examples, clearing every starting balance and turning off the app lock had no confirmation at all.
- better: A transfer is filed under Bank Transfer instead of having no category, which had left it under the Other fallback.
- new: Choose an account in a report and its transfers count from its side: money leaving it is an expense, money arriving is income. Across all accounts a transfer still counts as neither, and the ledger never counts one either way.
- new: Each report tile says how much of its figure is still only planned, and the spreadsheet carries Settled, Planned and Total as separate rows.

## 1.1.36 — 2026-08-28
- better: Choosing a slice polishes it rather than ringing it: a broad sheen continuing the light already crossing the pie, and a tight highlight over it.
- fix: A narrow slice came back white when chosen, its colour lost under a highlight bigger than the slice. The highlight is sized to the slice now.

## 1.1.35 — 2026-08-28
- better: The pie's slices meet again, with one sheen laid over the whole top face instead of gaps between them.
- better: Choosing a slice lights it up rather than moving it: brighter colour, a glow and a bright rim, with the rest falling back.

## 1.1.34 — 2026-08-28
- better: The report's pie is shaded rather than flat: every face carries a gradient lit from one direction, the colours are stronger, and the slices are rounded and held slightly apart.

## 1.1.33 — 2026-08-28
- better: The report's chart is a pie drawn in projection now, with a wall under each slice, rather than a flat ring.
- new: Tapping a slice slides it out and lifts it, fades the rest back, and shows what it is, what it came to, its share, how many entries and their average — with a way straight into those entries.

## 1.1.32 — 2026-08-28
- new: Reports takes the place of Recurring entries in More: a ring of expenses by category and a filterable table of every line, over a week, month, year, the last twelve months or dates you pick.
- new: A report exports to PDF through the device's own print, and to a real .xlsx where dates are dates and amounts are numbers.
- better: Recurring entries stays where it always was, under Settings.

## 1.1.31 — 2026-08-28
- new: What's new is its own page, opened straight from More, and every line now carries a mark saying what kind of change it was.
- better: The version, build date and update button stay in Settings > About, which no longer doubles as the way in to the notes.

## 1.1.30 — 2026-08-28
- new: Settings has left the top bar. A More tab at the right of the bottom bar opens a short sheet with Recurring entries, What's new and Settings.
- new: A waiting update now shows as a red dot on the More tab, so it stays visible with the gear gone.

## 1.1.29 — 2026-08-28
- better: Reminders now count from 5am rather than 8am, so a payment due today is on the bell before the day starts.
- better: Anything due today or already overdue is marked with a broken heart in a deeper red, separating it from the merely-soon.

## 1.1.28 — 2026-08-27
- fix: A photo of a receipt is lit unevenly, and the old contrast stretch could not cope with that — it left the ink and the paper overlapping, so whole lines went missing. The lighting is now estimated and subtracted before reading.
- fix: A tax row such as 'B 6%  14,52  15,39' is no longer taken for something bought: a real item always carries a word, a table row is only a letter and figures.

## 1.1.27 — 2026-08-27
- better: The home screen name is now Panappai in Latin letters, so iPhone Spotlight and the Safari address bar can find it — Tamil script cannot be typed on an English keyboard.
- better: The Tamil name stays as it was everywhere inside the app.

## 1.1.26 — 2026-08-27
- better: Receipt photos are prepared before reading — greyscaled, enlarged and contrast-stretched — which stops a G being read as a 6 and a decimal comma as a full stop
- fix: Recognition runs in English and German together, so umlauts survive; German alone silently dropped whole lines
- fix: Fixed a scan of Apfel never matching Aepfel on the list, since the two spellings normalised differently
- fix: Payment, change and tax-table lines are filtered out, so a loose crop no longer turns a receipt footer into items
- fix: Fixed the crop buttons, where Read this area was squeezed to a sliver by Cancel
- new: An account in use can now be deleted; its entries are untagged rather than the deletion being refused
- better: Moved the photo button above the paste box, and left cards out of Starting balance since a card carries a debt rather than a balance
- new: Added Bank Transfer as an expense category

## 1.1.25 — 2026-08-27
- better: A receipt photo is now cropped before it is read: drag the box over the item lines and only that part is recognised
- better: Cropping is about a third quicker than reading the whole photo, and keeps the shop address and totals out of the text entirely
- better: The photo button is now Capture or select photo, and offers your gallery as well as the camera

## 1.1.24 — 2026-08-27
- new: Scan receipt can now read a photo, not just pasted text
- better: Text recognition runs on the device via Tesseract.js, fetched once from a CDN and cached offline after; nothing is uploaded anywhere
- better: The recognized text fills the box for you to check before Read receipt, since OCR sometimes misreads a digit or a squashed word
- better: Paste-in text still works exactly as before, as a fallback for a receipt that photographs badly

## 1.1.23 — 2026-08-27
- better: The Expense and Income tabs on a recurring entry match the ones on a normal entry, and carry the same red and green

## 1.1.22 — 2026-08-27
- fix: Hid the scrollbar down the right edge of the page and the panels, which the design never made room for

## 1.1.21 — 2026-08-27
- fix: Fixed tapping the kind an entry already is resetting its category, which the single tab on an edit made easy to do by accident
- better: About says when a newer build is out and offers an Update button that reloads into it, rather than asking you to close and reopen the app

## 1.1.20 — 2026-08-27
- better: Editing an entry shows only the kind it is, rather than offering to turn an expense into a transfer

## 1.1.19 — 2026-08-26
- new: Added back buttons to the sheets opened from inside another one, so returning lands where you left off
- new: Add items opens on a search box pinned above the staples, which filters them as you type
- better: Every shopping staple carries its own drawing rather than reading as a wall of text
- better: An unmatched receipt line can be renamed to re-match, or dragged onto a list item to merge into it
- fix: Two receipt lines landing on one item now add together instead of the last one winning
- better: Indian staples: dropped coconut oil, rajma, poha, rice flour, sambar powder and sona masoori rice
- better: Indian staples: added coffee powder, gingelly oil, groundnut oil, ponni boiled rice, raw banana and mint, with an Oils group

## 1.1.18 — 2026-08-25
- better: Telecom shows signal bars and Loan a coin, instead of the generic tag every custom category used to get
- better: A category you create now takes a drawing guessed from its name, and can carry one at all

## 1.1.17 — 2026-08-25
- better: Retagged the entries on retired categories: Gas, Electricity and ARD Radio stay on Utilities, which is offered again
- better: Internet and the three phone recharges moved to a new Telecom category
- better: McFit and the swimming club moved to Health, the personal loan to a new Loan category, and Kindergeld to a new Benefits
- better: Rent stays as it was

## 1.1.16 — 2026-08-25
- fix: An entry using a retired category now shows it, selected, instead of appearing to have none
- fix: Recurring entries follow the same rule, and no longer offer retired categories when adding a new one

## 1.1.15 — 2026-08-25
- fix: The ledger tabs sit on one row again; the fourth had been pushed onto a line of its own

## 1.1.14 — 2026-08-25
- new: Added Self transfer: your own money moving between your own accounts, absent from every dashboard total and moving only the two balances
- new: Added a Transfers tab to வரவு செலவு
- better: Retired Bank Transfer from the income categories, replaced by Self transfer

## 1.1.13 — 2026-08-25
- better: Starting balances are per account, so each bank and card carries its own opening figure
- better: Settings > Accounts shows what each account holds now, tracked from its opening balance
- better: Deleting all entries and turning off backup ask for your PIN when one is set
- new: Added back buttons to the recurring entries list and editor

## 1.1.12 — 2026-08-25
- fix: The unpushed count is a real comparison against the backup now, not a tally of saves — opening the app no longer looked like a change
- new: An eye button beside Push now lists exactly what would be pushed, added, changed and deleted
- better: Push asks twice, as pull does, since it replaces the backup outright
- fix: Restored the September rent again, overwritten by a single-tap push from a device that had not pulled

## 1.1.11 — 2026-08-25
- fix: Restored the September rent, whose occurrence had been deleted and so suppressed for good
- better: Saving a recurring entry now clears its future skips, so a month deleted by mistake comes back; past ones stand as history

## 1.1.10 — 2026-08-25
- new: Added an Every 28 days cadence, which is how mobile recharges actually run
- better: Set every existing recurring entry to Commerzbank
- better: Entries and recurring entries with no account offer Commerzbank rather than an empty picker
- better: The Push now button carries a count of changes not yet backed up
- better: A reminder appears once twenty changes are unpushed, and every twenty after
- better: The bell shows how many reminders are waiting, not just that some are
- better: Kept the four recurring entries already set to Deutsche Bank, setting only the other fourteen to Commerzbank

## 1.1.9 — 2026-08-25
- better: The amount box on a recurring entry is styled like the one on a normal entry, reading green or red as you type instead of plain white
- better: A recurring entry with no account set offers your first one (Commerzbank) instead of an empty picker; nothing is written until you save

## 1.1.8 — 2026-08-25
- better: Removed the backup button from the top bar; whether anything is unpushed is said in Settings instead
- better: Recurring amounts take the income and expense colours the ledger uses, rather than plain white
- fix: Restored the six accounts and the profile, overwritten again by a device still running the old build
- fix: Restored the profile as well, lost with the accounts to the same overwrite

## 1.1.7 — 2026-08-25
- better: Nothing is ever pushed automatically — push is a button you press, and the app never writes to your repo on its own
- fix: A pull no longer pushes straight back, which is how a pull that dropped accounts erased them from the repo without anyone pressing push
- new: Added a backup button to the top bar, carrying a dot while there are changes you haven't pushed
- fix: Restored the six accounts and the profile again

## 1.1.6 — 2026-08-25
- fix: Fixed a pull wiping your accounts and profile — the pull rebuilt state without them, and the next sync wrote that back
- better: Every backup is now read through one function, so a new field can't be dropped by whichever copy nobody updated
- better: Deleting all entries keeps your accounts and profile, as it already did for budgets and categories
- fix: Restored the six accounts and the profile lost this morning

## 1.1.5 — 2026-08-25
- better: The + is near-clear glass: the tint barely colours it and the blur, rim and specular carry the shape
- better: Thinned the + itself, and drew it in the theme's ink so it stays readable through glass

## 1.1.4 — 2026-08-25
- better: Notifications and appearance share one settings panel, each being a single control
- better: The + button is glossier and sits at 90% opacity
- better: Dropped the arrow on the About panel

## 1.1.3 — 2026-08-25
- better: The + button is glass now, tinted and blurred rather than solid
- better: Recurring entries opens straight from Settings, with no step in between
- new: Recurring entries are editable: tap one to change it, pause it or delete it, and + adds a new one
- better: Editing a recurring entry rewrites only what is still ahead; anything already paid stays put
- better: Removed Repeat from the entry sheet, cadence living on the recurring page now
- new: Added in-app reminders for recurring entries due within three days, under Settings > Notifications & appearance
- better: A bell beside the settings cog carries the reminders, counted from 8am and cleared when opened

## 1.1.2 — 2026-08-24
- better: New app icon: the whole tile is dark distressed leather, with Sansad Bhavan and a euro tooled into it
- new: Added tools/make-icons.py, which draws the icon set from scratch

## 1.1.1 — 2026-08-24
- fix: Fixed every date being a month ahead — a duplicate helper shadowed the original, so today, the current period and new entry dates were all wrong
- better: New app icon: a brown leather wallet with a euro stamped in gold
- better: The Today pill carries a curved arrow, and the + chooser slides up and back down instead of appearing
- better: Renamed Release notes to What's new
- better: Bigger icons on the settings tiles, with About spanning the row in its own shade

## 1.1.0 — 2026-08-24
- better: Moved the tabs to a bar fixed along the bottom of the screen
- better: Add entry is now a round + above the tab bar, offering Income or Expense first
- better: Tapping the title returns to this period's dashboard, and a Today pill appears once you navigate away
- new: Added Settings > Your profile; your first name greets you under the title
- new: Added Settings > Accounts, so an entry can record which account it moved through
- better: Bank Transfer income now records both the sending and the receiving account
- better: Trimmed the category pickers to the ones in use; retired ones still label existing entries
- better: Moved Recurring entries into Settings and removed Leave a note
- better: Settings opens on a grid of tiles, one topic per pane, instead of one long scroll
- better: Replaced every dropdown with a list that shows about four rows and fades the rest
- better: Replaced the browser's date control with the app's own calendar, the same on every device
- better: Bigger category buttons, each with its icon in a tile
- better: New app icon: a wallet with a euro coin
- fix: Folded 16 entries pointing at custom categories lost to the old save bug into Misc
- fix: Fixed the hidden attribute being ignored wherever a class set display

## 1.0.11 — 2026-08-23
- fix: Fixed the starting balance never syncing — it lived outside the backup, so a pull left it behind and In the account now ignored it

## 1.0.10 — 2026-08-23
- fix: Expenses is the ledger again — paid plus planned, with budgets no longer folded in on top
- better: Renamed the budgets card to Budget, and the Buffer category to Misc
- better: Misc now absorbs ad-hoc spending on backups saved before the catch-all existed, instead of counting only entries tagged Misc

## 1.0.9 — 2026-08-23
- fix: Fixed a device that has never pulled being able to overwrite the backup — a fresh browser is full of example entries, which replaced real data
- better: Push now asks twice before replacing a backup this device hasn't reconciled with

## 1.0.8 — 2026-08-23
- better: Froze the first period at 15 Aug 2026; the back arrow stops there
- new: One budget can now be the catch-all, absorbing any spend that isn't a recurring bill and has no budget of its own, while keeping its real category
- better: Unspent budget now counts as expected spending in Expenses and Net this period, so committed money isn't missing from the totals
- better: The catch-all is excluded from that, being a cushion rather than a commitment
- better: Removed the old general Groceries category, now covered by the German and Indian ones
- fix: Fixed custom categories being lost on reload, because load() never read them back

## 1.0.7 — 2026-08-23
- new: Added Settings → Leave a note, which parks thoughts in FEEDBACK.md in the synced repo
- better: Notes are queued locally and only cleared once GitHub has them, so writing one offline never loses it

## 1.0.6 — 2026-08-23
- better: Renamed the Expenses tab to வரவு செலவு
- better: Made the Income and Expenses totals on the dashboard tappable, opening the entries behind them
- new: Added release notes, viewable in the app under Settings → About

## 1.0.5 — 2026-08-23
- better: Removed the tick on each budget bar that looked like a rendering glitch; the card footer now states used-versus-elapsed in words

## 1.0.4 — 2026-08-23
- new: Added custom income and expense categories, created from a chip at the end of the category list
- better: Moved the income/expense chart above the budgets card so the overall picture reads first
- better: Renamed "This period" to "Money in, money out" and "Budgets this period" to "What's left to spend"

## 1.0.3 — 2026-08-22
- better: Removed the Groceries and Misc buffer charts, which budgets already covered
- better: Kept EMI out of budgets, since a fixed amount on a known date belongs in a recurring entry

## 1.0.2 — 2026-08-22
- new: Added budget envelopes: a per-period allowance per category that every expense draws down
- new: Added Groceries — German, Groceries — Indian, Non-Veg, EMI and Buffer categories
- better: A saved shop now posts to the grocery category matching its store

## 1.0.1 — 2026-08-22
- fix: Stopped the version hook from sweeping unstaged edits into a release commit

## 1.0.0 — 2026-08-22
- new: Added Kindergeld to the income categories
- new: Added Settings → About showing the deployed version and whether this device is running it
- better: Started versioning: major on a new month, middle on the first release of a Monday, minor otherwise
- better: Renamed the tabs to Expenses and Shopping cart, and gave each shopping item a quantity box
- better: Showed "In the account now" always, from settled income minus settled expenses
- new: Added Cash Withdrawal, Credit card payment, Investment, To Priya and To India categories
- better: Reported the real reason GitHub sync fails instead of one catch-all message
- fix: Stopped an empty browser from overwriting a good backup, and added "Pull onto this device"
- better: Made saved purchases tappable, with an editable total that posts to the ledger
- better: Simplified the shopping cart: tap-to-add staples, no per-item price, one total bill at the end
- new: Added receipt-text scanning that fills prices and appends unmatched items
- new: Added the shopping cart with German and Indian store checklists
- better: Switched budget periods to run the 15th to the 14th
- new: Added the lock screen banner, a PIN with security-question recovery, and re-locking after 5 minutes idle
- new: Hid amounts behind •••• by default, revealed by the eye button
- fix: Fixed the service worker pinning devices to the first build they ever cached
- better: Made the app installable as a PWA, with correct install steps on iOS
- better: Renamed the app to பணப்பை
