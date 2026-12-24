const PARTS = ["頭","腕","胴","脚"];
const SKILL_GROUPS = ["ポジション","メインクラス","サブクラス"];
const SAMPLE1 = `タイトル：しかばねソロリティ
キャラクター名：

種族：
享年：
髪の色：　　 / 瞳の色：　　 / 肌の色：
身長：
体重：

ポジション：ソロリティ
クラス：　ロマネスク / タナトス
初期配置：煉獄
行動値：10

■パーソナルデータ■

暗示：
[記憶のカケラ] 内容



[未練]　　 内容　　　 狂気度　　発狂時
たからもの への 依存　■■■□　幼児退行(最大行動値減少(-2))
　　　　　 への　　　 ■■■□　()
　　　　　 への　　　 ■■■□　()
　　　　　 への　　　 ■■■□　()
　　　　　 への　　　 ■■■□　()
　　　　　 への　　　 ■■■□　()


■強化値■
　　　　武装　変異　改造
ﾒｲﾝｸﾗｽ　　 0　　 0　　 2
ｻﾌﾞｸﾗｽ　　 1　　 0　　 1
ﾎﾞｰﾅｽ
寵愛
=合計=　　 2　　 0　　 3

■マニューバ■

[部位]　　　　　マニューバ名　: タイミング : コスト : 射程: 効果
[ポジション]　 号令　　　　　 : ラピッド　 : 2　　　: 効果: 自身も含む姉妹全員、望む攻撃マニューバ
[メインクラス] 死の舞踏　　　 : ジャッジ　 :　　　　:　　 : 攻撃判定のサイコロを振りなおす
[メインクラス] 愛撫　　　　　 : ラピッド　 :　　　　:　　 : 転倒
[サブクラス]　 殺劇　　　　　 : オート　　 :　　　　:　　 : バトルパートで、同カウント内に他の姉妹が攻撃対象とした敵に攻撃判定をする際、自身の攻撃判定出目+1、ダメージ+1してよい。
[頭]　　　　　 のうみそ　　　 : オート　　 :　　　　:　　 : 2
[頭]　　　　　 めだま　　　　 : オート　　 :　　　　:　　 : 1
[頭]　　　　　 あご　　　　　 : アクション : 2　　　: 0　 : 肉弾攻撃１
[頭]　　　　　 アドレナリン　 : オート　　 :　　　　:　　 : 1
[頭]　　　　　 エンバーミング : ジャッジ　 : 2　　　: 0　 : 妨害2、1ターンに何度でも使ってよい、ただし1回の判定への重複は不可
[腕]　　　　　 こぶし　　　　 : アクション : 2　　　: 0　 : 肉弾攻撃１
[腕]　　　　　 うで　　　　　 : ジャッジ　 : 1　　　: 0　 : 支援１
[腕]　　　　　 かた　　　　　 : アクション : 4　　　: 自身: 移動１
[腕]　　　　　 チェーンソー　 : アクション : 3　　　: 0　 : 白兵攻撃2+切断
[胴]　　　　　 せぼね　　　　 : アクション : 1　　　: 自身: 次カウントで使うマニューバ１つのコスト-1
[胴]　　　　　 はらわた　　　 : オート　　 :　　　　:　　 :
[胴]　　　　　 はらわた　　　 : オート　　 :　　　　:　　 :
[胴]　　　　　 有刺鉄線　　　 : ダメージ　 : 1　　　: 自身: 自身がダメージを与えた際のみ使用可、白兵・肉弾ダメージ+1
[胴]　　　　　 かわいい衣装　 : オート　　 :　　　　:　　 : ゴスロリドレス
[脚]　　　　　 ほね　　　　　 : アクション : 3　　　: 自身: 移動１
[脚]　　　　　 ほね　　　　　 : アクション : 3　　　: 自身: 移動１
[脚]　　　　　 あし　　　　　 : ジャッジ　 : 1　　　: 0　 : 妨害１
[脚]　　　　　 スパイク　　　 : ダメージ　 : 1　　　: 自身: 自身がダメージを与えた際のみ使用可能、白兵、肉弾ダメージ+2

■その他■
寵愛点：0点
メモ：`;

const SAMPLE2 = `タイトル：ひきがねコート
キャラクター名：

種族：
享年：
髪の色：　　 / 瞳の色：　　 / 肌の色：
身長：
体重：

ポジション：コート
クラス：　レクイエム / レクイエム
初期配置：花園
行動値：10

■パーソナルデータ■

暗示：
[記憶のカケラ] 内容



[未練]　　 内容　　　 狂気度　　発狂時
たからもの への 依存　■■■□　幼児退行(最大行動値減少(-2))
　　　　　 への　　　 ■■■□　()
　　　　　 への　　　 ■■■□　()
　　　　　 への　　　 ■■■□　()
　　　　　 への　　　 ■■■□　()
　　　　　 への　　　 ■■■□　()

■マニューバ■

[部位]　　　　　マニューバ名　　: タイミング : コスト : 射程: 効果
[ポジション]　 冷静　　　　　　 : オート　　 :　　　　:　　 : 行動判定において出目+1
[メインクラス] 銃神　　　　　　 : オート　　 :　　　　:　　 : 射撃攻撃マニューバの攻撃判定において、出目+1してもよい
[メインクラス] 集中　　　　　　 : ラピッド　 : 2　　　: 自身: 以降、ターン終了まであなたの攻撃判定の出目+1
[サブクラス]　 魔弾　　　　　　 : オート　　 :　　　　:　　 : バトルパートで射撃攻撃マニューバの最大射程を+1してもよい
[頭]　　　　　 のうみそ　　　　 : オート　　 :　　　　:　　 : 2
[頭]　　　　　 めだま　　　　　 : オート　　 :　　　　:　　 : 1
[頭]　　　　　 あご　　　　　　 : アクション : 2　　　: 0　 : 肉弾攻撃１
[頭]　　　　　 カンフー　　　　 : オート　　 :　　　　:　　 : 1
[頭]　　　　　 ボルトヘッド　　 : ジャッジ　 : 1　　　: 自身: 支援2
[腕]　　　　　 こぶし　　　　　 : アクション : 2　　　: 0　 : 肉弾攻撃１
[腕]　　　　　 うで　　　　　　 : ジャッジ　 : 1　　　: 0　 : 支援１
[腕]　　　　　 かた　　　　　　 : アクション : 4　　　: 自身: 移動１
[腕]　　　　　 狙撃ライフル　　 : アクション : 2　　　: 2～3: 射撃攻撃1，攻撃判定の出目+1
[腕]　　　　　 二丁拳銃　　　　 : アクション : 3　　　: 0～1: 射撃攻撃2+連撃1
[腕]　　　　　 アンデットガン　 : アクション : 3　　　: 1～2: 射撃攻撃1+爆発+全体攻撃
[胴]　　　　　 せぼね　　　　　 : アクション : 1　　　: 自身: 次カウントで使うマニューバ１つのコスト-1
[胴]　　　　　 はらわた　　　　 : オート　　 :　　　　:　　 :
[胴]　　　　　 はらわた　　　　 : オート　　 :　　　　:　　 :
[脚]　　　　　 ほね　　　　　　 : アクション : 3　　　: 自身: 移動１
[脚]　　　　　 ほね　　　　　　 : アクション : 3　　　: 自身: 移動１
[脚]　　　　　 あし　　　　　　 : ジャッジ　 : 1　　　: 0　 : 妨害１
[脚]　　　　　 小さなアンデッド : オート　　 :　　　　:　　 : 実験用マウスのゾンビ

■その他■
寵愛点：0点
メモ：`;

