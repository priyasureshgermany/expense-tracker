/*
 * INTEGRATION — the pieces together.
 *
 * What the screen says against the function it comes from, a figure against
 * the total it was derived from, the UI path a person actually takes, and a
 * backup going out and coming back. Most past bugs in this app lived between
 * two parts that were each right on their own.
 */
import assert from "node:assert/strict";

const cents = s => {
  /* "11.373,66 €" or "-133,32 €" → integer cents; compared as numbers, never as
     text, which carries a non-breaking space and, with the eye shut, a mask */
  const m = String(s).replace(/[^\d,.\-−]/g, "").replace("−", "-").replace(/\./g, "").replace(",", ".");
  return Math.round(parseFloat(m) * 100);
};

/* Two real bank layouts. Commerzbank signs one Betrag column; Deutsche Bank
   splits Soll and Haben, opens with a preamble, ends on a balance row, and
   arrives with its umlauts mangled by the cp1252 round trip. */
const COMMERZ = `Auszug;Buchungstag;Wertstellung;Umsatzart;Buchungstext;Betrag;Währung;Auftraggeberkonto;IBAN Auftraggeberkonto
1;03.08.2026;03.08.2026;Lastschrift;REWE SAGT DANKE 12345 FRANKFURT;-45,67;EUR;1234567;DE02...
1;04.08.2026;04.08.2026;Gutschrift;LOHN / GEHALT AUGUST ACME GMBH;3.204,55;EUR;1234567;DE02...
1;05.08.2026;05.08.2026;Lastschrift;NETFLIX INTERNATIONAL B.V.;-12,99;EUR;1234567;DE02...
1;06.08.2026;06.08.2026;Lastschrift;STADTWERKE FRANKFURT GAS ABSCHLAG;-98,00;EUR;1234567;DE02...
1;07.08.2026;07.08.2026;Dauerauftrag;MIETE WOHNUNG HAUSVERWALTUNG MUELLER;-1.180,00;EUR;1234567;DE02...`;
const DEUTSCHE = `"Umsatzübersicht"
"Kontonummer:";"1234567 / EUR"
""
"Buchungstag";"Wert";"Umsatzart";"Beg�nstigter / Auftraggeber";"Verwendungszweck";"IBAN";"BIC";"Soll";"Haben";"W�hrung"
"09.08.2026";"09.08.2026";"SEPA-Lastschrift";"EDEKA SUEDWEST";"EDEKA WEEKLY SHOP";"DE11";"XXX";"-89,15";"";"EUR"
"10.08.2026";"10.08.2026";"SEPA-Gutschrift";"FINANZAMT FRANKFURT";"STEUERERSTATTUNG 2025";"DE22";"XXX";"";"412,00";"EUR"
"11.08.2026";"11.08.2026";"SEPA-Lastschrift";"DEUTSCHE BAHN AG";"DEUTSCHLANDTICKET AUGUST";"DE33";"XXX";"-58,00";"";"EUR"
"Kontostand";"";"";"";"";"";"";"";"2.410,55";"EUR"`;

