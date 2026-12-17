// ==========================================================
// game-data.js：所有頁面共用的資料和小工具
// 釣魚（index.html）、第一關、第二關、第三關都會載入這個檔案
// 想新增練習的字，只要改這個檔案的 SCENES 就好
// ==========================================================


const GAME_VERSION = 64;
// 遊戲的版本號：每次更新分享連結都 +1，顯示在「測試入口」裡，用來確認手機上是不是最新版


// ---------- 1. 字表 ----------

const SCENES = [
  {
    id: 'lake',
    name: '小湖',
    words: [
      { character: '拍', zhuyin: 'ㄆㄞ', hint: '＿手' },
      { character: '手', zhuyin: 'ㄕㄡˇ', hint: '拍＿' },
      { character: '左', zhuyin: 'ㄗㄨㄛˇ', hint: '＿邊' },
      { character: '右', zhuyin: 'ㄧㄡˋ', hint: '＿邊' },
      { character: '你', zhuyin: 'ㄋㄧˇ', hint: '＿好' },
      { character: '他', zhuyin: 'ㄊㄚ', hint: '＿是哥哥\u{E01E1}' },
      { character: '也', zhuyin: 'ㄧㄝˇ', hint: '我＿要' },
      { character: '上', zhuyin: 'ㄕㄤˋ', hint: '往＿' },
      { character: '下', zhuyin: 'ㄒㄧㄚˋ', hint: '往＿' }
    ]
  },
  {
    id: 'stream',
    name: '溪邊',
    words: [
      { character: '這', zhuyin: 'ㄓㄜˋ', hint: '＿是書', creature: 'fish' },
      { character: '是', zhuyin: 'ㄕˋ', hint: '這＿我的', creature: 'shrimp' },
      { character: '誰', zhuyin: 'ㄕㄟˊ', hint: '你是＿？', creature: 'fish' },
      { character: '的', zhuyin: '˙ㄉㄜ', hint: '我＿書', creature: 'shrimp' },
      { character: '我', zhuyin: 'ㄨㄛˇ', hint: '＿是學生', creature: 'fish' },
      { character: '分', zhuyin: 'ㄈㄣ', hint: '＿披薩', creature: 'shrimp' },
      { character: '好', zhuyin: 'ㄏㄠˇ', hint: '你＿', creature: 'fish' },
      { character: '了', zhuyin: '˙ㄌㄜ', hint: '吃飽＿', creature: 'shrimp' },
      { character: '啊', zhuyin: 'ㄚ', hint: '好大＿！', creature: 'fish' },
      { character: '多', zhuyin: 'ㄉㄨㄛ', hint: '好＿蘋果', creature: 'shrimp' }
    ]
  },
  {
    id: 'beach',
    name: '海邊',
    words: [
      { character: '秋', zhuyin: 'ㄑㄧㄡ', hint: '＿天' },
      { character: '高', zhuyin: 'ㄍㄠ', hint: '＿樓', creature: 'snail' },
      { character: '朋', zhuyin: 'ㄆㄥˊ', hint: '小＿友' },
      { character: '友', zhuyin: 'ㄧㄡˇ', hint: '＿善' },
      { character: '千', zhuyin: 'ㄑㄧㄢ', hint: '一＿元', creature: 'shrimp' },
      { character: '山', zhuyin: 'ㄕㄢ', hint: '高＿', creature: 'snail' },
      { character: '和', zhuyin: 'ㄏㄢˋ', hint: '你＿我' },
      { character: '到', zhuyin: 'ㄉㄠˋ', hint: '＿家了', creature: 'shrimp' },
      { character: '們', zhuyin: '˙ㄇㄣ', hint: '我＿' },
      { character: '玩', zhuyin: 'ㄨㄢˊ', hint: '＿具' },
      { character: '大', zhuyin: 'ㄉㄚˋ', hint: '＿象' },
      { character: '起', zhuyin: 'ㄑㄧˇ', hint: '＿床', creature: 'shrimp' },
      { character: '陪', zhuyin: 'ㄆㄟˊ', hint: '＿伴', creature: 'shrimp' },
      { character: '海', zhuyin: 'ㄏㄞˇ', hint: '＿浪', creature: 'snail' }
    ]
  },
  {
    id: 'pond',
    name: '荷花池',
    words: [
      { character: '子', zhuyin: '˙ㄗ', hint: '桌＿' },
      { character: '拉', zhuyin: 'ㄌㄚ', hint: '＿手' },
      { character: '蛙', zhuyin: 'ㄨㄚ', hint: '青＿', creature: 'frog' },
      { character: '小', zhuyin: 'ㄒㄧㄠˇ', hint: '＿鳥' },
      { character: '看', zhuyin: 'ㄎㄢˋ', hint: '＿書' },
      { character: '開', zhuyin: 'ㄎㄞ', hint: '＿門' },
      { character: '課', zhuyin: 'ㄎㄜˋ', hint: '上＿' },
      { character: '找', zhuyin: 'ㄓㄠˇ', hint: '＿一＿' },
      { character: '心', zhuyin: 'ㄒㄧㄣ', hint: '愛＿' },
      { character: '人', zhuyin: 'ㄖㄣˊ', hint: '大＿' },
      { character: '兩', zhuyin: 'ㄌㄧㄤˇ', hint: '＿個', creature: 'frog' },
      { character: '隻', zhuyin: 'ㄓ', hint: '一＿狗', creature: 'frog' },
      { character: '青', zhuyin: 'ㄑㄧㄥ', hint: '＿草', creature: 'frog' }
    ]
  }
];
// 遊戲裡的場景，照順序解鎖：小湖 → 溪邊 → 海邊（海邊是撒網捕魚）→ 荷花池（荷葉上有青蛙）
// 每個字的資料：
//   character：字
//   zhuyin：注音
//   hint：第一關的提示句，「＿」是要選的字（很多字很難畫成圖，例如「你、的、了」，用句子幫孩子猜）
//   creature：（可以不寫）'shrimp' 是蝦子、'snail' 是螺（在海底爬）、'frog' 是青蛙（坐在荷葉上），沒寫就是魚
// 第一關的圖：在 pixel-pictures.js 的 PIXEL_PICTURES 裡，用字當名字（例如 '拍'）
// 想加新字：照格式多加一行（記得上一行最後要有逗號）