let state = {pl1:null, pl2:null, pl3:null, pl4:null};

let enemyDrafts = [];
let enemyStates = [];
const SAMPLE_HORROR = `タイトル：ブッチャー
キャラクター名：ブッチャー
ポジション：アリス
クラス：　ステーシー / ステーシー
初期配置：煉獄
行動値：8

■マニューバ■
[部位] マニューバ名　: タイミング : コスト : 射程: 効果
[]　　大鉈　　　　　 : アクション : 2　　　: 0　 : 白兵攻撃2
[]　　ほね　　　　　 : アクション : 3　　　: 自身: 移動１
[]　　アーマースキン : ダメージ　 : ０　　 : 自身: 防御１
[]　　怪力　　　　　 : オート　　 : なし　 : 自身: 肉弾、白兵ダメージ＋１
[]　　のうみそ　　　 : オート　　 : なし　 : 自身: 最大行動値＋２
[]　　はらわた　　　 : オート　　 : なし　 : なし:
[]　　はらわた　　　 : オート　　 : なし　 : なし:
[]　　はらわた　　　 : オート　　 : なし　 : なし:

■その他■
メモ：`;

const SAMPLE_LEGION = `タイトル：ゾンビ
キャラクター名：ゾンビ
ポジション：アリス
クラス：　ステーシー / ステーシー
初期配置：煉獄
行動値：8

■マニューバ■
[部位] マニューバ名: タイミング : コスト : 射程: 効果
[]　　ひきさく　　 : アクション : 2　　　: 0　 : 射撃攻撃１＋連撃〔同エリアのゾンビの数÷10〕（切り捨て）
[]　　よろめく　　 : アクション : 3　　　: 自身: 移動１
[]　　むらがる　　 : ラピッド　 : ０　　 : 0　 : 移動妨害１

■その他■
メモ：`;
const $ = id => document.getElementById(id);
function playerCount(){ return Number($("playerCount").value || 2); }
function activeKeys(){ return Array.from({length:playerCount()},(_,i)=>`pl${i+1}`); }
function playerIndex(key){ return Number(key.replace("pl","")); }