const tests = [
  { name: "balance card, balanceNow and the line's last point agree", async run(pg){
    const r = await pg.fn(async () => {
      __T.useBook();
      await new Promise(r => setTimeout(r, 1300));       /* the card counts up */
      const out = { card: document.querySelector("#balNow").textContent,
                    now: balanceNow().now,
                    line: balanceLinePoints().slice(-1)[0].v,
                    read: document.querySelector("#balLineVal").textContent };
      __T.restore();
      return out;
    });
    assert.equal(cents(r.card), r.now);
    assert.equal(r.line, r.now);
    assert.equal(cents(r.read), r.now);
  }},

  { name: "balance line: hidden by default, and Settings switches it on and off", async run(pg){
    const r = await pg.fn(async () => {
      __T.useBook();
      state.balLine = false; render();
      const byDefault = document.querySelector("#balLine").hidden;
      openSettings(); await new Promise(r => setTimeout(r, 250));
      document.querySelector('#cfgBalLine [data-v="on"]').click();
      const on = { hidden: document.querySelector("#balLine").hidden, flag: state.balLine,
                   pressed: document.querySelector('#cfgBalLine [data-v="on"]').getAttribute("aria-pressed") };
      document.querySelector('#cfgBalLine [data-v="off"]').click();
      const off = { hidden: document.querySelector("#balLine").hidden, flag: state.balLine };
      sheetClose();
      const kept = stateFromPayload(JSON.parse(JSON.stringify(Object.assign({}, state, { balLine:true })))).balLine;
      __T.restore();
      return { byDefault, on, off, kept };
    });
    assert.equal(r.byDefault, true);
    assert.deepEqual(r.on, { hidden:false, flag:true, pressed:"true" });
    assert.deepEqual(r.off, { hidden:true, flag:false });
    assert.equal(r.kept, true, "the setting survives a backup round trip");
  }},

  { name: "balance line: tapping a month reads that month out", async run(pg){
    const r = await pg.fn(() => {
      __T.useBook();
      document.querySelectorAll("#balLineChart .bl-hit")[3]
        .dispatchEvent(new MouseEvent("click", { bubbles:true }));
      const out = { read: document.querySelector("#balLineVal").textContent,
                    note: !document.querySelector("#balLineNote").hidden,
                    dashed: document.querySelectorAll("#balLineChart .bl-back").length,
                    curved: [...document.querySelectorAll("#balLineChart .bl-path, #balLineChart .bl-back")]
                      .every(p => /^M[^L]*C/.test(p.getAttribute("d"))) };
      __T.restore();
      return out;
    });
    assert.match(r.read, /June 2026/);
    assert.equal(cents(r.read.replace(/^.*2026/, "")), 500640);
    assert.equal(r.note, true);
    assert.ok(r.dashed > 0);
    assert.equal(r.curved, true, "the balance line is drawn as curves");
  }},

  { name: "adding an entry through the sheet moves the balance by exactly its amount", async run(pg){
    const r = await pg.fn(async () => {
      __T.useBook();
      const before = balanceNow().now;
      const n = state.txns.length;
      openEntry(null, "expense");
      await new Promise(r => setTimeout(r, 350));
      document.querySelector("#eAmt").value = "12,34";
      setDateVal("#eDate", "2026-10-14");
      document.querySelector("#eSave").click();
      await new Promise(r => setTimeout(r, 150));
      const added = state.txns.length - n;
      const moved = before - balanceNow().now;
      /* control: the same amount dated ahead is saved but moves nothing */
      const before2 = balanceNow().now;
      openEntry(null, "expense");
      await new Promise(r => setTimeout(r, 350));
      document.querySelector("#eAmt").value = "12,34";
      setDateVal("#eDate", "2027-01-15");
      document.querySelector("#eSave").click();
      await new Promise(r => setTimeout(r, 150));
      const out = { added, moved, ahead: before2 - balanceNow().now, total: state.txns.length - n };
      __T.restore();
      return out;
    });
    assert.equal(r.added, 1);
    assert.equal(r.moved, 1234);
    assert.equal(r.ahead, 0);
    assert.equal(r.total, 2);
  }},

  { name: "report: the five bars add up to what the rows in them add up to", async run(pg){
    const r = await pg.fn(() => {
      __T.useBook();
      repRange = "last12"; repKind = "all"; repCats = []; repAccts = [];
      const b = repBuckets();
      const from = b[0].from, to = b[b.length - 1].to;
      const rows = repRows().filter(t => t.date >= from && t.date <= to);
      const t = repTotals(rows);
      const out = { inc: b.reduce((n, x) => n + x.inc, 0), out: b.reduce((n, x) => n + x.out, 0),
                    tInc: t.inc, tOut: t.out, n: b.length };
      repRange = "month";
      __T.restore();
      return out;
    });
    assert.ok(r.n > 0);
    assert.equal(r.inc, r.tInc);
    assert.equal(r.out, r.tOut);
  }},

  { name: "report chart: the switch turns bars into lines and back, reading the same figures", async run(pg){
    const r = await pg.fn(async () => {
      __T.useBook();
      try{ localStorage.removeItem("panappai.repBarsLine"); }catch(e){}
      repBarsLine = false;
      openReport(); await new Promise(r => setTimeout(r, 300));
      const shape = () => ({ bars: document.querySelectorAll("#repBarsChart rect:not(.bx-hit)").length,
                             lines: document.querySelectorAll("#repBarsChart .bx-ln").length,
                             areas: document.querySelectorAll("#repBarsChart .bx-area").length,
                             curved: [...document.querySelectorAll("#repBarsChart .bx-ln")].every(p => /C/.test(p.getAttribute("d")) && !/L/.test(p.getAttribute("d"))),
                             hits: document.querySelectorAll("#repBarsChart .bx-hit").length,
                             label: document.querySelector("#repBarsMode").getAttribute("aria-label"),
                             read: document.querySelector("#repBarsVal").textContent });
      const asBars = shape();
      document.querySelector("#repBarsMode").click();
      const asLines = shape();
      const kept = localStorage.getItem("panappai.repBarsLine");
      /* a tapped column reads out the same in either shape */
      document.querySelectorAll("#repBarsChart .bx-hit")[1].dispatchEvent(new MouseEvent("click", { bubbles:true }));
      const lineRead = document.querySelector("#repBarsVal").textContent;
      document.querySelector("#repBarsMode").click();
      const barRead = document.querySelector("#repBarsVal").textContent;
      const back = shape();
      sheetClose();
      try{ localStorage.removeItem("panappai.repBarsLine"); }catch(e){}
      repBarsLine = false;
      __T.restore();
      return { asBars, asLines, kept, lineRead, barRead, back };
    });
    assert.ok(r.asBars.bars > 0); assert.equal(r.asBars.lines, 0);
    assert.equal(r.asBars.label, "Show as a line chart");
    assert.equal(r.asLines.bars, 0); assert.equal(r.asLines.lines, 2);
    assert.equal(r.asLines.areas, 2, "each line shades the area below it");
    assert.equal(r.asLines.curved, true, "the lines are curves, not straight segments");
    assert.equal(r.asBars.areas, 0);
    assert.equal(r.asLines.hits, r.asBars.hits);
    assert.equal(r.asLines.read, r.asBars.read);
    assert.equal(r.asLines.label, "Show as bars");
    assert.equal(r.kept, "1");
    assert.equal(r.lineRead, r.barRead);
    assert.equal(r.back.bars, r.asBars.bars); assert.equal(r.back.lines, 0);
  }},

  { name: "report: the Details table lists every counted row", async run(pg){
    const r = await pg.fn(async () => {
      __T.useBook();
      openReport();
      await new Promise(r => setTimeout(r, 300));
      repFold = {};
      document.querySelectorAll(".rp-grp").forEach(g => { if (g.classList.contains("shut")) g.click(); });
      const out = { rows: repRows().length,
                    drawn: document.querySelectorAll(".rp-table tbody tr:not(.rp-grp)").length };
      sheetClose();
      __T.restore();
      return out;
    });
    assert.ok(r.rows > 0);
    assert.equal(r.drawn, r.rows);
  }},

  { name: "bank import: both layouts through the paste box, then re-import finds every duplicate", async run(pg){
    const r = await pg.fn(async (commerz, deutsche) => {
      __T.useBook();
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const paste = async text => {
        document.querySelector("#btnImport").click();
        await wait(300);
        document.querySelector("#pasteCsv").value = text;
        document.querySelector("#parsePaste").click();
        await wait(200);
        return { rows: document.querySelectorAll("#impPrev .prow").length,
                 items: pending.items.map(i => i.date + " " + i.type + " " + i.amount + " " + i.category),
                 dupes: pending.items.filter(i => i.dupe).length,
                 picked: pending.items.filter(i => i.pick).length };
      };
      const n0 = state.txns.length;
      const cb = await paste(commerz);
      document.querySelector("#impCommit").click(); await wait(200);
      const db = await paste(deutsche);
      document.querySelector("#impCommit").click(); await wait(200);
      const added = state.txns.length - n0;
      const again = await paste(commerz);
      document.querySelector("#impBack").click();
      sheetClose();
      __T.restore();
      return { cb, db, added, again };
    }, COMMERZ, DEUTSCHE);
    assert.equal(r.cb.rows, 5);
    assert.deepEqual(r.cb.items.sort(), [
      "2026-08-03 expense 4567 groceries_de", "2026-08-04 income 320455 salary",
      "2026-08-05 expense 1299 subs", "2026-08-06 expense 9800 utilities",
      "2026-08-07 expense 118000 rent"]);
    assert.equal(r.db.rows, 3);
    assert.deepEqual(r.db.items.sort(), [
      "2026-08-09 expense 8915 groceries_de", "2026-08-10 income 41200 refund",
      "2026-08-11 expense 5800 transport"]);
    assert.equal(r.added, 8);
    assert.equal(r.again.dupes, 5);
    assert.equal(r.again.picked, 0);
  }},

  { name: "profile: birth date picked by year, location typed, saved and read back after a backup", async run(pg){
    const r = await pg.fn(async () => {
      __T.useBook();
      state.profile = null;
      openSettings(); await new Promise(r => setTimeout(r, 250));
      document.querySelector('.setrow[data-pane="profile"]').click(); await new Promise(r => setTimeout(r, 250));
      renderProfileSettings();
      const host = document.querySelector("#pfDob").closest(".cal-host");
      const label0 = host.querySelector(".pk-lab").textContent;
      host.querySelector(".pk-btn").click(); await new Promise(r => setTimeout(r, 50));
      /* empty, so it opens on the years; the newest is this year */
      const years = [...host.querySelectorAll(".cal-y")].map(b => b.textContent);
      /* the whole calendar is inside the pane, not cut off at its foot */
      const box = host.closest(".sheet-body").getBoundingClientRect(), pop = host.querySelector(".cal").getBoundingClientRect();
      const inside = pop.bottom <= box.bottom + 1 && pop.top >= box.top - 1;
      host.querySelectorAll(".cal-y").forEach(b => { if (b.textContent === "1990") b.click(); });
      const title = host.querySelector(".cal-title").textContent;
      const day17 = [...host.querySelectorAll(".cal-d:not(.out)")].find(b => b.textContent === "17");
      day17.click();
      /* the age follows the pick at once, before anything is saved */
      const ageShown = document.querySelector("#pfAge").hidden ? null : document.querySelector("#pfAge").textContent;
      document.querySelector("#pfFirst").value = "Suresh";
      document.querySelector("#pfLoc").value = "  Frankfurt am Main  ";
      document.querySelector("#pfSave").click();
      const saved = JSON.parse(JSON.stringify(state.profile));
      const back = stateFromPayload(JSON.parse(JSON.stringify(state))).profile;
      /* future dates cannot be picked, and Clear empties the field */
      host.querySelector(".pk-btn").click(); await new Promise(r => setTimeout(r, 50));
      const real = __T.realToday();
      const [ry, rm, rd] = real.split("-").map(Number);
      /* a saved date reopens on its month; the title opens the years */
      host.querySelector(".cal-title.cal-yr").click();
      host.querySelectorAll(".cal-y").forEach(b => { if (b.textContent === String(ry)) b.click(); });
      /* from the birth month across to this one */
      for (let k = +saved.dob.slice(5, 7); k < rm; k++) host.querySelector('.cal-nav[aria-label="Next month"]').click();
      for (let k = +saved.dob.slice(5, 7); k > rm; k--) host.querySelector('.cal-nav[aria-label="Previous month"]').click();
      const off = host.querySelectorAll(".cal-d.off").length;
      const offWant = new Date(ry, rm, 0).getDate() - rd;
      const foot = host.querySelector(".cal-foot").innerText;
      [...host.querySelectorAll(".cal-foot button")].find(b => b.textContent === "Clear").click();
      const cleared = document.querySelector("#pfDob").value;
      const ageAfterClear = document.querySelector("#pfAge").hidden;
      sheetClose();
      __T.restore();
      return { ageShown, ageAfterClear, inside, label0, firstYear: years[0], thisYear: String(ry), oldest: years[years.length - 1], title, saved, back,
               label1: host.querySelector(".pk-lab").textContent, off, offWant, foot, cleared };
    });
    assert.equal(r.label0, "Date of birth");
    /* born 17 Oct 1990, and today is pinned to 14 Oct 2026: three days short of 36 */
    assert.equal(r.saved.dob, "1990-10-17");
    assert.equal(r.ageShown, "35 years old");
    assert.equal(r.ageAfterClear, true, "no date, no age");
    assert.equal(r.inside, true, "the calendar fits inside the short profile pane");
    assert.equal(r.firstYear, r.thisYear);
    assert.equal(+r.oldest, +r.thisYear - 110);
    assert.match(r.title, /1990$/);
    assert.deepEqual(r.saved, { first:"Suresh", last:"", email:"", dob:"1990-" + r.saved.dob.slice(5, 7) + "-17", location:"Frankfurt am Main" });
    assert.deepEqual(r.back, r.saved);
    assert.equal(r.off, r.offWant, "every day after today, and only those, is disabled");
    assert.match(r.foot, /Clear/); assert.doesNotMatch(r.foot, /Today/);
    assert.equal(r.cleared, "");
    assert.equal(r.label1, "Date of birth");
  }},

  { name: "app lock: PIN by default; switch to username & password, log in, confirm, reset, switch back", async run(pg){
    const r = await pg.fn(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const $q = s => document.querySelector(s);
      const snap = __T.lockSnapshot();
      Object.keys(snap).forEach(k => localStorage.removeItem(k));
      const out = {};
      const login = async (user, pw, pw2) => {
        $q("#lockUser").value = user; $q("#lockPw").value = pw;
        if (pw2 !== undefined) $q("#lockPw2").value = pw2;
        await lockLoginGo();
      };
      const locked = () => document.documentElement.classList.contains("locked");
      const face = () => ({ login: !$q("#lockLoginWrap").hidden, pad: !$q("#lockPad").hidden,
                            user: !$q("#lockUser").hidden, again: !$q("#lockPw2").hidden });

      /* 1. the default, in Settings */
      openSettings(); await wait(200);
      renderLockSettings();
      out.defaultPressed = $q('#lockKindTog [aria-pressed="true"]').dataset.v;
      out.defaultBtn = $q("#lockSetPin").textContent;

      /* 2. with the lock off, choosing password only changes what Set sets up */
      $q('#lockKindTog [data-v="password"]').click(); await wait(50);
      out.offBtn = $q("#lockSetPin").textContent;
      out.offEnabled = lockEnabled();
      $q("#lockSetPin").click(); await wait(150);
      out.setupFace = face();
      await login("Suresh", "secret1", "secret2");
      out.mismatchLocked = locked();
      out.mismatchMsg = $q("#lockMsg").textContent;
      await login("Suresh", "secret1", "secret1");
      out.afterSetup = { locked: locked(), enabled: lockEnabled(), kind: lockKind() };
      out.plain = Object.keys(localStorage).some(k => (localStorage.getItem(k) || "").includes("secret1"));

      /* 3. the lock screen asks for both, and only both open it */
      lockNow(); await wait(100);
      out.unlockFace = face();
      await login("Suresh", "wrong-one");
      out.wrongLocked = locked();
      out.wrongMsg = $q("#lockMsg").textContent;
      await login("  SURESH ", "secret1");
      out.rightLocked = locked();

      /* 4. a destructive action asks for the password alone; Cancel says no */
      let p = lockConfirm("Delete everything?"); await wait(100);
      out.confirmFace = face();
      out.confirmSub = $q("#lockSub").textContent;
      $q("#lockCancel").click();
      out.cancelled = await p;
      p = lockConfirm("Delete everything?"); await wait(100);
      $q("#lockPw").value = "secret1"; await lockLoginGo();
      out.confirmed = await p;

      /* 5. forgotten: the security question leads to a new password */
      localStorage.setItem(LOCK_Q_KEY, "First school?");
      localStorage.setItem(LOCK_A_KEY, await answerHash("St Marys"));
      lockNow(); await wait(100);
      $q("#lockForgot").click(); await wait(100);
      out.recoverSub = $q("#lockSub").textContent;
      $q("#lockAnswer").value = "st marys"; await lockTryAnswer(); await wait(150);
      out.resetFace = face();
      out.resetCancel = !$q("#lockCancel").hidden;
      await login("Suresh", "newpass9", "newpass9");
      out.resetUnlocked = !locked();
      out.oldGone = await pwCheck("suresh", "secret1");
      out.newWorks = await pwCheck("suresh", "newpass9");

      /* 6. switching back to the PIN asks for the password, then sets a PIN */
      openSettings(); await wait(200);
      $q('#lockKindTog [data-v="pin"]').click(); await wait(120);
      out.switchAsks = $q("#lockSub").textContent;
      $q("#lockPw").value = "newpass9"; await lockLoginGo(); await wait(200);
      out.pinSetupSub = $q("#lockSub").textContent;
      for (const d of "12341234"){ $q('#lockPad [data-k="' + d + '"]').click(); await wait(40); }
      await wait(250);
      out.afterPin = { locked: locked(), kind: lockKind() };
      lockNow(); await wait(80);
      out.pinFace = face();

      sheetClose();
      __T.lockRestore(snap);
      return out;
    });
    assert.equal(r.defaultPressed, "pin");
    assert.equal(r.defaultBtn, "Set a 4-digit PIN");
    assert.equal(r.offBtn, "Set username & password");
    assert.equal(r.offEnabled, false, "choosing alone does not lock anything");
    assert.deepEqual(r.setupFace, { login:true, pad:false, user:true, again:true });
    assert.equal(r.mismatchLocked, true);
    assert.match(r.mismatchMsg, /did not match/);
    assert.deepEqual(r.afterSetup, { locked:false, enabled:true, kind:"password" });
    assert.equal(r.plain, false, "the password is not stored as typed");
    assert.deepEqual(r.unlockFace, { login:true, pad:false, user:true, again:false });
    assert.equal(r.wrongLocked, true);
    assert.equal(r.wrongMsg, "That username and password don't match.");
    assert.equal(r.rightLocked, false, "username matches whatever its case");
    assert.deepEqual(r.confirmFace, { login:true, pad:false, user:false, again:false });
    assert.equal(r.confirmSub, "Delete everything?");
    assert.equal(r.cancelled, false);
    assert.equal(r.confirmed, true);
    assert.equal(r.recoverSub, "Answer to reset your password");
    assert.deepEqual(r.resetFace, { login:true, pad:false, user:true, again:true });
    assert.equal(r.resetCancel, false, "a forced reset cannot be backed out of");
    assert.equal(r.resetUnlocked, true);
    assert.equal(r.oldGone, false); assert.equal(r.newWorks, true);
    assert.equal(r.switchAsks, "Enter your password to change how you log in");
    assert.equal(r.pinSetupSub, "Choose a 4-digit PIN");
    assert.deepEqual(r.afterPin, { locked:false, kind:"pin" });
    assert.equal(r.pinFace.login, false, "back on the PIN, the password form is away");
    assert.equal(r.pinFace.pad, true);
  }},

  { name: "ledger swipes: left pays or un-pays, right uncovers Delete, scrolling and tapping untouched", async run(pg){
    const r = await pg.fn(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const $q = s => document.querySelector(s);
      __T.useBook();
      /* two planned ones of our own beside the book's: a plain one, and one a schedule made */
      state.txns.push({ id:"pl1", type:"expense", amount:4200, category:"groceries", status:"planned",
                        date:"2026-10-12", account:"a1", fromAccount:null, note:"Plain plan" });
      state.txns.push({ id:"pl2", type:"expense", amount:9900, category:"groceries", status:"planned",
                        date:"2026-10-11", account:"a1", fromAccount:null, note:"Ruled plan", ruleId:"r-x" });
      view = periodOf("2026-10-14");
      document.querySelector('#viewTog [data-view="entries"]').click();
      filter = "planned"; render(); await wait(50);

      const wrapOf = id => $('#list .swipe[data-id="' + id + '"]');
      const drag = async (id, dx, dy) => {
        const w = wrapOf(id), r = w.getBoundingClientRect();
        const x = r.left + r.width / 2, y = r.top + r.height / 2;
        const ev = (type, cx, cy) => w.dispatchEvent(new PointerEvent(type, {
          bubbles:true, cancelable:true, pointerId:7, button:0, isPrimary:true, clientX:cx, clientY:cy }));
        ev("pointerdown", x, y);
        for (let k = 1; k <= 6; k++){ ev("pointermove", x + dx * k / 6, y + dy * k / 6); await wait(10); }
        ev("pointerup", x + dx, y + dy);
        await wait(60);
      };
      const out = {};
      out.ticks = document.querySelectorAll("#list .tick").length;
      out.hint = !!$("#list .swipehint");
      out.rows = document.querySelectorAll("#list .swipe").length;

      /* a vertical drag is a scroll, not a swipe */
      await drag("pl1", 4, 70);
      out.afterScroll = { status: state.txns.find(t => t.id === "pl1").status, open: wrapOf("pl1").classList.contains("open") };

      /* a short right swipe springs back; a long one stands open on Delete */
      await drag("pl1", 30, 0);
      out.shortOpen = wrapOf("pl1").classList.contains("open");
      await drag("pl1", 130, 0);
      out.longOpen = wrapOf("pl1").classList.contains("open");
      out.delShown = getComputedStyle(wrapOf("pl1").querySelector(".sw-left")).opacity;
      out.delColour = getComputedStyle(wrapOf("pl1").querySelector(".sw-left")).backgroundColor;
      out.paidColour = getComputedStyle(wrapOf("pl1").querySelector(".sw-right")).backgroundColor;
      /* tapping the row while open only closes it (a finger lifts and taps again, not at once) */
      await wait(400);
      wrapOf("pl1").querySelector(".row > button").click(); await wait(50);
      out.tapClosed = !wrapOf("pl1").classList.contains("open");
      out.editorOpened = !$("#shEntry").hidden && $("#shEntry").classList.contains("open");

      /* Delete asks, and No keeps it */
      await drag("pl1", 130, 0);
      wrapOf("pl1").querySelector(".sw-del").click(); await wait(80);
      out.askTitle = $("#cfTitle").textContent;
      $("#cfNo").click(); await wait(80);
      out.keptOnNo = !!state.txns.find(t => t.id === "pl1");

      /* a long left swipe pays it, with no tick in sight */
      await drag("pl1", -260, 0); await wait(120);
      out.paid = state.txns.find(t => t.id === "pl1").status;

      /* a scheduled one asks when; Cancel leaves it planned and the row back in place */
      await drag("pl2", -260, 0); await wait(120);
      out.whenTitle = $("#cfTitle").textContent;
      $("#cfNo").click(); await wait(300);
      out.ruledStill = state.txns.find(t => t.id === "pl2").status;
      out.ruledBack = wrapOf("pl2").querySelector(".row").style.transform;

      /* on the Filled tab the paid one says so, where the tick was */
      filter = "done"; render(); await wait(50);
      const badge = wrapOf("pl1").querySelector(".pill.paid");
      out.label = badge.textContent;
      out.badgeTick = !!badge.querySelector("svg");
      out.incomeLabel = [...document.querySelectorAll("#list .pill.paid")].map(n => n.textContent).find(t => t === "Received");
      out.xferLabel = document.querySelector("#list .pill.paid.rx") ? document.querySelector("#list .pill.paid.rx").textContent : "none";
      out.doneTicks = document.querySelectorAll("#list .tick").length;
      out.noHint = !$("#list .swipehint");

      /* left on a paid one puts it back to planned */
      await drag("pl1", -260, 0); await wait(120);
      out.unpaid = state.txns.find(t => t.id === "pl1").status;

      /* and Delete, confirmed, removes it */
      filter = "all"; render(); await wait(50);
      await drag("pl1", 130, 0);
      wrapOf("pl1").querySelector(".sw-del").click(); await wait(80);
      $("#cfYes").click(); await wait(120);
      out.deleted = !state.txns.find(t => t.id === "pl1");

      /* a plain tap still opens the entry */
      const any = document.querySelector("#list .swipe .row > button");
      any.click(); await wait(200);
      out.tapOpens = $("#shEntry").classList.contains("open") || !$("#shEntry").hidden;
      sheetClose();
      filter = "all";
      document.querySelector('#viewTog [data-view="dash"]').click();
      __T.restore();
      return out;
    });
    assert.equal(r.ticks, 0, "no tick on planned rows");
    assert.equal(r.hint, true);
    assert.ok(r.rows >= 3);
    assert.deepEqual(r.afterScroll, { status:"planned", open:false });
    assert.equal(r.shortOpen, false);
    assert.equal(r.longOpen, true);
    assert.equal(r.delShown, "1");
    assert.equal(r.delColour, "rgb(163, 32, 26)", "Delete sits on a deep red");
    assert.equal(r.paidColour, "rgb(14, 107, 66)", "Paid sits on a deep green");
    assert.equal(r.tapClosed, true);
    assert.equal(r.editorOpened, false, "the tap closed the row instead of opening the entry");
    assert.equal(r.askTitle, "Delete this entry?");
    assert.equal(r.keptOnNo, true);
    assert.equal(r.paid, "done");
    assert.equal(r.whenTitle, "When was it paid?");
    assert.equal(r.ruledStill, "planned");
    assert.equal(r.ruledBack, "");
    assert.equal(r.label, "Paid", "a badge, and no date in it");
    assert.equal(r.badgeTick, true);
    assert.equal(r.incomeLabel, "Received");
    assert.equal(r.doneTicks, 0);
    assert.equal(r.noHint, true);
    assert.equal(r.unpaid, "planned");
    assert.equal(r.deleted, true);
    assert.equal(r.tapOpens, true);
  }},

  { name: "help: questions find the new answers, nothing still speaks of the tick, every info bubble opens", async run(pg){
    const r = await pg.fn(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const out = {};
      askOpen(); await wait(150);
      /* typed the way a person would ask, matched to the topic that answers it */
      const asks = {
        "where is the tick": "Swipe the entry's row to the left",
        "how do I swipe to delete": "a red Delete appears",
        "show the balance line": "Under Balance line, tap On.",
        "line chart in reports": "Tap the small chart button",
        "add my date of birth": "pick the year from the grid",
        "set a username and password": "Under Log in with",
        "I forgot my password": "Answer your security question"
      };
      out.found = {};
      for (const q of Object.keys(asks)){
        askAnswer(q); await wait(30);
        out.found[q] = document.querySelector("#askOut").textContent.includes(asks[q]);
      }
      /* every answer, built: none may still send anyone to a tick or a circle */
      out.stale = ASK_TOPICS.filter(t => {
        let a; try{ a = t.build(); }catch(e){ return false; }
        const text = [a.title, a.where].concat(a.steps || [], a.after || [], a.body || []).join(" ");
        return /tick it off|ticked off|ticked-off|the circle|tap the circle|tick an entry/i.test(text);
      }).map(t => t.q);
      sheetClose();
      /* the info bubbles: each opens with its title and something to read */
      out.bubbles = {};
      for (const id of ["lockKindInfo", "balLineInfo", "pfInfo", "notifInfo"]){
        document.getElementById(id).click(); await wait(30);
        out.bubbles[id] = { title: document.querySelector("#ifTitle").textContent,
                            long: document.querySelector("#ifBody").textContent.length > 200,
                            tick: /ticking/i.test(document.querySelector("#ifBody").textContent) };
        hideInfoSheet();
      }
      return out;
    });
    Object.entries(r.found).forEach(([q, ok]) => assert.equal(ok, true, "no answer for: " + q));
    assert.deepEqual(r.stale, [], "help still speaks of ticking");
    assert.deepEqual(r.bubbles.lockKindInfo, { title:"Logging in", long:true, tick:false });
    assert.deepEqual(r.bubbles.balLineInfo, { title:"The balance line", long:true, tick:false });
    assert.deepEqual(r.bubbles.pfInfo, { title:"Your profile", long:true, tick:false });
    assert.equal(r.bubbles.notifInfo.tick, false, "the reminders bubble no longer says ticking");
  }},

  { name: "command line: one line adds an expense, income or transfer, or asks a question", async run(pg){
    const r = await pg.fn(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      __T.useBook();
      const today = todayISO();
      const pick = (q) => { const x = cmdParse(q, today); return x.kind === "entry" ? Object.assign({ kind:"entry" }, x.txn) : x; };
      const out = {
        lidl: pick("exp 25 euro on lidl"),
        rewe: pick("expense 12,50 rewe yesterday from cash"),
        paypal: pick("spent 8,90 dm via paypal"),
        salary: pick("income 3200 salary"),
        xfer: pick("transfer 200 from giro to cash"),
        xferDef: pick("transfer 50 to cash"),
        xferHalf: pick("transfer 50 to giro"),
        noAmt: pick("exp lidl"),
        q1: pick("salary for Aug").kind,
        q2: pick("how much did I spend in 2026").kind,
        q3: pick("expenses 2026").kind,
        q4: pick("what is my balance?").kind,
        euroOnly: pick("25 euro lidl")
      };
      /* through the box: saved, then undone */
      const n0 = state.txns.length;
      document.querySelector("#cmdQ").value = "exp 25 euro on lidl";
      document.querySelector("#cmdGo").click(); await wait(30);
      out.added = state.txns.length - n0;
      out.cleared = document.querySelector("#cmdQ").value;
      out.toast = document.querySelector("#toast").textContent;
      document.querySelector("#toast .toast-act").click(); await wait(30);
      out.undone = state.txns.length - n0;
      __T.restore();
      return out;
    });
    const has = (o, want) => Object.entries(want).forEach(([k, v]) => assert.equal(o[k], v, k + " of " + JSON.stringify(o)));
    has(r.lidl, { kind:"entry", type:"expense", amount:2500, category:"groceries_de", note:"Lidl", date:"2026-10-14", status:"done", account:"a1", fromAccount:null });
    has(r.rewe, { kind:"entry", type:"expense", amount:1250, category:"groceries_de", date:"2026-10-13", account:"a2" });
    has(r.paypal, { kind:"entry", type:"expense", amount:890, category:"groceries_de", account:"a3" });
    has(r.salary, { kind:"entry", type:"income", amount:320000, category:"salary", account:"a1" });
    has(r.xfer, { kind:"entry", type:"transfer", amount:20000, category:null, fromAccount:"a1", account:"a2" });
    has(r.xferDef, { kind:"entry", type:"transfer", fromAccount:"a1", account:"a2" });
    has(r.xferHalf, { kind:"open", type:"transfer", amount:5000, account:"a1" });
    has(r.noAmt, { kind:"open", type:"expense", amount:null });
    assert.equal(r.q1, "ask"); assert.equal(r.q2, "ask"); assert.equal(r.q3, "ask"); assert.equal(r.q4, "ask");
    has(r.euroOnly, { kind:"entry", type:"expense", amount:2500, category:"groceries_de" });
    assert.equal(r.added, 1, "the box saves it");
    assert.equal(r.cleared, "", "and empties itself");
    assert.match(r.toast, /Expense saved/);
    assert.equal(r.undone, 0, "Undo takes it back");
  }},

  { name: "command line help closes by ×, a slide down or a tap outside; the full helper adds, goes and answers", async run(pg){
    const r = await pg.fn(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const $q = s => document.querySelector(s);
      __T.useBook();
      setPanel("dash");
      const out = {};
      const help = $q("#cmdHelpBox");
      $q("#cmdHelp").click(); await wait(20);
      out.opened = !help.hidden;
      $q("#cmdHelpX").click(); await wait(20);
      out.byX = help.hidden;
      $q("#cmdHelp").click(); await wait(20);
      const head = $q(".cmdhelp-head").getBoundingClientRect();
      const at = (type, y) => help.dispatchEvent(new PointerEvent(type, { bubbles:true, pointerId:1, clientX:head.x + 30, clientY:y }));
      $q(".cmdhelp-head").dispatchEvent(new PointerEvent("pointerdown", { bubbles:true, pointerId:1, clientX:head.x + 30, clientY:head.y + 8 }));
      for (let i = 1; i <= 10; i++) at("pointermove", head.y + 8 + i * 10);
      at("pointerup", head.y + 108); await wait(400);   /* a person's next tap, not the slide's own */
      out.bySlide = help.hidden;
      $q("#cmdHelp").click(); await wait(20);
      document.body.dispatchEvent(new PointerEvent("pointerdown", { bubbles:true }));
      out.byOutside = help.hidden;

      /* the full helper: the whole screen, its own line at the foot */
      $q("#cmdHelp").click(); await wait(20);
      $q("#cmdMore").click(); await wait(350);
      const sh = $q("#shAsk").getBoundingClientRect();
      /* measured by size: the slide in is not played in a page nobody watches */
      out.full = Math.round(sh.height) >= innerHeight - 1 && getComputedStyle($q("#shAsk")).borderTopLeftRadius === "0px";
      out.barAtFoot = $q("#askQ").getBoundingClientRect().bottom > innerHeight - 90;
      out.mic = !!$q("#askMic");
      const n0 = state.txns.length;
      $q("#askQ").value = "exp 14 celik center"; $q("#askGo").click(); await wait(30);
      const t = state.txns[state.txns.length - 1];
      out.added = state.txns.length - n0;
      out.cat = t.category;
      out.saidSo = $q("#askOut h4").textContent;
      out.stillOpen = openSheet === "#shAsk";
      [...$q("#askOut").querySelectorAll("button")].find(b => /Undo/.test(b.textContent)).click(); await wait(30);
      out.undone = state.txns.length - n0;
      $q("#askQ").value = "salary for Aug"; $q("#askGo").click(); await wait(30);
      out.answered = /Salary/.test($q("#askOut h4").textContent);
      $q("#askQ").value = "go calculator"; $q("#askGo").click(); await wait(30);
      out.went = panel;
      out.closed = openSheet === null;
      setPanel("dash");
      __T.restore();
      return out;
    });
    assert.deepEqual(r, { opened:true, byX:true, bySlide:true, byOutside:true, full:true, barAtFoot:true, mic:true,
      added:1, cat:"groceries_de", saidSo:"Expense saved", stillOpen:true, undone:0, answered:true, went:"calc", closed:true });
  }},

  { name: "dashboard: the first screen ends at the command line — the room left goes to the gaps, chips and cards, a panel hides the line", async run(pg){
    const r = await pg.fn(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const $q = s => document.querySelector(s);
      __T.useBook();
      setPanel("dash");
      if (dashOpen) dashToggle(dashOpen);
      const hadLine = state.balLine;
      const shorten = () => { $$("#viewDash .demobar").forEach(b => { b.hidden = true; }); dashState = ""; dashFill(); };
      shorten(); await wait(30);
      const v = k => parseFloat(document.documentElement.style.getPropertyValue(k)) || 0;
      /* how much is shared out in all: gaps, padding and the chips' height */
      const spreadOf = () => v("--dash-gap") + v("--dash-pad") + v("--dash-chip");
      /* taller than the screen, with the balance line on: nothing shared out, the page scrolls */
      const tall = { spread: spreadOf(), scrolls: document.scrollingElement.scrollHeight > innerHeight };
      state.balLine = false; render(); shorten(); await wait(500);   /* the smooth scroll back to the top settles */
      /* the fit follows the page a frame later: measure once it has held still
         for a few frames, as a person looking at it would */
      const settled = async () => {
        const frame = () => new Promise(r => requestAnimationFrame(() => r()));
        let prev = null, same = 0;
        for (let i = 0; i < 60 && same < 4; i++){
          await frame();
          const g = Math.round($q("#cmdDock").getBoundingClientRect().top - [...document.querySelectorAll("#viewDash > *")].filter(e => e.offsetHeight).pop().getBoundingClientRect().bottom);
          same = g === prev ? same + 1 : 0; prev = g;
        }
      };
      await settled();
      const last = () => [...document.querySelectorAll("#viewDash > *")].filter(e => e.offsetHeight).pop();
      const gap = () => Math.round($q("#cmdDock").getBoundingClientRect().top - last().getBoundingClientRect().bottom);
      const sp = spreadOf();
      const out = { spread: sp, gapOk: Math.abs(gap() - (12 + v("--dash-gap"))) <= 5,   /* the same as the gaps between the cards */
                    scrolls: document.scrollingElement.scrollHeight > innerHeight,
                    noCard: !$q("#dashLatest") };
      /* held still while it fits: a swipe cannot move it */
      out.held = document.documentElement.classList.contains("dash-fit");
      scrollTo(0, 200); await wait(30);
      out.stays = scrollY === 0;
      dashToggle("health"); await wait(400);
      out.released = !document.documentElement.classList.contains("dash-fit");
      out.panelHides = getComputedStyle($q("#cmdDock")).display === "none" && spreadOf() === 0;
      dashToggle("health"); await wait(400);     /* the panel's smooth scroll settles first */
      await settled();
      /* the spacing is back, and the dashboard again ends just above the line */
      out.back = spreadOf() > 0 && Math.abs(gap() - (12 + v("--dash-gap"))) <= 5 && document.scrollingElement.scrollHeight <= innerHeight;
      out.loose = v("--dash-gap") <= 8;
      out.tall = tall;
      state.balLine = hadLine; render();
      __T.restore();
      return out;
    });
    assert.ok(r.spread > 0, "a short dashboard shares out its room");
    assert.ok(r.gapOk, "and ends just above the line");
    assert.equal(r.scrolls, false, "without scrolling");
    assert.ok(r.noCard, "and no Latest entries card");
    assert.ok(r.panelHides, "a panel hides the line and takes the spacing back");
    assert.equal(r.back, true, "closing it puts both back");
    assert.deepEqual(r.tall, { spread:0, scrolls:true }, "a long page is left as it is");
  }},

  { name: "undo: a swiped delete comes back where it was, a swiped payment goes back to planned", async run(pg){
    const r = await pg.fn(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const $q = s => document.querySelector(s);
      __T.useBook();
      state.txns.push({ id:"u1", type:"expense", amount:4200, category:"groceries", status:"planned", date:"2026-10-12",
                        account:"a1", fromAccount:null, note:"Undo me", ruleId:"r-u" });
      view = periodOf("2026-10-14");
      $q('#viewTog [data-view="entries"]').click();
      filter = "planned"; render(); await wait(50);
      const wrapOf = id => $('#list .swipe[data-id="' + id + '"]');
      const drag = async (id, dx) => {
        const w = wrapOf(id), b = w.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
        const ev = (type, cx) => w.dispatchEvent(new PointerEvent(type, { bubbles:true, cancelable:true, pointerId:9, button:0, isPrimary:true, clientX:cx, clientY:y }));
        ev("pointerdown", x);
        for (let k = 1; k <= 6; k++){ ev("pointermove", x + dx * k / 6); await wait(10); }
        ev("pointerup", x + dx); await wait(80);
      };
      const out = {};
      const at = state.txns.findIndex(t => t.id === "u1");
      await drag("u1", 130);
      wrapOf("u1").querySelector(".sw-del").click(); await wait(80);
      out.askMsg = $q("#cfMsg").textContent;
      $q("#cfYes").click(); await wait(120);
      out.gone = !state.txns.some(t => t.id === "u1");
      out.skipped = state.skips.includes("r-u|2026-10-12");
      const undoBtn = $q("#toast .toast-act");
      out.toast = $q("#toast").textContent;
      undoBtn.click(); await wait(120);
      out.back = state.txns.findIndex(t => t.id === "u1") === at;
      out.unskipped = !state.skips.includes("r-u|2026-10-12");
      out.restored = $q("#toast").textContent;
      /* paid with a swipe (it is from a schedule, so it asks when: keep the slot's day), then undone */
      await drag("u1", -260); await wait(100);
      $q("#cfAlt").click(); await wait(150);
      out.paid = state.txns.find(t => t.id === "u1").status;
      $q("#toast .toast-act").click(); await wait(120);
      const u = state.txns.find(t => t.id === "u1");
      out.after = [u.status, u.date];
      __T.restore();
      filter = "all";
      $q('#viewTog [data-view="dash"]').click();
      return out;
    });
    assert.match(r.askMsg, /undo it straight after/);
    assert.equal(r.gone, true); assert.equal(r.skipped, true);
    assert.match(r.toast, /^Entry deleted\s*Undo$/);
    assert.equal(r.back, true, "back at the same place in the book");
    assert.equal(r.unskipped, true, "and the schedule forgets the skip");
    assert.match(r.restored, /Entry restored/);
    assert.equal(r.paid, "done");
    assert.deepEqual(r.after, ["planned", "2026-10-12"]);
  }},

  { name: "forecast: the card's line is periodForecast, and the helper's sum says the same", async run(pg){
    const r = await pg.fn(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      __T.useBook();
      state.budgets = { dining:20000 };
      render(); await wait(50);
      const f = periodForecast();
      const out = { day: document.querySelector("#balFcDay").textContent, val: document.querySelector("#balFcVal").textContent,
                    want: fmt(f.value), wantDay: prettyDate(f.to) };
      document.querySelector("#balFc").click(); await wait(250);
      out.ask = document.querySelector("#askOut").textContent;
      sheetClose();
      __T.restore();
      return out;
    });
    assert.equal(r.day, r.wantDay);
    assert.equal(r.val, r.want);
    assert.ok(r.ask.includes("Bills still to pay") && r.ask.includes("Still left in your budgets"));
    assert.ok(r.ask.includes(r.want), "the helper's sum is the card's figure");
  }},

  { name: "bills & subscriptions: Settings opens the list, totals match subsTotals, a tap opens the bill; More keeps three", async run(pg){
    const r = await pg.fn(async () => {
      let out0;
      const wait = ms => new Promise(r => setTimeout(r, ms));
      __T.useBook();
      state.rules = [
        { id:"s1", type:"expense", amount:1299,  category:"subs",      freq:"monthly",   active:true, note:"Netflix", anchor:"2026-10-27" },
        { id:"s2", type:"expense", amount:21400, category:"insurance", freq:"quarterly", active:true, auto:true, note:"Haftpflicht", anchor:"2026-10-22" },
        { id:"s3", type:"expense", amount:999,   category:"subs",      freq:"monthly",   active:false, note:"Spotify", anchor:"2026-10-05" }];
      openMore(); await wait(200);
      out0 = [...document.querySelectorAll("#moreMenu .morerow")].map(b => b.dataset.more);
      sheetClose(); await wait(200);
      openSettings(); await wait(250);
      document.querySelector('#setMenu .setrow[data-pane="rules"]').click(); await wait(300);
      const t = subsTotals();
      const vals = [...document.querySelectorAll("#subsBody .subs-tot .v")].map(n => n.textContent);
      const out = { more: out0, vals, want:[fmt(t.month), fmt(t.year)], rows:[...document.querySelectorAll("#subsBody .subrow .s1")].map(n => n.textContent),
                    paused: document.querySelectorAll("#subsBody .subrow.off").length,
                    /* the amounts are drawn, not just present: a clash with the .sr class once hid them */
                    amtW: document.querySelector("#subsBody .subrow .sv").getBoundingClientRect().width };
      document.querySelectorAll("#subsBody .subrow")[0].click(); await wait(300);
      out.ruleOpen = document.querySelector("#shRule").classList.contains("open") || !document.querySelector("#shRule").hidden;
      sheetClose();
      __T.restore();
      return out;
    });
    assert.deepEqual(r.more, ["report", "about", "settings"], "More keeps three: Reports, What's new, Settings");
    assert.deepEqual(r.vals, r.want);
    assert.deepEqual(r.rows, ["Haftpflicht", "Netflix", "Spotify"], "biggest first, paused last");
    assert.equal(r.paused, 1);
    assert.ok(r.amtW > 40, "the amount column is visible, width " + r.amtW);
    assert.equal(r.ruleOpen, true);
  }},

  { name: "ledger search: every period, with the year, the tabs count the results, × brings the period back", async run(pg){
    const r = await pg.fn(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const $q = s => document.querySelector(s);
      __T.useBook();
      view = periodOf("2026-10-14");
      $q('#viewTog [data-view="entries"]').click(); filter = "all"; render(); await wait(50);
      const before = document.querySelectorAll("#list .swipe").length;
      const box = $q("#ledQ");
      box.value = "cash"; box.dispatchEvent(new Event("input", { bubbles:true })); await wait(250);
      const want = state.txns.filter(t => !isTransfer(t) && txnShown(t) && ledMatch(t, ["cash"])).length;
      const out = {
        before, rows: document.querySelectorAll("#list .swipe").length, want,
        periods: new Set([...document.querySelectorAll("#list .swipe")].map(w => periodOf(state.txns.find(t => t.id === w.dataset.id).date))).size,
        head: $q("#list .dayhead .d").textContent, res: $q("#list .lsres").textContent,
        cAll: +$q("#cAll").textContent, x: !$q("#ledQx").hidden };
      box.value = "nothing-like-this"; box.dispatchEvent(new Event("input", { bubbles:true })); await wait(250);
      out.none = $q("#list .empty h4").textContent;
      $q("#ledQx").click(); await wait(50);
      out.after = document.querySelectorAll("#list .swipe").length;
      out.cleared = box.value === "" && $q("#ledQx").hidden;
      $q('#viewTog [data-view="dash"]').click();
      __T.restore();
      return out;
    });
    assert.ok(r.want >= 8, "the Cash account has entries in many months: " + r.want);
    assert.equal(r.rows, r.want, "every match from every period is listed");
    assert.ok(r.periods > 3);
    assert.match(r.head, /2026$/, "headings carry the year");
    assert.equal(r.res, r.want + " found in all periods");
    assert.equal(r.cAll, r.want);
    assert.equal(r.x, true);
    assert.equal(r.none, "Nothing found");
    assert.equal(r.after, r.before, "clearing goes back to this period");
    assert.equal(r.cleared, true);
  }},

  { name: "copy an entry: same kind, category, account, amount and note, dated today; saved only on Save", async run(pg){
    const r = await pg.fn(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const $q = s => document.querySelector(s);
      __T.useBook();
      const src = state.txns.find(t => t.id === "t1");          /* 1.180 € groceries from Giro, 5 Mar */
      src.note = "Wocheneinkauf";
      const n = state.txns.length;
      openEntry(src); await wait(350);
      $q("#eCopy").click(); await wait(350);
      const out = { title: $q("#entryTitle").textContent, amt: $q("#eAmt").value, note: $q("#eNote").value,
                    date: $q("#eDate").value, cat: draft.category, acct: draft.account, type: draft.type,
                    notYet: state.txns.length === n };
      $q("#eSave").click(); await wait(150);
      const made = state.txns[state.txns.length - 1];
      out.added = state.txns.length - n;
      out.made = [made.type, made.amount, made.category, made.account, made.note, made.date, made.status];
      out.srcSame = [src.date, src.amount, src.note];
      __T.restore();
      return out;
    });
    assert.equal(r.title, "Copy of an entry");
    assert.deepEqual([r.amt, r.note, r.date, r.cat, r.acct, r.type], ["1180,00", "Wocheneinkauf", "2026-10-14", "groceries", "a1", "expense"]);
    assert.equal(r.notYet, true, "nothing is added before Save");
    assert.equal(r.added, 1);
    assert.deepEqual(r.made, ["expense", 118000, "groceries", "a1", "Wocheneinkauf", "2026-10-14", "done"]);
    assert.deepEqual(r.srcSame, ["2026-03-05", 118000, "Wocheneinkauf"], "the original is untouched");
  }},

  { name: "savings goals (in Accounts): create, add, take out, undo a removal, reach it, delete and undo — and nothing on the dashboard", async run(pg){
    const r = await pg.fn(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const $q = s => document.querySelector(s);
      __T.useBook();
      state.goals = [];
      render(); await wait(50);
      const out = {};
      out.inMore = !!$q('#moreMenu [data-more="goals"]');
      out.tile = !!$q('#setMenu .setrow[data-pane="goals"]');
      openSettings(); await wait(250);
      $q('#setMenu .setrow[data-pane="accounts"]').click(); await wait(300);
      out.empty = $q("#acctGoals").textContent;
      $q("#acctGoalNew").click(); await wait(300);
      $q("#gName").value = "Trip to India"; $q("#gTarget").value = "2.000";
      setDateVal("#gDue", "2027-06-30");
      $q("#gSave").click(); await wait(300);
      out.title = $q("#goalTitle").textContent;
      const amt = v => { $q("#gAmt").value = v; };
      amt("500"); $q("#gIn").click(); await wait(100);
      amt("100"); $q("#gOut").click(); await wait(100);
      const g = state.goals[0];
      out.adds = g.adds.map(a => a.amount);
      out.hero = $q("#goalBody .gh-v").textContent;
      /* remove the newest line, then undo */
      $q("#goalBody .ga-x").click(); await wait(100);
      out.afterRemove = g.adds.length;
      $q("#toast .toast-act").click(); await wait(100);
      out.afterUndo = g.adds.map(a => a.amount);
      /* Accounts lists it with its monthly line; the dashboard has no card or chip */
      out.acctLine = $q("#acctGoals .goalrow .gr-p") && $q("#acctGoals .goalrow .gr-p").textContent;
      out.wantLine = "≈ " + fmt(Math.ceil(160000 / 8)) + " a month until Jun 2027";
      out.onDash = !!$q("#viewDash .goalrow, #goalsCard, #dashBar .dchip[data-k=goals]");
      out.inAcct = [...document.querySelectorAll("#acctGoals .goalrow .gr-n")].map(n => n.textContent);
      /* reach it */
      amt("1.600"); $q("#gIn").click(); await wait(150);
      out.reached = $q("#goalBody .gh-s").textContent;
      /* delete, undo */
      [...$q("#goalBody").querySelectorAll("button")].find(b => b.textContent === "Delete goal").click(); await wait(150);
      $q("#cfYes").click(); await wait(200);
      out.gone = state.goals.length;
      $q("#toast .toast-act").click(); await wait(150);
      out.back = state.goals.length && state.goals[0].n;
      sheetClose();
      __T.restore();
      return out;
    });
    assert.equal(r.inMore, false, "not in More");
    assert.equal(r.tile, false, "no Settings tile of their own");
    assert.equal(r.empty, "No goals yet.");
    assert.equal(r.title, "Trip to India");
    assert.deepEqual(r.adds, [50000, -10000]);
    const ns = x => String(x).replace(/\s/g, " ");     /* fmt puts a non-breaking space before € */
    assert.equal(ns(r.hero), "400,00 € of 2.000,00 €");
    assert.equal(r.afterRemove, 1);
    assert.deepEqual(r.afterUndo, [50000, -10000]);
    assert.equal(ns(r.acctLine), ns(r.wantLine), "1 600 € over 8 months");
    assert.equal(r.onDash, false, "goals are not on the dashboard");
    assert.deepEqual(r.inAcct, ["Trip to India"], "listed under Settings › Accounts");
    assert.equal(r.reached, "Reached — well done!");
    assert.equal(r.gone, 0);
    assert.equal(r.back, "Trip to India");
  }},

  { name: "year summary: Reports › Year opens on last year, a chip switches, the figures are yearSummary's, the CSV is that year", async run(pg){
    const r = await pg.fn(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const $q = s => document.querySelector(s);
      __T.useBook();
      state.txns.push({ id:"y1", type:"expense", amount:1000, date:"2025-12-31", category:"education", status:"done", account:"a1", fromAccount:null, note:"" });
      state.txns.push({ id:"y2", type:"income", amount:500, date:"2026-01-01", category:"interest", status:"done", account:"a1", fromAccount:null, note:"" });
      taxYear = null;
      let out0;
      openReport(); await wait(300);
      out0 = { more: !!$q('#moreMenu [data-more="taxyear"]'), tabs: [...document.querySelectorAll("#repTabs button")].map(b => b.textContent) };
      $q('#repTabs [data-rtab="year"]').click(); await wait(200);
      out0.hidesRanges = getComputedStyle($q("#repRanges")).display === "none";
      out0.hidesBasis = getComputedStyle($q("#repBasisWrap")).display === "none";
      const pressed = () => $q('#repPane_year .tx-years [aria-pressed="true"]').textContent;
      const out = Object.assign(out0, { opened: pressed(), want: String(new Date().getFullYear() - 1) });
      [...document.querySelectorAll("#repPane_year .tx-years button")].find(b => b.textContent === "2026").click(); await wait(100);
      const ys = yearSummary(2026);
      out.now = pressed();
      out.tot = [...document.querySelectorAll("#repPane_year .tx-tot .v")].map(n => n.textContent);
      out.wantTot = [fmt(ys.inc), fmt(ys.out), fmt(ys.net)];
      out.rows = document.querySelectorAll("#repPane_year .txrow").length;
      out.wantRows = ys.income.length + ys.expense.length;
      out.hint = [...document.querySelectorAll("#repPane_year .txrow")].find(r => /Interest/.test(r.textContent)).querySelector("small.hint").textContent;
      /* the download: catch what would be saved */
      const real = saveBlob; let got = null;
      saveBlob = (blob, name) => { got = { name, size: blob.size }; };
      const csvBlobText = buildEntriesCsv(state.txns.filter(t => t.date.slice(0, 4) === "2026"));
      [...document.querySelectorAll("#repPane_year button")].find(b => /as CSV$/.test(b.textContent)).click(); await wait(100);
      saveBlob = real;
      out.file = got && got.name;
      out.size = got && got.size === new Blob([csvBlobText]).size;
      repSetTab("chart");
      sheetClose();
      __T.restore();
      return out;
    });
    assert.equal(r.more, false, "no longer under More");
    assert.deepEqual(r.tabs, ["Chart", "Details", "Year"]);
    assert.equal(r.hidesRanges, true, "the stretch chips step aside: a year is 1 Jan – 31 Dec");
    assert.equal(r.hidesBasis, true);
    assert.equal(r.opened, r.want, "opens on last year, the one you file for");
    assert.equal(r.now, "2026");
    assert.deepEqual(r.tot, r.wantTot);
    assert.equal(r.rows, r.wantRows);
    assert.equal(r.hint, "Kapitalerträge: Anlage KAP");
    assert.equal(r.file, "panappai-2026.csv");
    assert.equal(r.size, true, "the file is exactly that year's entries");
  }},

  { name: "bills & subscriptions replaces recurring entries: Settings opens it, income and transfers have sections, + adds, back returns", async run(pg){
    const r = await pg.fn(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const $q = s => document.querySelector(s);
      __T.useBook();
      state.rules = [
        { id:"b1", type:"expense",  amount:118000, category:"rent",   freq:"monthly", active:true,  note:"Miete", anchor:"2026-10-01", account:"a1" },
        { id:"b2", type:"income",   amount:320000, category:"salary", freq:"monthly", active:true,  note:"Gehalt", anchor:"2026-10-01", account:"a1" },
        { id:"b3", type:"transfer", amount:20000,  category:null,     freq:"monthly", active:true,  note:"", anchor:"2026-10-20", account:"a2", fromAccount:"a1" },
        { id:"b4", type:"income",   amount:25000,  category:"kindergeld", freq:"monthly", active:false, note:"Kindergeld", anchor:"2026-10-05", account:"a1" }];
      const out = { oldSheet: !!$q("#shRules") };
      openSettings(); await wait(250);
      const row = $q('#setMenu .setrow[data-pane="rules"]');
      out.rowTitle = row.querySelector("b").textContent;
      row.click(); await wait(300);
      out.open = $q("#shSubs").classList.contains("open");
      out.heads = [...document.querySelectorAll("#subsBody .subs-h")].map(n => n.textContent);
      out.names = [...document.querySelectorAll("#subsBody .subrow .s1")].map(n => n.textContent);
      out.income = $q("#subsBody .subrow .sa.in") && $q("#subsBody .subrow .sa.in").textContent;
      $q("#subsAdd").click(); await wait(300);
      out.editor = $q("#shRule").classList.contains("open");
      $q("#ruleBack").click(); await wait(300);
      out.back = $q("#shSubs").classList.contains("open");
      sheetClose();
      __T.restore();
      return out;
    });
    assert.equal(r.oldSheet, false, "the Recurring entries sheet is gone");
    assert.equal(r.rowTitle, "Bills & subscriptions");
    assert.equal(r.open, true);
    assert.deepEqual(r.heads, ["Running", "Repeating income", "Repeating transfers", "Paused — not counted"]);
    assert.deepEqual(r.names, ["Miete", "Gehalt", "Giro → Cash", "Kindergeld"]);
    assert.match(String(r.income).replace(/\s/g, " "), /^\+3\.200,00 €$/);
    assert.equal(r.editor, true, "+ opens the editor");
    assert.equal(r.back, true, "the editor's back arrow returns here");
  }},

  { name: "dashboard: Health is the middle of five chips in every period, and every panel starts closed", async run(pg){
    const r = await pg.fn(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const $q = s => document.querySelector(s);
      __T.useBook();
      view = periodOf("2026-10-14"); render(); await wait(50);
      const chips = () => [...document.querySelectorAll("#dashBar .dchip")];
      /* a period still to come keeps all five chips, Health in the middle */
      view = periodOf(addDays(todayISO(), 62)); render(); await wait(50);
      const future = { keys: chips().map(c => c.dataset.k), note: $q("#nsNote").textContent,
                       count: $q("#nsCount").textContent, spendEmpty: $q("#breakdown .card .bc-foot") && $q("#breakdown .card .bc-foot").textContent, allToCome: $q("#nsDays .ns-d") && !$q("#nsDays .ns-d:not(.future)") };
      view = periodOf("2026-10-14"); render(); await wait(50);
      const out = {
        future,
        initial: dashOpen,
        keys: chips().map(c => c.dataset.k),
        open: chips().filter(c => c.getAttribute("aria-expanded") === "true").map(c => c.dataset.k),
        shown: $q("#viewDash .monthstrip-wrap").classList.contains("dash-on")
      };
      dashToggle("health"); await wait(30);
      out.opened = $q('#dashBar .dchip[data-k="health"]').getAttribute("aria-expanded") === "true" &&
                   $q("#viewDash .monthstrip-wrap").classList.contains("dash-on");
      dashToggle("health"); await wait(30);
      out.closed = !$q('#dashBar .dchip[data-k="health"]').getAttribute("aria-expanded").includes("true");
      __T.restore();
      return out;
    });
    assert.deepEqual(r.future.keys, ["flow", "budget", "health", "nospend", "spend"], "a future period keeps five chips");
    assert.equal(r.future.note, "Not started yet");
    assert.equal(r.future.count, "0");
    assert.equal(r.future.spendEmpty, "Nothing spent in this period.");
    assert.ok(r.future.allToCome, "every dot of a future period is still to come");
    assert.equal(r.initial, null, "no panel is open on load, Health included");
    assert.deepEqual(r.keys, ["flow", "budget", "health", "nospend", "spend"], "five chips, Health in the middle");
    assert.deepEqual(r.open, []);
    assert.ok(!r.shown, "the Health panel is folded away");
    assert.ok(r.opened, "a tap opens it");
    assert.ok(r.closed, "and another closes it");
  }},

  { name: "status words follow the kind: Paid, Received, Transferred — sheet, save button, badge and swipe", async run(pg){
    const r = await pg.fn(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const $q = s => document.querySelector(s);
      __T.useBook();
      const sheet = () => ({
        shown: !$q("#eStatusWrap").hidden,
        btns: [...document.querySelectorAll("#eStatus button")].filter(b => !b.hidden).map(b => b.textContent.trim()),
        pressed: $q('#eStatus [aria-pressed="true"]') && $q('#eStatus [aria-pressed="true"]').textContent.trim(),
        save: $q("#eSave").textContent.trim() });
      const out = {};
      openEntry(null, "expense"); await wait(300); out.expense = sheet();
      $q('#eType [data-v="income"]').click(); await wait(50); out.income = sheet();
      $q('#eType [data-v="transfer"]').click(); await wait(50); out.transfer = sheet();
      $q('#eType [data-v="expense"]').click(); await wait(50); out.back = sheet();
      sheetClose(); await wait(200);
      openEntry(state.txns.find(t => t.id === "t1")); await wait(300);
      out.editSave = $q("#eSave").textContent.trim();
      sheetClose(); await wait(200);
      /* rows: a settled transfer's badge, a planned income's swipe */
      state.txns.push({ id:"p1", type:"income", amount:9900, category:"salary", status:"planned", date:"2026-10-12",
                        account:"a1", fromAccount:null, note:"Bonus" });
      view = periodOf("2026-10-14");
      $q('#viewTog [data-view="entries"]').click(); filter = "all"; render(); await wait(50);
      const w = id => $q('#list .swipe[data-id="' + id + '"]');
      out.incomeSwipe = w("p1").querySelector(".sw-right span").textContent;
      filter = "transfer"; render(); await wait(50);        /* transfers have their own tab */
      const xferRow = $q("#list .swipe");
      out.xferBadge = xferRow && xferRow.querySelector(".pill.paid").textContent;
      filter = "all";
      $q('#viewTog [data-view="dash"]').click();
      __T.restore();
      return out;
    });
    assert.deepEqual(r.expense,  { shown:true, btns:["Paid", "Planned"],     pressed:"Paid",        save:"Save expense" });
    assert.deepEqual(r.income,   { shown:true, btns:["Received", "Planned"], pressed:"Received",    save:"Save income" });
    assert.deepEqual(r.transfer, { shown:true, btns:["Transferred"],          pressed:"Transferred", save:"Save transfer" });
    assert.deepEqual(r.back,     { shown:true, btns:["Paid", "Planned"],     pressed:"Paid",        save:"Save expense" });
    assert.equal(r.editSave, "Save changes", "an edit keeps its own label");
    assert.equal(r.xferBadge, "Transferred");
    assert.equal(r.incomeSwipe, "Received");
  }},

  { name: "backup round trip: out as JSON, back through restore, nothing lost", async run(pg){
    const r = await pg.fn(() => {
      __T.useBook();
      const out = JSON.stringify(state);
      const back = stateFromPayload(JSON.parse(out));
      const diff = Object.keys(JSON.parse(out)).filter(k =>
        JSON.stringify(JSON.parse(out)[k]) !== JSON.stringify(back[k]));
      __T.restore();
      return { diff, txns: back.txns.length, accts: back.accounts.map(a => a.start ? a.start.amount : null) };
    });
    assert.deepEqual(r.diff, []);
    assert.equal(r.txns, 50);
    assert.deepEqual(r.accts, [500000, 20000, null]);
  }},

  { name: "German: the dashboard has no English left in the new parts", async run(pg){
    await pg.eval('localStorage.setItem("panappai.lang", "de")');
    await pg.goto("/?de=" + Date.now());
    const r = await pg.fn(async () => {
      __T.useBook();
      document.querySelectorAll("#balLineChart .bl-hit")[2]
        .dispatchEvent(new MouseEvent("click", { bubbles:true }));
      await new Promise(r => setTimeout(r, 400));     /* the dictionary swaps on the next tick */
      document.getElementById("balLineInfo").click();
      await new Promise(r => setTimeout(r, 100));
      const infoDe = document.querySelector("#ifTitle").innerText + " | " + document.querySelector("#ifBody").innerText;
      hideInfoSheet();
      askOpen(); await new Promise(r => setTimeout(r, 150));
      askAnswer("swipe left");
      await new Promise(r => setTimeout(r, 300));
      const askDe = document.querySelector("#askOut").innerText;
      sheetClose();
      openSettings(); await new Promise(r => setTimeout(r, 400));
      setDateVal("#pfDob", "1990-05-17"); renderProfileAge();
      await new Promise(r => setTimeout(r, 100));
      const age = document.querySelector("#pfAge").textContent;
      const row = document.querySelector("#cfgBalLine").closest(".cfgrow");
      repDrawBars(); await new Promise(r => setTimeout(r, 100));
      const sw = document.querySelector("#repBarsMode").getAttribute("aria-label");
      const out = { val: document.querySelector("#balLineVal").innerText,
                    note: document.querySelector("#balLineNote").innerText,
                    k: document.querySelector(".bal-k").innerText,
                    cfg: row.querySelector(".cf-t b").innerText,
                    btns: [...row.querySelectorAll(".toggle2 button")].map(b => b.innerText), sw, age, infoDe, askDe };
      sheetClose();
      __T.restore();
      return out;
    });
    await pg.eval('localStorage.removeItem("panappai.lang")');
    await pg.goto("/?en=" + Date.now());
    assert.match(r.val, /^Ende Mai 2026/);
    assert.match(r.note, /^Gestrichelt/);
    assert.doesNotMatch(r.k, /account now/i);
    assert.equal(r.cfg, "Saldoverlauf");
    assert.deepEqual(r.btns, ["Aus", "An"]);
    assert.equal(r.sw, "Als Liniendiagramm zeigen");
    assert.equal(r.age, "36 Jahre alt");
    assert.match(r.infoDe, /^Der Saldoverlauf \| Eine Linie unter/);
    assert.match(r.askDe, /Wische die Zeile des Eintrags nach links/);
    assert.doesNotMatch(r.askDe, /Swipe the entry/);
  }}
];