const WORDS = [];
// 所有場景的字放在一起（查字的資料時用）
for (let s = 0; s < SCENES.length; s++) {
  for (let w = 0; w < SCENES[s].words.length; w++) {
    const word = SCENES[s].words[w];
    word.scene = SCENES[s].id;
    // 記下這個字屬於哪個場景
    WORDS.push(word);
  }
}


// ---------- 2. 魚的階段 ----------
// 每個字都有自己的階段，魚會隨著練習「長大」：
//   階段 0：小魚   → 釣到後去第一關（看圖選字）
//   階段 1：中魚   → 釣到後去第二關（描紅）
//   階段 2：大魚   → 釣到後去第三關（抄寫）
//   階段 3：金色魚 → 已經學會，釣到後用第三關（抄寫）複習

const STAGE_NAMES = ['小魚', '中魚', '大魚', '金色的魚'];
// 魚每個階段的名字

const SHRIMP_STAGE_NAMES = ['小蝦', '中蝦', '大蝦', '金色的蝦'];
// 蝦子每個階段的名字

const SNAIL_STAGE_NAMES = ['小螺', '中螺', '大螺', '金色的螺'];
// 螺每個階段的名字

const FROG_STAGE_NAMES = ['小青蛙', '中青蛙', '大青蛙', '金色的青蛙'];
// 青蛙每個階段的名字

const UNLOCK_STAGE = 2;
// 前一個場景的字都長到這個階段（2 = 大魚）以上，就解鎖下一個場景

const LEVEL_NAMES = ['', '第一關：配對', '第二關：描寫', '第三關：抄寫'];
// 每一關的名字（第 0 個空著，這樣 LEVEL_NAMES[1] 就是第一關）

const STARS_TO_PASS = [0, 1, 2, 2];
// 每一關至少要幾顆星才能讓魚長大：第一關 1 顆（答對就好）、第二關 2 顆、第三關 2 顆

// ---------- 3. 存檔 ----------
// 同一台裝置可以有好幾個「檔案」，每個人的進度分開存：
//   玩家一（player1）、玩家二（player2）：會一直保存
//   訪客（guest）：每次選「訪客」都會重新開始
// 每個檔案存的樣子像這樣：
//   { player: 0, name: "小明", progress: { "山": { stage: 1, practiceCount: 3 } } }
//   player 是選的動物（0 貓、1 企鵝、2 水獺；-1 代表還沒選）；name 是小朋友輸入的名字
// 資料存在瀏覽器的 localStorage 裡（關掉網頁再打開也還在，但換一台裝置就沒有）

const SLOTS = ['player1', 'player2', 'guest'];
// 所有的檔案

