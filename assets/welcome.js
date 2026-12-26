/* The welcome screen on the front page. It covers the film home until the visitor chooses.
   It is skipped for film links, sign-in returns, payments and TVs (that check is in index.html), so old links keep working. */
(function(){
var R=document.documentElement,A=document.getElementById("app"),W="/assets/welcome/";
/* photo, caption, focus point, tall version for phones */
var B=[['naming','Naming ceremony','50% 50%','naming-p'],['b2','Documentary interview','50% 20%','b2p'],['b3','Tour at Kakum, Ghana','30% 40%','b3p'],['b4','Heritage photoshoot','50% 6%','b4p'],['b5','Tour at the Door of No Return, Benin','50% 70%'],['b6','Portrait','50% 12%','b6p'],['b7','Tour in Jamestown, Accra','20% 25%'],['b8','Party','60% 30%'],['b9','Tour in Lomé, Togo','50% 40%']];
/* films: still and title change together. Add a line here for each new film, newest first */
var F=[["s1","TRESPASS","50% 60%"]];
var tall=matchMedia("(max-width:640px) and (orientation:portrait)").matches,ar='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
function pics(L){return L.map(function(x){var p=x[3]&&tall;return '<div class="s"><img alt="" data-s="'+W+(p?x[3]:x[0])+'.jpg" style="object-position:'+(p?"50% 0":x[2])+'"><p>'+x[1]+"</p></div>"}).join("")}
var g=document.createElement("div");g.id="hello";g.className="gate";g.setAttribute("role","dialog");g.setAttribute("aria-modal","true");g.setAttribute("aria-label","Welcome to ATMAX STUDIOS");
g.innerHTML='<div class="gtop"><h1 class="mark" aria-label="ATMAX STUDIOS"><b aria-hidden="true">ATMAX</b><span aria-hidden="true">STUD<i>\u0131</i>OS</span></h1><p>Photos, videos and African films</p></div><div class="two"><div class="side" id="hiB">'+pics(B)+'<a href="/book/"><span><b class="as">ATMAX STUDIOS</b><strong>Book a shoot</strong>Events, documentaries, portraits and tours<br><em>Start booking '+ar+'</em></span></a></div><div class="side" id="hiF">'+pics(F)+'<a href="/films/" id="hiW"><span><img class="yb" src="/assets/yaaba-white.svg" alt="YAABA" width="500" height="120"><strong>Watch films</strong>African stories, handed down<br><em>See the films '+ar+'</em></span></a></div></div><p>Already booked? <a href="/book/#my-booking">See my booking</a></p>';
document.body.appendChild(g);
/* the two sides take turns. Pointing at or tabbing to a side holds it still */
var T=[];
function slide(d,late){var S=[].slice.call(d.querySelectorAll(".s")),N=S.length,n=0,held=false;
 function load(i){var x=S[i%N].querySelector("img");if(!x.getAttribute("src"))x.src=x.dataset.s;return x}
 function show(i){S.forEach(function(x){x.classList.remove("on")});load(i);S[i].classList.add("on");n=i;if(N>1)setTimeout(function(){load(n+1)},1500)}
 show(0);if(N<2||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 T.push(setInterval(function(){if(held||document.hidden||!R.classList.contains("hi"))return;var x=load(n+1);if(x.complete){var k=(n+1)%N;if(x.naturalWidth)show(k);else n=k}},6000+late));
 d.onpointerenter=function(e){held=e.pointerType==="mouse"};d.onpointerleave=function(){held=false};d.onfocusin=function(e){if(e.target.matches(":focus-visible"))held=true};d.onfocusout=function(){held=false}}
slide(document.getElementById("hiB"),0);slide(document.getElementById("hiF"),900);
function set(on){try{window.filmTab&&window.filmTab(!on)}catch(x){}R.classList.toggle("hi",on);if(A)A.inert=on;if(!on)scrollTo(0,0)}
set(true);
/* the logo animation plays over the change from the choice to the films. People who turn off motion go straight in */
function logo(){try{if(window.ATMAX_LOGO_LATER&&window.ATMAXIntro&&!matchMedia("(prefers-reduced-motion:reduce)").matches)window.ATMAXIntro.playSplash()}catch(x){}}
/* choosing films uncovers the film home. The Back button returns to this choice */
document.getElementById("hiW").addEventListener("click",function(e){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();try{history.pushState({films:1},"")}catch(x){}logo();set(false)});
addEventListener("popstate",function(e){if(!location.hash)set(!(e.state&&e.state.films))});
})();
