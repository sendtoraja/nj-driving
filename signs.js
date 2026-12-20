// Road sign picture questions. Signs are drawn as SVG (generic MUTCD-style shapes).
(function(){
const Y="#FFCC00", O="#F7931E", R="#C8102E", G="#00703C", B="#1F5FA8", K="#111", W="#fff", BR="#7B4A2A";
const svg = (inner, vb) => `<svg viewBox="${vb||"0 0 200 200"}" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;
const txt = (t, x, y, s, c, w) => `<text x="${x}" y="${y}" font-family="Arial,Helvetica,sans-serif" font-weight="${w||700}" font-size="${s}" fill="${c}" text-anchor="middle" dominant-baseline="middle">${t}</text>`;
const diamond = (fill, inner) => svg(`<rect x="38" y="38" width="124" height="124" rx="10" transform="rotate(45 100 100)" fill="${fill}" stroke="${K}" stroke-width="5"/><rect x="45" y="45" width="110" height="110" rx="7" transform="rotate(45 100 100)" fill="none" stroke="${K}" stroke-width="3"/>${inner}`);
const arrowHead = (x,y,rot) => `<polygon points="0,-18 16,6 -16,6" fill="${K}" transform="translate(${x} ${y}) rotate(${rot||0})"/>`;
const L = (d,w,c) => `<path d="${d}" fill="none" stroke="${c||K}" stroke-width="${w||11}" stroke-linecap="butt" stroke-linejoin="round"/>`;
const rectSign = (bg, fg, inner, h) => svg(`<rect x="40" y="${100-(h||120)/2}" width="120" height="${h||120}" rx="8" fill="${bg}" stroke="${fg}" stroke-width="4"/>${inner}`);
const person = (x,y,c,s) => { s=s||1; return `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}" stroke="${c}"><circle cx="0" cy="-30" r="7" stroke="none"/><path d="M0 -22 L0 8 M0 8 L-10 30 M0 8 L12 30 M0 -14 L-12 0 M0 -14 L13 -2" stroke-width="6" stroke-linecap="round" fill="none"/></g>`; };
const light = (on, opts) => { opts=opts||{}; const c = (col, i) => `<circle cx="100" cy="${48+i*52}" r="20" fill="${on===i?col:"#3a3a3a"}">${opts.flash&&on===i?'<animate attributeName="opacity" values="1;0.15;1" dur="1.2s" repeatCount="indefinite"/>':""}</circle>`;
  return svg(`<rect x="66" y="16" width="68" height="168" rx="12" fill="#222"/>${c("#e53935",0)}${c("#fdd835",1)}${c("#43a047",2)}${opts.arrow?`<g transform="translate(100 152)"><path d="M10 -12 L-10 -12 L-10 10" stroke="#43a047" stroke-width="7" fill="none"/><polygon points="-10,-24 -22,-8 2,-8" fill="#43a047" transform="rotate(-90 -10 -12) translate(0 0)"/></g>`:""}`); };
const road = inner => svg(`<rect x="0" y="0" width="200" height="200" fill="#5b5f66"/>${inner}<rect x="8" y="0" width="5" height="200" fill="#fff"/><rect x="187" y="0" width="5" height="200" fill="#fff"/>`);
const dash = (x, c) => [0,50,100,150].map(y => `<rect x="${x}" y="${y+8}" width="6" height="30" fill="${c}"/>`).join("");
const car = (x,y,rot) => `<g transform="translate(${x} ${y}) rotate(${rot||0})"><rect x="-13" y="-22" width="26" height="44" rx="6" fill="#e9eef5"/><rect x="-10" y="-12" width="20" height="10" rx="2" fill="#6c8ebf"/></g>`;

const S = {
 stop: svg(`<polygon points="71,12 129,12 188,71 188,129 129,188 71,188 12,129 12,71" fill="${R}" stroke="${W}" stroke-width="6"/>${txt("STOP",100,104,48,W)}`),
 yield: svg(`<polygon points="12,30 188,30 100,182" fill="${W}" stroke="${R}" stroke-width="22" stroke-linejoin="round"/>${txt("YIELD",100,82,26,R)}`),
 noenter: svg(`<rect x="15" y="15" width="170" height="170" fill="${W}" stroke="#ccc" stroke-width="2"/><circle cx="100" cy="100" r="78" fill="${R}"/><rect x="38" y="88" width="124" height="24" fill="${W}"/>${txt("DO NOT",100,60,20,W)}${txt("ENTER",100,140,20,W)}`),
 wrongway: svg(`<rect x="20" y="45" width="160" height="110" fill="${R}" stroke="${W}" stroke-width="5"/>${txt("WRONG",100,82,32,W)}${txt("WAY",100,122,32,W)}`),
 crossbuck: svg(`<rect x="94" y="90" width="12" height="110" fill="#999"/><g transform="rotate(35 100 80)"><rect x="18" y="64" width="164" height="32" fill="${W}" stroke="${K}" stroke-width="3"/>${txt("RAIL",52,81,18,K)}${txt("ROAD",148,81,18,K)}</g><g transform="rotate(-35 100 80)"><rect x="18" y="64" width="164" height="32" fill="${W}" stroke="${K}" stroke-width="3"/>${txt("CROSS",50,81,17,K)}${txt("ING",150,81,18,K)}</g>`),
 rradvance: svg(`<circle cx="100" cy="100" r="88" fill="${Y}" stroke="${K}" stroke-width="5"/>${L("M45 45 L155 155 M155 45 L45 155",10)}${txt("R",55,100,40,K)}${txt("R",145,100,40,K)}`),
 school: svg(`<polygon points="100,12 180,80 180,188 20,188 20,80" fill="#c6e000" stroke="${K}" stroke-width="5"/>${person(78,128,K,1.25)}${person(124,135,K,1.05)}`),
 nopassing: svg(`<polygon points="12,50 12,150 192,100" fill="${Y}" stroke="${K}" stroke-width="5"/>${txt("NO",62,78,22,K)}${txt("PASSING",72,102,20,K)}${txt("ZONE",62,126,22,K)}`, "0 0 200 200"),
 speed25: rectSign(W,K,`${txt("SPEED",100,58,22,K)}${txt("LIMIT",100,84,22,K)}${txt("25",100,132,58,K)}`,150),
 donotpass: rectSign(W,K,`${txt("DO NOT",100,82,26,K)}${txt("PASS",100,118,30,K)}`,100),
 oneway: svg(`<rect x="10" y="65" width="180" height="70" fill="${K}"/><rect x="16" y="71" width="168" height="58" fill="${W}"/><path d="M28 100 L140 100" stroke="${K}" stroke-width="18"/><polygon points="176,100 136,76 136,124" fill="${K}"/>${txt("ONE WAY",78,101,17,W)}`),
 nouturn: svg(`<rect x="25" y="15" width="150" height="170" fill="${W}" stroke="${K}" stroke-width="4"/>${L("M118 150 L118 85 A22 22 0 0 0 74 85 L74 120",12)}${arrowHead(74,128,180)}<circle cx="100" cy="100" r="62" fill="none" stroke="${R}" stroke-width="12"/><line x1="56" y1="56" x2="144" y2="144" stroke="${R}" stroke-width="12"/>`),
 noright: svg(`<rect x="25" y="15" width="150" height="170" fill="${W}" stroke="${K}" stroke-width="4"/>${L("M82 150 L82 95 L120 95",12)}${arrowHead(128,95,90)}<circle cx="100" cy="100" r="62" fill="none" stroke="${R}" stroke-width="12"/><line x1="56" y1="56" x2="144" y2="144" stroke="${R}" stroke-width="12"/>`),
 twoway: diamond(Y, `${L("M78 140 L78 75")}${arrowHead(78,65,0)}${L("M122 60 L122 125")}${arrowHead(122,135,180)}`),
 sharpright: diamond(Y, `${L("M85 150 L85 75 L125 75")}${arrowHead(133,75,90)}`),
 curveright: diamond(Y, `${L("M80 150 C80 110 80 90 120 70")}${arrowHead(126,66,60)}`),
 winding: diamond(Y, `${L("M100 155 C70 140 130 120 100 105 C70 90 130 75 100 62")}${arrowHead(100,52,0)}`),
 merge: diamond(Y, `${L("M100 150 L100 65")}${arrowHead(100,55,0)}${L("M140 140 C140 115 104 110 104 92",9)}`),
 divided: diamond(Y, `<rect x="92" y="62" width="16" height="30" rx="8" fill="${K}"/>${L("M80 150 L80 120 C80 100 70 95 70 70")}${arrowHead(70,60,0)}${L("M120 58 L120 80 C120 100 130 105 130 135",11)}${arrowHead(130,145,180)}`),
 lanereduce: diamond(Y, `${L("M80 150 L80 55",10)}${L("M120 150 L120 110 L95 75 L95 55",10)}`),
 crossroad: diamond(Y, `<rect x="92" y="50" width="16" height="100" fill="${K}"/><rect x="50" y="92" width="100" height="16" fill="${K}"/>`),
 signalahead: diamond(Y, `<rect x="84" y="56" width="32" height="88" rx="6" fill="${K}"/><circle cx="100" cy="72" r="10" fill="#e53935"/><circle cx="100" cy="100" r="10" fill="#fdd835"/><circle cx="100" cy="128" r="10" fill="#43a047"/>`),
 stopahead: diamond(Y, `<polygon points="88,72 112,72 128,88 128,112 112,128 88,128 72,112 72,88" fill="${R}"/>${L("M100 158 L100 140",8)}${arrowHead(100,140,0)}`),
 yieldahead: diamond(Y, `<polygon points="70,74 130,74 100,126" fill="${W}" stroke="${R}" stroke-width="9" stroke-linejoin="round"/>${L("M100 160 L100 145",8)}${arrowHead(100,140,0)}`),
 slippery: diamond(Y, `${car(100,80,0)}${L("M84 110 C74 122 94 132 84 146",5)}${L("M116 110 C106 122 126 132 116 146",5)}`),
 pedxing: diamond("#c6e000", person(100,110,K,1.4)),
 roadwork: diamond(O, `${txt("ROAD",100,82,22,K)}${txt("WORK",100,104,22,K)}${txt("AHEAD",100,126,20,K)}`),
 flagger: diamond(O, `${person(105,112,K,1.3)}<rect x="62" y="68" width="22" height="18" fill="${K}"/><line x1="84" y1="68" x2="88" y2="95" stroke="${K}" stroke-width="4"/>`),
 detour: diamond(O, `${txt("DETOUR",100,92,24,K)}${txt("AHEAD",100,116,22,K)}`),
 hospital: svg(`<rect x="35" y="35" width="130" height="130" rx="10" fill="${B}" stroke="${W}" stroke-width="5"/><rect x="62" y="62" width="76" height="76" fill="${W}"/>${txt("H",100,103,62,B)}`),
 scenic: rectSign(BR, W, `${txt("STATE",100,82,22,W)}${txt("PARK",100,112,28,W)}`, 90),
 guide: svg(`<rect x="10" y="50" width="180" height="100" rx="10" fill="${G}" stroke="${W}" stroke-width="5"/>${txt("Trenton",100,85,28,W)}${txt("12 mi",100,120,24,W)}`),
 usroute: svg(`<rect x="30" y="25" width="140" height="150" rx="6" fill="${K}"/><path d="M50 50 Q60 38 72 44 Q86 52 100 40 Q114 52 128 44 Q140 38 150 50 Q148 80 158 100 Q150 140 100 162 Q50 140 42 100 Q52 80 50 50 Z" fill="${W}"/>${txt("40",100,108,64,K)}`),
 interstate: svg(`<path d="M30 40 Q65 30 100 40 Q135 30 170 40 L170 60 L30 60 Z" fill="${R}"/><path d="M30 60 L170 60 Q172 130 100 172 Q28 130 30 60 Z" fill="${B}"/><path d="M30 40 Q65 30 100 40 Q135 30 170 40 Q172 130 100 172 Q28 130 30 40 Z" fill="none" stroke="${W}" stroke-width="5"/>${txt("INTERSTATE",100,51,12,W)}${txt("95",100,108,56,W)}`),
 slowmoving: svg(`<polygon points="100,22 182,166 18,166" fill="${O}" stroke="${R}" stroke-width="16" stroke-linejoin="round"/>`),
 hov: rectSign(W,K,`<rect x="44" y="40" width="22" height="120" fill="${K}"/><polygon points="55,70 63,100 55,130 47,100" fill="${W}"/>${txt("HOV",112,80,30,K)}${txt("2+",112,112,26,K)}${txt("ONLY",112,140,18,K)}`,130),
 light_red: light(0), light_yellow: light(1), light_green: light(2),
 light_flashred: light(0,{flash:true}), light_flashyellow: light(1,{flash:true}),
 light_redarrow: svg(`<rect x="66" y="16" width="68" height="168" rx="12" fill="#222"/><circle cx="100" cy="48" r="20" fill="#e53935"/><circle cx="100" cy="100" r="20" fill="#3a3a3a"/><circle cx="100" cy="152" r="20" fill="#3a3a3a"/><path d="M110 160 L110 150 L92 150" stroke="#43a047" stroke-width="7" fill="none"/><polygon points="80,150 94,140 94,160" fill="#43a047"/>`),
 ped_hand: svg(`<rect x="30" y="30" width="140" height="140" rx="10" fill="#111"/><g fill="${O}"><rect x="78" y="96" width="46" height="44" rx="10"/><rect x="78" y="58" width="10" height="44" rx="5"/><rect x="90" y="52" width="10" height="48" rx="5"/><rect x="102" y="54" width="10" height="46" rx="5"/><rect x="114" y="62" width="10" height="40" rx="5"/><rect x="62" y="100" width="22" height="10" rx="5" transform="rotate(35 73 105)"/></g>`),
 ped_walk: svg(`<rect x="30" y="30" width="140" height="140" rx="10" fill="#111"/>${person(100,108,W,1.4)}`),
 line_doubleyellow: road(`<rect x="92" y="0" width="6" height="200" fill="${Y}"/><rect x="102" y="0" width="6" height="200" fill="${Y}"/>${car(150,130,0)}`),
 line_dashedmyside: road(`<rect x="92" y="0" width="6" height="200" fill="${Y}"/>${dash(102,Y)}${car(150,130,0)}`),
 line_solidmyside: road(`${dash(92,Y)}<rect x="102" y="0" width="6" height="200" fill="${Y}"/>${car(150,130,0)}`),
 line_whitedash: svg(`<rect x="0" y="0" width="200" height="200" fill="#5b5f66"/>${dash(65,W)}${dash(130,W)}<rect x="8" y="0" width="5" height="200" fill="${W}"/><rect x="187" y="0" width="5" height="200" fill="${W}"/>${car(36,120,0)}${car(100,70,0)}${car(162,140,0)}`),
};

const q = [
 ["What does this sign mean?", "Come to a complete stop", "Slow down and proceed", "Yield to traffic on the left", "Stop only if other cars are present", "A red octagon is always a STOP sign: stop completely at the line, crosswalk or intersection.", "stop"],
 ["What does this sign mean?", "Slow down and give the right-of-way to other traffic and pedestrians", "Stop completely every time", "Merge without slowing", "Road ends ahead", "A red-and-white downward triangle is YIELD: slow down and stop if needed to let others go first.", "yield"],
 ["What does this sign mean?", "You may not enter this road from your direction", "Road closed for repairs", "Stop ahead", "One-way traffic coming toward you is allowed", "DO NOT ENTER marks the wrong direction on a one-way road or ramp.", "noenter"],
 ["You see this sign. What should you do?", "You are going the wrong way — turn around safely", "Speed up to exit quickly", "Continue; it's for trucks only", "Pull over and wait for police", "WRONG WAY usually appears after a DO NOT ENTER sign when you're facing oncoming traffic.", "wrongway"],
 ["What does this X-shaped sign mean?", "Railroad crossing — yield to trains", "Intersection ahead", "Hospital zone", "No parking", "The crossbuck means the same as a YIELD sign: trains always have the right-of-way.", "crossbuck"],
 ["What does this round yellow sign warn you about?", "A railroad crossing ahead", "A traffic circle ahead", "A rest area ahead", "A road closure", "Round yellow signs are railroad crossing advance warnings.", "rradvance"],
 ["What does this five-sided sign indicate?", "A school zone or school crossing", "A hospital entrance", "A scenic area", "A one-way street", "Pentagon-shaped signs are used only for schools.", "school"],
 ["What does this pennant-shaped sign mean?", "No passing zone begins", "Speed limit ends", "Merge to the left", "Road narrows", "The yellow pennant is placed on the left side of the road to mark a no-passing zone.", "nopassing"],
 ["What type of sign is this?", "A regulatory sign — you must obey it", "A warning sign", "A guide sign", "A construction sign", "White rectangles with black lettering are regulatory signs such as speed limits.", "speed25"],
 ["What does this sign mean?", "Passing other vehicles is not allowed here", "Do not park", "Do not enter", "Pass on the right only", "DO NOT PASS is a regulatory sign; stay in your lane.", "donotpass"],
 ["What does this sign mean?", "Traffic may travel only in the direction of the arrow", "Turn right only at the next light", "Detour to the right", "Keep right of the divider", "ONE WAY signs show the only allowed direction of travel.", "oneway"],
 ["What does this sign mean?", "No U-turns", "No left turns", "U-turns allowed", "Winding road", "A red circle and slash over a U-shaped arrow means U-turns are prohibited.", "nouturn"],
 ["What does this sign mean?", "No right turn", "Right turn only", "Sharp right curve", "No left turn", "A red circle and slash over a right-turn arrow means you may not turn right.", "noright"],
 ["What does this sign warn you about?", "Two-way traffic ahead", "Divided highway ends", "Passing lane ahead", "One-way street", "Up-and-down arrows warn that traffic ahead travels in both directions.", "twoway"],
 ["What does this sign warn you about?", "A sharp right turn ahead", "A right lane ending", "A detour to the right", "No right turn", "A right-angle arrow warns of a sharp turn; slow down before it.", "sharpright"],
 ["What does this sign warn you about?", "The road curves to the right ahead", "A sharp right turn", "Merge to the right", "Lane ends", "A gently curved arrow means a curve ahead; reduce speed.", "curveright"],
 ["What does this sign warn you about?", "A winding road ahead", "Slippery road", "Two-way traffic", "Lane reduction", "The snake-shaped arrow warns of a series of curves.", "winding"],
 ["What does this sign mean?", "Traffic from another lane will merge into your lane", "Your lane ends — stop", "Divided highway begins", "Sharp curve ahead", "Merge signs warn that two lanes of traffic join; adjust speed and leave space.", "merge"],
 ["What does this sign warn you about?", "A divided highway begins ahead", "Two-way traffic ahead", "Road narrows", "Detour ahead", "The road splits around a median or divider ahead; keep to the right.", "divided"],
 ["What does this sign mean?", "The right lane ends ahead (lane reduction)", "The road curves right", "Merge from the left", "Road widens", "Lane reduction: the right lane ends, so merge left safely.", "lanereduce"],
 ["What does this sign warn you about?", "A crossroad (intersection) ahead", "A hospital", "A railroad crossing", "A church", "A plus-shaped symbol warns that another road crosses ahead.", "crossroad"],
 ["What does this sign warn you about?", "A traffic signal ahead", "A railroad crossing ahead", "A school zone ahead", "A police checkpoint", "Signal ahead signs give advance warning of traffic lights you may not yet see.", "signalahead"],
 ["What does this sign warn you about?", "A stop sign ahead", "A yield sign ahead", "Road closed ahead", "Do not enter", "Prepare to stop: a STOP sign is coming up.", "stopahead"],
 ["What does this sign warn you about?", "A yield sign ahead", "A stop sign ahead", "Merge ahead", "Railroad ahead", "Prepare to slow down and yield.", "yieldahead"],
 ["What does this sign warn you about?", "The road is slippery when wet", "Winding road", "Car wash ahead", "Drunk drivers in the area", "Slow down on wet pavement and avoid sudden braking or turning.", "slippery"],
 ["What does this sign warn you about?", "A pedestrian crossing", "A school bus stop", "A playground", "A hiking trail", "Pedestrian crossing signs can be yellow or fluorescent yellow-green; be ready to stop.", "pedxing"],
 ["What does an orange diamond sign like this indicate?", "A construction or road work zone ahead", "A school zone ahead", "A scenic route ahead", "A hospital ahead", "Orange diamonds mark work zones, where NJ traffic fines are doubled.", "roadwork"],
 ["What does this sign warn you about?", "A flagger ahead who may stop traffic", "A crossing guard at a school", "A pedestrian crossing", "A police officer directing traffic", "Flaggers have the same authority as a regulatory sign; you can be cited for disobeying them.", "flagger"],
 ["What does this sign mean?", "Traffic will be routed around a closed road ahead", "The road ends", "Do not enter", "Road narrows", "DETOUR AHEAD is an orange work-zone sign telling you to follow detour markers.", "detour"],
 ["What does this blue sign show?", "A hospital nearby", "A helicopter landing pad", "A highway rest stop", "A hotel", "Blue signs show motorist services such as hospitals, gas and food.", "hospital"],
 ["What does a brown sign like this usually show?", "Public recreation and scenic areas", "Construction zones", "Motorist services", "Speed limits", "Brown signs guide drivers to parks and recreation areas.", "scenic"],
 ["What does a green sign like this show?", "Directions and distances to destinations", "A hazard warning", "A speed regulation", "A school zone", "Green signs are guide signs for directions and distances.", "guide"],
 ["What does this shield-shaped sign identify?", "A U.S. numbered highway route", "A county road", "A speed limit", "Distance to the state line", "The black-and-white shield is a U.S. Route marker.", "usroute"],
 ["What does this red-and-blue shield identify?", "An Interstate highway", "A U.S. route", "A state park road", "A toll booth", "The red-and-blue shield marks Interstate highways, like I-95.", "interstate"],
 ["What does this orange triangle on the back of a vehicle mean?", "Slow-moving vehicle", "Hazardous materials", "Student driver", "Emergency vehicle", "Farm and construction equipment display this sign; slow down and pass only when safe.", "slowmoving"],
 ["What does this sign mean?", "The lane is reserved for high-occupancy vehicles (2 or more people)", "Highway overpass ahead", "Hospital zone", "Heavy vehicles only", "White diamonds mark HOV lanes, for vehicles carrying the posted number of riders.", "hov"],
 ["What should you do at this signal?", "Stop and remain stopped until the light turns green", "Stop, then proceed if clear", "Slow down and proceed", "Proceed with caution", "A steady red light means stop before the stop line or crosswalk and wait.", "light_red"],
 ["What should you do at this signal?", "Stop if you can do so safely; the light is about to turn red", "Speed up to get through", "Stop immediately no matter what", "Proceed — yellow means go", "Steady yellow warns the light is changing to red.", "light_yellow"],
 ["The light is green. What must you still do?", "Yield to pedestrians and vehicles still in the intersection", "Nothing — you always have the right-of-way", "Stop first, then go", "Honk before entering", "Green means go, but yield to anyone already in the intersection and to oncoming traffic when turning left.", "light_green"],
 ["What does this flashing red light mean?", "Stop completely, then go when it is safe", "Slow down and proceed with caution", "The signal is broken — go", "Stop only for pedestrians", "A flashing red light is treated like a STOP sign.", "light_flashred"],
 ["What does this flashing yellow light mean?", "Slow down and proceed with caution", "Stop completely", "Road closed", "Speed up", "Flashing yellow means proceed carefully.", "light_flashyellow"],
 ["The light is red with a green arrow. What may you do?", "Proceed only in the direction of the arrow, yielding to pedestrians", "Go straight", "Wait for the red light to change", "Turn in any direction", "A green arrow with a red light lets you move only as the arrow shows.", "light_redarrow"],
 ["A pedestrian sees this signal. What does it mean?", "Do not start crossing", "Walk", "Cars must stop", "Run across", "The steady raised palm means don't leave the curb; those already crossing should finish.", "ped_hand"],
 ["A pedestrian sees this signal. What must turning drivers do?", "Yield to pedestrians crossing", "Honk to warn them", "Turn quickly before they cross", "Nothing", "The walking-person signal lets pedestrians cross; NJ law requires turning drivers to yield.", "ped_walk"],
 ["You are driving in the right lane (car shown). What do these double yellow lines mean?", "No passing in either direction", "Passing allowed when safe", "Passing allowed for your side only", "A bike lane", "Double solid yellow lines prohibit passing.", "line_doubleyellow"],
 ["You are in the car shown. The broken yellow line is on your side. May you pass?", "Yes, when it is safe", "No, never", "Only on the shoulder", "Only at night", "A dashed line on your side means passing is permitted if it's safe.", "line_dashedmyside"],
 ["You are in the car shown. The solid yellow line is on your side. May you pass?", "No, you may not pass", "Yes, when safe", "Yes, if the other driver waves you on", "Only if going under 25 mph", "A solid line on your side means no passing.", "line_solidmyside"],
 ["What do these white dashed lines mean?", "They separate lanes of traffic going the same direction", "They separate traffic going opposite directions", "No lane changes allowed", "Parking lane", "White lines separate same-direction lanes; you may change lanes when safe.", "line_whitedash"],
];

window.SIGN_SVGS = S;
window.CHAPTERS.push({ id: 12, title: "Road Signs (Picture Test)", short: "Road Signs (pics)", q: q });
})();