const SLOT_NAMES = { player1: '玩家一', player2: '玩家二', guest: '訪客' };
// 每個檔案顯示的名字

const STORAGE_PREFIX = 'hanziFishing.';
// 存在瀏覽器裡的名字開頭，例如玩家一的檔案叫 hanziFishing.player1

const CURRENT_SLOT_KEY = 'hanziFishing.currentSlot';
// 記住「現在用的是哪一個檔案」

function readStorage(key) {
  // 從瀏覽器讀出一段文字（讀不到就回傳 null）
  try {
    // try：試試看，如果出錯（例如瀏覽器不允許儲存）就跳到 catch
    return localStorage.getItem(key);
  } catch (error) {
    return null;
  }
}

function writeStorage(key, text) {
  // 把一段文字存進瀏覽器（text 是 null 的話就刪掉）
  try {
    if (text === null) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, text);
    }
  } catch (error) {
    // 存不了（例如無痕模式）就算了，遊戲還是可以玩
  }
}

function loadSlot(slot) {
  // 讀出某個檔案的資料
  const text = readStorage(STORAGE_PREFIX + slot);
  if (text === null) {
    return { player: -1, progress: {} };
    // 空的檔案
  }
  try {
    return JSON.parse(text);
    // 把文字變回物件
  } catch (error) {
    return { player: -1, progress: {} };
    // 資料壞掉了，當作空的檔案
  }
}

function saveSlot(slot, data) {
  // 把某個檔案的資料存起來
  writeStorage(STORAGE_PREFIX + slot, JSON.stringify(data));
  // 把物件變成文字再存
}

function clearSlot(slot) {
  // 清除某個檔案（變回空的）
  writeStorage(STORAGE_PREFIX + slot, null);
}

function getCurrentSlot() {
  // 現在用的是哪一個檔案（沒選過的話當作訪客）
  const slot = readStorage(CURRENT_SLOT_KEY);
  if (SLOTS.indexOf(slot) === -1) {
    return 'guest';
    // indexOf 找不到會回傳 -1：代表不是我們認識的檔案
  }
  return slot;
}

function setCurrentSlot(slot) {
  // 記住現在用哪一個檔案
  writeStorage(CURRENT_SLOT_KEY, slot);
}

function loadProgress() {
  // 讀出「目前檔案」所有字的進度
  return loadSlot(getCurrentSlot()).progress;
}

function saveProgress(progress) {
  // 把所有字的進度存進「目前檔案」
  const slot = getCurrentSlot();
  const data = loadSlot(slot);
  data.progress = progress;
  saveSlot(slot, data);
}

// ---------- 紀錄碼：把一個檔案的進度變成一串文字，換手機或換網址時可以貼回去 ----------
// 紀錄碼長這樣：一起釣魚趣存檔1|0|stream|stream|小明|拍2.5.1;手3.8.0|k3
//   用 | 分成 7 段：開頭、角色（0 貓 1 企鵝 2 水獺）、現在的場景、慶祝過的場景、名字、每個字的進度、檢查碼
//   每個字的進度：字 + 階段 . 練習次數 . 錯的次數，例如「拍2.5.1」= 拍、中魚以上（2）、練 5 次、錯 1 次
//   檢查碼：用前面的內容算出來的兩個字，複製時少了或改到字，就會對不上

const BACKUP_HEAD = '一起釣魚趣存檔1';
// 紀錄碼的開頭（1 是格式的版本，以後格式改了可以換成 2）

const OLD_BACKUP_HEADS = ['國字釣魚存檔1'];
// 以前的紀錄碼開頭（遊戲改名前保存的紀錄碼），還是要讀得懂

function backupCheck(text) {
  // 用一串文字算出兩個字的檢查碼（每個字的編號加起來，取除以 1296 的餘數，換成 0～9、a～z）
  let sum = 0;
  for (let i = 0; i < text.length; i++) {
    sum = (sum * 31 + text.charCodeAt(i)) % 1296;
    // 乘 31 再加：字的順序不同，算出來也會不同
  }
  return (sum + 1296).toString(36).slice(-2);
  // toString(36) 把數字換成 0～9、a～z 的寫法
}

