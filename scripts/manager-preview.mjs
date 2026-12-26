import { readFile, writeFile } from "node:fs/promises";

const out = "artifacts/manager-review";
const pages = {
  home: "Hotel overview",
  opening: "Opening screen",
  rooms: "Compare rooms",
  premium: "Premium AC Room",
  executive: "Executive AC Room",
  superior: "Superior AC Room",
  "non-ac": "Standard Non-AC Room",
  rates: "Room rate request",
  services: "Weddings, events & dining",
  weddings: "Wedding celebrations",
  banquet: "Banquet hall",
  conference: "Conference hall",
  dining: "Restaurant",
  business: "Corporate & business stays",
  tours: "Odisha tours & travel packages",
  package: "Bhubaneswar itinerary",
  "tour-request": "Tour enquiry",
  destination: "Destination guide",
  gallery: "Gallery",
  reviews: "Guest reviews & photo album",
  about: "About the hotel",
  contact: "Contact & enquiries",
  policies: "Cancellation policy",
  journal: "Journal",
};
const images = {};
for (const name of Object.keys(pages)) {
  for (const width of [1440, 768, 390]) {
    const key = name + "-" + width;
    images[key] = (
      await readFile(out + "/screenshots/" + key + ".jpg")
    ).toString("base64");
  }
}
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Hotel The Suncity · Website review</title>
<style>
*{box-sizing:border-box}body{font:15px/1.52 system-ui,sans-serif;margin:0;background:#e7e4dc;color:#162e29}
header{background:#fcfaf6;border-bottom:1px solid #c9c6bc;position:sticky;top:0;padding:14px 3vw;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px 26px}
strong{font:25px Georgia,serif;letter-spacing:-.6px}small{display:block;font-size:10px;text-transform:uppercase;letter-spacing:.18em;color:#735230;margin-top:5px}
nav{display:flex;flex-wrap:wrap;align-items:center;gap:10px}button,select{font:inherit;color:inherit;cursor:pointer;background:none;padding:10px 14px;border:1px solid #b8b7ad;border-radius:3px}
select{background:white}button:hover{background:#ebdfca}button[data-active=true]{background:#162e29;color:white}
figure{margin:18px auto 5vw;width:94%;text-align:center}img{display:block;margin:auto;width:auto;max-width:100%;height:auto;box-shadow:0 4px 25px #122c211a}
figcaption{font-size:13px;margin-bottom:13px}.note{margin:18px auto;max-width:930px;width:94%;font-size:14px;padding:0 10px}
summary{cursor:pointer;text-align:center;color:#694821}li{margin-bottom:8px}
@media(max-width:760px){header{gap:8px;justify-content:center}header>div{display:none}nav{justify-content:center;gap:6px}button,select{padding:8px;font-size:14px}select{width:min(60vw,260px)}nav>div{display:flex;gap:5px}.note{font-size:13px}}
</style></head>
<body><header><div><strong>Hotel The Suncity</strong><small>Website review · Bhubaneswar</small></div>
<nav aria-label="Review controls"><button id="prev" aria-label="Previous screen">←</button>
<select aria-label="Screen" id="page"></select><button id="next" aria-label="Next screen">→</button>
<div><button data-size="1440">Desktop</button> <button data-size="768">Tablet</button> <button data-size="390">Mobile</button></div></nav></header>
<details class="note"><summary>For management review · Details to confirm before launch</summary><ul>
<li>Confirm each room photograph, the current tariff card and which options guests can book online.</li>
<li>Please supply the latest property and banquet photographs. These screens use the most recent available hotel collection. Confirm the restaurant name and any current menu or dining images.</li>
<li>Book now currently opens SwiftBook. Please supply the BookingGenie property ID, booking address and integration instructions.</li>
<li>Check the guest enquiry process with the reservation team.</li>
<li>Review the suggested tour routes, transport arrangements and guest feedback excerpts. The team will quote tour prices on request.</li>
</ul></details>
<figure><figcaption id="count" aria-live="polite"></figcaption><img id="screen" alt="Hotel website"></figure>
<script>
const pages=${JSON.stringify(pages)}, captures=${JSON.stringify(images)};
const select=document.getElementById("page"),img=document.getElementById("screen");
const devices=Array.from(document.querySelectorAll("[data-size]"));
let size=innerWidth<600?"390":innerWidth<960?"768":"1440";
for(const [value,label] of Object.entries(pages)) select.add(new Option(label,value));
function render(){
 const name=select.value;
 img.alt=pages[name]+" at "+size+" pixels";
 img.src="data:image/jpeg;base64,"+captures[name+"-"+size];
 document.getElementById("count").textContent=(select.selectedIndex+1)+" of "+select.length+"  ·  "+size+" px  ·  Static preview. Use the controls above to change screens.";
 for(const button of devices){const active=button.dataset.size===size;button.dataset.active=active;button.setAttribute("aria-pressed",String(active))}
 window.scrollTo(0,0);
}
function move(step){select.selectedIndex=(select.length+select.selectedIndex+step)%select.length;render()}
document.getElementById("next").onclick=()=>move(1);
document.getElementById("prev").onclick=()=>move(-1);
select.onchange=render;
for(const d of devices)d.onclick=()=>{size=d.dataset.size;render()};
render();
</script></body></html>`;
await writeFile(out + "/review.html", html);
console.log(
  Object.keys(images).length,
  "screens in the offline review",
  (Buffer.byteLength(html) / 1048576).toFixed(1),
  "MiB",
);