tests.push({ name: "ledger: a sideways swipe off the rows changes tab; rows, scrollers and edges keep theirs", async run(pg){
  const r = await pg.fn(async () => {
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const $q = s => document.querySelector(s);
    __T.useBook();
    /* the book's period, not the real one: the on-row swipe needs a row to
       land on, and the real period has none in the book once it moves past
       October */
    const keepView = view;
    view = periodOf("2026-10-14");
    setPanel("entries");
    filter = "all"; typeFilter = null; render();
    await wait(100);

    /* a finger down at (x0,y0), along to (x1,y1), lifted there */
    const swipe = async (target, x0, y0, x1, y1) => {
      const tp = (x, y) => new Touch({ identifier: 1, target, clientX: x, clientY: y });
      const fire = (type, x, y) => target.dispatchEvent(new TouchEvent(type, {
        bubbles: true, cancelable: true,
        touches: type === "touchend" ? [] : [tp(x, y)],
        targetTouches: type === "touchend" ? [] : [tp(x, y)],
        changedTouches: [tp(x, y)] }));
      fire("touchstart", x0, y0);
      fire("touchmove", (x0 + x1) / 2, (y0 + y1) / 2);
      fire("touchmove", x1, y1);
      fire("touchend", x1, y1);
      await wait(60);
      return filter;
    };
    const tabOn = () => $q('#viewEntries .seg [aria-selected="true"]').dataset.f;
    const list = $q("#list");
    const out = {};

    out.left1 = await swipe(list, 300, 400, 140, 410);
    out.selected = tabOn();
    out.slid = list.classList.contains("slide-l");
    out.left2 = await swipe(list, 300, 400, 140, 400);
    out.left3 = await swipe(list, 300, 400, 140, 400);
    out.pastEnd = await swipe(list, 300, 400, 140, 400);       /* Transfers is the last */
    out.right1 = await swipe(list, 120, 400, 300, 400);
    out.vertical = await swipe(list, 200, 500, 150, 250);      /* a scroll, not a swipe */
    out.short = await swipe(list, 200, 400, 160, 400);         /* too little to count */
    out.edge = await swipe(list, 10, 400, 200, 400);           /* the browser's back swipe */
    const row = $q("#list .swipe");
    out.onRow = row ? await swipe(row, 300, 400, 140, 400) : "no row";
    const search = $q("#ledQ");
    out.onSearch = await swipe(search, 300, 400, 140, 400);

    /* another screen is left alone */
    setPanel("dash");
    out.otherPanel = await swipe($q("#viewDash"), 300, 400, 140, 400);
    setPanel("entries");

    view = keepView;
    filter = "all"; render();
    __T.restore();
    return out;
  });
  assert.equal(r.left1, "planned");
  assert.equal(r.selected, "planned");
  assert.equal(r.slid, true);
  assert.equal(r.left2, "done");
  assert.equal(r.left3, "transfer");
  assert.equal(r.pastEnd, "transfer");
  assert.equal(r.right1, "done");
  assert.equal(r.vertical, "done");
  assert.equal(r.short, "done");
  assert.equal(r.edge, "done");
  assert.equal(r.onRow, "done");
  assert.equal(r.onSearch, "done");
  assert.equal(r.otherPanel, "done");
}});