function makeBackupCode(data) {
  // 把一個檔案的資料（loadSlot 讀出來的）變成紀錄碼
  const entries = [];
  const progress = data.progress || {};
  for (const character in progress) {
    const r = progress[character];
    entries.push(character + r.stage + '.' + (r.practiceCount || 0) + '.' + (r.wrongCount || 0));
  }
  const name = String(data.name || '').replace(/[|;\s]/g, '');
  // 名字裡不能有 | 和 ;（拿來分段用的），也拿掉空白（紀錄碼遇到空白就會斷掉）
  const body = [BACKUP_HEAD, data.player, data.scene || 'lake', (data.announced || []).join('+'), name, entries.join(';')].join('|');
  return body + '|' + backupCheck(body);
}

function readBackupCode(text) {
  // 把紀錄碼變回檔案資料；看不懂（貼錯、少貼）就回傳 null
  let start = String(text).indexOf(BACKUP_HEAD);
  for (let i = 0; i < OLD_BACKUP_HEADS.length && start === -1; i++) {
    start = String(text).indexOf(OLD_BACKUP_HEADS[i]);
    // 找不到新的開頭，就找看看是不是以前的紀錄碼
  }
  if (start === -1) {
    return null;
    // 找不到開頭：不是紀錄碼
  }
  const code = String(text).slice(start).trim().split(/\s/)[0];
  // 從開頭開始拿，到空白或換行為止（前後多貼到別的字也沒關係）
  const parts = code.split('|');
  if (parts.length !== 7) {
    return null;
  }
  const body = parts.slice(0, 6).join('|');
  if (backupCheck(body) !== parts[6]) {
    return null;
    // 檢查碼對不上：複製的時候少了或改到字
  }
  const player = Number(parts[1]);
  if (!(player >= 0 && player <= 2)) {
    return null;
  }
  const data = { player: player, name: parts[4], progress: {}, scene: 'lake', announced: [] };
  if (getScene(parts[2]).id === parts[2]) {
    data.scene = parts[2];
  }
  if (parts[3] !== '') {
    data.announced = parts[3].split('+');
  }
  if (parts[5] !== '') {
    const entries = parts[5].split(';');
    for (let i = 0; i < entries.length; i++) {
      const m = entries[i].match(/^(.)(\d)\.(\d+)\.(\d+)$/u);
      // 一個字 + 階段 . 練習次數 . 錯的次數
      if (m && Number(m[2]) <= 3) {
        data.progress[m[1]] = { stage: Number(m[2]), practiceCount: Number(m[3]), wrongCount: Number(m[4]) };
      }
    }
  }
  return data;
}


function countMastered(progress, words) {
  // 數一數 words 裡學會了幾個字（金色的魚有幾條）；沒給 words 就數全部的字
  if (!words) {
    words = WORDS;
  }
  let count = 0;
  for (let i = 0; i < words.length; i++) {
    const record = progress[words[i].character];
    if (record && record.stage === 3) {
      count = count + 1;
    }
  }
  return count;
}

function getStage(character) {
  // 查某個字現在是第幾階段（沒練過的字是 0，小魚）
  const progress = loadProgress();
  if (progress[character]) {
    return progress[character].stage;
  }
  return 0;
}

function levelForStage(stage) {
  // 這個階段的魚，釣到後要去第幾關
  if (stage >= 2) {
    return 3;
    // 大魚和金色的魚：第三關
  }
  return stage + 1;
  // 小魚（0）→ 第一關；中魚（1）→ 第二關
}

let justGrew = false;
// 最近一次記錄時，魚是不是長大了（星星動畫用來決定要不要播放慶祝的聲音）

function recordResult(character, level, stars) {
  // 某個字在某一關拿到幾顆星，記錄下來，需要的話讓魚長大
  // 回傳 { oldStage: 原本的階段, newStage: 新的階段, level: 第幾關 }
  const progress = loadProgress();
  if (!progress[character]) {
    progress[character] = { stage: 0, practiceCount: 0, wrongCount: 0 };
    // 第一次練這個字，先建立紀錄
  }
  const record = progress[character];
  if (!record.wrongCount) {
    record.wrongCount = 0;
    // 舊的存檔沒有「錯幾次」，從 0 開始算
  }
  const oldStage = record.stage;
  // 記下原本的階段
  justGrew = false;
  // 先當作沒有長大
  record.practiceCount = record.practiceCount + 1;
  // 練習次數 +1（之後記錄本會用到）
  if (stars < STARS_TO_PASS[level]) {
    record.wrongCount = record.wrongCount + 1;
    // 星星不夠、沒過關：錯的次數 +1（常錯的字，在湖裡會比較常出現）
  }

  if (level === levelForStage(oldStage) && stars >= STARS_TO_PASS[level] && oldStage < 3 && !cameFromBook()) {
    // 條件：(1) 玩的是這條魚該玩的那一關 (2) 星星夠 (3) 還不是金色的魚 (4) 不是從記錄本來的（記錄本只能複習）
    record.stage = oldStage + 1;
    // 魚長大一級
    justGrew = true;
    // 記下「剛剛長大了」，星星動畫最後會播放慶祝的聲音
  }
  // 沒過關的話，階段不變（不會降級）

  saveProgress(progress);
  // 存起來
  return { oldStage: oldStage, newStage: record.stage, level: level };
  // 也把是第幾關一起回傳，等一下做提示文字時要用
}