function escapeHtml(value){
  return String(value ?? "").replace(/[&<>"]/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"
  }[c]));
}
function setStatus(text, ok=false){
  $("status").textContent = text;
  $("status").style.color = ok ? "var(--ok)" : "var(--muted)";
}
function field(text, key){
  const line = text.split(/\r?\n/).find(row => row.startsWith(`${key}：`));
  if(!line) return "";
  return line.slice(`${key}：`.length).replace(/^[ \t\u3000]+/, "").trim();
}
function parseMemo(text){
  const m = text.match(/^メモ：([\s\S]*)$/m);
  return m ? m[1].trim() : "";
}
function parseRegrets(text){
  const section = text.match(/\[未練\][\s\S]*?\n([\s\S]*?)(?:\n\s*\n■強化値■|\n\s*\n■マニューバ■)/);
  if(!section) return [];
  const lines = section[1].split(/\r?\n/).filter(x => x.trim());
  const result = [];
  for(const raw of lines){
    const line = raw.replace(/\u3000/g," ");
    const m = line.match(/^\s*(.*?)\s+への\s+(.*?)\s+([■□]{4})\s*(.*)$/);
    if(!m) continue;
    const target = m[1].trim();
    const emotion = m[2].trim();
    if(!target && !emotion) continue;
    const current = [...m[3]].filter(x=>x==="■").length;
    result.push({
      target: target || "未設定",
      emotion: emotion || "未設定",
      current,
      max: 4,
      frenzy: m[4].trim()
    });
  }
  return result;
}
function guessRoll(effect){
  return /(肉弾攻撃|白兵攻撃|射撃攻撃|砲撃攻撃)/.test(effect) ? "NA" : "";
}
function makeCommand(item){
  const meta = [
    item.timing,
    item.cost ? `コスト${item.cost}` : "",
    item.range ? `射程${item.range}` : ""
  ].filter(Boolean).join("／");
  return `${item.roll ? item.roll+" " : ""}【${item.name}】${meta ? meta+" " : ""}${item.effect}`.trim();
}
function parseSheet(text){
  const title = field(text,"タイトル");
  const explicitName = field(text,"キャラクター名");
  const maneuvers = [];
  const lineRe = /^\[(ポジション|メインクラス|サブクラス|頭|腕|胴|脚)\]\s*(.*?)\s*:\s*(.*?)\s*:\s*(.*?)\s*:\s*(.*?)\s*:\s*(.*)$/;
  for(const raw of text.split(/\r?\n/)){
    const m = raw.match(lineRe);
    if(!m) continue;
    const [,group,name,timing,cost,range,effect] = m.map(v=>v?.trim?.() ?? v);
    const item = {group,name,timing,cost,range,effect,roll:guessRoll(effect)};
    item.command = makeCommand(item);
    maneuvers.push(item);
  }
  const parts = Object.fromEntries(PARTS.map(p=>[p,[]]));
  for(const item of maneuvers){
    if(PARTS.includes(item.group)){
      item.slot = parts[item.group].length + 1;
      parts[item.group].push(item);
    }
  }
  return {
    title,
    name: explicitName || title || "名称未設定",
    initiative: Number(field(text,"行動値") || 0),
    position: field(text,"ポジション"),
    classes: field(text,"クラス"),
    initialPosition: field(text,"初期配置"),
    memo: parseMemo(text),
    regrets: parseRegrets(text),
    maneuvers,
    parts
  };
}
function rebuildAllCommands(){
  for(const key of activeKeys()){
    if(!state[key]) continue;
    for(const item of state[key].maneuvers) item.command = makeCommand(item);
    renderPane(key);
  }
}
function buildPalette(data){
  const known=[...SKILL_GROUPS,...PARTS];
  const extra=[...new Set(data.maneuvers.map(x=>x.group).filter(g=>!known.includes(g)))];
  const groups=[...known,...extra];
  return groups.map(group=>{
    const lines=data.maneuvers.filter(x=>x.group===group).map(x=>x.command).filter(Boolean);
    return lines.length ? `### ${group}\n${lines.join("\n")}` : "";
  }).filter(Boolean).join("\n\n");
}
function renderPane(key){
  const data = state[key];
  const root = $(`reviewPl${playerIndex(key)}`);
  root.innerHTML = `
    <div class="summary-grid">
      <label>駒の名前<input data-root="name" value="${escapeHtml(data.name)}"></label>
      <label>最大行動値<input data-root="initiative" type="number" value="${data.initiative}"></label>
      <label>ポジション<input data-root="position" value="${escapeHtml(data.position)}"></label>
      <label>クラス<input data-root="classes" value="${escapeHtml(data.classes)}"></label>
    </div>

    <div class="group">
      <h3>未練・狂気点</h3>
      <div class="table-wrap">
        <table class="status-table">
          <thead><tr><th>対象</th><th>感情</th><th>現在</th><th>最大</th><th>発狂時</th><th></th></tr></thead>
          <tbody>
            ${data.regrets.map((r,i)=>`
              <tr data-regret="${i}">
                <td><input data-rfield="target" value="${escapeHtml(r.target)}"></td>
                <td><input data-rfield="emotion" value="${escapeHtml(r.emotion)}"></td>
                <td class="small"><input data-rfield="current" type="number" min="0" max="4" value="${r.current}"></td>
                <td class="small"><input data-rfield="max" type="number" value="${r.max}"></td>
                <td><textarea data-rfield="frenzy">${escapeHtml(r.frenzy)}</textarea></td>
                <td><button class="remove regret-remove" type="button">削除</button></td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <button class="subtle add-regret" type="button">未練を追加</button>
    </div>

    <div class="group">
      <h3>キャラクターメモ</h3>
      <textarea class="commands-preview" data-root="memo">${escapeHtml(data.memo)}</textarea>
    </div>

    <div class="group">
      <h3>マニューバ・チャットパレット</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>分類</th><th>名前</th><th>タイミング</th><th>コスト</th><th>射程</th><th>効果</th><th>判定式</th><th>チャット文</th></tr></thead>
          <tbody>
            ${data.maneuvers.map((m,i)=>`
              <tr data-maneuver="${i}">
                <td>${escapeHtml(m.group)}</td>
                <td><input data-mfield="name" value="${escapeHtml(m.name)}"></td>
                <td><input data-mfield="timing" value="${escapeHtml(m.timing)}"></td>
                <td class="small"><input data-mfield="cost" value="${escapeHtml(m.cost)}"></td>
                <td class="small"><input data-mfield="range" value="${escapeHtml(m.range)}"></td>
                <td><textarea data-mfield="effect">${escapeHtml(m.effect)}</textarea></td>
                <td class="small">
                  <select data-mfield="roll">
                    <option value="" ${!m.roll?"selected":""}>なし</option>
                    <option value="NA" ${m.roll==="NA"?"selected":""}>NA</option>
                    <option value="NA+1" ${m.roll==="NA+1"?"selected":""}>NA+1</option>
                    <option value="NA+2" ${m.roll==="NA+2"?"selected":""}>NA+2</option>
                    <option value="NA+3" ${m.roll==="NA+3"?"selected":""}>NA+3</option>
                    <option value="NA-1" ${m.roll==="NA-1"?"selected":""}>NA-1</option>
                  </select>
                </td>
                <td><textarea data-mfield="command">${escapeHtml(m.command)}</textarea></td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="group">
      <h3>生成予定チャットパレット</h3>
      <textarea class="commands-preview palette-preview" readonly>${escapeHtml(buildPalette(data))}</textarea>
    </div>`;
  bindPane(root,key);
}
function bindPane(root,key){
  root.querySelectorAll("[data-root]").forEach(el=>{
    el.addEventListener("input",()=>{
      state[key][el.dataset.root] = el.type==="number" ? Number(el.value) : el.value;
    });
  });
  root.querySelectorAll("[data-regret]").forEach(tr=>{
    const index = Number(tr.dataset.regret);
    tr.querySelectorAll("[data-rfield]").forEach(el=>{
      el.addEventListener("input",()=>{
        const f=el.dataset.rfield;
        state[key].regrets[index][f] = el.type==="number" ? Number(el.value) : el.value;
      });
    });
    tr.querySelector(".regret-remove").addEventListener("click",()=>{
      state[key].regrets.splice(index,1); renderPane(key);
    });
  });
  root.querySelector(".add-regret").addEventListener("click",()=>{
    state[key].regrets.push({target:"未設定",emotion:"未設定",current:0,max:4,frenzy:""});
    renderPane(key);
  });
  root.querySelectorAll("[data-maneuver]").forEach(tr=>{
    const index = Number(tr.dataset.maneuver);
    tr.querySelectorAll("[data-mfield]").forEach(el=>{
      el.addEventListener("input",()=>{
        const item=state[key].maneuvers[index];
        item[el.dataset.mfield]=el.value;
        if(el.dataset.mfield!=="command") item.command=makeCommand(item);
        const preview=root.querySelector(".palette-preview");
        preview.value=buildPalette(state[key]);
      });
    });
  });
}
function analyze(){
  try{
    for(const key of activeKeys()){
      const text=$(`${key}Text`).value.trim();
      if(!text) throw new Error(`${key.toUpperCase()}のキャラクターシートが空です`);
      state[key]=parseSheet(text);
      renderPane(key);
    }
    $("reviewSection").classList.remove("hidden");
    $("outputSection").classList.remove("hidden");
    activateTab("pl1");
    setStatus("解析完了",true);
  }catch(error){
    console.error(error); alert("解析に失敗しました："+error.message);
  }
}
function base64Bytes(value){
  const bin=atob(value), arr=new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++) arr[i]=bin.charCodeAt(i);
  return arr;
}
function randomId(existing){
  const chars="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result;
  do{
    result=Array.from({length:20},()=>chars[Math.floor(Math.random()*chars.length)]).join("");
  }while(existing.has(result));
  existing.add(result);
  return result;
}
async function sha256Hex(bytes){
  const hash=await crypto.subtle.digest("SHA-256",bytes);
  return [...new Uint8Array(hash)].map(x=>x.toString(16).padStart(2,"0")).join("");
}
function makePanelMemo(item,pl){
  return `${pl} ${item.group}${item.slot}：${item.name}
タイミング：${item.timing||"―"}
コスト：${item.cost||"―"}
射程：${item.range||"―"}
効果：${item.effect||"―"}`;
}
function makeCharacter(data,x,y,order){
  return {
    name:data.name,
    playerName:"",
    memo:data.memo,
    initiative:Number(data.initiative)||0,
    externalUrl:"",
    status:data.regrets.map(r=>({
      label:`${r.target}（${r.emotion}）`,
      value:Number(r.current)||0,
      max:Number(r.max)||4
    })),
    params:[],
    iconUrl:"",
    faces:[],
    x:Number(x), y:Number(y), z:0, angle:0,
    width:4, height:4,
    active:true, secret:false, invisible:false, hideStatus:false,
    color:"#888888", roomId:null,
    commands:buildPalette(data),
    speaking:false, diceSkin:{}, order
  };
}

async function registerAsset(zip,data,key,cache){
  if(cache[key]) return cache[key];
  const asset=window.NECRONICA_ASSETS[key] || window.NECRONICA_ASSETS.unknown_normal;
  const bytes=base64Bytes(asset.base64);
  const hash=await sha256Hex(bytes);
  const filename=`${hash}.png`;
  zip.file(filename,bytes);
  data.resources[filename]={type:"image/png"};
  cache[key]=filename;
  return filename;
}
function cleanClassName(value){
  return String(value||"").trim().replace(/^[　\s]+|[　\s]+$/g,"");
}
function splitClasses(value){
  return String(value||"").split("/").map(cleanClassName).filter(Boolean);
}
function assetKeysForPart(item){
  if(/たからもの/.test(item.name)){
    return {normal:"treasure_normal",used:null,damage:"treasure_damage"};
  }
  const map={
    "頭":{normal:"head_normal",used:"head_used",damage:"head_damage"},
    "腕":{normal:"arm_normal",used:"arm_used",damage:"arm_damage"},
    "胴":{normal:"body_normal",used:"body_used",damage:"body_damage"},
    "脚":{normal:"leg_normal",used:"leg_used",damage:"leg_damage"}
  };
  return map[item.group] || {normal:"generic_normal",used:"generic_used",damage:"generic_damage"};
}
function makeScreenPanel(imageUrl,coverImageUrl,x,y,width,height,z,order,memo="",locked=false,clickText=""){
  return {
    x,y,z,angle:0,width,height,deckId:null,locked,visible:true,closed:false,
    withoutOwner:false,freezed:true,type:"object",active:true,memo,
    imageUrl,coverImageUrl:coverImageUrl||null,
    clickAction:clickText ? {type:"message",text:clickText} : null,
    order
  };
}
function boardOrigins(count, baseY){
  if(count===2) return [{x:-48,y:baseY},{x:3,y:baseY}];
  if(count===3) return [{x:-37,y:baseY},{x:-11,y:baseY},{x:15,y:baseY}];
  return [
    {x:-25,y:baseY},{x:1,y:baseY},
    {x:-25,y:baseY+34},{x:1,y:baseY+34}
  ];
}
function characterOrigins(count, y){
  if(count===2) return [{x:-2,y},{x:2,y}];
  if(count===3) return [{x:-3,y},{x:0,y},{x:3,y}];
  return [{x:-4,y},{x:-1,y},{x:2,y},{x:5,y}];
}

async function generateZip(){
  const keys=activeKeys();
  if(keys.some(k=>!state[k])){ alert("先に全PLを解析してください"); return; }
  setStatus("ZIP生成中…");
  try{
    const zip=await JSZip.loadAsync(base64Bytes(window.TEMPLATE_ZIP_BASE64));
    const data=JSON.parse(await zip.file("__data.json").async("string"));
    data.resources=data.resources||{};
    const itemIds=new Set(), charIds=new Set();
    const items={}, characters={};
    const assetCache={};
    const count=playerCount();
    const baseY=Number($("equipmentY").value);
    const origins=boardOrigins(count,baseY);
    const charOrigins=characterOrigins(count,Number($("charY").value));
    const boardWidth=24, boardHeight=32, size=2;
    let itemOrder=1;

    const boardImage=await registerAsset(zip,data,"board_doll",assetCache);

    // Confirmed room(1).zip relative coordinates.
    const slotX=[8.23,10.25,12.29,14.33,16.34,18.36,20.38];
    const slotRows={"頭":[7.77,9.79],"腕":[13.77,15.79],"胴":[19.75,21.77],"脚":[25.70,27.72]};
    const skillSlots=[{dx:8.25,dy:1.70},{dx:10.27,dy:1.72},{dx:12.30,dy:1.70}];

    for(let p=0;p<keys.length;p++){
      const key=keys[p], player=state[key], origin=origins[p];
      const bx=origin.x, by=origin.y;

      items[randomId(itemIds)]=makeScreenPanel(
        boardImage,null,bx,by,boardWidth,boardHeight,1,itemOrder++,
        `${key.toUpperCase()} ドール設計図`,true,""
      );

      // Common damage marker at the board's lower-right corner.
      const boardDamage=await registerAsset(zip,data,"damage_common",assetCache);
      items[randomId(itemIds)]=makeScreenPanel(
        boardDamage,null,bx+21.75,by+29.75,2,2,5,itemOrder++,
        `${key.toUpperCase()} 破損アイコン`,false,""
      );

      const classNames=splitClasses(player.classes);
      const skillDefs=[
        {name:cleanClassName(player.position),group:"ポジション",slot:skillSlots[0]},
        {name:classNames[0]||"",group:"メインクラス",slot:skillSlots[1]},
        {name:classNames[1]||classNames[0]||"",group:"サブクラス",slot:skillSlots[2]}
      ];

      for(const skill of skillDefs){
        if(!skill.name) continue;
        const normalKey=`${skill.name}_normal`;
        const image=await registerAsset(zip,data,normalKey,assetCache);
        const used=await registerAsset(zip,data,"used_common",assetCache);
        const damageKey=`${skill.name}_damage`;
        if(window.NECRONICA_ASSETS[damageKey]) await registerAsset(zip,data,damageKey,assetCache);

        const related=player.maneuvers.filter(m=>m.group===skill.group);
        const memo=[`${skill.group}：${skill.name}`,...related.map(m=>`${m.name}：${m.effect||"―"}`)].join("\n");
        const clickText=related.map(m=>m.command).filter(Boolean).join("\n");

        items[randomId(itemIds)]=makeScreenPanel(
          image,used,bx+skill.slot.dx,by+skill.slot.dy,size,size,3,itemOrder++,
          memo,false,clickText
        );
      }

      for(const part of PARTS){
        for(const item of player.parts[part]){
          if(item.slot>14) continue;
          const col=(item.slot-1)%7;
          const row=Math.floor((item.slot-1)/7);
          const keysForPart=assetKeysForPart(item);
          const image=await registerAsset(zip,data,keysForPart.normal,assetCache);
          const used=await registerAsset(zip,data,"used_common",assetCache);
          await registerAsset(zip,data,keysForPart.damage,assetCache);

          items[randomId(itemIds)]=makeScreenPanel(
            image,used,
            bx+slotX[col],by+slotRows[part][row],
            size,size,3,itemOrder++,
            makePanelMemo(item,key.toUpperCase()),false,item.command
          );
        }
      }

      characters[randomId(charIds)]=makeCharacter(
        player,charOrigins[p].x,charOrigins[p].y,p+1
      );
    }

    data.entities.items=items;
    data.entities.characters=characters;

    const json=JSON.stringify(data);
    const bytes=new TextEncoder().encode(json);
    zip.file("__data.json",bytes);
    zip.file(".token","0."+await sha256Hex(bytes));

    const blob=await zip.generateAsync({
      type:"blob",compression:"DEFLATE",compressionOptions:{level:9}
    });
    const a=document.createElement("a");
    a.href=URL.createObjectURL(blob);
    a.download=`nechronica_${count}pl_v1.04.zip`;
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),2000);
    setStatus(`${count}PL ZIP生成完了`,true);
  }catch(error){
    console.error(error); alert("ZIP生成に失敗しました："+error.message);
    setStatus("生成失敗");
  }
}