tests.push({ name: "barcode scanner inbox: list items and euro expenses come in once, the rest is dropped, Undo takes them back", async run(pg){
  const r = await pg.fn(async () => {
    const wait = ms => new Promise(r => setTimeout(r, ms));
    __T.useBook();
    const keep = localStorage.getItem("panappai.inbox");
    const before = { txns: state.txns.length, de: state.shop.lists.de.length, ins: state.shop.lists.in.length };
    const put = a => localStorage.setItem("panappai.inbox", JSON.stringify(a));
    put([
      { id:"s1", kind:"shop", list:"de", name:"Ritter Sport Nuss", price:149, barcode:"4000417025005" },
      { id:"s2", kind:"shop", list:"in", name:"Maggi Masala Noodles", price:0 },
      { id:"e1", kind:"expense", name:"Milch 1 l", price:119, currency:"EUR", date:"2025-01-10", shop:"REWE" },
      { id:"e2", kind:"expense", name:"Atta 5 kg", price:28500, currency:"INR", date:"2026-11-10" },  /* rupees: not for this book */
      { id:"b1", kind:"expense", name:"No date", price:100, currency:"EUR", date:"2026-02-31" },        /* no such day */
      { id:"b2", kind:"shop", list:"fr", name:"Wrong list" },
      { kind:"shop", list:"de", name:"No id" },
      "junk"
    ]);
    const n = scannerInboxImport();
    const out = { n };
    out.de = state.shop.lists.de.length - before.de;
    out.ins = state.shop.lists.in.length - before.ins;
    out.txns = state.txns.length - before.txns;
    const t = state.txns.find(x => x.scanId === "e1");
    out.txn = t ? { amount:t.amount, note:t.note, date:t.date, status:t.status, type:t.type, cat:t.category } : null;
    out.inboxGone = localStorage.getItem("panappai.inbox") === null;
    out.toast = document.querySelector("#toast").textContent;

    /* the same scan offered again is not added twice */
    put([{ id:"s1", kind:"shop", list:"de", name:"Ritter Sport Nuss", price:149 }]);
    out.again = scannerInboxImport();

    /* a locked app waits */
    put([{ id:"s3", kind:"shop", list:"de", name:"Butter", price:0 }]);
    document.documentElement.classList.add("locked");
    out.whileLocked = scannerInboxImport();
    out.keptWhileLocked = scannerInboxRead().length;
    document.documentElement.classList.remove("locked");
    out.afterUnlock = scannerInboxImport();

    /* Undo takes back what that import added */
    document.querySelector("#toast .toast-act").click();
    await wait(50);
    out.butterAfterUndo = state.shop.lists.de.some(i => i.scanId === "s3");

    if (keep) localStorage.setItem("panappai.inbox", keep); else localStorage.removeItem("panappai.inbox");
    __T.restore();
    return out;
  });
  assert.equal(r.n, 3);
  assert.equal(r.de, 1);
  assert.equal(r.ins, 1);
  assert.equal(r.txns, 1);
  assert.deepEqual(r.txn, { amount:119, note:"Milch 1 l — REWE", date:"2025-01-10", status:"done", type:"expense", cat:r.txn.cat });
  assert.notEqual(r.txn.cat, "other");
  assert.equal(r.inboxGone, true);
  assert.match(r.toast, /^Added from the scanner to your shopping list and expenses/);
  assert.equal(r.again, 0);
  assert.equal(r.whileLocked, 0);
  assert.equal(r.keptWhileLocked, 1);
  assert.equal(r.afterUnlock, 1);
  assert.equal(r.butterAfterUndo, false);
}});