let grewThisVisit = false;
// 這一次進到關卡裡，魚是不是已經長大過了（同一關可以重寫好幾次）

function recordAndDescribe(character, level, stars) {
  // 記錄結果，並回傳一句給小朋友看的話（每一關按下「確定」或答對時呼叫）
  const result = recordResult(character, level, stars);
  if (cameFromBook()) {
    // 從記錄本來的複習：魚不會長大，只告訴孩子複習得怎麼樣
    if (stars >= STARS_TO_PASS[level]) {
      return iconHTML('sparkle') + ' 複習完成！';
    }
    return '再練習一次吧！';
  }
  if (result.newStage > result.oldStage) {
    grewThisVisit = true;
    // 記住：這次已經長大了
  } else if (grewThisVisit) {
    return iconHTML('party') + '「' + character + '」已經長\u{E01E1}大了，回去釣魚吧！';
    // 長大之後又重寫一次，還是告訴小朋友已經長大了
  }
  return growMessage(character, result);
}

function growMessage(character, result) {
  // 依照結果，做出一句給小朋友看的話
  if (cameFromBook()) {
    return iconHTML('sparkle') + ' 複習完成！';
    // 從記錄本來的複習：魚不會長大
  }
  if (result.newStage > result.oldStage) {
    return iconHTML('party') + '「' + character + '」長\u{E01E1}大了！<br>變成' + stageName(character, result.newStage);
    // <br> 讓「變成大魚」換到下一行，比較好讀
  }
  if (result.oldStage === 3) {
    return iconHTML('sparkle') + ' 複習完成！';
  }
  return '拿到 ' + STARS_TO_PASS[result.level] + ' 顆星以上，「' + character + '」就會長\u{E01E1}大喔！';
  // 還沒過關：告訴小朋友要幾顆星（可以當場再寫一次）
}


// ---------- 4. 場景 ----------

function getScene(sceneId) {
  // 用場景的 id（例如 'stream'）找出場景的資料（找不到就回傳第一個場景）
  for (let i = 0; i < SCENES.length; i++) {
    if (SCENES[i].id === sceneId) {
      return SCENES[i];
    }
  }
  return SCENES[0];
}

function sceneIndex(sceneId) {
  // 場景是第幾個（小湖 0、溪邊 1）
  for (let i = 0; i < SCENES.length; i++) {
    if (SCENES[i].id === sceneId) {
      return i;
    }
  }
  return 0;
}

function unlockProgress(sceneId) {
  // 要解鎖這個場景，前一個場景已經有幾個字長到大魚以上
  // 回傳 { done: 幾個字長大了, total: 總共幾個字 }
  const index = sceneIndex(sceneId);
  if (index === 0) {
    return { done: 0, total: 0 };
    // 第一個場景不用解鎖
  }
  const previousWords = SCENES[index - 1].words;
  let done = 0;
  for (let i = 0; i < previousWords.length; i++) {
    if (getStage(previousWords[i].character) >= UNLOCK_STAGE) {
      done = done + 1;
    }
  }
  return { done: done, total: previousWords.length };
}

function isTestMode() {
  // 現在是不是測試模式（從「測試入口」或網址 #test- 進來的）
  return loadSlot(getCurrentSlot()).testMode === true;
}

function isSceneUnlocked(sceneId) {
  // 這個場景解鎖了沒：第一個場景一開始就有；其他場景要前一個場景的字都長到大魚以上
  if (loadSlot(getCurrentSlot()).testMode) {
    return true;
    // 測試模式（網址後面加 #test-stream）：所有場景都當作已解鎖
  }
  const index = sceneIndex(sceneId);
  if (index === 0) {
    return true;
  }
  const progress = unlockProgress(sceneId);
  return progress.done === progress.total && isSceneUnlocked(SCENES[index - 1].id);
  // 前一個場景本身也要是解鎖的（一關一關往下）
}

