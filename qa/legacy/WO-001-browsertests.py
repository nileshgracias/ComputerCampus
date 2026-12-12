"""WO-001 – automatisierte Browserprüfungen (Prüfwerkzeug, kein Anwendungscode).

Nachvollziehbare Reproduktion der im Bericht docs/handover/WO-001.md genannten Tests.
Voraussetzung: Python 3, Playwright (pip install playwright; playwright install chromium)
oder ein lokal installiertes Google Chrome.

Aufruf aus dem Repository-Wurzelverzeichnis:
    python3 docs/handover/WO-001-browsertests.py

Der Test startet einen lokalen HTTP-Server (Port 8765), verändert keine Repository-Dateien
und verwendet ausschließlich fiktive Testnamen.
"""
import http.server
import json
import os
import socketserver
import sys
import threading
import time

from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
PORT = 8765
BASE = f"http://127.0.0.1:{PORT}/"
RESULTS = []


def record(test_id, name, ok, detail=""):
    RESULTS.append({"id": test_id, "name": name, "ok": bool(ok), "detail": detail})
    print(f"[{'PASS' if ok else 'FAIL'}] {test_id} {name} {detail}", flush=True)


def serve():
    handler = lambda *a, **k: http.server.SimpleHTTPRequestHandler(*a, directory=ROOT, **k)
    socketserver.TCPServer.allow_reuse_address = True
    httpd = socketserver.TCPServer(("127.0.0.1", PORT), handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd


def new_page(browser, errors):
    ctx = browser.new_context(viewport={"width": 1366, "height": 768}, locale="de-DE")
    page = ctx.new_page()
    page.on("console", lambda m: errors.append(f"console.{m.type}: {m.text}") if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))
    page.on("requestfailed", lambda r: errors.append(f"requestfailed: {r.url}"))
    page.on("response", lambda r: errors.append(f"HTTP {r.status}: {r.url}") if r.status >= 400 else None)
    return ctx, page


def play_mouse_challenge(page, skip_type=None, skip_count=0):
    """Spielt die Challenge (Maus/Touchpad) mit echten Playwright-Mausereignissen.
    skip_type/skip_count: absichtlich ausgelassene Aufgaben (Prüfung des Nicht-Bestehens)."""
    page.fill("#name-input", "Testkind A")
    page.click("#mode-challenge")
    page.click("text=Los geht's!")
    page.click("text=Verstanden – Countdown starten")
    page.wait_for_function("gameActive === true", timeout=10000)
    skipped = 0
    t0 = time.time()
    handled = -1
    while True:
        if page.is_visible("#screen-end"):
            break
        state = page.evaluate("({a: ccChallengeAttempts, t: CC_CHALLENGE_TASKS[ccChallengeAttempts], g: gameActive, n: activeTargets.length})")
        if not state["g"]:
            page.wait_for_timeout(200)
            continue
        if state["n"] == 0 or state["a"] == handled:
            page.wait_for_timeout(40)
            continue
        task = state["t"]
        if skip_type == task and skipped < skip_count:
            skipped += 1
            handled = state["a"]
            page.wait_for_function(f"ccChallengeAttempts > {state['a']} || !gameActive", timeout=15000)
            continue
        page.wait_for_timeout(250)  # Einblendanimation (popIn 150 ms) abwarten
        if page.locator(".target").count() == 0:
            continue
        target = page.locator(".target").first
        if task == "single":
            target.click()
        elif task == "double":
            target.dblclick()
        elif task == "right":
            target.click(button="right")
        elif task == "close":
            target.locator(".win-close").click()
        elif task == "drag":
            tb = target.locator(".win-titlebar").bounding_box()
            dz = page.locator(".drop-zone").bounding_box()
            wb = target.bounding_box()
            if not (tb and dz and wb):
                continue
            sx, sy = tb["x"] + 20, tb["y"] + tb["height"] / 2
            # Fenstermittelpunkt soll in die Zielzone: Versatz Griffpunkt -> Fenstermitte berücksichtigen
            dx = dz["x"] + dz["width"] / 2 - (wb["x"] + wb["width"] / 2)
            dy = dz["y"] + dz["height"] / 2 - (wb["y"] + wb["height"] / 2)
            page.mouse.move(sx, sy)
            page.mouse.down()
            page.mouse.move(sx + dx, sy + dy, steps=8)
            page.mouse.up()
        handled = state["a"]
        page.wait_for_function(f"ccChallengeAttempts > {state['a']} || !gameActive", timeout=15000)
    page.wait_for_selector("#screen-end", state="visible", timeout=5000)
    duration = time.time() - t0
    hits = page.evaluate("ccHitsByType")
    heading = page.inner_text("#end-heading")
    progress = page.evaluate("localStorage.getItem('computercampus-progress-v1')")
    return {"duration_s": round(duration, 1), "hits": hits, "heading": heading, "progress": progress}


