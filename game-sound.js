// ==========================================================
// game-sound.js：遊戲的音效（所有頁面共用）
// 聲音不是音效檔，而是用瀏覽器內建的「Web Audio」即時產生的 8-bit 電子音
// （就像早期遊戲機的「嗶、叮、啵」），跟點陣畫面的風格一樣
// 要放在 game-data.js 後面載入（會用到 game-data.js 的 readStorage、writeStorage）
//
// 使用方法：playSound('名字')，例如 playSound('bite')
// 每個聲音的內容寫在下面的 SOUNDS 裡，想調整聲音就改那裡的數字
// ==========================================================


const SOUND_KEY = 'hanziFishing.sound';
// 記住「音效開或關」（存在瀏覽器裡，所有頁面共用）

let audioContext = null;
// 瀏覽器的「聲音產生器」（第一次要發聲時才建立）


// ---------- 1. 開關 ----------

function isSoundOn() {
  // 音效是不是開著（沒設定過的話預設是開）
  return readStorage(SOUND_KEY) !== 'off';
}

function setSoundOn(on) {
  // 打開或關掉音效
  if (on) {
    writeStorage(SOUND_KEY, 'on');
  } else {
    writeStorage(SOUND_KEY, 'off');
  }
}


// ---------- 2. 準備聲音產生器 ----------

function getAudio() {
  // 拿到聲音產生器；瀏覽器不支援的話回傳 null（遊戲照常玩，只是沒聲音）
  if (audioContext === null) {
    const AudioClass = window.AudioContext || window.webkitAudioContext;
    // 比較舊的 iPhone 叫做 webkitAudioContext
    if (!AudioClass) {
      return null;
    }
    audioContext = new AudioClass();
  }
  if (audioContext.state === 'suspended') {
    audioContext.resume();
    // 手機規定：使用者點過畫面之後才能發出聲音，這裡把聲音「叫醒」
  }
  return audioContext;
}

document.addEventListener('pointerdown', function () {
  if (isSoundOn()) {
    getAudio();
    // 使用者每次碰螢幕時，順便確認聲音產生器是醒著的（手機才會願意發聲）
  }
}, true);


// ---------- 3. 產生聲音的兩個小工具 ----------

function tone(frequency, startAfter, duration, wave, volume, endFrequency) {
  // 發出一個「音」
  //   frequency：音高（赫茲，數字越大越高；例如 523 是 Do、659 是 Mi、784 是 Sol）
  //   startAfter：幾秒後開始（用來排出一段旋律）
  //   duration：響幾秒
  //   wave：音色，'square'（方波，最像遊戲機）、'triangle'（三角波，比較柔和）
  //   volume：音量（0 到 1，建議 0.05～0.2，太大聲會刺耳）
  //   endFrequency：（可以不寫）結束時滑到的音高，用來做「咻～」的滑音
  const audio = getAudio();
  if (audio === null) {
    return;
  }
  const startTime = audio.currentTime + startAfter;
  // 實際開始的時間
  const oscillator = audio.createOscillator();
  // 振盪器：產生聲音的波形
  const gain = audio.createGain();
  // 音量控制器
  oscillator.type = wave;
  oscillator.frequency.setValueAtTime(frequency, startTime);
  if (endFrequency) {
    oscillator.frequency.exponentialRampToValueAtTime(endFrequency, startTime + duration);
    // 音高慢慢滑到 endFrequency
  }
  gain.gain.setValueAtTime(volume, startTime);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
  // 音量從 volume 慢慢變小到幾乎聽不到（聲音才不會「啪」一聲斷掉）
  oscillator.connect(gain);
  gain.connect(audio.destination);
  // 振盪器 → 音量控制器 → 喇叭
  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.05);
}

function noise(startAfter, duration, volume, pitch) {
  // 發出一段「沙沙」的雜音（用來做水花聲）
  //   pitch：雜音的音色高低（數字越小越低沉）
  const audio = getAudio();
  if (audio === null) {
    return;
  }
  const startTime = audio.currentTime + startAfter;
  const length = Math.floor(audio.sampleRate * duration);
  // 這段聲音有幾個取樣點
  const buffer = audio.createBuffer(1, length, audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
    // 每個取樣點都是 -1 到 1 之間的亂數 = 雜音
  }
  const source = audio.createBufferSource();
  source.buffer = buffer;
  const filter = audio.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(pitch, startTime);
  // 低通濾波器：只留下比較低的聲音，聽起來像水聲而不是電視雜訊
  const gain = audio.createGain();
  gain.gain.setValueAtTime(volume, startTime);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(audio.destination);
  source.start(startTime);
}