function getCurrentScene() {
  // 目前檔案在哪個場景（沒選過、或還沒解鎖的話，回到小湖）
  const sceneId = loadSlot(getCurrentSlot()).scene;
  if (sceneId && isSceneUnlocked(sceneId)) {
    return sceneId;
  }
  return SCENES[0].id;
}

function setCurrentScene(sceneId) {
  // 記住目前檔案在哪個場景
  const slot = getCurrentSlot();
  const data = loadSlot(slot);
  data.scene = sceneId;
  saveSlot(slot, data);
}

function pageSceneId() {
  // 這一頁要用哪個場景的背景：從釣魚過來的關卡，用那個字的場景；其他情況用目前的場景
  const character = getCharacterFromUrl();
  if (character !== null && getWord(character) !== null) {
    return getWord(character).scene;
  }
  return getCurrentScene();
}


// ---------- 5. 魚和蝦子 ----------

function creatureOf(character) {
  // 這個字是魚（'fish'）、蝦子（'shrimp'）、螺（'snail'）還是青蛙（'frog'）
  const word = getWord(character);
  if (word !== null && (word.creature === 'shrimp' || word.creature === 'snail' || word.creature === 'frog')) {
    return word.creature;
  }
  return 'fish';
}

function stageName(character, stage) {
  // 這個字在某個階段叫什麼，例如「中魚」或「中蝦」
  if (creatureOf(character) === 'shrimp') {
    return SHRIMP_STAGE_NAMES[stage];
  }
  if (creatureOf(character) === 'snail') {
    return SNAIL_STAGE_NAMES[stage];
  }
  if (creatureOf(character) === 'frog') {
    return FROG_STAGE_NAMES[stage];
  }
  return STAGE_NAMES[stage];
}

function measureWord(character) {
  // 量詞：一「條」魚、一「隻」蝦、一「顆」螺、一「隻」青蛙
  if (creatureOf(character) === 'shrimp' || creatureOf(character) === 'frog') {
    return '隻';
  }
  if (creatureOf(character) === 'snail') {
    return '顆';
  }
  return '條';
}


// ---------- 6. 筆順修正 ----------
// Hanzi Writer 的筆順資料來自中國大陸的開源資料，少數字的筆順跟教育部標準不一樣，有兩種修正方法：
//   (1) 筆畫一樣、只是順序不同：在下面的 STROKE_ORDER_FIXES 寫下正確的順序（例如「我」）
//   (2) 筆畫數不同：在 stroke-data-tw.js 放入教育部標準的字形資料（例如「這」11 畫、「啊」11 畫）
// 每個字都對照過課本的筆順（右：先橫、後撇，資料本來就對，不用修正）
// 筆順動畫、第三關的筆順判斷都會照修正後的順序
// 數字是「資料裡的第幾筆」（從 0 開始算），照教育部的順序排

const STROKE_ORDER_FIXES = {
  '我': [0, 1, 2, 3, 4, 6, 5],
  // 我：課本是第 6 筆「點」、第 7 筆「撇」，資料裡是先撇後點，所以把最後兩筆對調
  '找': [0, 1, 2, 3, 4, 6, 5]
  // 找：跟「我」一樣，課本是先點（第 6 筆）、後撇（第 7 筆），資料裡是先撇後點，把最後兩筆對調
};

function fixStrokeOrder(character, data) {
  // 如果這個字需要修正，回傳筆順調整好的新資料；不需要就原樣回傳
  const order = STROKE_ORDER_FIXES[character];
  if (!order) {
    return data;
  }
  const fixed = { strokes: [], medians: [] };
  for (let i = 0; i < order.length; i++) {
    fixed.strokes.push(data.strokes[order[i]]);
    fixed.medians.push(data.medians[order[i]]);
    // 照正確的順序，把每一筆的形狀和中心線重新排好
  }
  return fixed;
}

function getOverrideData(character) {
  // 這個字有沒有教育部標準的字形資料（在 stroke-data-tw.js 裡）？有就回傳，沒有回傳 null
  if (typeof CHARACTER_DATA_OVERRIDES !== 'undefined' && CHARACTER_DATA_OVERRIDES[character]) {
    // typeof ... !== 'undefined'：先確認這一頁有載入 stroke-data-tw.js
    return CHARACTER_DATA_OVERRIDES[character];
  }
  return null;
}