tests.push({ name: "the barcode scanner's caches survive: Update now and the worker clear panappai-* only", async run(pg){
  /* the worker's clean-up, run against a cache store holding both apps */
  const sw = pg.readFile("sw.js");
  const m = /keys\.filter\(([\s\S]*?)\)\s*\.map\(\(k\) => caches\.delete/.exec(sw);
  assert.ok(m, "sw.js activate filter not found");
  const doomed = await pg.fn((src) => {
    const ASSETS = "panappai-9.9.9", SHELL = "panappai-shell";
    const willDelete = eval("(" + src + ")");
    return ["panappai-4.0.1", ASSETS, SHELL, "barcode-scanner-1.1.5", "barcode-scanner-shell"].filter(willDelete);
  }, m[1]);
  assert.deepEqual(doomed, ["panappai-4.0.1"]);

  /* Update now reloads the page, so its clean-up is read rather than run */
  const page = pg.readFile("index.html");
  const at = page.indexOf('$("#abUpdate").addEventListener');
  const upd = page.slice(at, at + 1200);
  assert.match(upd, /k\.indexOf\("panappai-"\) === 0/);
  assert.doesNotMatch(upd, /getRegistrations\(\)/);
}});

tests.push({ name: "quick add fills the sheet; ?add= opens it once; the no-spend card counts the period", async run(pg){
  const r = await pg.fn(async () => {
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const $q = s => document.querySelector(s);
    __T.useBook();
    const out = {};

    /* quick add: the button beside Description turns the field into the line */
    openEntry(null, "expense"); await wait(100);
    out.quickShown = !$q("#eQuickBtn").hidden;
    out.noRow = !document.getElementById("eQuickWrap");
    $q("#eNote").value = "Kept if nothing is said";
    $q("#eQuickBtn").click(); await wait(30);
    out.cleared = $q("#eNote").value === "";
    out.placeholder = $q("#eNote").placeholder;
    $q("#eNote").value = "12,50 rewe groceries yesterday";
    $q("#eNote").dispatchEvent(new KeyboardEvent("keydown", { key:"Enter", bubbles:true }));
    await wait(50);
    out.amt = $q("#eAmt").value;
    out.note = $q("#eNote").value;
    out.cat = draft.category;
    out.date = $q("#eDate").value === addDays(todayISO(), -1);
    out.unsaved = !state.txns.some(t => t.note === "Rewe groceries");
    /* an empty line gives the description back */
    $q("#eNote").value = "Mine";
    $q("#eQuickBtn").click(); await wait(30);
    $q("#eQuickBtn").click(); await wait(30);
    out.restored = $q("#eNote").value;
    sheetClose();
    /* editing an entry doesn't offer it */
    openEntry(state.txns[0]); await wait(50);
    out.hiddenOnEdit = $q("#eQuickBtn").hidden;
    sheetClose();

    /* shop names: the word being typed becomes the shop, and its category */
    openEntry(null, "expense"); await wait(100);
    const note = $q("#eNote");
    note.focus();
    out.allOnEmpty = $q("#eShops").children.length;
    note.value = "Weekly shop re";
    note.dispatchEvent(new Event("input", { bubbles:true }));
    out.chips = [...$q("#eShops").children].map(b => b.textContent);
    $q("#eShops button").click(); await wait(30);
    out.picked = note.value;
    out.pickedCat = draft.category;
    out.chipsGone = $q("#eShops").hidden;
    sheetClose();
    openEntry(null, "income"); await wait(100);
    $q("#eNote").focus();
    out.noneForIncome = $q("#eShops").hidden;
    sheetClose();

    /* the shortcut: ?add=income opens a new income, once, and leaves the address */
    const href = location.href;
    history.replaceState(null, "", location.pathname + "?add=income&keep=1");
    launchAdd = "income";
    out.launched = launchFromUrl();
    await wait(80);
    out.sheetOpen = $q("#shEntry").classList.contains("open");
    out.kind = draft.type;
    out.search = location.search;
    out.again = launchFromUrl();
    sheetClose();
    history.replaceState(null, "", href);

    /* the card */
    view = periodOf(todayISO());
    render(); await wait(50);
    out.card = !$q("#noSpendCard").hidden;
    const ns = noSpendDays(view, todayISO());
    out.dots = $q("#nsDays").children.length === ns.days.length;
    out.count = $q("#nsCount").textContent === String(ns.free);
    out.free = $q("#nsDays .ns-d.free") ? true : ns.free === 0;

    __T.restore();
    return out;
  });
  assert.equal(r.quickShown, true);
  assert.equal(r.noRow, true);
  assert.equal(r.cleared, true);
  assert.equal(r.placeholder, "e.g. 12,50 REWE groceries yesterday");
  assert.equal(r.amt, "12,50");
  assert.equal(r.note, "Rewe groceries");
  assert.equal(r.cat, "groceries_de");
  assert.equal(r.date, true);
  assert.equal(r.unsaved, true);
  assert.equal(r.restored, "Mine");
  assert.equal(r.hiddenOnEdit, true);
  assert.equal(r.allOnEmpty, 17);   /* the shops offered on an empty description */
  assert.deepEqual(r.chips, ["REWE"]);
  assert.equal(r.picked, "Weekly shop REWE");
  assert.equal(r.pickedCat, "groceries_de");
  assert.equal(r.chipsGone, true);
  assert.equal(r.noneForIncome, true);
  assert.equal(r.launched, true);
  assert.equal(r.sheetOpen, true);
  assert.equal(r.kind, "income");
  assert.equal(r.search, "?keep=1");
  assert.equal(r.again, false);
  assert.equal(r.card, true);
  assert.equal(r.dots, true);
  assert.equal(r.count, true);
  assert.equal(r.free, true);
}});

tests.push({ name: "no-spend dots: tapping a day shows its date, what was spent and the bills apart; again closes it", async run(pg){
  const r = await pg.fn(async () => {
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const $q = s => document.querySelector(s);
    __T.useBook();
    setPanel("dash");
    const today = todayISO();
    view = periodOf(today);
    /* a day of our own: two purchases and a bill, and a day with nothing */
    const day = periodStart(view) < today ? periodStart(view) : today;
    state.txns = state.txns.filter(t => t.date !== day);
    state.txns.push({ id:"ns1", type:"expense", status:"done", date:day, amount:1250, category:"groceries_de", note:"REWE" });
    state.txns.push({ id:"ns2", type:"expense", status:"done", date:day, amount:399, category:"dining", note:"" });
    state.txns.push({ id:"ns3", type:"expense", status:"done", date:day, amount:118000, category:"housing", note:"Rent", ruleId:"r1" });
    render(); await wait(50);

    const out = {};
    $q('#nsDays .ns-d[data-date="' + day + '"]').click(); await wait(30);
    const box = $q("#nsDay");
    out.shown = !box.hidden;
    out.head = box.querySelector(".ns-day-h").textContent;
    out.wantHead = nsDayLabel(day) + fmt(1649);
    out.rows = [...box.querySelectorAll(".ns-day-r")].map(x => x.textContent);
    out.wantRows = ["REWE" + fmt(1250, "groceries_de"), catOf("dining").n + fmt(399, "dining")];
    out.bills = box.querySelector(".ns-day-x") ? box.querySelector(".ns-day-x").textContent : null;
    out.wantBills = "Bills from repeating entries (not counted)" + fmt(118000);
    out.sel = $q('#nsDays .ns-d[data-date="' + day + '"]').classList.contains("sel");

    /* survives a re-render, then the same dot closes it */
    render(); await wait(30);
    out.keptOpen = !$q("#nsDay").hidden;
    $q('#nsDays .ns-d[data-date="' + day + '"]').click(); await wait(30);
    out.closed = $q("#nsDay").hidden;

    /* a day still to come says so */
    const future = noSpendDays(view, today).days.find(d => d.future);
    if (future){
      $q('#nsDays .ns-d[data-date="' + future.date + '"]').click(); await wait(30);
      out.future = $q("#nsDay .ns-day-h b").textContent;
    } else out.future = "Still to come";

    __T.restore();
    return out;
  });
  assert.equal(r.shown, true);
  assert.equal(r.head, r.wantHead);
  assert.deepEqual(r.rows, r.wantRows);
  assert.equal(r.bills, r.wantBills);
  assert.equal(r.sel, true);
  assert.equal(r.keptOpen, true);
  assert.equal(r.closed, true);
  assert.equal(r.future, "Still to come");
}});

tests.push({ name: "swipe to unlock: on the PIN screen itself — set with the PIN and twice, swipes open it, taps still type, five wrong put it away", async run(pg){
  const r = await pg.fn(async () => {
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const $q = s => document.querySelector(s);
    const snap = __T.lockSnapshot();
    Object.keys(snap).forEach(k => localStorage.removeItem(k));
    const locked = () => document.documentElement.classList.contains("locked");
    const pin = async p => { for (const k of p) await lockDigit(k); await wait(30); };
    const swipe = async seq => { for (const d of seq) await lswAdd(d); await wait(30); };
    /* a real finger on the keypad: press on a key, travel, let go */
    const drag = async (key, dx, dy) => {
      const b = $q('#lockPad button[data-k="' + key + '"]').getBoundingClientRect();
      const x = b.left + b.width / 2, y = b.top + b.height / 2;
      const ev = (t, X, Y, tgt) => tgt.dispatchEvent(new PointerEvent(t, { bubbles:true, pointerId:1, clientX:X, clientY:Y }));
      const btn = $q('#lockPad button[data-k="' + key + '"]');
      ev("pointerdown", x, y, btn);
      ev("pointerup", x + dx, y + dy, btn);
      btn.click();                                     /* the click a release ends with */
      await wait(20);
    };
    const out = {};
    localStorage.setItem(LOCK_HASH_KEY, await pinHash("2468"));
    localStorage.setItem(LOCK_ENABLED_KEY, "1");
    localStorage.setItem(LOCK_KIND_KEY, "pin");

    /* no pattern yet: no key, and 0 and backspace keep their columns */
    lockOpenUnlock();
    out.keyBefore = !$q("#lockSwipeKey").classList.contains("off");
    const col = k => Math.round($q('#lockPad button[data-k="' + k + '"]').getBoundingClientRect().left);
    out.columns = col("0") === col("8") && col("back") === col("9");
    unlockApp();
    openSettings(); await wait(100); renderLockSettings();
    out.offered = !$q("#lockSwipeWrap").hidden && $q("#lockSwipeSet").textContent;

    /* setting it: the PIN, then on the same keypad the pattern twice */
    $q("#lockSwipeSet").click(); await wait(150);
    out.asksPin = locked() && !$q("#lockPad").hidden;
    await pin("2468"); await wait(100);
    out.sameScreen = locked() && !$q("#lockPad").hidden && !$q("#lsActs").hidden && !$q("#lsDots").hidden && $q("#lockDots").hidden;
    await pin("13");                                   /* digits rest while setting up */
    out.digitsRest = lockBuf === "";
    out.tooShortDone = !$q("#lsDone").hidden;           /* nothing swiped yet */
    await swipe("UUD");
    await swipe("L");
    out.doneAt4 = !$q("#lsDone").hidden;
    lswNext();
    await swipe("UUDR");
    await wait(450);
    out.mismatchBack = $q("#lockSub").textContent;
    await swipe("UUDL"); lswNext(); await swipe("UUDL"); await wait(50);
    const saved = lswSaved();
    out.saved = !!saved && saved.n === 4 && !locked();
    out.plain = Object.keys(localStorage).some(k => /UUDL/.test(localStorage.getItem(k) || ""));
    renderLockSettings();
    out.changeBtn = $q("#lockSwipeSet").textContent;

    /* the lock screen: swipes over the keys, a tap still types its digit */
    lockOpenUnlock();
    out.keyAfter = !$q("#lockSwipeKey").classList.contains("off");
    $q("#lockSwipeKey").click();
    out.hint = $q("#lockMsg").textContent;
    await drag("5", 0, -80);
    out.swipeNotDigit = lockBuf === "" && !$q("#lsDots").hidden && $q("#lsDots").querySelectorAll(".filled").length === 1;
    await drag("2", 3, 2);                             /* a tap */
    out.tapTypes = lockBuf === "2" && $q("#lsDots").hidden && !$q("#lockDots").hidden;
    lockBuf = ""; lockRenderDots();
    await drag("5", 0, -80); await drag("8", 0, -80); await drag("5", 0, 80); await drag("6", 80, 0);
    await wait(450);
    out.wrongStays = locked() && lswFails() === 1;
    await drag("5", 0, -80); await drag("5", 0, -80); await drag("5", 0, 80); await drag("5", -80, 0);
    await wait(50);
    out.rightOpens = !locked() && lswFails() === 0;

    /* five wrong put swiping away; the PIN brings it back */
    lockOpenUnlock();
    for (let i = 0; i < 5; i++){ await swipe("RRRR"); await wait(420); }
    out.awayAfter5 = !$q("#lockPad").hidden && $q("#lockSwipeKey").classList.contains("off") && lswFails() === 5;
    await swipe("U");
    out.cannotSwipe = $q("#lsDots").hidden;
    await pin("2468");
    lockOpenUnlock();
    out.backAfterPin = !$q("#lockSwipeKey").classList.contains("off");
    unlockApp();

    /* a confirmation still wants the PIN, not a swipe */
    lockConfirm("Delete everything");
    out.confirmNoKey = $q("#lockSwipeKey").classList.contains("off");
    await swipe("UUDL");
    out.confirmNoSwipe = locked();
    lockConfirmEnd(false);

    /* one swipe is enough: set with one, opens with one, two wrong put it away */
    lswSetup("setup1"); await swipe("R");
    out.oneDone = !$q("#lsDone").hidden;
    lswNext(); await swipe("R"); await wait(50);
    out.oneSaved = (lswSaved() || {}).n === 1 && !locked();
    lockOpenUnlock(); await swipe("R");
    out.oneOpens = !locked();
    lockOpenUnlock(); await swipe("U"); await wait(420);
    out.oneLeft = $q("#lockMsg").textContent;
    await swipe("D"); await wait(420);
    out.oneAway = $q("#lockSwipeKey").classList.contains("off");
    await pin("2468");

    localStorage.removeItem(LOCK_SWIPE_KEY);
    renderLockSettings();
    out.removedOffer = $q("#lockSwipeSet").textContent;
    sheetClose();
    __T.lockRestore(snap);
    return out;
  });
  assert.deepEqual(r, {
    keyBefore:false, columns:true, offered:"Set a swipe pattern", asksPin:true, sameScreen:true, digitsRest:true,
    tooShortDone:false, doneAt4:true, mismatchBack:"Swipe a new pattern across the keypad — one swipe is enough",
    saved:true, plain:false, changeBtn:"Change swipe pattern",
    keyAfter:true, hint:"Swipe your pattern across the keypad", swipeNotDigit:true, tapTypes:true,
    wrongStays:true, rightOpens:true,
    awayAfter5:true, cannotSwipe:true, backAfterPin:true, confirmNoKey:true, confirmNoSwipe:true,
    oneDone:true, oneSaved:true, oneOpens:true, oneLeft:"Not that pattern — try again (1 left)", oneAway:true,
    removedOffer:"Set a swipe pattern"
  });
}});

tests.push({ name: "a device that had Face ID on loses it on the next load; the PIN and passphrase stay", async run(pg){
  /* what 4.0.2 – 4.0.6 stored: the credential's record, and a third wrapping of the key */
  await pg.fn(() => {
    localStorage.setItem("panappai.lock.bio", JSON.stringify({ id: "AAAA", salt: "BBBB" }));
    localStorage.setItem("panappai.test.keepWraps", localStorage.getItem(ENC_WRAP_KEY) || "");
    localStorage.setItem(ENC_WRAP_KEY, JSON.stringify({ pass: { salt:"s", iv:"i", ct:"c" },
      answer: { salt:"s2", iv:"i2", ct:"c2" }, bio: { iv:"i3", ct:"c3" } }));
  });
  await pg.goto("/?oldbio=" + Date.now());
  const r = await pg.fn(() => {
    const out = { rec: localStorage.getItem("panappai.lock.bio"), wraps: Object.keys(encWraps() || {}).sort().join(",") };
    const keep = localStorage.getItem("panappai.test.keepWraps");
    if (keep) localStorage.setItem(ENC_WRAP_KEY, keep); else localStorage.removeItem(ENC_WRAP_KEY);
    localStorage.removeItem("panappai.test.keepWraps");
    return out;
  });
  await pg.goto("/?test=" + Date.now());
  assert.equal(r.rec, null);
  assert.equal(r.wraps, "answer,pass");
}});

export default tests;
