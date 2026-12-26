/*!
 * YAABA: opening animation for the film side
 * ------------------------------------------------------------
 * One idea: a light passed from home to home. The five letters light up
 * one after the other, from the ground to the roof, with one plucked note each.
 *   1. when someone opens the films  - silent, once per visit
 *   2. before every film             - with sound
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
  var LINE = 'M105.2 164.1L104.4 164.1L99.8 177L97.7 177L102.9 162.3L106.6 162.3L111.9 177L109.7 177ZM100.4 171.5L108.9 171.5L108.9 173.3L100.4 173.3ZM114.7 165.3C114.7 164.5 114.8 163.9 115.1 163.3C115.3 162.8 115.8 162.4 116.3 162.1C116.9 161.9 117.7 161.8 118.6 161.9L118.6 163.6C117.9 163.6 117.4 163.7 117.1 164C116.8 164.3 116.7 164.7 116.7 165.3L116.7 166.5L118.7 166.5L118.7 168.3L116.7 168.3L116.7 177L114.7 177L114.7 168.3L113.3 168.3L113.3 166.5L114.7 166.5ZM121.6 166.5L123.4 166.5L123.5 167.9C123.8 167.5 124.1 167.2 124.5 167C124.9 166.7 125.3 166.6 125.8 166.5C126.2 166.4 126.7 166.4 127.2 166.5L127.2 168.4C126.7 168.3 126.3 168.2 125.9 168.3C125.4 168.4 125 168.6 124.7 168.9C124.3 169.1 124.1 169.5 123.9 169.9C123.7 170.4 123.5 170.9 123.5 171.6L123.5 177L121.6 177ZM130.1 166.5L132.1 166.5L132.1 177L130.1 177ZM131.2 164.7C130.8 164.7 130.5 164.5 130.2 164.3C130 164 129.8 163.7 129.8 163.3C129.8 163 130 162.7 130.2 162.4C130.5 162.1 130.8 162 131.2 162C131.5 162 131.8 162.1 132.1 162.4C132.3 162.7 132.5 163 132.5 163.3C132.5 163.7 132.3 164 132.1 164.3C131.8 164.5 131.5 164.7 131.2 164.7ZM140.6 177.1C139.6 177.1 138.7 176.9 137.9 176.5C137.1 176 136.5 175.4 136.1 174.6C135.7 173.8 135.5 172.9 135.5 171.8C135.5 170.7 135.7 169.8 136.1 169C136.6 168.1 137.2 167.5 137.9 167C138.7 166.6 139.6 166.4 140.6 166.4C141.7 166.4 142.6 166.6 143.5 167.1C144.3 167.6 144.9 168.3 145.2 169.1L143.5 169.8C143.2 169.3 142.9 168.9 142.4 168.6C141.9 168.3 141.3 168.2 140.7 168.2C140.1 168.2 139.5 168.3 139 168.6C138.6 168.9 138.2 169.3 138 169.9C137.7 170.4 137.6 171 137.6 171.8C137.6 172.9 137.9 173.7 138.4 174.4C139 175 139.8 175.3 140.7 175.3C141.3 175.3 141.9 175.2 142.4 174.9C142.9 174.6 143.3 174.3 143.5 173.8L145.3 174.4C144.9 175.2 144.3 175.9 143.4 176.4C142.6 176.9 141.6 177.1 140.6 177.1ZM154.7 177L154.6 175.5C154.2 176 153.8 176.4 153.3 176.7C152.8 177 152.1 177.1 151.3 177.1C150.6 177.1 149.9 177 149.4 176.8C148.9 176.5 148.5 176.2 148.2 175.7C147.9 175.3 147.7 174.8 147.7 174.2C147.7 173.3 148.1 172.6 148.7 172C149.4 171.4 150.3 171.1 151.6 170.9L154.6 170.6L154.6 169.8C154.6 169.3 154.4 168.9 154 168.6C153.7 168.3 153.1 168.1 152.4 168.1C151.8 168.1 151.3 168.3 150.8 168.6C150.4 168.9 150.1 169.3 149.9 169.9L148.1 169.3C148.4 168.4 148.9 167.6 149.7 167.1C150.5 166.6 151.4 166.4 152.5 166.4C153.8 166.4 154.8 166.7 155.5 167.3C156.2 168 156.6 168.9 156.6 169.9L156.6 177ZM154.6 172.2L151.7 172.5C151.1 172.6 150.6 172.8 150.3 173.1C150 173.3 149.8 173.7 149.8 174.1C149.8 174.5 150 174.8 150.3 175.1C150.6 175.3 151 175.4 151.6 175.4C152.2 175.4 152.8 175.3 153.2 175.1C153.7 174.8 154 174.5 154.2 174C154.5 173.6 154.6 173 154.6 172.4ZM160 166.5L161.8 166.5L162 167.7C162.3 167.3 162.7 166.9 163.2 166.7C163.8 166.5 164.3 166.4 165 166.4C165.8 166.4 166.5 166.5 167.1 166.9C167.7 167.2 168.1 167.7 168.5 168.4C168.8 169.1 169 169.9 169 170.9L169 177L167 177L167 171.2C167 170.2 166.8 169.4 166.4 168.9C165.9 168.4 165.3 168.2 164.6 168.2C163.7 168.2 163.1 168.4 162.7 168.9C162.2 169.5 162 170.2 162 171.3L162 177L160 177ZM180.1 173.7C180.2 174.1 180.4 174.4 180.6 174.7C180.9 174.9 181.1 175.1 181.5 175.2C181.8 175.3 182.2 175.3 182.5 175.3C183.1 175.3 183.6 175.2 184 175C184.3 174.7 184.5 174.4 184.5 174C184.5 173.7 184.4 173.4 184.2 173.3C184 173.1 183.7 172.9 183.3 172.8C183 172.7 182.6 172.6 182.2 172.5C181.8 172.4 181.4 172.3 181 172.1C180.6 172 180.2 171.9 179.8 171.6C179.4 171.4 179.1 171.1 178.9 170.8C178.6 170.5 178.5 170 178.5 169.5C178.5 168.9 178.7 168.3 179 167.8C179.4 167.4 179.9 167 180.5 166.7C181.1 166.5 181.8 166.4 182.5 166.4C183.4 166.4 184.2 166.5 184.9 166.9C185.6 167.3 186.1 167.9 186.4 168.7L184.6 169.3C184.5 169 184.3 168.8 184.1 168.6C183.9 168.4 183.6 168.3 183.3 168.3C183.1 168.2 182.8 168.2 182.5 168.2C182 168.2 181.5 168.3 181.2 168.5C180.8 168.7 180.6 169 180.6 169.4C180.6 169.6 180.7 169.8 180.8 170C180.9 170.1 181.1 170.2 181.3 170.3C181.5 170.4 181.7 170.5 182 170.6C182.3 170.6 182.6 170.7 182.9 170.8C183.3 170.9 183.8 171 184.2 171.2C184.6 171.3 185 171.5 185.4 171.8C185.8 172 186.1 172.3 186.3 172.6C186.5 173 186.6 173.4 186.6 174C186.6 174.6 186.5 175.1 186.1 175.6C185.8 176.1 185.3 176.5 184.7 176.7C184 177 183.3 177.1 182.5 177.1C181.4 177.1 180.5 176.9 179.8 176.5C179.1 176 178.6 175.3 178.3 174.3ZM190.3 166.5L190.3 163.6L192.3 163.6L192.3 166.5L194.9 166.5L194.9 168.3L192.3 168.3L192.3 173.4C192.3 174.1 192.5 174.5 192.7 174.8C193 175.1 193.3 175.2 193.7 175.2C194.1 175.3 194.5 175.3 194.9 175.2L194.9 176.9C194.4 177 193.8 177.1 193.3 177C192.7 177 192.2 176.8 191.8 176.6C191.3 176.3 191 175.9 190.7 175.4C190.5 174.9 190.3 174.2 190.3 173.4L190.3 168.3L188.8 168.3L188.8 166.5ZM202.4 177.1C201.4 177.1 200.5 176.9 199.7 176.5C198.9 176 198.3 175.4 197.8 174.6C197.4 173.8 197.2 172.9 197.2 171.8C197.2 170.7 197.4 169.7 197.9 168.9C198.3 168.1 199 167.5 199.8 167C200.6 166.6 201.5 166.4 202.4 166.4C203.4 166.4 204.3 166.6 205.1 167C205.9 167.5 206.6 168.1 207 168.9C207.5 169.7 207.7 170.6 207.7 171.7C207.7 172.8 207.5 173.8 207 174.6C206.6 175.4 205.9 176 205.1 176.5C204.3 176.9 203.4 177.1 202.4 177.1ZM202.4 175.3C202.9 175.3 203.4 175.2 203.9 175C204.4 174.7 204.8 174.3 205.1 173.8C205.5 173.2 205.6 172.6 205.6 171.7C205.6 170.9 205.5 170.2 205.2 169.7C204.9 169.2 204.5 168.8 204 168.5C203.5 168.3 203 168.2 202.4 168.2C201.9 168.2 201.3 168.3 200.9 168.5C200.4 168.8 200 169.2 199.7 169.7C199.4 170.3 199.3 170.9 199.3 171.8C199.3 172.6 199.4 173.3 199.7 173.8C200 174.3 200.4 174.7 200.8 175C201.3 175.2 201.8 175.3 202.4 175.3ZM210.8 166.5L212.6 166.5L212.7 167.9C213 167.5 213.3 167.2 213.7 167C214.1 166.7 214.5 166.6 215 166.5C215.4 166.4 215.9 166.4 216.4 166.5L216.4 168.4C215.9 168.3 215.5 168.2 215.1 168.3C214.6 168.4 214.2 168.6 213.9 168.9C213.6 169.1 213.3 169.5 213.1 169.9C212.9 170.4 212.8 170.9 212.8 171.6L212.8 177L210.8 177ZM219.4 166.5L221.3 166.5L221.3 177L219.4 177ZM220.4 164.7C220 164.7 219.7 164.5 219.4 164.3C219.2 164 219 163.7 219 163.3C219 163 219.2 162.7 219.4 162.4C219.7 162.1 220 162 220.4 162C220.7 162 221 162.1 221.3 162.4C221.6 162.7 221.7 163 221.7 163.3C221.7 163.7 221.6 164 221.3 164.3C221 164.5 220.7 164.7 220.4 164.7ZM229.9 177.1C228.8 177.1 227.9 176.9 227.2 176.4C226.4 176 225.8 175.3 225.3 174.5C224.9 173.7 224.7 172.7 224.7 171.7C224.7 170.6 224.9 169.7 225.3 168.9C225.8 168.1 226.4 167.5 227.1 167C227.9 166.6 228.8 166.4 229.7 166.4C230.7 166.4 231.6 166.6 232.3 167C233.1 167.4 233.7 168 234.1 168.8C234.5 169.5 234.7 170.4 234.7 171.4C234.7 171.6 234.7 171.8 234.7 171.9C234.7 172.1 234.6 172.3 234.6 172.5L226.8 172.5C226.9 173.1 227 173.6 227.3 174C227.6 174.4 227.9 174.7 228.4 175C228.8 175.2 229.3 175.3 229.8 175.3C230.5 175.3 231.1 175.2 231.7 174.9C232.2 174.7 232.5 174.3 232.7 173.8L234.5 174.4C234.1 175.3 233.4 176 232.6 176.4C231.8 176.9 230.9 177.1 229.9 177.1ZM232.5 170.8C232.5 170.3 232.4 169.8 232.2 169.4C231.9 169 231.6 168.7 231.1 168.5C230.7 168.3 230.2 168.1 229.7 168.1C229.2 168.1 228.8 168.3 228.4 168.5C228 168.7 227.7 169 227.4 169.4C227.1 169.8 226.9 170.3 226.9 170.8ZM238.9 173.7C239 174.1 239.2 174.4 239.4 174.7C239.7 174.9 239.9 175.1 240.3 175.2C240.6 175.3 241 175.3 241.3 175.3C241.9 175.3 242.4 175.2 242.8 175C243.1 174.7 243.3 174.4 243.3 174C243.3 173.7 243.2 173.4 243 173.3C242.8 173.1 242.5 172.9 242.1 172.8C241.8 172.7 241.4 172.6 241 172.5C240.6 172.4 240.2 172.3 239.8 172.1C239.4 172 239 171.9 238.6 171.6C238.2 171.4 237.9 171.1 237.7 170.8C237.4 170.5 237.3 170 237.3 169.5C237.3 168.9 237.5 168.3 237.8 167.8C238.2 167.4 238.7 167 239.3 166.7C239.9 166.5 240.6 166.4 241.3 166.4C242.2 166.4 243 166.5 243.7 166.9C244.4 167.3 244.9 167.9 245.2 168.7L243.4 169.3C243.3 169 243.1 168.8 242.9 168.6C242.7 168.4 242.4 168.3 242.1 168.3C241.9 168.2 241.6 168.2 241.3 168.2C240.8 168.2 240.3 168.3 240 168.5C239.6 168.7 239.4 169 239.4 169.4C239.4 169.6 239.5 169.8 239.6 170C239.7 170.1 239.9 170.2 240.1 170.3C240.3 170.4 240.5 170.5 240.8 170.6C241.1 170.6 241.4 170.7 241.7 170.8C242.1 170.9 242.6 171 243 171.2C243.4 171.3 243.8 171.5 244.2 171.8C244.6 172 244.9 172.3 245.1 172.6C245.3 173 245.4 173.4 245.4 174C245.4 174.6 245.3 175.1 244.9 175.6C244.6 176.1 244.1 176.5 243.5 176.7C242.8 177 242.1 177.1 241.3 177.1C240.2 177.1 239.3 176.9 238.6 176.5C237.9 176 237.4 175.3 237.1 174.3ZM249.2 174.3L251.5 174.3L249.1 180L247.7 180ZM261.4 161.9L263.4 161.9L263.4 167.7C263.7 167.2 264.1 166.9 264.7 166.7C265.2 166.5 265.8 166.4 266.4 166.4C267.2 166.4 267.9 166.5 268.5 166.9C269.1 167.2 269.6 167.7 269.9 168.4C270.2 169.1 270.4 169.9 270.4 170.9L270.4 177L268.3 177L268.3 171.2C268.3 170.2 268.1 169.5 267.7 168.9C267.3 168.4 266.7 168.2 265.9 168.2C265.1 168.2 264.5 168.4 264 169C263.6 169.5 263.4 170.3 263.4 171.3L263.4 177L261.4 177ZM280.3 177L280.1 175.5C279.8 176 279.4 176.4 278.9 176.7C278.4 177 277.7 177.1 276.9 177.1C276.1 177.1 275.5 177 275 176.8C274.4 176.5 274 176.2 273.7 175.7C273.4 175.3 273.3 174.8 273.3 174.2C273.3 173.3 273.6 172.6 274.3 172C274.9 171.4 275.9 171.1 277.1 170.9L280.1 170.6L280.1 169.8C280.1 169.3 279.9 168.9 279.6 168.6C279.2 168.3 278.7 168.1 278 168.1C277.4 168.1 276.8 168.3 276.4 168.6C275.9 168.9 275.6 169.3 275.5 169.9L273.7 169.3C274 168.4 274.5 167.6 275.3 167.1C276 166.6 277 166.4 278.1 166.4C279.4 166.4 280.4 166.7 281.1 167.3C281.8 168 282.1 168.9 282.1 169.9L282.1 177ZM280.1 172.2L277.2 172.5C276.6 172.6 276.2 172.8 275.9 173.1C275.6 173.3 275.4 173.7 275.4 174.1C275.4 174.5 275.5 174.8 275.9 175.1C276.2 175.3 276.6 175.4 277.1 175.4C277.8 175.4 278.4 175.3 278.8 175.1C279.2 174.8 279.6 174.5 279.8 174C280 173.6 280.1 173 280.1 172.4ZM285.6 166.5L287.4 166.5L287.5 167.7C287.9 167.3 288.3 166.9 288.8 166.7C289.3 166.5 289.9 166.4 290.5 166.4C291.3 166.4 292 166.5 292.6 166.9C293.2 167.2 293.7 167.7 294 168.4C294.3 169.1 294.5 169.9 294.5 170.9L294.5 177L292.5 177L292.5 171.2C292.5 170.2 292.3 169.4 291.9 168.9C291.5 168.4 290.9 168.2 290.1 168.2C289.3 168.2 288.7 168.4 288.2 168.9C287.8 169.5 287.6 170.2 287.6 171.3L287.6 177L285.6 177ZM305.9 168.3L305.7 168.3L305.7 161.9L307.7 161.9L307.7 177L305.9 177L305.7 175.4C305.4 175.9 304.9 176.3 304.3 176.6C303.7 177 303 177.1 302.1 177.1C301.2 177.1 300.4 176.9 299.6 176.5C298.9 176 298.4 175.4 298 174.6C297.6 173.8 297.4 172.8 297.4 171.8C297.4 170.7 297.6 169.7 298 168.9C298.4 168.1 298.9 167.5 299.6 167C300.4 166.6 301.2 166.4 302.1 166.4C303 166.4 303.8 166.5 304.5 166.9C305.1 167.3 305.6 167.7 305.9 168.3ZM299.5 171.8C299.5 172.8 299.8 173.7 300.3 174.4C300.9 175 301.7 175.3 302.6 175.3C303.2 175.3 303.7 175.2 304.1 174.9C304.6 174.6 305 174.2 305.3 173.7C305.5 173.2 305.7 172.5 305.7 171.8C305.7 171 305.5 170.3 305.3 169.8C305 169.3 304.6 168.9 304.1 168.6C303.7 168.3 303.2 168.2 302.6 168.2C301.7 168.2 300.9 168.5 300.4 169.1C299.8 169.8 299.5 170.7 299.5 171.8ZM315.9 177.1C314.9 177.1 314 176.9 313.2 176.4C312.4 176 311.8 175.3 311.4 174.5C310.9 173.7 310.7 172.7 310.7 171.7C310.7 170.6 310.9 169.7 311.4 168.9C311.8 168.1 312.4 167.5 313.1 167C313.9 166.6 314.8 166.4 315.7 166.4C316.7 166.4 317.6 166.6 318.3 167C319.1 167.4 319.7 168 320.1 168.8C320.5 169.5 320.7 170.4 320.7 171.4C320.7 171.6 320.7 171.8 320.7 171.9C320.7 172.1 320.7 172.3 320.6 172.5L312.9 172.5C312.9 173.1 313.1 173.6 313.3 174C313.6 174.4 314 174.7 314.4 175C314.8 175.2 315.3 175.3 315.8 175.3C316.5 175.3 317.2 175.2 317.7 174.9C318.2 174.7 318.6 174.3 318.8 173.8L320.5 174.4C320.1 175.3 319.5 176 318.6 176.4C317.8 176.9 316.9 177.1 315.9 177.1ZM318.6 170.8C318.6 170.3 318.4 169.8 318.2 169.4C317.9 169 317.6 168.7 317.2 168.5C316.7 168.3 316.3 168.1 315.7 168.1C315.2 168.1 314.8 168.3 314.4 168.5C314 168.7 313.7 169 313.4 169.4C313.1 169.8 313 170.3 312.9 170.8ZM331.7 168.3L331.4 168.3L331.4 161.9L333.4 161.9L333.4 177L331.6 177L331.5 175.4C331.1 175.9 330.7 176.3 330.1 176.6C329.5 177 328.8 177.1 327.9 177.1C326.9 177.1 326.1 176.9 325.4 176.5C324.7 176 324.2 175.4 323.8 174.6C323.4 173.8 323.2 172.8 323.2 171.8C323.2 170.7 323.4 169.7 323.8 168.9C324.2 168.1 324.7 167.5 325.4 167C326.1 166.6 326.9 166.4 327.9 166.4C328.8 166.4 329.6 166.5 330.2 166.9C330.9 167.3 331.3 167.7 331.7 168.3ZM325.3 171.8C325.3 172.8 325.6 173.7 326.1 174.4C326.7 175 327.4 175.3 328.4 175.3C328.9 175.3 329.5 175.2 329.9 174.9C330.4 174.6 330.7 174.2 331 173.7C331.3 173.2 331.4 172.5 331.4 171.8C331.4 171 331.3 170.3 331 169.8C330.7 169.3 330.4 168.9 329.9 168.6C329.5 168.3 328.9 168.2 328.4 168.2C327.4 168.2 326.7 168.5 326.1 169.1C325.6 169.8 325.3 170.7 325.3 171.8ZM351.5 168.3L351.3 168.3L351.3 161.9L353.3 161.9L353.3 177L351.5 177L351.3 175.4C351 175.9 350.5 176.3 349.9 176.6C349.3 177 348.6 177.1 347.7 177.1C346.8 177.1 345.9 176.9 345.2 176.5C344.5 176 344 175.4 343.6 174.6C343.2 173.8 343 172.8 343 171.8C343 170.7 343.2 169.7 343.6 168.9C344 168.1 344.5 167.5 345.2 167C345.9 166.6 346.8 166.4 347.7 166.4C348.6 166.4 349.4 166.5 350 166.9C350.7 167.3 351.2 167.7 351.5 168.3ZM345.1 171.8C345.1 172.8 345.4 173.7 345.9 174.4C346.5 175 347.2 175.3 348.2 175.3C348.8 175.3 349.3 175.2 349.7 174.9C350.2 174.6 350.6 174.2 350.9 173.7C351.1 173.2 351.3 172.5 351.3 171.8C351.3 171 351.1 170.3 350.9 169.8C350.6 169.3 350.2 168.9 349.7 168.6C349.3 168.3 348.8 168.2 348.2 168.2C347.3 168.2 346.5 168.5 345.9 169.1C345.4 169.8 345.1 170.7 345.1 171.8ZM361.5 177.1C360.5 177.1 359.6 176.9 358.8 176.5C358 176 357.4 175.4 357 174.6C356.5 173.8 356.3 172.9 356.3 171.8C356.3 170.7 356.5 169.7 357 168.9C357.4 168.1 358.1 167.5 358.9 167C359.7 166.6 360.6 166.4 361.6 166.4C362.6 166.4 363.5 166.6 364.3 167C365.1 167.5 365.7 168.1 366.2 168.9C366.6 169.7 366.9 170.6 366.9 171.7C366.9 172.8 366.6 173.8 366.2 174.6C365.7 175.4 365 176 364.2 176.5C363.4 176.9 362.5 177.1 361.5 177.1ZM361.5 175.3C362 175.3 362.6 175.2 363.1 175C363.5 174.7 363.9 174.3 364.3 173.8C364.6 173.2 364.7 172.6 364.7 171.7C364.7 170.9 364.6 170.2 364.3 169.7C364 169.2 363.6 168.8 363.1 168.5C362.6 168.3 362.1 168.2 361.5 168.2C361 168.2 360.5 168.3 360 168.5C359.5 168.8 359.1 169.2 358.9 169.7C358.6 170.3 358.4 170.9 358.4 171.8C358.4 172.6 358.6 173.3 358.8 173.8C359.1 174.3 359.5 174.7 360 175C360.4 175.2 360.9 175.3 361.5 175.3ZM374.1 177L372.2 177L368.9 166.5L370.9 166.5L373.1 174.6L375.5 166.5L377.4 166.5L379.6 174.6L381.8 166.5L383.8 166.5L380.5 177L378.6 177L376.3 169.4ZM386.4 166.5L388.2 166.5L388.3 167.7C388.7 167.3 389.1 166.9 389.6 166.7C390.1 166.5 390.7 166.4 391.3 166.4C392.2 166.4 392.9 166.5 393.5 166.9C394 167.2 394.5 167.7 394.8 168.4C395.2 169.1 395.3 169.9 395.3 170.9L395.3 177L393.4 177L393.4 171.2C393.4 170.2 393.1 169.4 392.7 168.9C392.3 168.4 391.7 168.2 390.9 168.2C390.1 168.2 389.5 168.4 389.1 168.9C388.6 169.5 388.4 170.2 388.4 171.3L388.4 177L386.4 177ZM399.9 177.1C399.5 177.1 399.2 177 398.9 176.7C398.7 176.5 398.5 176.1 398.5 175.8C398.5 175.4 398.7 175 398.9 174.8C399.2 174.5 399.5 174.4 399.9 174.4C400.3 174.4 400.6 174.5 400.9 174.8C401.1 175 401.3 175.4 401.3 175.8C401.3 176.1 401.1 176.5 400.9 176.7C400.6 177 400.3 177.1 399.9 177.1Z';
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
    'font:500 14px/1 "Albert Sans",system-ui,sans-serif;letter-spacing:.04em;color:#fff;background:rgba(0,0,0,.28);' +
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
    return { root: root, lights: lights, line: line, draw: draw, destroy: function () { window.removeEventListener('resize', fit); } };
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

      setTimeout(cleanup, 9000);   // whatever happens, the logo never stays in the way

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
        tl = buildTimeline(gsap, L, opts.sound);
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
    film:    { theme: 'red', speed: 1, hold: 0.45, exitTime: 0.5, sound: true, exit: 'fade' },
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
        // replace, not add: otherwise the Back button of a TV or phone steps through this first
        f.setAttribute('data-on', '1');
        try { f.contentWindow.location.replace(iframeSrc); } catch (e) { f.setAttribute('src', iframeSrc); }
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
