/*!
 * YAABA: opening animation for the film side
 * ------------------------------------------------------------
 * One idea: a light passed from home to home. The five letters light up
 * one after the other, from the ground to the roof, with one plucked note each.
 *   1. when someone opens the films  - silent, once per visit
 *   2. before every film             - with sound. Here the letters go on: each becomes an A, like a row of
 *                                      roofs, the five join into one, and it turns on its side inside the red
 *                                      square. That is the YAABA icon and also its play button (buildMorph).
 *   3. before every trailer          - shorter
 * It replaces atmax-intro.js (kept in the folder). Both give the page the same
 * window.ATMAXIntro controls, so the admin's animation settings work as before.
 * ------------------------------------------------------------
 */
(function () {
  'use strict';
  if (window.ATMAXIntro) return;

  var CFG = Object.assign({
    splash: true,              // play when the website opens
    splashEveryLoad: false,    // false = once per visit (refreshing won't replay it)
    beforeFilms: true,         // play before every film
    beforeTrailers: true,      // play the quick cut before trailers
    sound: true,               // master switch for sound
    splashSound: false,        // sound on the website-opening intro (browsers only allow it after the visitor has tapped once)
    filmSound: true,           // sound before films
    trailerSound: true,        // sound before trailers
    splashSpeed: 1, filmSpeed: 1, trailerSpeed: 1,   // 1 = normal, 2 = twice as fast, 0.5 = half speed
    red: '#C8101E'
  }, window.ATMAX_INTRO_CONFIG || {});

  var NS = 'http://www.w3.org/2000/svg';
  var LETTERS = ['M0 0H30L50 42L70 0H100L63 72V120H37V72Z', 'M86 120L136 0L186 120H156L136 72L116 120Z', 'M194 120L244 0L294 120H264L244 72L224 120Z', 'M306 0H352C376 0 388 13 388 32C388 44 382 54 372 58C386 62 394 74 394 88C394 108 380 120 356 120H306ZM334 22V48H350C358 48 362 43 362 35S358 22 350 22ZM334 70V98H352C361 98 366 93 366 84S361 70 352 70Z', 'M400 120L450 0L500 120H470L450 72L430 120Z'];
  var LINE = 'M136.3 176.2C136.4 176.7 136.6 177.1 136.9 177.5C137.2 178 137.6 178.3 138.2 178.6C138.8 178.8 139.4 178.9 140.3 178.9C141.5 178.9 142.4 178.7 142.9 178.1C143.5 177.5 143.8 176.9 143.8 176.1C143.8 175.5 143.6 175 143.3 174.6C142.9 174.2 142.4 173.8 141.8 173.5C141.2 173.2 140.5 173 139.7 172.8C139 172.6 138.3 172.3 137.7 172.1C137 171.9 136.4 171.6 135.9 171.2C135.3 170.9 134.9 170.4 134.6 169.8C134.3 169.3 134.1 168.6 134.1 167.7C134.1 166.7 134.4 165.7 134.9 165C135.4 164.2 136.1 163.6 137 163.2C137.9 162.8 139 162.6 140.2 162.6C141.2 162.6 142.1 162.8 142.9 163C143.7 163.3 144.3 163.7 144.9 164.3C145.4 164.8 145.8 165.4 146.1 166.2L143.7 167C143.6 166.7 143.4 166.3 143.1 166C142.7 165.6 142.3 165.3 141.8 165.1C141.3 164.9 140.7 164.8 140.1 164.8C139.5 164.8 138.9 164.9 138.4 165.1C137.9 165.3 137.5 165.7 137.2 166.1C136.9 166.4 136.7 166.9 136.7 167.5C136.7 168.1 136.9 168.6 137.2 168.9C137.6 169.3 138 169.5 138.6 169.8C139.2 170 139.8 170.2 140.5 170.4C141.3 170.6 142 170.9 142.7 171.1C143.4 171.4 144 171.7 144.6 172.1C145.1 172.5 145.6 173 145.9 173.6C146.3 174.2 146.4 175 146.4 175.9C146.4 176.8 146.2 177.7 145.8 178.5C145.3 179.3 144.6 180 143.7 180.5C142.8 180.9 141.7 181.2 140.3 181.2C139.2 181.2 138.2 181 137.3 180.7C136.4 180.3 135.6 179.8 135 179.2C134.5 178.6 134.1 177.9 133.9 177.1ZM151.1 168L151.1 164.4L153.6 164.4L153.6 168L156.9 168L156.9 170.2L153.6 170.2L153.6 176.6C153.6 177.4 153.8 177.9 154.1 178.3C154.4 178.6 154.8 178.8 155.3 178.8C155.8 178.9 156.3 178.9 156.9 178.8L156.9 180.9C156.2 181.1 155.5 181.1 154.8 181C154.1 181 153.5 180.8 152.9 180.5C152.4 180.1 151.9 179.6 151.6 179C151.3 178.4 151.1 177.6 151.1 176.6L151.1 170.2L149.3 170.2L149.3 168ZM166.1 181.2C164.8 181.2 163.7 180.9 162.8 180.4C161.8 179.8 161 179 160.5 178C159.9 177.1 159.6 175.9 159.6 174.5C159.6 173.2 159.9 172 160.5 171C161.1 170 161.8 169.2 162.8 168.6C163.8 168.1 164.9 167.8 166.2 167.8C167.4 167.8 168.5 168.1 169.5 168.6C170.5 169.2 171.3 170 171.8 171C172.4 171.9 172.7 173.1 172.7 174.5C172.7 175.8 172.4 177 171.8 178C171.3 179 170.5 179.8 169.5 180.4C168.4 180.9 167.3 181.2 166.1 181.2ZM166 178.9C166.7 178.9 167.4 178.8 168 178.5C168.6 178.1 169.1 177.7 169.5 177C169.9 176.3 170.1 175.5 170.1 174.5C170.1 173.5 169.9 172.6 169.5 172C169.1 171.3 168.7 170.9 168 170.5C167.4 170.2 166.8 170.1 166.1 170.1C165.4 170.1 164.8 170.2 164.2 170.5C163.6 170.9 163.2 171.3 162.8 172C162.4 172.7 162.3 173.5 162.3 174.5C162.3 175.5 162.4 176.4 162.8 177C163.1 177.7 163.6 178.1 164.2 178.5C164.7 178.8 165.4 178.9 166 178.9ZM176.5 168L178.7 168L178.9 169.7C179.2 169.3 179.6 168.9 180.1 168.6C180.6 168.3 181.1 168.1 181.7 168C182.2 167.9 182.8 167.9 183.4 168L183.4 170.3C182.9 170.2 182.3 170.2 181.8 170.3C181.2 170.4 180.8 170.6 180.3 170.9C179.9 171.3 179.6 171.7 179.3 172.3C179 172.8 178.9 173.5 178.9 174.3L178.9 181L176.5 181ZM187.1 168L189.6 168L189.6 181L187.1 181ZM188.3 165.7C187.9 165.7 187.5 165.6 187.2 165.2C186.8 164.9 186.7 164.6 186.7 164.1C186.7 163.6 186.8 163.2 187.2 162.9C187.5 162.6 187.9 162.4 188.3 162.4C188.8 162.4 189.2 162.6 189.5 162.9C189.8 163.2 190 163.6 190 164.1C190 164.6 189.8 164.9 189.5 165.2C189.2 165.6 188.8 165.7 188.3 165.7ZM200.1 181.2C198.8 181.2 197.7 180.9 196.8 180.3C195.8 179.7 195 178.9 194.5 177.9C194 176.9 193.7 175.7 193.7 174.4C193.7 173.1 194 172 194.5 171C195 170 195.8 169.2 196.7 168.7C197.7 168.1 198.7 167.8 199.9 167.8C201.1 167.8 202.2 168.1 203.1 168.6C204.1 169.1 204.8 169.9 205.3 170.8C205.9 171.8 206.1 172.9 206.1 174.1C206.1 174.3 206.1 174.5 206.1 174.7C206 174.9 206 175.2 206 175.4L196.4 175.4C196.4 176.1 196.6 176.7 196.9 177.3C197.3 177.8 197.7 178.2 198.2 178.5C198.8 178.8 199.4 178.9 200.1 178.9C200.9 178.9 201.7 178.8 202.3 178.4C203 178.1 203.4 177.6 203.7 177.1L205.8 177.8C205.3 178.9 204.5 179.7 203.5 180.3C202.5 180.9 201.4 181.2 200.1 181.2ZM203.4 173.3C203.4 172.7 203.3 172.1 202.9 171.6C202.6 171.1 202.2 170.7 201.7 170.5C201.2 170.2 200.6 170 199.9 170C199.3 170 198.8 170.2 198.3 170.5C197.8 170.7 197.4 171.1 197 171.6C196.7 172.1 196.5 172.7 196.4 173.3ZM211.3 176.9C211.4 177.4 211.6 177.8 211.9 178.1C212.2 178.4 212.6 178.6 213 178.8C213.4 178.9 213.8 178.9 214.3 178.9C215.1 178.9 215.7 178.8 216.1 178.5C216.5 178.2 216.7 177.8 216.7 177.3C216.7 176.9 216.6 176.6 216.3 176.4C216.1 176.1 215.7 175.9 215.3 175.8C214.8 175.7 214.4 175.5 213.9 175.4C213.4 175.3 212.9 175.2 212.4 175C211.9 174.8 211.4 174.6 210.9 174.4C210.4 174.1 210.1 173.7 209.8 173.3C209.5 172.9 209.3 172.4 209.3 171.7C209.3 170.9 209.5 170.2 210 169.7C210.4 169.1 211 168.6 211.7 168.3C212.5 168 213.3 167.8 214.3 167.8C215.4 167.8 216.4 168.1 217.2 168.5C218.1 169 218.7 169.7 219.1 170.7L216.9 171.4C216.7 171.1 216.5 170.8 216.3 170.6C216 170.4 215.7 170.2 215.3 170.2C214.9 170.1 214.6 170.1 214.2 170.1C213.6 170.1 213 170.2 212.6 170.4C212.2 170.7 212 171.1 212 171.6C212 171.9 212 172.1 212.2 172.3C212.3 172.5 212.5 172.6 212.8 172.7C213 172.8 213.3 172.9 213.7 173C214 173.1 214.4 173.2 214.8 173.3C215.3 173.5 215.8 173.6 216.4 173.8C216.9 174 217.4 174.2 217.8 174.5C218.3 174.8 218.7 175.1 218.9 175.6C219.2 176 219.4 176.6 219.4 177.3C219.4 178 219.2 178.7 218.7 179.3C218.3 179.9 217.7 180.3 216.9 180.7C216.2 181 215.3 181.2 214.2 181.2C212.9 181.2 211.8 180.9 210.9 180.3C210 179.8 209.4 178.9 209.1 177.7ZM230.3 162.8L244.3 162.8L244.3 165L238.6 165L238.6 181L236 181L236 165L230.3 165ZM253.7 181.2C252.4 181.2 251.3 180.9 250.4 180.4C249.4 179.8 248.6 179 248.1 178C247.5 177.1 247.2 175.9 247.2 174.5C247.2 173.2 247.5 172 248.1 171C248.6 170 249.4 169.2 250.4 168.6C251.4 168.1 252.5 167.8 253.7 167.8C255 167.8 256.1 168.1 257.1 168.6C258.1 169.2 258.9 170 259.4 171C260 171.9 260.3 173.1 260.3 174.5C260.3 175.8 260 177 259.4 178C258.8 179 258.1 179.8 257 180.4C256 180.9 254.9 181.2 253.7 181.2ZM253.6 178.9C254.3 178.9 255 178.8 255.6 178.5C256.2 178.1 256.7 177.7 257.1 177C257.5 176.3 257.7 175.5 257.7 174.5C257.7 173.5 257.5 172.6 257.1 172C256.7 171.3 256.2 170.9 255.6 170.5C255 170.2 254.4 170.1 253.7 170.1C253 170.1 252.4 170.2 251.8 170.5C251.2 170.9 250.8 171.3 250.4 172C250 172.7 249.8 173.5 249.8 174.5C249.8 175.5 250 176.4 250.4 177C250.7 177.7 251.2 178.1 251.8 178.5C252.3 178.8 253 178.9 253.6 178.9ZM283.2 167.8C283.2 167 282.9 166.3 282.3 165.8C281.7 165.2 280.9 165 279.8 165L274.9 165L274.9 170.7L279.8 170.7C280.9 170.7 281.7 170.4 282.3 169.9C282.9 169.4 283.2 168.7 283.2 167.8ZM272.3 181L272.3 162.8L280 162.8C281.3 162.8 282.4 163 283.2 163.4C284.1 163.9 284.7 164.5 285.1 165.2C285.6 165.9 285.8 166.7 285.8 167.5C285.8 168.3 285.6 169 285.3 169.6C285 170.1 284.6 170.6 284.1 170.9C283.6 171.2 283.1 171.5 282.4 171.6L282.4 171.8C283.2 171.9 283.8 172.1 284.4 172.5C285 172.8 285.4 173.3 285.7 173.9C286.1 174.5 286.2 175.2 286.2 176.1C286.2 177 286 177.9 285.5 178.6C285 179.4 284.4 179.9 283.5 180.4C282.6 180.8 281.6 181 280.3 181ZM274.9 178.8L280.1 178.8C281.2 178.8 282.1 178.6 282.7 178C283.3 177.5 283.6 176.8 283.6 175.9C283.6 174.9 283.3 174.1 282.6 173.6C282 173.1 281.1 172.9 280 172.9L274.9 172.9ZM295.9 181.2C294.6 181.2 293.5 180.9 292.5 180.3C291.6 179.7 290.8 178.9 290.3 177.9C289.7 176.9 289.5 175.7 289.5 174.4C289.5 173.1 289.7 172 290.3 171C290.8 170 291.6 169.2 292.5 168.7C293.4 168.1 294.5 167.8 295.7 167.8C296.9 167.8 298 168.1 298.9 168.6C299.9 169.1 300.6 169.9 301.1 170.8C301.6 171.8 301.9 172.9 301.9 174.1C301.9 174.3 301.9 174.5 301.8 174.7C301.8 174.9 301.8 175.2 301.8 175.4L292.1 175.4C292.2 176.1 292.4 176.7 292.7 177.3C293.1 177.8 293.5 178.2 294 178.5C294.6 178.8 295.2 178.9 295.8 178.9C296.7 178.9 297.5 178.8 298.1 178.4C298.7 178.1 299.2 177.6 299.5 177.1L301.6 177.8C301.1 178.9 300.3 179.7 299.3 180.3C298.3 180.9 297.2 181.2 295.9 181.2ZM299.2 173.3C299.2 172.7 299 172.1 298.7 171.6C298.4 171.1 298 170.7 297.5 170.5C296.9 170.2 296.3 170 295.7 170C295.1 170 294.6 170.2 294.1 170.5C293.6 170.7 293.1 171.1 292.8 171.6C292.5 172.1 292.3 172.7 292.2 173.3ZM312.9 162.8L326.8 162.8L326.8 165L321.2 165L321.2 181L318.6 181L318.6 165L312.9 165ZM336.2 181.2C335 181.2 333.9 180.9 332.9 180.4C331.9 179.8 331.1 179 330.6 178C330 177.1 329.7 175.9 329.7 174.5C329.7 173.2 330 172 330.6 171C331.2 170 332 169.2 332.9 168.6C333.9 168.1 335 167.8 336.3 167.8C337.5 167.8 338.6 168.1 339.6 168.6C340.6 169.2 341.4 170 342 171C342.5 171.9 342.8 173.1 342.8 174.5C342.8 175.8 342.5 177 341.9 178C341.4 179 340.6 179.8 339.6 180.4C338.6 180.9 337.4 181.2 336.2 181.2ZM336.2 178.9C336.9 178.9 337.5 178.8 338.1 178.5C338.7 178.1 339.2 177.7 339.6 177C340 176.3 340.2 175.5 340.2 174.5C340.2 173.5 340 172.6 339.6 172C339.3 171.3 338.8 170.9 338.2 170.5C337.6 170.2 336.9 170.1 336.2 170.1C335.5 170.1 334.9 170.2 334.3 170.5C333.8 170.9 333.3 171.3 332.9 172C332.6 172.7 332.4 173.5 332.4 174.5C332.4 175.5 332.5 176.4 332.9 177C333.3 177.7 333.7 178.1 334.3 178.5C334.9 178.8 335.5 178.9 336.2 178.9ZM346.6 162.3L349 162.3L349 181L346.6 181ZM363.3 170.2L363 170.3L363 162.3L365.5 162.3L365.5 181L363.3 181L363.1 179.1C362.7 179.6 362.1 180.1 361.3 180.6C360.6 181 359.7 181.2 358.7 181.2C357.5 181.2 356.4 180.9 355.6 180.3C354.7 179.8 354 179 353.5 178C353 177 352.8 175.8 352.8 174.5C352.8 173.2 353 172 353.5 171C354 170 354.7 169.2 355.6 168.7C356.4 168.1 357.5 167.8 358.7 167.8C359.8 167.8 360.7 168 361.5 168.5C362.3 169 362.9 169.5 363.3 170.2ZM355.4 174.5C355.4 175.8 355.8 176.9 356.4 177.7C357.1 178.5 358.1 178.9 359.2 178.9C359.9 178.9 360.6 178.8 361.1 178.4C361.7 178.1 362.2 177.6 362.5 176.9C362.9 176.2 363 175.4 363 174.5C363 173.6 362.9 172.8 362.5 172.1C362.2 171.4 361.7 170.9 361.1 170.6C360.6 170.2 359.9 170.1 359.2 170.1C358.1 170.1 357.2 170.5 356.5 171.3C355.8 172.1 355.4 173.2 355.4 174.5Z';
  var HEAD = document.head || document.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------------------------------------------------------------- styles
  var css = '' +
    '.atx-ov{position:fixed;top:0;right:0;bottom:0;left:0;z-index:2147483000;overflow:hidden;' +
    '-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;cursor:default}' +
    '.atx-red{--atx-bg:' + CFG.red + ';--atx-fg:#fff;--atx-icon:#fff;--atx-iconText:' + CFG.red + '}' +
    '.atx-clear{--atx-bg:transparent;--atx-fg:#fff;--atx-icon:#fff;--atx-iconText:' + CFG.red + '}' +
    '.atx-clear .atx-vig,.atx-clear .atx-sheen{display:none}' +
    '.atx-black{--atx-bg:#000;--atx-fg:#fff;--atx-icon:' + CFG.red + ';--atx-iconText:#fff}' +
    '.atx-bg{position:absolute;top:0;right:0;bottom:0;left:0;background:var(--atx-bg)}' +
    '.atx-svg{position:absolute;top:0;left:0;width:100%;height:100%;display:block;overflow:visible}' +
    '.atx-fg{fill:var(--atx-fg)}.atx-ic{fill:var(--atx-icon)}.atx-ict{fill:var(--atx-iconText)}' +
    '.atx-st-fg{fill:none;stroke:var(--atx-fg)}.atx-st-ic{fill:none;stroke:var(--atx-icon)}' +
    '.atx-vig{position:absolute;top:0;right:0;bottom:0;left:0;pointer-events:none}' +
    '.atx-red .atx-vig{background:radial-gradient(ellipse 70% 60% at 50% 45%,rgba(255,255,255,.10) 0%,rgba(255,255,255,0) 55%,rgba(0,0,0,.22) 100%)}' +
    '.atx-black .atx-vig{background:radial-gradient(ellipse 60% 55% at 50% 45%,rgba(242,0,0,.13) 0%,rgba(0,0,0,0) 62%)}' +
    '.atx-sheen{position:absolute;top:-50%;left:-50%;width:200%;height:200%;pointer-events:none;opacity:0;' +
    'background:linear-gradient(105deg,rgba(255,255,255,0) 44%,rgba(255,255,255,.7) 50%,rgba(255,255,255,0) 56%);mix-blend-mode:soft-light}' +
    '.atx-ov.atx-embed{position:absolute;z-index:0;border-radius:inherit;cursor:inherit}' +
    '.atx-embed .atx-skip{display:none}' +
    '.atx-skip{position:absolute;right:max(20px,env(safe-area-inset-right));bottom:max(20px,env(safe-area-inset-bottom));' +
    'font:500 14px/1 "Albert Sans",system-ui,sans-serif;letter-spacing:.04em;color:#fff!important;background:rgba(0,0,0,.28);' +
    'border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:11px 18px;cursor:pointer;opacity:0;' +
    'transition:opacity .4s,background .2s;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}' +
    '.atx-skip.on{opacity:1}.atx-skip:hover,.atx-skip:focus-visible{background:rgba(255,255,255,.2);outline:none}';
  var style = document.createElement('style');
  style.textContent = css;
  HEAD.appendChild(style);

  // animation engine (GSAP), loaded once
  var gsapReady = window.gsap ? Promise.resolve(window.gsap) : new Promise(function (res, rej) {
    function load(src, next) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = function () { window.gsap ? res(window.gsap) : rej(); };
      s.onerror = next || rej;
      HEAD.appendChild(s);
    }
    // your own copy first (fast, works offline); the public copy only if it is missing
    load('/gsap.min.js', function () { load('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js'); });
  });

  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  var ready = gsapReady;

  // ---------------------------------------------------------------- sound
  var AC = null;
  function audio() {
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === 'suspended') AC.resume();
    } catch (e) { AC = null; }
    return AC;
  }
  // unlock audio on the first tap/click anywhere (needed on phones)
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) {
    window.addEventListener(ev, function () { if (CFG.sound) audio(); }, { capture: true, passive: true });
  });

  // five letters, five notes: a soft plucked string for each letter
  var bank = {};
  function pluck(f, dur) {
    var key = f + '_' + dur;
    if (bank[key]) return bank[key];
    var sr = AC.sampleRate, n = Math.floor(sr * dur), p = Math.round(sr / f), buf = AC.createBuffer(1, n, sr), d = buf.getChannelData(0), r = [], i, j, m = 0, k;
    for (i = 0; i < p; i++) r.push(Math.random() * 2 - 1);
    for (k = 0; k < 14; k++) r = r.map(function (v, q) { return 0.5 * v + 0.25 * (r[(q + 1) % p] + r[(q + p - 1) % p]); });
    for (i = 0; i < p; i++) m += r[i] / p;
    for (i = 0; i < p; i++) r[i] -= m;
    for (i = 0; i < n; i += p) {
      for (j = 0; j < p && i + j < n; j++) d[i + j] = r[j];
      r = r.map(function (v, q) { return 0.9985 * (0.5 * v + 0.25 * (r[(q + 1) % p] + r[(q + p - 1) % p])); });
    }
    for (m = 0, i = 0; i < n; i++) m = Math.max(m, Math.abs(d[i]));
    for (i = 0; i < n; i++) d[i] *= Math.min(1, i / 220) * Math.min(1, (n - i) / 9000) / (m || 1);
    return (bank[key] = buf);
  }
  function note(f, vol, pan) {
    var c = AC; if (!c || c.state !== 'running') return;
    var s = c.createBufferSource(), g = c.createGain();
    s.buffer = pluck(f, 2.6); g.gain.value = vol; s.connect(g);
    if (c.createStereoPanner) { var q = c.createStereoPanner(); q.pan.value = pan; g.connect(q); q.connect(c.destination); } else g.connect(c.destination);
    s.start();
  }
  var D = 146.83, NOTES = [1, 1.5, 4 / 3, 1.5, 2];

  // ---------------------------------------------------------------- helpers
  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  var uid = 0;

  // ---------------------------------------------------------------- overlay + lockup
  function makeOverlay(theme, parent) {
    var o = document.createElement('div');
    o.className = 'atx-ov atx-' + theme;
    o.setAttribute('role', 'img');
    o.setAttribute('aria-label', 'YAABA');
    o.innerHTML = '<div class="atx-bg"></div>' +
      '<svg class="atx-svg" xmlns="' + NS + '" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet"><defs></defs><g></g></svg>' +
      
      '<button class="atx-skip" type="button" aria-label="Skip intro">Skip ›</button>';
    parent.appendChild(o);
    return o;
  }

  function buildLockup(o) {
    var svg = o.querySelector('svg'), defs = svg.querySelector('defs'), root = svg.querySelector('g'), id = 'yb' + (++uid), lights = [];
    while (root.firstChild) root.removeChild(root.firstChild);
    LETTERS.forEach(function (d, i) {
      var g = el('linearGradient', { id: id + i, gradientUnits: 'userSpaceOnUse', x1: 0, x2: 0, y1: 120, y2: 40 }, defs);
      [[0, 1], [0.25, 0.84], [0.5, 0.5], [0.75, 0.16], [1, 0]].forEach(function (q) { el('stop', { offset: q[0], 'stop-color': '#fff', 'stop-opacity': q[1] }, g); });
      el('path', { d: d, 'fill-rule': 'evenodd', fill: 'url(#' + id + i + ')' }, root);
      lights.push({ v: 0, g: g });
    });
    var line = el('path', { d: LINE, fill: '#fff', opacity: 0 }, root);
    function draw() {
      // the light climbs from the ground (120) to the roof (0), with a soft edge
      lights.forEach(function (q) { var y = 200 - q.v * 200; q.g.setAttribute('y1', y); q.g.setAttribute('y2', y - 80); });
    }
    draw();
    function fit() {
      var r = o.getBoundingClientRect(), a = (r.width || innerWidth) / (r.height || innerHeight), room = o.__atxRoom;
      var w = 500 * (a < 1 ? (room ? 1.2 : 1.32) : 1.9), h = w / a;
      if (h < 240) { h = 240; w = h * a; }
      svg.setAttribute('viewBox', (250 - w / 2) + ' ' + (80 - h / 2) + ' ' + w + ' ' + h);
    }
    fit();
    window.addEventListener('resize', fit);
    return { o: o, svg: svg, root: root, lights: lights, line: line, draw: draw, destroy: function () { window.removeEventListener('resize', fit); } };
  }

  // about 2.8 seconds at normal speed; the admin's speed settings make it faster or slower
  function buildTimeline(gsap, L, withSound) {
    var tl = gsap.timeline({ paused: true });
    L.lights.forEach(function (q, i) {
      var t = 0.1 + i * 0.28;
      q.v = 0;
      tl.to(q, { v: 1, duration: 0.8, ease: 'sine.inOut', onUpdate: L.draw }, t);
      tl.call(function () {
        if (!withSound || !CFG.sound) return;
        note(D * NOTES[i], 0.42, (i - 2) * 0.16);
        if (i === 4) note(D / 2, 0.4, 0);
      }, null, t + 0.06);
    });
    gsap.set(L.line, { opacity: 0 });
    L.draw();
    tl.to(L.line, { opacity: 1, duration: 0.6, ease: 'sine.inOut' }, 2.0);
    return tl;
  }

  // ---------------------------------------------------------------- before a film: YAABA becomes its icon
  function mix(a, b, k) { return a + (b - a) * k; }
  function seg(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function ease(x) { return x * x * x * (x * (6 * x - 15) + 10); }
  function thump(vol) {
    var c = AC; if (!c || c.state !== 'running') return;
    var s = c.createOscillator(), g = c.createGain(), t = c.currentTime;
    s.frequency.setValueAtTime(84, t); s.frequency.exponentialRampToValueAtTime(45, t + 0.18);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
    s.connect(g); g.connect(c.destination); s.start(t); s.stop(t + 1);
  }
  var MORPH = null;
  function shapes() {
    if (MORPH) return MORPH;
    var roof = [[-50, 120], [0, 0], [50, 120], [20, 120], [0, 72], [-20, 120]], i;
    // the Y upside down, and the A it becomes, corner by corner
    var y = [[[-50, 120], [-50, 120]], [[-13, 48], [-20, 48]], [[-13, 0], [-1, 2.4]], [[0, 0], [0, 0]], [[13, 0], [1, 2.4]], [[13, 48], [20, 48]], [[50, 120], [50, 120]], [[20, 120], [20, 120]], [[0, 78], [0, 72]], [[-20, 120], [-20, 120]]];
    // the round side of the B, as points that move to the right leg of the A
    var p = document.createElementNS(NS, 'path'), b = [[[-44, 120], [-50, 120]], [[-44, 0], [0, 0]]], len, q;
    p.setAttribute('d', 'M306 0H352C376 0 388 13 388 32C388 44 382 54 372 58C386 62 394 74 394 88C394 108 380 120 356 120');
    len = p.getTotalLength();
    for (i = 1; i <= 60; i++) { q = p.getPointAtLength(len * i / 60); b.push([[q.x - 350, q.y], [50 * i / 60, 120 * i / 60]]); }
    b.push([[-6, 120], [20, 120]], [[-18, 120], [0, 72]], [[-30, 120], [-20, 120]]);
    return (MORPH = { roof: roof.map(function (v) { return [v, v]; }), y: y, b: b });
  }
  function outline(pts, k) { return 'M' + pts.map(function (v) { return mix(v[0][0], v[1][0], k).toFixed(2) + ' ' + mix(v[0][1], v[1][1], k).toFixed(2); }).join('L') + 'Z'; }
  function buildMorph(gsap, L, withSound) {
    var S = shapes(), tl = gsap.timeline({ paused: true }), c = { t: 0 }, END = 5.6;
    var box = el('rect', { fill: CFG.red, visibility: 'hidden' }, null), bg = L.o.querySelector('.atx-bg');
    L.root.parentNode.insertBefore(box, L.root);
    var words = Array.prototype.slice.call(L.root.childNodes, 0, 5), g = el('g', { visibility: 'hidden' }, L.root.parentNode), five = [], holes = [];
    for (var i = 0; i < 5; i++) { five.push(el('path', { fill: '#fff' }, g)); }
    [[350, 35, 'M334 22V48H350C358 48 362 43 362 35S358 22 350 22Z'], [351, 84, 'M334 70V98H352C361 98 366 93 366 84S361 70 352 70Z']].forEach(function (h) { holes.push({ x: h[0] - 350, y: h[1], e: el('path', { d: h[2], fill: CFG.red }, g) }); });
    var one = el('path', { fill: '#fff', visibility: 'hidden', d: 'M-50 120L0 0L50 120H20L0 72L-20 120Z' }, L.root.parentNode);
    var X = [50, 136, 244, 350, 450], CX = 250, CY = 80;
    function show(e, on) { e.setAttribute('visibility', on ? 'visible' : 'hidden'); }
    function paint() {
      var t = c.t, i;
      L.lights.forEach(function (q, k) { q.v = ease(seg(t, 0.2 + 0.17 * k, 0.85 + 0.17 * k)); });
      if (t < 2.4) L.draw();
      L.line.setAttribute('opacity', ease(seg(t, 1.35, 1.75)) * (1 - ease(seg(t, 2.1, 2.35))));
      var m = ease(seg(t, 2.3, 2.95)), j = ease(seg(t, 3.05, 3.75)), u = ease(seg(t, 3.72, 4.55)), press = 1 - Math.sin(Math.PI * seg(t, 5.25, 5.55)) * 0.07;
      var part = t < 2.3 ? 0 : t < 3.72 ? 1 : 2;
      words.forEach(function (w) { show(w, part === 0); }); show(g, part === 1); show(one, part === 2); show(box, part === 2);
      if (part === 1) {
        for (i = 0; i < 5; i++) {
          var x = CX + mix(X[i] - 250, (i - 2) * 100, m) * (1 - j), f = i === 0 ? 2 * m - 1 : 1;
          if (Math.abs(f) < 0.03) f = 0.03;
          five[i].setAttribute('d', outline(i === 0 ? S.y : i === 3 ? S.b : S.roof, m));
          five[i].setAttribute('transform', 'translate(' + x + ' ' + (60 + 20 * j) + ') scale(1 ' + f + ') translate(0 -60)');
        }
        var hs = 1 - ease(Math.min(1, m * 2.2)), bx = CX + 100 * (1 - j);
        holes.forEach(function (h) { show(h.e, hs > 0.01); h.e.setAttribute('transform', 'translate(' + (bx + h.x) + ' ' + h.y + ') scale(' + Math.max(hs, 0.001) + ') translate(' + (-350 - h.x) + ' ' + (-h.y) + ')'); });
      } else if (part === 2) {
        // the red screen closes in and becomes the icon; the A turns on its side inside it
        var vb = L.svg.getAttribute('viewBox').split(' '), VW = +vb[2], VH = +vb[3], ic = VW < VH ? 240 : 198, k = ic / 300;
        var w = mix(VW * 1.02, ic, u), h2 = mix(VH * 1.02, ic, u);
        box.setAttribute('x', -w / 2); box.setAttribute('y', -h2 / 2); box.setAttribute('width', w); box.setAttribute('height', h2);
        box.setAttribute('rx', mix(0, ic * 0.22, Math.min(1, u * 1.15)));
        box.setAttribute('transform', 'translate(' + CX + ' ' + CY + ') scale(' + press + ')');
        one.setAttribute('transform', 'translate(' + CX + ' ' + CY + ') scale(' + press + ') translate(' + 15 * k * u + ' 0) rotate(' + 90 * u + ') scale(' + mix(1, 1.76 * k, u) + ' ' + mix(1, 1.2833 * k, u) + ') translate(0 -60)');
      }
      bg.style.background = part === 2 ? '#160506' : '';
    }
    paint();
    tl.to(c, { t: END, duration: END, ease: 'none', onUpdate: paint }, 0);
    function at(t, fn) { tl.call(function () { if (withSound && CFG.sound) fn(); }, null, t); }
    NOTES.forEach(function (n, k) { at(0.42 + 0.17 * k, function () { note(D * n, 0.42, (k - 2) * 0.16); if (k === 4) note(D / 2, 0.4, 0); }); });
    [1, 4 / 3, 1.5, 2].forEach(function (n, k) { at(3.08 + 0.11 * k, function () { note(D * n, 0.16, [-0.45, 0.45, -0.2, 0.2][k]); }); });
    at(4.42, function () { note(D / 2, 0.42, 0); note(D, 0.26, 0); thump(0.4); });
    at(5.4, function () { note(D * 2, 0.26, 0); thump(0.3); });
    return tl;
  }

  // ---------------------------------------------------------------- the player
  var active = null;   // the intro currently on screen

  function run(opts) {
    // opts: { theme, parent, cut:'quick'|'film', speed, hold, exitTime, sound, exit:'curtain'|'fade', overlay }
    return new Promise(function (resolve) {
      var o = opts.overlay || makeOverlay(opts.theme, opts.parent);
      var finished = false, tl = null, L = null, exitTl = null;
      var skipBtn = o.querySelector('.atx-skip');

      function cleanup() {
        if (finished) return;
        finished = true;
        window.removeEventListener('keydown', onKey, true);
        setTimeout(function () { window.removeEventListener('keyup', onKeyUp, true); }, 400);
        if (tl) tl.kill();
        if (exitTl) exitTl.kill();
        if (L) L.destroy();
        if (o.parentNode) o.parentNode.removeChild(o);
        if (active === ctl) active = null;
        resolve();
      }
      function exit(fast) {
        if (finished || exitTl) return;
        var gsap = window.gsap;
        if (!gsap || !L) return cleanup();
        if (tl) tl.pause();
        skipBtn.classList.remove('on');
        exitTl = gsap.timeline({ onComplete: cleanup });
        var d = fast ? Math.min(0.5, opts.exitTime || 0.5) : (opts.exitTime || 0.6);
        if (opts.exit === 'curtain') {
          // logo eases back, then the red lifts away like a curtain
          exitTl.to(L.root, { scale: 0.92, opacity: 0, transformOrigin: '50% 50%', duration: d * 0.5, ease: 'power2.in' })
                .to(o, { yPercent: -100, duration: d * 0.85, ease: 'expo.inOut' }, d * 0.15);
        } else {
          exitTl.to(o, { opacity: 0, duration: d, ease: 'power2.inOut' });
        }
      }
      function onKey(e) {
        var k = e.key;
        if (k === 'Enter' || k === ' ' || k === 'Escape' || k === 'Spacebar') {
          e.preventDefault(); e.stopImmediatePropagation();
          exit(true);
        }
      }
      function onKeyUp(e) {          // stop Space from also pressing a focused button underneath
        if (e.key === ' ' || e.key === 'Spacebar' || e.key === 'Enter') { e.preventDefault(); e.stopImmediatePropagation(); }
      }
      var ctl = { skip: function () { exit(true); }, overlay: o };
      active = ctl;
      window.addEventListener('keydown', onKey, true);
      window.addEventListener('keyup', onKeyUp, true);
      o.addEventListener('click', function () { exit(true); });

      setTimeout(cleanup, opts.morph ? 15000 : 9000);   // whatever happens, the logo never stays in the way

      ready.then(function () {
        if (finished) return;
        var gsap = window.gsap;
        try { L = buildLockup(o); } catch (e) { return cleanup(); }
        if (opts.still) {
          tl = buildTimeline(gsap, L, false);
          tl.progress(1, true); L.draw();
          setTimeout(cleanup, 1500);
          return;
        }
        try { tl = (opts.morph ? buildMorph : buildTimeline)(gsap, L, opts.sound); } catch (e) { return cleanup(); }
        tl.timeScale(opts.speed || 1);
        tl.eventCallback('onUpdate', function () { if (!o.isConnected) cleanup(); });
        tl.eventCallback('onComplete', function () { gsap.delayedCall(opts.hold || 0, function () { exit(false); }); });
        setTimeout(function () { if (!finished && !exitTl) skipBtn.classList.add('on'); }, 350);
        tl.play();
      }).catch(function () {
        // no internet for the animation engine: get out of the way quietly
        o.style.transition = 'opacity .4s'; o.style.opacity = '0';
        setTimeout(cleanup, 420);
      });
    });
  }

  // the three versions (lengths include the curtain / fade at the end)
  var CUTS = {
    site:    { theme: 'red', speed: 1, hold: 0.35, exitTime: 0.6, sound: false, exit: 'fade' },
    film:    { theme: 'red', morph: true, speed: 1, hold: 0, exitTime: 0.5, sound: true, exit: 'fade' },
    trailer: { theme: 'red', speed: 1.2, hold: 0.15, exitTime: 0.35, sound: true, exit: 'fade' }
  };
  function preset(name, extra) {
    var o = Object.assign({}, CUTS[name], extra || {});
    var key = name === 'site' ? 'splash' : name, sp = +CFG[key + 'Speed'], sn = CFG[key + 'Sound'];
    if (sp > 0) o.speed = (CUTS[name].speed || 1) * sp;   // the admin's speed is a multiplier on the short built-in timing
    if (typeof sn === 'boolean') o.sound = sn;
    return o;
  }

  // 1 ── when the website opens ────────────────────────────────────────
  // a TV gives its browser little memory, so there the finished logo is shown without the animation
  var tvq = location.search.match(/[?&]tv=([01])/);
  var onTV = tvq ? tvq[1] === '1' : /Tizen|Web0S|webOS|SMART-TV|SmartTV|AFT|BRAVIA|Android TV|GoogleTV|HbbTV|VIDAA|CrKey/i.test(navigator.userAgent);
  var splashOverlay = null;
  function shouldSplash() {
    if (!CFG.splash || reduceMotion) return false;
    if (/^\/admin\b/.test(location.pathname) || /[?&]pv=1/.test(location.search)) return false;   // work pages open straight away
    if (CFG.splashEveryLoad) return true;
    try {
      if (sessionStorage.getItem('atmax_intro_seen')) return false;
      sessionStorage.setItem('atmax_intro_seen', '1');
    } catch (e) {}
    return true;
  }
  if (shouldSplash()) {
    // cover the page straight away so the site never flashes before the intro
    splashOverlay = makeOverlay('red', document.body || document.documentElement);
    var startSplash = function () {
      if (document.body && splashOverlay.parentNode !== document.body) document.body.appendChild(splashOverlay);
      run(preset('site', { overlay: splashOverlay, still: onTV }));
    };
    if (document.body) startSplash();
    else document.addEventListener('DOMContentLoaded', startSplash);
  }

  // 2 ── before every film ─────────────────────────────────────────────
  var lastWasTrailer = false;
  function wrapPlay() {
    if (typeof window.play === 'function' && !window.play.__atx) {
      var orig = window.play;
      var wrapped = function (id, tr) { lastWasTrailer = !!tr; return orig.apply(this, arguments); };
      wrapped.__atx = true;
      window.play = wrapped;
    }
  }

  function introBeforeFilm(player) {
    if (!CFG.beforeFilms || reduceMotion) return;
    if (lastWasTrailer && !CFG.beforeTrailers) return;
    var v = player.querySelector('video'), f = player.querySelector('iframe');
    if (!v && !f) return;                         // "no video added yet" screen
    if (CFG.sound && (lastWasTrailer ? CFG.trailerSound : CFG.filmSound)) audio();

    // hold the film while the intro plays (it keeps loading in the background)
    var holdPlay = null, iframeSrc = null;
    if (v) {
      v.autoplay = false;
      v.removeAttribute('autoplay');
      holdPlay = function () { v.pause(); };
      v.addEventListener('play', holdPlay);
    }
    if (f && f.getAttribute('src') && !/drive\.google\./.test(f.getAttribute('src'))) {
      // YouTube/Vimeo start playing by themselves, so load them after the intro
      iframeSrc = f.getAttribute('src');
      f.setAttribute('src', 'about:blank');
    }

    run(preset(lastWasTrailer ? 'trailer' : 'film', { parent: player })).then(function () {
      if (!player.isConnected) return;            // viewer closed the player during the intro
      if (v) {
        v.removeEventListener('play', holdPlay);
        var p = v.play(); if (p && p.catch) p.catch(function () {});
      }
      if (iframeSrc) {
        // take the frame out and put it back with its real address. It then opens as a new frame, so the browser tells
        // YouTube which site it is on (without that iPhones show error 153), and the Back button gets no extra step
        f.setAttribute('data-on', '1');
        f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        var home = f.parentNode, after = f.nextSibling;
        home.removeChild(f);
        f.setAttribute('src', iframeSrc);
        home.insertBefore(f, after);
      }
    });
  }

  function watchPlayers() {
    wrapPlay();
    new MutationObserver(function (muts) {
      wrapPlay();
      for (var i = 0; i < muts.length; i++) {
        var added = muts[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          var n = added[j];
          if (n.nodeType === 1 && n.classList && n.classList.contains('player')) introBeforeFilm(n);
        }
      }
    }).observe(document.body, { childList: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watchPlayers);
  else watchPlayers();


  // 4 ── embedded, e.g. on the sign-in screen ──────────────────────────
  // loop:true  → plays at normal speed, holds, fades and plays again
  // loop:false → plays once, holds the finished logo with a soft light sweep now and then; tap to replay
  function mount(el, opts) {
    opts = opts || {};
    if (!el || el.__atxMounted) return;
    el.__atxMounted = true;
    var o = makeOverlay(opts.theme || 'red', el);
    o.classList.add('atx-embed');
    o.__atxRoom = [1.42, 1.62];
    o.removeAttribute('role');
    var L = null, tl = null, timer = null, dead = false;
    function alive() {
      if (!o.isConnected) { stop(); return false; }
      return true;
    }
    function stop() {
      if (dead) return; dead = true;
      if (tl) tl.kill();
      if (timer) timer.kill();
      if (L) L.destroy();
      el.__atxMounted = false;
    }
    function play() {
      var gsap = window.gsap;
      if (!alive()) return;
      if (tl) tl.kill();
      if (timer) timer.kill();
      gsap.set(L.root, { opacity: 1, scale: 1 });
      tl = buildTimeline(gsap, L, false);
      tl.eventCallback('onUpdate', alive);
      tl.eventCallback('onComplete', function () {
        if (!alive()) return;
        if (opts.loop !== false) {
          timer = gsap.delayedCall(opts.hold || 2.2, function () {
            if (!alive()) return;
            gsap.to(L.root, { opacity: 0, scale: 0.97, transformOrigin: '50% 50%', duration: 0.6, ease: 'power2.in', onComplete: function () { gsap.delayedCall(0.35, play); } });
          });
        } else {
          L.draw();
        }
      });
      tl.play();
    }
    ready.then(function () {
      if (!alive()) return;
      try { L = buildLockup(o); } catch (e) { o.remove(); return; }
      el.classList.add('atx-on');
      if (reduceMotion) { buildTimeline(window.gsap, L, false).progress(1); L.draw(); return; }
      if (opts.loop === false) o.addEventListener('click', play);
      play();
    }).catch(function () { o.remove(); });
    return { stop: stop };
  }

  // ---------------------------------------------------------------- public controls
  window.ATMAXIntro = {
    config: CFG,
    /** play the website-opening version on demand */
    playSplash: function () {
      return run(preset('site', { parent: document.body }));
    },
    /** play the before-film or before-trailer version inside any element (defaults to full screen) */
    playFilmIntro: function (parent) { if (CFG.sound) audio(); return run(preset('film', { parent: parent || document.body })); },
    playTrailerIntro: function (parent) { if (CFG.sound) audio(); return run(preset('trailer', { parent: parent || document.body })); },
    skip: function () { if (active) active.skip(); },
    /** play the logo animation inside an element: { loop:true|false, theme:'red'|'black' } */
    mount: mount
  };
})();