function kitMode(){ return $("kitMode").value; }

function typeLabel(type){
  return {savant:"サヴァント",horror:"ホラー",legion:"レギオン"}[type] || type;
}

function splitEnemyBatch(text){
  const src=(text||"").replace(/\r/g,"").trim();
  if(!src) return [];

  const matches=[...src.matchAll(/^タイトル[：:]/gm)];
  if(!matches.length){
    return [{
      raw:src,
      name:field(src,"キャラクター名")||field(src,"タイトル")||"エネミー1",
      type:"horror"
    }];
  }

  return matches.map((m,i)=>{
    const block=src.slice(m.index, i+1<matches.length ? matches[i+1].index : src.length).trim();
    const pre=src.slice(Math.max(0,m.index-100),m.index);
    const hint=pre.match(/#\s*(サヴァント|ホラー|レギオン)\s*$/m);
    const hinted=hint ? {サヴァント:"savant",ホラー:"horror",レギオン:"legion"}[hint[1]] : "horror";
    return {
      raw:block,
      name:field(block,"キャラクター名")||field(block,"タイトル")||`エネミー${i+1}`,
      type:hinted
    };
  });
}

function renderEnemyPreList(){
  const root=$("enemyPreList");
  if(!enemyDrafts.length){
    root.innerHTML="";
    return;
  }
  root.innerHTML=enemyDrafts.map((d,i)=>`
    <div class="enemy-pre-row" data-draft="${i}">
      <div>
        <strong>${escapeHtml(d.name)}</strong>
        <small>${i+1}体目 / 「タイトル：」から自動分割</small>
      </div>
      <label>分類
        <select data-draft-type>
          <option value="savant" ${d.type==="savant"?"selected":""}>サヴァント</option>
          <option value="horror" ${d.type==="horror"?"selected":""}>ホラー</option>
          <option value="legion" ${d.type==="legion"?"selected":""}>レギオン</option>
        </select>
      </label>
    </div>`).join("");

  root.querySelectorAll("[data-draft]").forEach(row=>{
    const i=Number(row.dataset.draft);
    row.querySelector("[data-draft-type]").addEventListener("change",e=>{
      enemyDrafts[i].type=e.target.value;
      enemyStates=[];
      $("reviewSection").classList.add("hidden");
      $("outputSection").classList.add("hidden");
    });
  });
}

function prepareEnemyDrafts(){
  const drafts=splitEnemyBatch($("enemyBatchText").value);
  if(!drafts.length){
    alert("エネミーデータが空です");
    return false;
  }
  enemyDrafts=drafts;
  enemyStates=[];
  renderEnemyPreList();
  $("reviewSection").classList.add("hidden");
  $("outputSection").classList.add("hidden");
  setStatus(`${enemyDrafts.length}体に分割しました。分類を確認してください`,true);
  return true;
}

function parseEnemySheet(text,type){
  if(type==="savant"){
    const data=parseSheet(text);
    data.enemyType="savant";
    return data;
  }
  const title=field(text,"タイトル");
  const explicitName=field(text,"キャラクター名");
  const maneuvers=[];
  const lineRe=/^\[\]\s*(.*?)\s*:\s*(.*?)\s*:\s*(.*?)\s*:\s*(.*?)\s*:\s*(.*)$/;
  for(const raw of text.split(/\r?\n/)){
    const m=raw.match(lineRe);
    if(!m) continue;
    const name=(m[1]||"").trim();
    const timing=(m[2]||"").trim();
    const cost=(m[3]||"").trim();
    const range=(m[4]||"").trim();
    const effect=(m[5]||"").trim();
    const item={group:type==="horror"?"ホラー":"レギオン",name,timing,cost,range,effect,roll:guessRoll(effect)};
    item.command=makeCommand(item);
    maneuvers.push(item);
  }
  return {
    title,
    name:explicitName||title||"名称未設定",
    initiative:Number(field(text,"行動値")||0),
    position:field(text,"ポジション"),
    classes:field(text,"クラス"),
    initialPosition:field(text,"初期配置"),
    memo:parseMemo(text),
    regrets:[],
    maneuvers,
    parts:Object.fromEntries(PARTS.map(p=>[p,[]])),
    enemyType:type,
    legionCount:type==="legion"?10:null
  };
}

function enemyBoardInfo(data){
  if(data.enemyType==="horror"){
    return data.maneuvers.length>=10
      ? `LARGE（${data.maneuvers.length}パーツ）`
      : `SMALL（${data.maneuvers.length}パーツ）`;
  }
  return typeLabel(data.enemyType);
}

function enemyManeuverTable(data,enemyIndex){
  return `
    <div class="table-wrap">
      <table>
        <thead><tr><th>分類</th><th>名前</th><th>タイミング</th><th>コスト</th><th>射程</th><th>効果</th><th>判定式</th><th>チャット文</th></tr></thead>
        <tbody>
          ${data.maneuvers.map((m,i)=>`
            <tr data-eindex="${enemyIndex}" data-emaneuver="${i}">
              <td>${escapeHtml(m.group)}</td>
              <td><input data-emfield="name" value="${escapeHtml(m.name)}"></td>
              <td><input data-emfield="timing" value="${escapeHtml(m.timing)}"></td>
              <td class="small"><input data-emfield="cost" value="${escapeHtml(m.cost)}"></td>
              <td class="small"><input data-emfield="range" value="${escapeHtml(m.range)}"></td>
              <td><textarea data-emfield="effect">${escapeHtml(m.effect)}</textarea></td>
              <td class="small">
                <select data-emfield="roll">
                  <option value="" ${!m.roll?"selected":""}>なし</option>
                  <option value="NA" ${m.roll==="NA"?"selected":""}>NA</option>
                  <option value="NA+1" ${m.roll==="NA+1"?"selected":""}>NA+1</option>
                  <option value="NA+2" ${m.roll==="NA+2"?"selected":""}>NA+2</option>
                  <option value="NA+3" ${m.roll==="NA+3"?"selected":""}>NA+3</option>
                  <option value="NA-1" ${m.roll==="NA-1"?"selected":""}>NA-1</option>
                </select>
              </td>
              <td><textarea data-emfield="command">${escapeHtml(m.command)}</textarea></td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`;
}

function renderEnemyPane(){
  const root=$("reviewEnemy");
  root.innerHTML=enemyStates.map((data,e)=>`
    <section class="enemy-review-card" data-enemy-card="${e}">
      <h3><span class="enemy-index">${e+1}</span>${escapeHtml(data.name)} / ${typeLabel(data.enemyType)}</h3>
      <div class="summary-grid">
        <label>駒の名前<input data-eroot="name" data-eindex="${e}" value="${escapeHtml(data.name)}"></label>
        <label>最大行動値<input data-eroot="initiative" data-eindex="${e}" type="number" value="${data.initiative}"></label>
        <label>分類<input value="${typeLabel(data.enemyType)}" readonly></label>
        <label>使用ボード<input value="${escapeHtml(enemyBoardInfo(data))}" readonly></label>
        ${data.enemyType==="legion"
          ? `<label>レギオン数<input data-eroot="legionCount" data-eindex="${e}" type="number" min="1" value="${Number(data.legionCount)||1}"></label>`
          : ""}
      </div>
      <div class="group">
        <h3>キャラクターメモ</h3>
        <textarea class="commands-preview" data-eroot="memo" data-eindex="${e}">${escapeHtml(data.memo)}</textarea>
      </div>
      <div class="group">
        <h3>マニューバ・チャットパレット</h3>
        ${enemyManeuverTable(data,e)}
      </div>
      <div class="group">
        <h3>生成予定チャットパレット</h3>
        <textarea class="commands-preview enemy-palette-preview" data-palette="${e}" readonly>${escapeHtml(buildPalette(data))}</textarea>
      </div>
    </section>`).join("");

  root.querySelectorAll("[data-eroot]").forEach(el=>{
    el.addEventListener("input",()=>{
      const e=Number(el.dataset.eindex);
      enemyStates[e][el.dataset.eroot]=el.type==="number"?Number(el.value):el.value;
    });
  });
  root.querySelectorAll("[data-emaneuver]").forEach(tr=>{
    const e=Number(tr.dataset.eindex);
    const i=Number(tr.dataset.emaneuver);
    tr.querySelectorAll("[data-emfield]").forEach(el=>{
      el.addEventListener("input",()=>{
        const item=enemyStates[e].maneuvers[i];
        item[el.dataset.emfield]=el.value;
        if(el.dataset.emfield!=="command") item.command=makeCommand(item);
        const preview=root.querySelector(`[data-palette="${e}"]`);
        if(preview) preview.value=buildPalette(enemyStates[e]);
      });
    });
  });
}

function analyzeEnemy(){
  try{
    if(!enemyDrafts.length){
      if(!prepareEnemyDrafts()) return;
      alert("エネミーを分割しました。各エネミーの分類を確認して、もう一度「解析する」を押してください");
      return;
    }

    enemyStates=enemyDrafts.map((draft,i)=>{
      const data=parseEnemySheet(draft.raw,draft.type);
      if(data.enemyType==="horror" && data.maneuvers.length>20){
        throw new Error(`${i+1}体目「${data.name}」：現行LARGEボードは20パーツまでです`);
      }
      if(data.enemyType==="legion" && data.maneuvers.length>3){
        throw new Error(`${i+1}体目「${data.name}」：現行レギオンボードはマニューバ3枠までです`);
      }
      if(data.enemyType==="savant"){
        for(const part of PARTS){
          if((data.parts[part]||[]).length>10){
            throw new Error(`${i+1}体目「${data.name}」：サヴァントの${part}パーツは10個までです`);
          }
        }
      }
      return data;
    });

    renderEnemyPane();
    $("reviewSection").classList.remove("hidden");
    $("outputSection").classList.remove("hidden");
    $("dollReviewBlock").classList.add("hidden");
    $("enemyReviewBlock").classList.remove("hidden");
    $("dollOutputSettings").classList.add("hidden");
    $("enemyOutputInfo").classList.remove("hidden");
    setStatus(`${enemyStates.length}体のエネミー解析完了`,true);
  }catch(error){
    console.error(error);
    alert("解析に失敗しました："+error.message);
  }
}

function enemyPartMemo(item,group=""){
  const clean=value=>{
    const v=String(value??"").trim();
    return (!v || v==="なし") ? "―" : v;
  };
  const firstLine=group
    ? `${group}：${clean(item.name)}`
    : `${clean(item.name)}：`;
  return `${firstLine}
タイミング：${clean(item.timing)}
コスト：${clean(item.cost)}
射程：${clean(item.range)}
効果：${clean(item.effect)}`;
}

function makeMarker(imageUrl,x,y,width,height,z=1,locked=false,clickText="",memoText=""){
  return {
    x,y,z,width,height,locked,freezed:false,text:memoText||"",
    imageUrl,angle:0,
    clickAction:clickText ? {type:"message",text:clickText} : null
  };
}
function randomMarkerId(existing){
  const chars="0123456789abcdef";
  let id;
  do{id=Array.from({length:11},()=>chars[Math.floor(Math.random()*16)]).join("");}
  while(existing.has(id));
  existing.add(id);
  return id;
}
function makeEnemyCharacter(data,type,legionCount,x,y,order){
  const status=[];
  if(type==="legion"){
    const n=Math.max(1,Number(legionCount)||1);
    status.push({label:"レギオン数",value:n,max:n});
  }
  return {
    name:data.name,playerName:"",memo:data.memo,initiative:Number(data.initiative)||0,
    externalUrl:"",status,params:[],iconUrl:"",faces:[],
    x,y,z:0,angle:0,width:4,height:4,
    active:true,secret:false,invisible:false,hideStatus:false,
    color:"#888888",roomId:null,commands:buildPalette(data),
    speaking:false,diceSkin:{},order
  };
}

function enemyBoardSpec(data){
  if(data.enemyType==="savant"){
    return {boardKey:"enemy_board_savant",w:29,h:17};
  }
  if(data.enemyType==="horror"){
    const n=data.maneuvers.length;
    const size=n<=5?"small":(n<=10?"medium":"large");
    return {
      boardKey:"enemy_board_horror_"+size,
      w:size==="large"?26:16,
      h:size==="small"?5:7,
      size
    };
  }
  return {boardKey:"enemy_board_legion",w:12,h:5};
}

function packEnemyBoards(states){
  // 配置パターン: 大きい順に並べ、段ごとに中央寄せ＋下端揃えで積む
  const maxX=48, gapX=3, gapY=3;
  const specs=states.map((data,i)=>({...enemyBoardSpec(data), order:i}));
  const sorted=[...specs].sort((a,b)=>(b.h-a.h)||(b.w-a.w)||(a.order-b.order));
  const rows=[];
  let row=[], rowW=0;
  for(const spec of sorted){
    const addW=row.length? spec.w+gapX : spec.w;
    if(row.length && rowW+addW>maxX*2){
      rows.push(row); row=[]; rowW=0;
    }
    row.push(spec); rowW+=row.length===1? spec.w : spec.w+gapX;
  }
  if(row.length) rows.push(row);
  // 3段構図: 上段=エネミー盤面 / 中段=前景（背景が見える帯、Y=-10〜33は盤面を置かない） / 下段=ドール盤面
  // エネミー盤面は上端Y=-50に揃えて下へ段を重ねる
  let y=-50;
  const placed=new Array(states.length);
  for(const r of rows){
    const rowH=Math.max(...r.map(s=>s.h));
    const totalW=r.reduce((sum,s)=>sum+s.w,0)+gapX*(r.length-1);
    let x=-totalW/2;
    for(const spec of r){
      placed[spec.order]={...spec, bx:x, by:y+(rowH-spec.h)};
      x+=spec.w+gapX;
    }
    y+=rowH+gapY;
  }
  return placed;
}

async function placeEnemyBoard(zip,data,markers,markerIds,assetCache,enemy,spec){
  const {bx,by}=spec;
  const board=await registerAsset(zip,data,spec.boardKey,assetCache);
  markers[randomMarkerId(markerIds)]=makeMarker(board,bx,by,spec.w,spec.h,1,true,"");
  const dmgImg=await registerAsset(zip,data,"enemy_damage",assetCache);
  markers[randomMarkerId(markerIds)]=makeMarker(dmgImg,bx+spec.w+0.4,by+spec.h-2,2,2,3,false,"","破損");

  if(enemy.enemyType==="savant"){
    const rowY={"頭":3.4147,"腕":6.38,"胴":9.35,"脚":12.32};
    const slotX=[7.4306,9.2762579,11.1855123,13.0600444,14.9272667,16.8049787,18.6826907,20.5604027,22.4381147,24.3158267];
    for(const part of PARTS){
      const list=enemy.parts[part]||[];
      for(let i=0;i<list.length;i++){
        const item=list[i];
        const keysForPart=assetKeysForPart(item);
        const img=await registerAsset(zip,data,keysForPart.normal,assetCache);
        markers[randomMarkerId(markerIds)]=makeMarker(
          img,bx+slotX[i],by+rowY[part],2,2,2,false,item.command,enemyPartMemo(item,part)
        );
      }
    }
    return;
  }

  const partImg=await registerAsset(zip,data,"enemy_generic",assetCache);
  if(enemy.enemyType==="horror"){
    const cols=spec.size==="large"?10:5;
    const startX=5.02;
    const startY=spec.size==="small"?1.5:1.45;
    const stepX=2.02;
    const stepY=2.05;
    for(let i=0;i<enemy.maneuvers.length;i++){
      const row=Math.floor(i/cols), col=i%cols;
      const item=enemy.maneuvers[i];
      markers[randomMarkerId(markerIds)]=makeMarker(
        partImg,bx+startX+col*stepX,by+startY+row*stepY,2,2,2,false,item.command,enemyPartMemo(item)
      );
    }
    return;
  }

  const legionSlots=[
    [5.2866,1.5301333],
    [7.3066,1.5718],
    [9.3266,1.5718]
  ];
  for(let i=0;i<enemy.maneuvers.length;i++){
    const item=enemy.maneuvers[i];
    const slot=legionSlots[i];
    markers[randomMarkerId(markerIds)]=makeMarker(
      partImg,bx+slot[0],by+slot[1],2,2,2,false,item.command,enemyPartMemo(item)
    );
  }
}

async function generateEnemyZip(){
  if(!enemyStates.length){
    alert("先にエネミーを解析してください");
    return;
  }
  setStatus(`${enemyStates.length}体のエネミーZIP生成中…`);
  try{
    const zip=await JSZip.loadAsync(base64Bytes(window.TEMPLATE_ZIP_BASE64));
    const data=JSON.parse(await zip.file("__data.json").async("string"));
    data.resources=data.resources||{};
    data.entities.room.markers={};
    data.entities.items={};
    data.entities.characters={};

    const markers=data.entities.room.markers;
    const markerIds=new Set(), charIds=new Set(), assetCache={};
    const layout=packEnemyBoards(enemyStates);

    for(let i=0;i<enemyStates.length;i++){
      await placeEnemyBoard(zip,data,markers,markerIds,assetCache,enemyStates[i],layout[i]);
    }

    const spacing=4;
    const center=(enemyStates.length-1)/2;
    for(let i=0;i<enemyStates.length;i++){
      const enemy=enemyStates[i];
      data.entities.characters[randomId(charIds)]=makeEnemyCharacter(
        enemy,enemy.enemyType,enemy.legionCount,(i-center)*spacing,0,i+1
      );
    }

    const json=JSON.stringify(data);
    const bytes=new TextEncoder().encode(json);
    zip.file("__data.json",bytes);
    zip.file(".token","0."+await sha256Hex(bytes));

    const blob=await zip.generateAsync({
      type:"blob",compression:"DEFLATE",compressionOptions:{level:9}
    });
    const a=document.createElement("a");
    a.href=URL.createObjectURL(blob);
    a.download=`nechronica_enemies_${enemyStates.length}_v1.04.zip`;
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),2000);
    setStatus(`${enemyStates.length}体のエネミーZIP生成完了`,true);
  }catch(error){
    console.error(error);
    alert("ZIP生成に失敗しました："+error.message);
    setStatus("生成失敗");
  }
}

function analyzeCurrent(){
  if(kitMode()==="enemy") analyzeEnemy();
  else analyze();
}
function generateCurrent(){
  if(kitMode()==="enemy") generateEnemyZip();
  else generateZip();
}
function rebuildCurrentCommands(){
  if(kitMode()==="enemy"){
    if(!enemyStates.length) return;
    for(const enemy of enemyStates){
      for(const item of enemy.maneuvers) item.command=makeCommand(item);
    }
    renderEnemyPane();
  }else{
    rebuildAllCommands();
  }
}
function updateModeUI(){
  const enemy=kitMode()==="enemy";
  $("enemyInputBlock").classList.toggle("hidden",!enemy);
  $("dollInputBlock").classList.toggle("hidden",enemy);
  $("dollReviewBlock").classList.toggle("hidden",enemy);
  $("enemyReviewBlock").classList.toggle("hidden",!enemy);
  $("dollOutputSettings").classList.toggle("hidden",enemy);
  $("enemyOutputInfo").classList.toggle("hidden",!enemy);
  $("reviewSection").classList.add("hidden");
  $("outputSection").classList.add("hidden");
  setStatus(enemy?"エネミーモード":"ドールモード",true);
}

function activateTab(key){
  document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===key));
  for(let i=1;i<=4;i++){
    $(`reviewPl${i}`).classList.toggle("hidden",key!==`pl${i}`);
  }
}
function updatePlayerUI(){
  const count=playerCount();
  document.querySelectorAll("[data-player]").forEach(el=>{
    const n=Number(el.dataset.player);
    el.classList.toggle("hidden",n>count);
  });
  for(let i=count+1;i<=4;i++) state[`pl${i}`]=null;
  $("reviewSection").classList.add("hidden");
  $("outputSection").classList.add("hidden");
}

$("playerCount").addEventListener("change",updatePlayerUI);
$("kitMode").addEventListener("change",updateModeUI);
$("analyze").addEventListener("click",analyzeCurrent);
$("rebuildCommands").addEventListener("click",rebuildCurrentCommands);
$("generate").addEventListener("click",generateCurrent);
document.querySelectorAll(".tab").forEach(button=>{
  button.addEventListener("click",()=>activateTab(button.dataset.tab));
});
$("splitEnemies").addEventListener("click",prepareEnemyDrafts);
$("enemyBatchText").addEventListener("input",()=>{
  enemyDrafts=[];
  enemyStates=[];
  $("enemyPreList").innerHTML="";
  $("reviewSection").classList.add("hidden");
  $("outputSection").classList.add("hidden");
  setStatus("貼り付け内容が変更されました。再度分割してください");
});
$("loadSamples").addEventListener("click",()=>{
  if(kitMode()==="enemy"){
    $("enemyBatchText").value=`#ホラー\n${SAMPLE_HORROR}\n\n#レギオン\n${SAMPLE_LEGION}\n\n#サヴァント\n${SAMPLE1}`;
    prepareEnemyDrafts();
  }else{
    $("pl1Text").value=SAMPLE1;
    $("pl2Text").value=SAMPLE2;
  }
});
$("loadSamples").click();
updatePlayerUI();
updateModeUI();
