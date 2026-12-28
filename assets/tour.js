/* YAABA guided tours. Each page shows its own short tour the first time it is opened on a device.
   Next, Back, Skip, or Skip all tours. The round ? button plays a tour again.
   To change the words, edit TOURS below. A step without "at" shows in the middle. A step whose button is not on the page is left out. */
(function () {
  "use strict";
  if (window.YTOUR || /[?&]pv=1/.test(location.search) && window.parent !== window) return;
  var D = document, KEY = "yaaba_tours", q = function (s, r) { return (r || D).querySelector(s); }, qa = function (s, r) { return [].slice.call((r || D).querySelectorAll(s)); };
  var isTV = function () { return D.body.classList.contains("tv"); }, touch = !!(window.matchMedia && matchMedia("(pointer:coarse)").matches);
  var txt = function (s) { var e = seen(s); return e ? e.textContent.trim().replace(/\s+/g, " ") : ""; };

  var TOURS = {
    profiles: [
      { at: ".plist .prof:not(#add)", t: "Who is watching?", b: "Tap your name to start. Each profile keeps its own list and its own watched films." },
      { at: "#add", t: "Add a profile", b: "Add one for someone who shares your account, so your films do not mix." },
      { t: "One device at a time", b: "Your account works on one phone or computer at a time. If you sign in on another one, we ask if you want to switch. Your paid films stay the same." }
    ],
    home: [
      { t: "Welcome to YAABA", b: "African films in one place. This short tour shows you around. You can skip it at any time." },
      { at: ".hero .btn", t: "Start here", b: "Press Play to watch, or More info to read about the film first." },
      { at: ".rw.xr2", t: "Free, or pay once", b: "Every film shows Watch free or its price. There is no monthly payment. You pay only for the film you want." },
      { at: "#nsr, #q", t: "Search", b: "Find a film, an actor, a director or a type of film." },
      { at: "nav .tabs [data-v=list], #nmo", t: "My list and Watched", b: function () { return seen("#nmo") ? "Open this menu to find the films you saved and the films you watched." : "Films you save are in My list. Films you played are in Watched."; } },
      { at: ".cprog", t: "Do you make films?", b: "The Creator Program helps you earn from your film, raise money for a new one, or find film work." }
    ],
    list: [{ t: "My list", b: "Films you save are kept here. To save one, open a film and press My list." }],
    history: [{ t: "Watched", b: "Films you played are kept here. Open one to go on from where you stopped." }],
    film: [
      { at: "#pl", t: function () { return /GH/.test(txt("#pl")) ? "Pay once to watch" : "Watch"; }, b: function () { return /GH/.test(txt("#pl")) ? "Press here to choose how long you want to watch, then pay. You see every price before you pay." : "Press here to start the film."; } },
      { at: "#tr", t: "See the trailer first", b: "The trailer is free for everyone." },
      { at: "#ls", t: "Save it for later", b: "The film goes to My list, so you can find it again." },
      { at: ".mod .crew", t: "Who made it", b: "Tap a name to see that person's other films. Is it you? Open your name and press This is me." },
      { at: "#cms", t: "Ratings and comments", b: "Only people who paid for the film or watched it can rate and comment, so the opinions are real." }
    ],
    pay: [
      { at: ".mod [data-o]", t: "Choose how long", b: "Pick how long you want to watch. If you still have time left from before, the new time is added to it." },
      { t: "Paying is safe", b: "We take you to Paystack to pay with Mobile Money or card. YAABA never sees your PIN or your card number." },
      { at: ".mod .chk", t: "Renew by itself?", b: "This works with cards only. If you tick it, your card is charged again when your time is about to end. You can switch it off later on the film's page. Leave it empty to pay once." },
      { t: "After you pay", b: "You come back to YAABA and can watch as many times as you like until your time ends." }
    ],
    donate: [
      { t: "Your gift", b: function () { return "A donation is a gift, not a purchase. " + (/not refundable/.test((q(".mod h3") || D.body).parentNode.textContent) ? "It is not refundable, and it does not unlock any film." : "It does not unlock any film."); } },
      { t: "How to give", b: "Enter any amount and pay on Paystack with Mobile Money or card." }
    ],
    player: [
      { at: "#ppc, #pp1", t: "Pause and play", b: function () { return isTV() ? "Press OK on your remote. When you pause, the buttons go away so you can read the picture." : touch ? "Tap the middle of the screen. When you pause, the buttons go away so you can read the picture." : "Click the picture or press the space bar. When you pause, the buttons go away so you can read the picture."; } },
      { at: "#pf, #pf2", t: "Skip 10 seconds", b: function () { return isTV() ? "Press Left or Right on your remote. Press again to skip more." : touch ? "Tap twice on the right side to go forward, or on the left side to go back. Keep tapping to skip more." : "Press the right arrow key to go forward, or the left arrow key to go back."; } },
      { t: function () { return touch && !isTV() ? "Go faster" : ""; }, b: "Hold your finger on the picture to play at double speed. Let go to return to normal." },
      { at: "#pcc", t: "Subtitles", b: "Turn them on or off here. When they are on, you can change the size of the words." },
      { at: "#pql", t: "Picture quality", b: "Auto fits your internet. Choose a lower number to use less data." },
      { at: "#pz", t: "Full screen", b: "Fill the whole screen here." }
    ],
    creators: [
      { t: "The Creator Program", b: "For filmmakers, writers, actors, crew and production houses. You do not need a company to join." },
      { at: "nav.sub", t: "Everything is here", b: "Open Roles is for finding film work. Fund a film is for supporting one. Raise money is for your own film." },
      { at: "#film", t: "Have a finished film?", b: "Send us a private link on WhatsApp or email. We watch it, check that you have the rights, and agree your share with you before it goes live." },
      { at: "#script", t: "Have only a script?", b: "Do not send it yet. Tell us the title, the type and one sentence. If we want to read more, we sign an agreement first." },
      { at: "#fund", t: "How film funding works", b: "Gifts go to the film in five parts as the work is done. YAABA takes nothing from them. Paystack charges 1.95% for the payment." }
    ],
    roles: [
      { t: "Open Roles", b: "Film teams post work here, in front of the camera or behind it. Applying is free." },
      { at: "#tools", t: "Find the right role", b: "Search for a job or a town, or show only paid roles." },
      { at: "#list details", keep: 1, t: "Apply", b: "Tap a role to read about it, then press Apply. You need a free account. We email you when the film team replies." },
      { at: "[data-post]", t: "Need people for your film?", b: "Post a role here. YAABA checks every role before people can see it." },
      { t: "Stay safe", b: "Never pay anyone to get a role or an audition. Agree the pay and the dates in writing before you start." }
    ],
    fund: [
      { t: "Fund a film", b: "These films are still being made. You can help one of them get finished." },
      { at: "#films .fm", keep: 1, t: "Choose a film", b: "Open one to read the story, meet the team and see how much is still needed." },
      { t: "It is a gift", b: "Donations are not refundable. You are not paid back from what the film earns." },
      { t: "Where the money goes", b: "The film gets it in five parts, as the work is done. YAABA takes nothing from it. Paystack charges 1.95% for the payment." }
    ],
    fundfilm: [
      { at: ".fgv", t: "Help make this film", b: "See how much is raised and how much is still needed. Press Fund this film to give." },
      { t: "Get to know it", b: "Scroll down for the story, the team, the dates and what the money pays for." },
      { at: ".rel", t: "The money comes in parts", b: "YAABA checks each part before the film gets the next one. Your gift is not refundable." }
    ],
    give: [
      { at: "dialog.d [name=k]", up: "fieldset", t: "How do you want to help?", b: "Give any amount, or become an Executive Producer and have your name in the credits." },
      { at: "dialog.d [name=ar]", up: "fieldset", t: "Choose what to support", b: "Pick one part of the film, or the whole film." },
      { at: "dialog.d [name=amount]", up: "label", t: "Your amount", b: "You pay on Paystack with Mobile Money or card. It is a gift, so it is not refundable." }
    ],
    raise: [
      { t: "Raise money for your film", b: "Show people your film and let them help you make it. YAABA takes nothing from the money you raise." },
      { at: "#home .stp", t: "Four steps", b: "Fill in the form, wait for our answer by email, sign a short agreement, then your page opens." },
      { at: "#need", t: "What you need", b: "Look at this list before you start. A first film is welcome too." },
      { t: "How you get the money", b: "In five parts: 20% when the goal is reached, 30% when filming starts, 20% when filming is finished, 20% at the first full cut and 10% when the film is delivered. Before each part, you show how you spent the last one." },
      { at: "#mine", t: "Your films", b: "See here if YAABA is still reading your film, needs a change, or has said yes." },
      { at: "[data-start]", t: "Ready?", b: "Start here. It saves by itself, so you can stop and finish later." }
    ],
    raiseform: [
      { at: "#sb", t: "Eight short steps", b: "Tap any step to go to it. A tick means that step is complete." },
      { at: "#cl", t: "It saves by itself", b: "You can close it and come back later on any device. Just sign in." },
      { t: "What people see", b: "Your story, pictures, team, dates and goal are public, but only after we say yes and you sign. Your phone, ID and payment details stay with YAABA." },
      { at: "#nx", t: "Send it to YAABA", b: "The last step shows what is still missing. When nothing is missing, you can send it. We email you our answer." }
    ],
    mypage: [
      { at: ".mnh", t: "This is your page", b: "People see it when they open your name on a film. You can share it like a portfolio." },
      { at: ".mnt", t: "Three parts", b: "Overview shows your ratings and views. My films lists your work. Edit page is where you change things." },
      { at: ".mnt [data-go=edit]", t: "Make it yours", b: "Add your photo, your story and your links. The YAABA team changes names, roles and film credits, so ask us if one is wrong." },
      { at: "#mnsh", t: "Share your page", b: "Copy the link and send it to anyone." }
    ],
    myhouse: [
      { at: ".mnh", t: "Your production house", b: "This is where you follow your films and send new ones." },
      { at: ".mng", t: "Your films", b: "See how many people watched and paid, and how much is your share." },
      { at: ".mnt [data-go=send]", t: "Send a film", b: "Send a new film for the YAABA team to check. You can follow its answer in the same place." },
      { at: ".mnt [data-go=edit]", t: "Edit your page", b: "Change your logo, your story and your links." }
    ],
    housesend: [
      { t: "Sending a film for review", b: function () { return seen("#hsf") ? "Fill in this form. YAABA watches every film before it goes live." : "Your house cannot send films yet. The message on this page tells you when it opens."; } },
      { at: "#hsf [name=video_link]", up: "label", t: "The link to your film", b: "Paste a YouTube, Vimeo or Google Drive link. Set it to anyone with the link, or we cannot open it." },
      { at: "#hsf [name=cast_note]", up: "label", t: "Cast and crew", b: "Write each name and role. We add them to the film for you." },
      { at: "#hsf .btn", t: "Send it", b: "Send only films you own or have the rights to. You can have 5 films waiting at one time." },
      { t: "What happens next", b: "Your film shows below as Waiting for review, then Accepted or Not accepted. If we leave a note, you see it there too." }
    ],
    admin: [
      { t: "Your control room", b: "This is where you run YAABA. This tour shows the main parts." },
      { at: ".dgo", t: "Most used", b: "Add a film, change one, or see your payments from here." },
      { at: ".dtodo", t: "Needs you", b: "Things waiting for your answer, like new films, roles and people asking for access." },
      { at: "#vs", t: "See the site", b: "Look at YAABA the way your viewers see it." }
    ],
    adminform: [
      { at: ".fft", t: "One film, seven parts", b: "Go through these from left to right. You need a title to save. The rest can wait." },
      { at: "#fp-about .rds", t: "Who can see it?", b: "Keep it on Only you until everything is ready." },
      { at: ".ffs", t: "Save", b: "Press Save when you finish. Nothing changes for viewers before that." }
    ],
    adminvideo: [
      { at: "#mxs", t: "Protected upload", b: "Use this for paid films. Choose the file, wait until it is ready, press Test it, then Give it to viewers." },
      { at: "#lks", t: "A link", b: "Good for free films. Anyone who gets the link can watch it without paying." },
      { at: "#trs", t: "The trailer", b: "Paste a YouTube link. Upload a file only if you want it to play by itself in the home banner." }
    ],
    adminprice: [
      { at: "#fp-price", t: "Prices", b: "Add one or more choices, for example 1 week or 1 month. A film with no price is free for everyone who signs in." }
    ],
    adminpay: [
      { t: "Payments", b: "See who paid, how much each film made, and what you owe each film owner." },
      { t: "Paying owners", b: "Check the name and the number before you send money. A payment that has gone out is hard to get back." }
    ]
  };

  /* ---------- which page is this? */
  function shows(e) {
    if (!e || !e.getClientRects().length) return false;
    var r = e.getBoundingClientRect(), c = getComputedStyle(e);
    return r.width > 0 && r.height > 0 && c.visibility !== "hidden";
  }
  function seen(s, r) { return qa(s, r).filter(shows)[0] || null; }
  var app = function () { try { return S; } catch (e) { return null; } };
  function where() {
    if (D.hidden || q(".atx-ov,.pld,.login")) return null;
    var dg = qa("dialog[open]").filter(function (d) { return d !== box; }).pop(), pg = D.body.getAttribute("data-page");
    if (dg) return q("[name=amount]", dg) ? "give" : null;
    if (pg === "roles") return /Loading/.test(txt("#count")) ? null : "roles";
    if (pg === "fund") return /Loading/.test(txt("#films")) ? null : seen(".fpg") ? "fundfilm" : /[?&]film=/.test(location.search) ? null : "fund";
    if (pg === "raise") return seen("#ed") ? "raiseform" : "raise";
    if (/^\/filmmakers\/?$/.test(location.pathname)) return "creators";
    var s = app();
    if (!s || !window.ATMAX_PAGE && !q("#app")) return null;
    var pl = q(".player");
    if (pl) return pl.__api && !q(".ptag-tr", pl) && !pl.__trailer ? "player" : null;
    if (seen(".fov")) return seen("#fp-video") ? "adminvideo" : seen("#fp-price") ? "adminprice" : seen("#fp-about") ? "adminform" : null;
    var m = qa(".mod").pop();
    if (m) return q("[data-o]", m) ? "pay" : m.getAttribute("data-film") ? "film" : /^(Donate to|Fund) /.test((q("h3", m) || {}).textContent || "") ? "donate" : null;
    if (D.documentElement.classList.contains("hi") && shows(D.getElementById("hello"))) return null;
    if (window.ATMAX_PAGE === "admin") return seen(".dgo") ? "admin" : window.ATMAX_TAB === "pay" && seen("#pping") || s.tab === "pay" && seen("#pping") ? "adminpay" : null;
    if (seen(".plist")) return "profiles";
    if (seen(".mnt")) return seen('.mnt [data-go=send]') ? seen('.mnt [data-go=send][aria-pressed=true]') ? "housesend" : seen('.mnt [data-go=""][aria-pressed=true]') ? "myhouse" : null : seen('.mnt [data-go=""][aria-pressed=true]') ? "mypage" : null;
    if (s.q && s.q.trim()) return null;
    if (s.view === "home" && seen(".hero")) return "home";
    return (s.view === "list" || s.view === "history") && seen("main,#app") && s.user ? s.view : null;
  }

  /* ---------- what this device has already seen */
  function mem() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return window.__ytm || {}; } }
  function keep(k) { var m = mem(); m[k] = 1; window.__ytm = m; try { localStorage.setItem(KEY, JSON.stringify(m)); } catch (e) {} }

  /* ---------- the tour */
  var box = null, L = [], at = 0, key = "", back = null, hole, card, resume = null, raf = 0;
  var val = function (x) { return typeof x === "function" ? x() : x; };
  function target(s) {
    if (!s.at) return null;
    var e = seen(s.at);
    return e && s.up ? e.closest(s.up) || e : e;
  }
  function open(k) {
    if (box) return;
    /* a film waits while its tour is open */
    var pl = k === "player" && q(".player"), A = pl && pl.__api;
    window.TOURING = 1;
    if (pl) pl.classList.remove("idle");
    L = TOURS[k].filter(function (s) { return val(s.t) && (!s.at || s.keep || target(s)); });
    if (!L.length) { window.TOURING = 0; return; }
    if (A && A.playing()) { A.pause(); resume = A; }
    key = k; at = 0; back = D.activeElement;
    box = D.createElement("dialog");
    box.className = "ytour";
    box.setAttribute("aria-labelledby", "yth");
    box.innerHTML = '<div class="yto-h" aria-hidden="true"></div><div class="yto-c"><p class="yto-n" aria-live="polite"></p><h2 id="yth"></h2><p class="yto-b"></p><div class="yto-a"><button type="button" class="yto-s">Skip</button><span></span><button type="button" class="yto-p">Back</button><button type="button" class="yto-x">Next</button></div><button type="button" class="yto-all">Skip all tours</button></div>';
    D.body.appendChild(box);
    hole = q(".yto-h", box); card = q(".yto-c", box);
    q(".yto-s", box).onclick = function () { shut(); };
    q(".yto-all", box).onclick = function () { keep("all"); shut(); };
    q(".yto-p", box).onclick = function () { go(at - 1); };
    q(".yto-x", box).onclick = function () { go(at + 1); };
    ["click", "pointerdown", "pointerup", "touchstart", "touchend", "keyup"].forEach(function (v) { box.addEventListener(v, function (e) { e.stopPropagation(); }); });
    box.addEventListener("cancel", function (e) { e.preventDefault(); shut(); });
    box.addEventListener("keydown", function (e) {
      e.stopPropagation();
      var B = qa("button", box).filter(shows), i = B.indexOf(D.activeElement), c = e.keyCode;
      if (e.key === "Escape" || e.key === "GoBack" || e.key === "BrowserBack" || c === 10009 || c === 461) { e.preventDefault(); shut(); }
      else if (/^Arrow/.test(e.key)) { e.preventDefault(); (B[i + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1)] || D.activeElement).focus(); }
    });
    if (box.showModal) box.showModal(); else box.setAttribute("open", "");
    addEventListener("resize", place); addEventListener("scroll", place, true);
    help.hidden = true;
    go(0);
  }
  function go(n) {
    if (n >= L.length) return shut();
    at = Math.max(0, n);
    var s = L[at], e = target(s), last = at === L.length - 1;
    q(".yto-n", box).textContent = L.length > 1 ? at + 1 + " of " + L.length : "";
    q("h2", box).textContent = val(s.t);
    q(".yto-b", box).textContent = val(s.b);
    q(".yto-p", box).hidden = !at;
    q(".yto-s", box).hidden = last;
    q(".yto-all", box).hidden = last;
    q(".yto-x", box).textContent = last ? "Got it" : "Next";
    if (e && !e.closest(".player")) {
      var r = e.getBoundingClientRect(), big = r.height > innerHeight * 0.5;
      if (r.top < 70 || r.bottom > innerHeight - 40 || big) e.scrollIntoView({ block: big ? "start" : "center", inline: "nearest" });
      if (big && /^\/filmmakers/.test(location.pathname)) scrollBy(0, -70);
    }
    place();
    setTimeout(place, 250);
    q(".yto-x", box).focus({ preventScroll: true });
  }
  function place() {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(function () {
      if (!box) return;
      var e = target(L[at]), W = innerWidth, H = innerHeight, g = 8;
      card.style.left = card.style.top = card.style.bottom = "";
      box.classList.toggle("mid", !e);
      if (!e) return;
      var r = e.getBoundingClientRect(), x = Math.max(6, r.left - g), y = Math.max(6, r.top - g), x2 = Math.min(W - 6, r.right + g), y2 = Math.min(H - 6, r.bottom + g), ch = card.offsetHeight, cw = card.offsetWidth;
      var top, left = Math.max(12, Math.min(W - cw - 12, (x + x2) / 2 - cw / 2)), side = Math.max(10, Math.min(H - ch - 10, y));
      if (y2 + 14 + ch <= H - 10) top = y2 + 14;
      else if (y - ch - 14 >= 10) top = y - ch - 14;
      else if (x - cw - 26 >= 0) { top = side; left = x - cw - 14; }
      else if (x2 + cw + 26 <= W) { top = side; left = x2 + 14; }
      else if (H - y > ch + 90) { top = H - ch - 10; y2 = top - 14; }  /* too tall: light up the part above the card */
      else { top = 10; y = ch + 24; }
      hole.style.cssText = "left:" + x + "px;top:" + y + "px;width:" + Math.max(0, x2 - x) + "px;height:" + Math.max(0, y2 - y) + "px;border-radius:" + (Math.min(x2 - x, y2 - y) < 100 && Math.abs(x2 - x - (y2 - y)) < 14 ? 999 : 14) + "px";
      card.style.top = top + "px";
      card.style.left = left + "px";
    });
  }
  function shut(again) {
    if (!box) return;
    var b = box, A = resume;
    if (!again) keep(key);
    box = null; resume = null; last = ""; window.TOURING = 0;
    removeEventListener("resize", place); removeEventListener("scroll", place, true);
    try { b.close && b.close(); } catch (e) {}
    b.remove();
    if (back && back.isConnected && back.focus) back.focus({ preventScroll: true });
    if (A && q(".player")) A.play();
  }

  /* ---------- the ? button, and starting by itself */
  var help = D.createElement("button"), last = "", since = 0, gone = 0;
  help.type = "button"; help.className = "yhelp"; help.hidden = true; help.textContent = "?";
  help.setAttribute("aria-label", "Show me how this page works");
  help.onclick = function (e) { e.stopPropagation(); var k = where(); if (k) open(k); };
  function look() {
    /* the page under the tour changed: close it, and let it show again next time */
    if (box) { if (where() === key) gone = 0; else if (++gone > 1) { gone = 0; if (key === "player" && !q(".player")) resume = null; shut(1); } return; }
    var k = where(), m = mem(), now = Date.now();
    if (k !== last) { last = k; since = now; }
    help.hidden = !k || k === "player" || k === "give" || isTV();
    help.classList.toggle("up", !!q(".fov"));
    if (!k || m.all || m[k] || now - since < 900) return;
    var a = D.activeElement;
    if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.type !== "checkbox" && a.type !== "radio" && a.value) return;
    if (k === "player") { var A = q(".player").__api; if (!A.playing() || A.t() < 0.8) return; }
    open(k);
  }
  function start() {
    var st = D.createElement("style");
    st.textContent = '.ytour{position:fixed;inset:0;width:100vw;height:100vh;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:transparent;overflow:hidden;z-index:2147482000;color:#fff;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}.ytour::backdrop{background:transparent}.ytour.mid{background:rgba(8,4,5,.74)}.yto-h{position:fixed;box-shadow:0 0 0 200vmax rgba(8,4,5,.74);outline:3px solid #fff;pointer-events:none;transition:left .25s,top .25s,width .25s,height .25s}.ytour.mid .yto-h{display:none}.yto-c{position:fixed;box-sizing:border-box;width:min(360px,calc(100vw - 24px));padding:20px 20px 14px;border-radius:22px;border:1px solid rgba(255,255,255,.2);background:radial-gradient(110% 70% at 12% 0%,var(--fr,#c8101e),#4a0710);color:#fff;box-shadow:0 14px 50px rgba(0,0,0,.45)}.ytour.mid .yto-c{left:50%;top:50%;transform:translate(-50%,-50%)}.ytour .yto-n{margin:0 0 4px;font-size:13px;font-weight:600;color:#fff}.ytour h2{margin:0 0 6px;font-size:20px;line-height:1.25;font-weight:700;font-family:inherit;color:#fff;letter-spacing:-.01em;text-transform:none}.ytour .yto-b{margin:0 0 16px;font-size:16px;line-height:1.5;color:#fff}.yto-a{display:flex;align-items:center;gap:8px}.yto-a span{flex:1}.ytour button{appearance:none;box-sizing:border-box;margin:0;font-size:16px;line-height:1;font-weight:600;font-family:inherit;min-height:44px;padding:0 16px;border-radius:999px;border:0;cursor:pointer;background:rgba(255,255,255,.2);color:#fff;width:auto;box-shadow:none}.ytour button[hidden]{display:none}.ytour .yto-x{background:#fff;color:#141012;padding:0 24px}.ytour .yto-s{background:none;padding:0 10px 0 2px}.ytour .yto-all{display:block;background:none;min-height:36px;margin:6px 0 0;padding:0 4px;font-size:14px;font-weight:500;text-decoration:underline;text-underline-offset:.2em}.ytour .yto-all[hidden]{display:none}.ytour button:focus-visible{outline:3px solid #fff;outline-offset:3px}body.tv .yto-c{width:520px;padding:26px}body.tv .ytour .yto-b{font-size:22px}body.tv .ytour h2{font-size:28px}body.tv .ytour button{font-size:20px;min-height:56px}.yhelp{position:fixed;left:max(14px,env(safe-area-inset-left));bottom:max(14px,env(safe-area-inset-bottom));z-index:100001;width:44px;height:44px;padding:0;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:radial-gradient(110% 90% at 12% 0%,var(--fr,#c8101e),#4a0710);color:#fff;font:700 19px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.35)}.yhelp[hidden]{display:none}.yhelp.up{bottom:92px}.yhelp:focus-visible{outline:3px solid #fff;outline-offset:2px}@media(pointer:coarse){body:not(.tv) .ytour button:focus{outline:0}}@media print{.yhelp{display:none}}@media(prefers-reduced-motion:reduce){.yto-h{transition:none}}';
    D.head.appendChild(st);
    D.body.appendChild(help);
    setInterval(look, 400);
  }
  window.YTOUR = { open: open, where: where, tours: TOURS };
  if (D.body) start(); else D.addEventListener("DOMContentLoaded", start);
})();