def main():
    httpd = serve()
    with sync_playwright() as p:
        try:
            browser = p.chromium.launch()
        except Exception:
            browser = p.chromium.launch(channel="chrome")
        record("ENV", "Browser", True, browser.version)

        # T01 – Seiten laden, Konsolenfehler, fehlende Ressourcen
        for path in ["", "games/", "games/maus/", "games/touchpad/", "games/tastatur/", "games/tipp-rennen/", "ATTRIBUTION.md"]:
            errors = []
            ctx, page = new_page(browser, errors)
            resp = page.goto(BASE + path)
            page.wait_for_timeout(500)
            record("T01", f"Laden /{path}", resp.status == 200 and not errors, f"HTTP {resp.status}; Fehler: {errors or 'keine'}")
            ctx.close()

        # T02 – Stylesheet css/style.css wirksam?
        errors = []
        ctx, page = new_page(browser, errors)
        page.goto(BASE)
        size = page.evaluate("fetch('css/style.css').then(r => r.text()).then(t => t.length)")
        rules = page.evaluate("[...document.styleSheets].filter(s => s.href && s.href.endsWith('style.css')).map(s => s.cssRules.length)[0]")
        hero_bg = page.evaluate("getComputedStyle(document.querySelector('.hero')).backgroundColor")
        record("T02", "Startseite: style.css enthält Regeln", size > 0 and rules > 0, f"Dateigröße {size} Byte, {rules} Regeln, .hero background {hero_bg}")

        # T03 – Geräteauswahl wird gespeichert
        page.click("#open-training")
        page.click("#save-device")
        msg = page.inner_text("#plan")
        record("T03a", "Startseite: Hinweis ohne Auswahl", "Bitte wähle" in msg, msg)
        page.check("input[value=both]")
        page.click("#save-device")
        stored = page.evaluate("localStorage.getItem('computercampus-device-v1')")
        record("T03b", "Startseite: Geräteauswahl in localStorage", stored == "both", f"gespeichert: {stored}")
        page.reload()
        page.click("#open-training")
        record("T03c", "Startseite: Auswahl nach Reload vorbelegt", page.is_checked("input[value=both]"))
        ctx.close()

        # T04 – Freischaltlogik der Stationsübersicht (ohne Spielen, nur Speicherzustände)
        cases = [
            ("mouse", {}, False), ("mouse", {"mouse": True}, True), ("touchpad", {"mouse": True}, False),
            ("touchpad", {"touchpad": True}, True), ("both", {"mouse": True}, False),
            ("both", {"mouse": True, "touchpad": True}, True), (None, {"mouse": True}, True),
            ("ungueltig", {"mouse": True}, True), ("mouse", "kaputt{", False),
        ]
        for device, progress, expect in cases:
            errors = []
            ctx, page = new_page(browser, errors)
            page.goto(BASE + "games/")
            page.evaluate(
                "([d,p]) => { localStorage.clear(); if (d !== null) localStorage.setItem('computercampus-device-v1', d);"
                " localStorage.setItem('computercampus-progress-v1', typeof p === 'string' ? p : JSON.stringify(p)); }",
                [device, progress])
            page.reload()
            unlocked = page.evaluate("!document.getElementById('keyboard-link').hidden")
            shown = page.is_visible("#keyboard-link")
            record("T04a", f"Freischaltlogik Gerät={device} Fortschritt={progress}", unlocked == expect and not errors,
                   f"logisch freigeschaltet={unlocked}, erwartet={expect}, Fehler: {errors or 'keine'}")
            record("T04b", f"Sichtbarkeit Tastatur-Link entspricht Logik (Gerät={device})", shown == unlocked,
                   f"Link sichtbar={shown}, logisch freigeschaltet={unlocked}")
            ctx.close()

        # T05 – Direktaufruf gesperrter Stationen
        errors = []
        ctx, page = new_page(browser, errors)
        page.goto(BASE + "games/tipp-rennen/")
        record("T05", "Gesperrte Station per Direkt-URL erreichbar (Sperre nur in der Oberfläche)",
               page.is_visible("#screen-start"), "Tipp-Rennen ohne Fortschritt startbar")
        ctx.close()

        # T06/T07 – Maus- und Touchpad-Challenge vollständig mit Mausereignissen durchspielen
        for game, key in [("maus", "mouse"), ("touchpad", "touchpad")]:
            errors = []
            ctx, page = new_page(browser, errors)
            page.goto(BASE + f"games/{game}/")
            r = play_mouse_challenge(page)
            passed = all(v >= 12 for v in r["hits"].values())
            prog = json.loads(r["progress"] or "{}")
            record("T06" if game == "maus" else "T07", f"{game}: Challenge fehlerfrei durchgespielt",
                   passed and prog.get(key) is True and not errors,
                   f"Dauer {r['duration_s']} s, Treffer {r['hits']}, '{r['heading']}', Fortschritt {r['progress']}, Fehler: {errors or 'keine'}")
            page.goto(BASE + "games/")
            page.evaluate("localStorage.setItem('computercampus-device-v1', '%s')" % key)
            page.reload()
            record("T08" if game == "maus" else "T09", f"{game}: Bestehen schaltet Tastatur frei (logisch)",
                   page.evaluate("!document.getElementById('keyboard-link').hidden"))
            ctx.close()

        # T10 – Nicht-Bestehen: 4 Einfachklick-Aufgaben auslassen -> 11/15 -> nicht bestanden
        errors = []
        ctx, page = new_page(browser, errors)
        page.goto(BASE + "games/maus/")
        r = play_mouse_challenge(page, skip_type="single", skip_count=4)
        record("T10", "maus: 4 ausgelassene Aufgaben führen zu Nicht-Bestehen",
               r["hits"]["single"] == 11 and r["progress"] is None and "Weiter" in r["heading"],
               f"Dauer {r['duration_s']} s, Treffer {r['hits']}, '{r['heading']}', Fortschritt {r['progress']}")
        ctx.close()

        # T11 – Touch-Gerät: Drag & Drop per Touch (Tablet-Emulation)
        ctx = browser.new_context(viewport={"width": 1180, "height": 820}, has_touch=True, is_mobile=True, locale="de-DE")
        page = ctx.new_page()
        page.goto(BASE + "games/maus/")
        has_pointer_or_touch = page.evaluate(
            "document.documentElement.outerHTML.includes('touchstart') || document.documentElement.outerHTML.includes('pointerdown')")
        record("T11", "maus/touchpad: Touch- oder Pointer-Ereignisse für Ziehen vorhanden", has_pointer_or_touch,
               "nur mousedown/mousemove/mouseup im Quelltext gefunden" if not has_pointer_or_touch else "")
        ctx.close()

        # T12 – Tastatur-Training und Tipp-Rennen: Grundfunktion (Rauchtest)
        errors = []
        ctx, page = new_page(browser, errors)
        page.goto(BASE + "games/tastatur/")
        page.fill("#name-input", "Testkind B")
        page.keyboard.press("Enter")
        page.wait_for_function("gameActive === true", timeout=10000)
        before = page.evaluate("score")
        main_key = page.evaluate("currentChal.mods.length === 0 ? currentChal.main[0] : null")
        code = page.evaluate("(id) => Object.keys(CODE_TO_ID).find(c => CODE_TO_ID[c] === id)", main_key) if main_key else None
        if code:
            page.keyboard.press(code)
            page.wait_for_timeout(300)
        after = page.evaluate("score")
        record("T12a", "tastatur: richtige Taste erhöht Punktzahl", code is not None and after > before and not errors,
               f"Taste {code}, Punkte {before} -> {after}, Fehler: {errors or 'keine'}")
        ctx.close()

        errors = []
        ctx, page = new_page(browser, errors)
        page.goto(BASE + "games/tipp-rennen/")
        page.fill("#name-input", "Testkind C")
        page.keyboard.press("Enter")
        page.wait_for_function("gameActive === true", timeout=10000)
        sentence = page.evaluate("currentSentence")
        page.keyboard.type(sentence, delay=5)
        page.wait_for_timeout(800)
        done = page.evaluate("sentencesDone")
        record("T12b", "tipp-rennen: korrekt getippter Satz wird gezählt", done == 1 and not errors,
               f"Satz '{sentence}', gezählt {done}, Fehler: {errors or 'keine'}")
        names = page.evaluate("Object.keys(localStorage)")
        record("T13", "Gespeicherte localStorage-Schlüssel (Information)", True, str(names))
        ctx.close()

        browser.close()
    httpd.shutdown()
    out = os.path.join(os.path.dirname(__file__), "WO-001-browsertests-result.json")
    with open(out, "w", encoding="utf-8") as f:
        json.dump(RESULTS, f, ensure_ascii=False, indent=1)
    print(f"{sum(r['ok'] for r in RESULTS)}/{len(RESULTS)} PASS")


if __name__ == "__main__":
    sys.exit(main())