function loadCharacterData(character, onLoad, onError) {
  // 給 Hanzi Writer 用的「讀取字的資料」
  const override = getOverrideData(character);
  if (override !== null) {
    onLoad(override);
    return;
    // 有教育部標準的字形（例如「這」11 畫），直接用，不用下載
  }
  // 沒有的話：從網路下載 Hanzi Writer 的資料，再套用筆順修正
  fetch('https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/' + encodeURIComponent(character) + '.json')
    .then(function (response) {
      return response.json();
      // 把下載到的文字變成資料
    })
    .then(function (data) {
      onLoad(fixStrokeOrder(character, data));
      // 修正完交給 Hanzi Writer
    })
    .catch(function (error) {
      onError(error);
      // 下載失敗
    });
}


// ---------- 7. 其他小工具 ----------

function wordCharacters() {
  // 目前場景裡所有的字排成一個清單，例如 ['拍', '手', '左', ...]
  const list = [];
  const words = getScene(getCurrentScene()).words;
  for (let i = 0; i < words.length; i++) {
    list.push(words[i].character);
  }
  return list;
}

function wordIndex(character) {
  // 某個字在它的場景裡是第幾個（找不到回傳 0）；用來決定魚的顏色
  const word = getWord(character);
  if (word === null) {
    return 0;
  }
  const words = getScene(word.scene).words;
  for (let i = 0; i < words.length; i++) {
    if (words[i].character === character) {
      return i;
    }
  }
  return 0;
}

function getWord(character) {
  // 從字表找出某個字的資料（找不到就回傳 null）
  for (let i = 0; i < WORDS.length; i++) {
    if (WORDS[i].character === character) {
      return WORDS[i];
    }
  }
  return null;
}

function getCharacterFromUrl() {
  // 從網址讀出要練習的字，例如 level1.html?char=山 → 回傳「山」
  // 網址沒有 ?char= 的話回傳 null（代表是直接打開這一關，用來測試）
  const params = new URLSearchParams(window.location.search);
  // 把網址問號後面的部分拆開
  return params.get('char');
}

const RETURN_KEY = 'hanziFishing.returning';
// 記下「剛從關卡要回去釣魚」的時間

const OPEN_BOOK_KEY = 'hanziFishing.openBook';
// 記下「回到釣魚畫面後，要自動打開記錄本」（從記錄本進來練習的時候）

function cameFromBook() {
  // 這一關是不是從記錄本點進來的（網址有 from=book）
  const params = new URLSearchParams(window.location.search);
  return params.get('from') === 'book';
}

function backToFishing() {
  // 回到釣魚畫面，而且不用再選檔案
  // 用兩種方法告訴釣魚畫面「這是從關卡回來的」：
  //   1. 網址後面加上 ?continue=1
  //   2. 在瀏覽器裡記下現在的時間（有些環境會把網址 ? 後面的部分拿掉，這時還有這個可以用）
  writeStorage(RETURN_KEY, String(Date.now()));
  // Date.now() 是現在的時間（從 1970 年到現在幾毫秒）
  if (cameFromBook()) {
    writeStorage(OPEN_BOOK_KEY, '1');
    // 從記錄本來的：回去後自動打開記錄本
  }
  window.location.href = 'index.html?continue=1';
}

function backButtonLabel() {
  // 「回去」按鈕上的小圖示：從記錄本來的是記錄本，從釣魚來的是釣竿（iconHTML 在 pixel-pictures.js 裡）
  if (cameFromBook()) {
    return iconHTML('book');
  }
  return iconHTML('rod');
}

function isReturningFromLevel() {
  // 釣魚畫面打開時用來判斷：是不是剛從關卡回來？
  const params = new URLSearchParams(window.location.search);
  // 讀網址問號後面的部分
  const time = Number(readStorage(RETURN_KEY));
  // 讀出記下的時間（沒有的話 Number(null) 是 0）
  writeStorage(RETURN_KEY, null);
  // 用過就清掉，下次重新打開遊戲時，才會顯示選檔案的畫面
  if (params.get('continue') === '1') {
    return true;
    // 網址有 ?continue=1
  }
  return Date.now() - time < 60000;
  // 或是 1 分鐘（60000 毫秒）內按過「回去釣魚」
}

function loadPlayer() {
  // 讀出目前檔案選的動物（0 貓、1 企鵝、2 水獺；還沒選回傳 -1）
  return loadSlot(getCurrentSlot()).player;
}

function savePlayer(index) {
  // 把選的動物存進目前檔案
  const slot = getCurrentSlot();
  const data = loadSlot(slot);
  data.player = index;
  saveSlot(slot, data);
}

