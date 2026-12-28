/* Run: node tests/start-layout.cjs [path to Chrome or Chromium]
 * Renders the real start-page HTML and styles in an isolated browser, without
 * loading app scripts or sending test visits to the production backend.
 */
const fs = require("node:fs");
const path = require("node:path");
const http = require("node:http");
const os = require("node:os");
const { spawn } = require("node:child_process");
const assert = require("node:assert/strict");
const root = path.join(__dirname, "..");
const defaultChrome = process.platform === "win32"
  ? path.join(process.env.ProgramFiles || "C:\\Program Files", "Google", "Chrome", "Application", "chrome.exe")
  : "chromium";
const browser = process.argv[2] || defaultChrome;

const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const start = html.slice(html.indexOf('<section id="view-start"'), html.indexOf('<section id="view-installation"'));
assert.match(start, /Angler online/);
const styles = ["style.css", "responsive.css"].map(file => fs.readFileSync(path.join(root, file), "utf8")).join("\n");
const frame = '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>' + styles + '</style><body class="maenner-app"><div class="app-shell"><main class="main-container">' + start + '</main></div></body>';
const widths = [320, 360, 390, 430, 640, 768, 1024, 1440];
function verifyFrame(doc, width) {
  const tiles = [...doc.querySelectorAll("#view-start > .quick-links > .quick-link")];
  const online = doc.querySelector("#view-start .quiz-online");
  const rect = el => el.getBoundingClientRect();
  const near = (a,b) => Math.abs(a-b) <= 1;
  const checks = [];
  const check = (v, name) => {if (!v) checks.push(name);};
  check(tiles.length === 10, "10 Kacheln");
  const rects = tiles.map(rect);
  for (let i=0;i<rects.length;i+=2) {
    check(near(rects[i].top,rects[i+1].top), "Zeile "+i);
    check(near(rects[i].width,rects[i+1].width), "Breite "+i);
    check(near(rects[i].height,rects[i+1].height), "Paarhöhe "+i);
  }
  check(Math.max(...rects.map(r=>r.height))-Math.min(...rects.map(r=>r.height)) <= 1, "Einheitliche Kachelhöhen");
  const horizontal = rects[1].left-rects[0].right;
  const status = rect(online);
  const gaps = [status.top-rects[0].bottom, rects[2].top-status.bottom, rects[4].top-rects[2].bottom, rects[6].top-rects[4].bottom, rects[8].top-rects[6].bottom];
  check(gaps.every(g=>near(g,horizontal)), "Einheitliche Abstände "+gaps.map(g=>g.toFixed(1)).join(","));
  check(near(status.left,rects[0].left) && near(status.right,rects[1].right), "Online volle Breite");
  for (const tile of tiles) {
    const t=rect(tile), icon=rect(tile.querySelector(".tile-icon"));
    check(near((t.left+t.right)/2,(icon.left+icon.right)/2), "Icon mittig "+tile.innerText.slice(0,20)+" (Versatz "+((icon.left+icon.right-t.left-t.right)/2).toFixed(2)+", tile="+t.width.toFixed(1)+", icon="+icon.width.toFixed(1)+", tileTop="+rect(tile.querySelector(".tile-top")).width.toFixed(1)+")");
    for (const child of tile.querySelectorAll(".quick-label,.quick-sub,.tile-search-form,.tile-sub-btn,.tile-badge:not([hidden])")) {
      const c=rect(child);
      check(c.left>=t.left-1&&c.right<=t.right+1&&c.top>=t.top-1&&c.bottom<=t.bottom+1,"Inhalt außerhalb "+child.className);
    }
  }
  const weather=doc.getElementById("tile-weather-input");
  check(rect(weather).width>35, "Wettereingabe zu schmal");
  for (const tile of tiles.filter(item=>item.classList.contains("quick-link-interactive"))) {
    const title = tile.querySelector(".quick-label"), r = rect(title);
    const hit = doc.elementFromPoint((r.left+r.right)/2,(r.top+r.bottom)/2);
    check(hit===tile.querySelector(".quick-link-overlay"), "Titel öffnet Ziel "+title.textContent);
  }
  const staticResult = {width, heights:[...new Set(rects.map(r=>r.height.toFixed(1)))], gaps:gaps.map(g=>g.toFixed(1)), errors:checks};
  // The online panel may expand, but the following row must remain aligned.
  const list=doc.getElementById("quiz-online-members");
  list.hidden=false;
  list.innerHTML='<li class="quiz-online-row">Angelkollege online <button>Herausfordern</button></li><li class="quiz-online-row">Zweiter Angelkollege online</li>';
  check(near(rect(tiles[2]).top-rect(online).bottom,horizontal),"Abstand mit Online-Mitgliedern");
  return staticResult;
}
const driver = `<!doctype html><meta charset=utf-8><pre id="result">PENDING</pre><script>
const verifyFrame=${verifyFrame.toString()};
Promise.all(${JSON.stringify(widths)}.map(width=>new Promise(resolve=>{
  const iframe=document.createElement("iframe");iframe.width=width;iframe.height=2200;iframe.style.border="0";
  iframe.onload=()=>resolve(verifyFrame(iframe.contentDocument,width));
  iframe.src="/frame";document.body.appendChild(iframe);
}))).then(results=>{document.getElementById("result").textContent=JSON.stringify(results);document.title="DONE";});
</script>`;
(async ()=>{
  const profile=fs.mkdtempSync(path.join(os.tmpdir(),"sterni-layout-"));
  const server=http.createServer((req,res)=>{
    res.setHeader("Content-Type","text/html; charset=utf-8");
    res.end(req.url==="/frame"?frame:driver);
  });
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  let output="",stderr="";
  try {
    const url="http://127.0.0.1:"+server.address().port+"/";
    const chrome=spawn(browser,["--headless=new","--disable-gpu","--no-first-run","--no-default-browser-check","--disable-background-networking","--user-data-dir="+profile,"--dump-dom","--virtual-time-budget=8000",url],{windowsHide:true});
    chrome.stdout.on("data",b=>output+=b.toString());
    chrome.stderr.on("data",b=>stderr+=b.toString());
    const code=await new Promise((resolve,reject)=>{const timeout=setTimeout(()=>{chrome.kill();reject(Error("Browser timeout"));},30000);chrome.on("error",e=>{clearTimeout(timeout);reject(e)});chrome.on("close",c=>{clearTimeout(timeout);resolve(c)})});
    assert.equal(code,0,stderr.slice(-1000));
    const match=output.match(/<pre id="result">([^<]+)<\/pre>/);
    assert.ok(match && match[1]!=="PENDING","Keine Browser-Ergebnisse");
    const results=JSON.parse(match[1]);
    for(const result of results) console.log(JSON.stringify(result));
    assert.ok(results.every(r=>r.errors.length===0), "Rasterabweichung");
  } finally {server.close();try{const resolved=fs.realpathSync(profile);const temp=fs.realpathSync(os.tmpdir());if(path.dirname(resolved)===temp && path.basename(resolved).startsWith("sterni-layout-"))fs.rmSync(resolved,{recursive:true,force:true,maxRetries:3,retryDelay:100})}catch{}}
})().catch(err=>{console.error(err.message);process.exitCode=1;});