// ---------- 4. 遊戲裡的每一個聲音 ----------
// 音高參考：Do 523、Re 587、Mi 659、Fa 698、Sol 784、La 880、Si 988、高音 Do 1047

const SOUNDS = {
  tap: function () {
    // 按按鈕：小小的「喀」
    tone(1200, 0, 0.04, 'square', 0.04);
  },
  cast: function () {
    // 放鉤：「咻～」往下滑，再「噗通」入水
    tone(900, 0, 0.18, 'square', 0.05, 250);
    noise(0.15, 0.3, 0.25, 900);
  },
  bite: function () {
    // 魚咬鉤：「叮叮」兩聲提醒
    tone(1047, 0, 0.09, 'square', 0.09);
    tone(1319, 0.12, 0.12, 'square', 0.09);
  },
  reel: function (power) {
    // 連點拉魚：短短一聲，集氣越滿（power 越大）音越高
    tone(330 + power * 6, 0, 0.05, 'square', 0.05);
  },
  caught: function () {
    // 釣到魚：水花 + 歡樂的上升音階（Do Mi Sol 高音Do）
    noise(0, 0.35, 0.3, 1500);
    const notes = [523, 659, 784, 1047];
    for (let i = 0; i < notes.length; i++) {
      tone(notes[i], 0.1 + i * 0.1, 0.16, 'square', 0.08);
    }
  },
  escape: function () {
    // 魚跑掉：往下的「嗚嗚」
    tone(523, 0, 0.18, 'triangle', 0.12, 440);
    tone(440, 0.2, 0.3, 'triangle', 0.12, 330);
  },
  right: function () {
    // 選對：「叮咚」
    tone(988, 0, 0.1, 'square', 0.07);
    tone(1319, 0.1, 0.18, 'square', 0.07);
  },
  wrong: function () {
    // 選錯：低低的「噗」
    tone(180, 0, 0.22, 'square', 0.07, 120);
  },
  star: function (index) {
    // 星星亮起：第 1、2、3 顆一顆比一顆高（Sol、Si、高音Re）
    const notes = [784, 988, 1175];
    tone(notes[index], 0, 0.22, 'square', 0.07);
    tone(notes[index] * 2, 0, 0.12, 'triangle', 0.04);
    // 加一個高八度的小聲音，聽起來比較閃亮
  },
  fail: function () {
    // 沒過關：溫和的下降音（Mi Re Do），不會太刺耳
    const notes = [659, 587, 523];
    for (let i = 0; i < notes.length; i++) {
      tone(notes[i], i * 0.18, 0.2, 'triangle', 0.1);
    }
  },
  grow: function () {
    // 魚長大了：快速往上的閃亮音階
    const notes = [784, 988, 1175, 1568, 1976];
    for (let i = 0; i < notes.length; i++) {
      tone(notes[i], i * 0.07, 0.14, 'square', 0.06);
    }
  },
  count: function () {
    // 倒數 3、2、1：「嗶」
    tone(660, 0, 0.12, 'square', 0.07);
  },
  go: function () {
    // 倒數結束：比較高、比較長的「嗶～」
    tone(1320, 0, 0.3, 'square', 0.07);
  }
};


// ---------- 5. 播放 ----------

function playSound(name, value) {
  // 播放一個聲音，例如 playSound('bite')、playSound('star', 0)
  if (!isSoundOn()) {
    return;
    // 音效關掉了
  }
  if (getAudio() === null) {
    return;
    // 這個瀏覽器不能發聲
  }
  SOUNDS[name](value);
  // value 是額外的資料（例如第幾顆星星），大部分聲音用不到
}

document.addEventListener('click', function (event) {
  // 按下點陣按鈕時，自動發出「喀」的聲音（不用每個按鈕各寫一次）
  // closest：往上找，看按到的東西是不是在某個點陣按鈕裡面
  const button = event.target.closest('.pixel-button');
  if (button && !button.classList.contains('choice-button')) {
    playSound('tap');
    // 第一關的選項不發「喀」，因為選對、選錯有自己的聲音
  }
});