function savePlayerName(name) {
  // 把名字存進目前檔案
  const slot = getCurrentSlot();
  const data = loadSlot(slot);
  data.name = name;
  saveSlot(slot, data);
}

function getPlayerName(slot) {
  // 某個檔案的名字（沒輸入過名字的話，用「玩家一」這種預設名字）
  const data = loadSlot(slot);
  if (data.name) {
    return data.name;
  }
  return SLOT_NAMES[slot];
}


// ---------- 8. 注音字型的破音字 ----------
// 注音字型會自動幫每個字加上注音，但有些字有好幾種讀音（破音字），字型不一定猜得對
// 在字的後面加上一個看不見的記號 \u{E01E1}，就是告訴字型「用這個字的第 2 種讀音」
// 這個遊戲裡用到的有：長\u{E01E1}大（ㄓㄤˇ）、重\u{E01E1}寫（ㄔㄨㄥˊ）、格子\u{E01E1}（˙ㄗ）、哎呀\u{E01E1}（˙ㄧㄚ）、哥哥\u{E01E1}（第二個哥念 ˙ㄍㄜ）
// 在 HTML 裡要寫成 &#xE01E1;


// ---------- 9. 星星動畫 ----------

function starSVG(filled) {
  // 畫一顆星星的圖（filled 是 true：金色的星星；false：灰色的空框）
  let fill = 'none';
  // 空框：裡面不塗顏色
  let stroke = '#adb5bd';
  // 空框：灰色的邊
  if (filled) {
    fill = '#fcc419';
    // 亮起來：金黃色
    stroke = '#e67700';
    // 橘色的邊
  }
  return '<polygon points="12,2 15,9 22,9.5 16.5,14.5 18.5,21.5 12,17.5 5.5,21.5 7.5,14.5 2,9.5 9,9" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.8" stroke-linejoin="round"/>';
  // polygon 是用 10 個點連起來的多邊形（五角星有 5 個尖角 + 5 個凹進去的點）
}

function praiseFor(stars) {
  // 依照星星數給一句評語
  if (stars === 3) {
    return '太棒了！';
  }
  if (stars === 2) {
    return '很好喔！';
  }
  if (stars === 1) {
    return '不錯喔！';
  }
  return '再試一次！加油 ' + iconHTML('muscle');
}

function showStars(box, stars, detailHTML) {
  // 在 box 裡播放星星動畫：
  //   1. 三個空的星星框跳出來
  //   2. 拿到的星星一顆一顆亮起來
  //   3. 評語和說明（detailHTML）慢慢出現
  box.innerHTML = '';
  // 先清空
  const row = document.createElement('div');
  row.className = 'star-row';
  // 星星和評語在同一排
  const starIcons = [];
  for (let i = 0; i < 3; i++) {
    const star = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    // SVG 圖要用 createElementNS 建立（NS 是「命名空間」，告訴瀏覽器這是 SVG）
    star.setAttribute('viewBox', '0 0 24 24');
    star.setAttribute('class', 'star');
    star.style.animationDelay = (i * 0.12) + 's';
    // 三個框依序跳出來，每個晚 0.12 秒
    star.innerHTML = starSVG(false);
    // 先畫空框
    row.appendChild(star);
    starIcons.push(star);
  }
  const praise = document.createElement('span');
  // 評語（先空著）
  row.appendChild(praise);
  box.appendChild(row);
  const detail = document.createElement('div');
  // 說明（先空著）
  box.appendChild(detail);

  for (let i = 0; i < stars; i++) {
    setTimeout(function () {
      starIcons[i].innerHTML = starSVG(true);
      starIcons[i].setAttribute('class', 'star filled');
      // 第 i 顆星星亮起來，並播放「彈一下」的動畫
      playSound('star', i);
      // 「叮」一聲，一顆比一顆高（playSound 在 game-sound.js 裡）
    }, 600 + i * 450);
    // 0.6 秒後亮第 1 顆，之後每 0.45 秒亮下一顆
  }

  setTimeout(function () {
    praise.innerHTML = praiseFor(stars);
    // 用 innerHTML：「加油」後面有小圖示
    praise.className = 'fade-in';
    // 星星都亮完後，評語出現
    detail.innerHTML = detailHTML;
    detail.className = 'star-detail fade-in';
    // 說明也一起出現
    if (stars === 0) {
      playSound('fail');
      // 沒有星星：溫和的下降音
    } else if (justGrew) {
      playSound('grow');
      // 魚長大了：慶祝的聲音
      justGrew = false;
    }
  }, 700 + stars * 450);
}
