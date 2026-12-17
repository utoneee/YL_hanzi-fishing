// ==========================================================
// pixel-pictures.js：第一關（看圖選字）的點陣圖
// 每張圖是好幾行文字，每一個字母代表一種顏色（顏色在下面的 PICTURE_COLORS），「.」是透明
// 跟釣魚畫面的魚、角色用一樣的畫法，整個遊戲的美術才會一致
// 想改圖：直接改字母就好，例如把 'R' 改成 'B'，那一格就從紅色變藍色
// ==========================================================


const PICTURE_COLORS = {
  O: '#3b2a20',  // 外框（深咖啡色）
  S: '#ffd8a8',  // 皮膚
  D: '#f4b183',  // 皮膚比較暗的地方（後面那隻手）
  P: '#faa2c1',  // 臉頰的腮紅
  M: '#c92a2a',  // 嘴巴
  K: '#212529',  // 眼睛（黑色）
  H: '#5c3d2e',  // 頭髮、箭頭（咖啡色）
  W: '#ffffff',  // 白色
  w: '#dee2e6',  // 淺灰色
  Q: '#868e96',  // 灰色
  R: '#fa5252',  // 紅色
  r: '#c92a2a',  // 深紅色
  E: '#ff922b',  // 橘色
  Y: '#ffd43b',  // 黃色
  y: '#f59f00',  // 深黃色
  G: '#51cf66',  // 綠色
  g: '#2b8a3e',  // 深綠色
  B: '#4dabf7',  // 藍色
  b: '#1864ab',  // 深藍色
  V: '#b197fc',  // 紫色
  C: '#fff3bf',  // 奶油色
  c: '#f783ac',  // 粉紅色
  N: '#9c6644',  // 淺咖啡色
  L: '#495057'   // 褲子（深灰色）
};


const PIXEL_PICTURES = {
  '拍': [
    // 兩隻手斜斜的（指尖朝左上），中間有一點空隙，旁邊有黃色的「啪」
    '...........y..............',
    '...........y..............',
    '...........y..............',
    '............O.............',
    '...........OSOO...........',
    '....y.....OSSSSOO.........',
    '.....y...OSSSSSSSO........',
    '......y..OSSSSSSSSO.......',
    '.........OSSSSSSSSO.......',
    '......O...OSSSSSSSSO......',
    'yyy..OSOO..OSSSSSSSSO.....',
    '....OSSSSO..OSSSSSSSBO....',
    '...OSSSSSSO..OSSSSSBBBO...',
    '...OSSSSSSSO..OSSSBBBBO...',
    '...OSSSSSSSSO..OSBBBBO....',
    '....OSSSSSSSSO..OBBBO.....',
    '.....OSSSSSSSSO..OBO......',
    '.....OSSSSSSSSBO..O.......',
    '......OSSSSSSBBBO.........',
    '.......OOSSSBBBBO.........',
    '.........OSBBBBO..........',
    '..........OBBBO...........',
    '...........OBO............',
    '............O.............',
    '..........................',
    '..........................'
  ],
  '手': [
    // 張開的手掌
    '.......OO.......',
    '....OOOSSOOO....',
    '...OSSOSSOSSOOO.',
    '...OSSOSSOSSOSSO',
    '...OSSOSSOSSOSSO',
    '...OSSOSSOSSOSSO',
    'OO.OSSOSSOSSOSSO',
    'OSSOSSOSSOSSOSSO',
    'OSSSSSSSSSSSSSSO',
    'OSSSSSSSSSSSSSSO',
    '.OSSSSSSSSSSSSSO',
    '..OSSSSSSSSSSSO.',
    '...OSSSSSSSSSO..',
    '...OBBBBBBBBBO..',
    '...OBBBBBBBBBO..',
    '...OOOOOOOOOOO..'
  ],
  '右': [
    // 往右的箭頭
    '..........OO.......',
    '.........OGGO......',
    '.........OGGGO.....',
    '.OOOOOOOOOGGGGO....',
    'OGGGGGGGGGGGGGGO...',
    'OGGGGGGGGGGGGGGGO..',
    'OGGGGGGGGGGGGGGGGO.',
    'OGGGGGGGGGGGGGGGGGO',
    'OGGGGGGGGGGGGGGGGO.',
    'OGGGGGGGGGGGGGGGO..',
    'OGGGGGGGGGGGGGGO...',
    '.OOOOOOOOOGGGGO....',
    '.........OGGGO.....',
    '.........OGGO......',
    '..........OO.......'
  ],
  '左': [
    // 往左的箭頭
    '.......OO..........',
    '......OGGO.........',
    '.....OGGGO.........',
    '....OGGGGOOOOOOOOO.',
    '...OGGGGGGGGGGGGGGO',
    '..OGGGGGGGGGGGGGGGO',
    '.OGGGGGGGGGGGGGGGGO',
    'OGGGGGGGGGGGGGGGGGO',
    '.OGGGGGGGGGGGGGGGGO',
    '..OGGGGGGGGGGGGGGGO',
    '...OGGGGGGGGGGGGGGO',
    '....OGGGGOOOOOOOOO.',
    '.....OGGGO.........',
    '......OGGO.........',
    '.......OO..........'
  ],
  '上': [
    // 往上的箭頭
    '.......O.......',
    '......OEO......',
    '.....OEEEO.....',
    '....OEEEEEO....',
    '...OEEEEEEEO...',
    '..OEEEEEEEEEO..',
    '.OEEEEEEEEEEEO.',
    'OEEEEEEEEEEEEEO',
    'OEEEEEEEEEEEEEO',
    '.OOOEEEEEEEOOO.',
    '...OEEEEEEEO...',
    '...OEEEEEEEO...',
    '...OEEEEEEEO...',
    '...OEEEEEEEO...',
    '...OEEEEEEEO...',
    '...OEEEEEEEO...',
    '...OEEEEEEEO...',
    '...OEEEEEEEO...',
    '....OOOOOOO....'
  ],
  '下': [
    // 往下的箭頭
    '....OOOOOOO....',
    '...OEEEEEEEO...',
    '...OEEEEEEEO...',
    '...OEEEEEEEO...',
    '...OEEEEEEEO...',
    '...OEEEEEEEO...',
    '...OEEEEEEEO...',
    '...OEEEEEEEO...',
    '...OEEEEEEEO...',
    '.OOOEEEEEEEOOO.',
    'OEEEEEEEEEEEEEO',
    'OEEEEEEEEEEEEEO',
    '.OEEEEEEEEEEEO.',
    '..OEEEEEEEEEO..',
    '...OEEEEEEEO...',
    '....OEEEEEO....',
    '.....OEEEO.....',
    '......OEO......',
    '.......O.......'
  ],
  '你': [
    // 手指著對面的小朋友：你
    '...................OOOO.....',
    '.................OOHHHHOO...',
    '................OHHHHHHHHO..',
    '...............OHHHHHHHHHHO.',
    '...............OHHSSSSSSHHO.',
    '...............OHSSSSSSSSHO.',
    '....OOOOOOOOO..OSSKSSSSKSSO.',
    '.OOOSSSSSSSSO..OSSKSSSSKSSO.',
    '.OBOSSSOOOOOO..OSPSSSSSSPSO.',
    '.OBOSSSSSSO.....OSSSMMSSSO..',
    '.OBOSSSSSSO......OOSSSSOO...',
    '.OBOSSSSSO.......OBBBBBBO...',
    '.OOOOOOOOO......OBBBBBBBBO..',
    '...............OBOBBBBBBOBO.',
    '...............OSOBBBBBBOSO.',
    '................O.OLLLLO.O..',
    '..................OLOOLO....',
    '..................OO..OO....'
  ],
  '他': [
    // 左邊兩個人（你和我），右邊一個人頭上有箭頭：他是你、我以外的第三個人
    '......................................OOO.....',
    '.....................................OHHHO....',
    '.....................................OHHHO....',
    '.....................................OHHHO....',
    '...................................OOOHHHOOO..',
    '..................................OHHHHHHHHHO.',
    '...................................OHHHHHHHO..',
    '....................................OHHHHHO...',
    '.....................................OHHHO....',
    '......................................OOO.....',
    '.................OOOO.........................',
    '....OOOO.......OOHHHHOO..............OOOO.....',
    '..OOHHHHOO....OHHHHHHHHO...........OOHHHHOO...',
    '.OHHHHHHHHO..OHHHHHHHHHHO.........OHHHHHHHHO..',
    'OHHHHHHHHHHOOHHHSSSSSSHHHO.......OHHHHHHHHHHO.',
    'OHHSSSSSSHHOOHHSSSSSSSSHHO.......OHHSSSSSSHHO.',
    'OHSSSSSSSSHOOHSSKSSSSKSSHO.......OHSSSSSSSSHO.',
    'OSSKSSSSKSSOOHSSKSSSSKSSHO.......OSSKSSSSKSSO.',
    'OSSKSSSSKSSOOHSPSSSSSSPSHO.......OSSKSSSSKSSO.',
    'OSPSSSSSSPSOOHOSSSMMSSSOHO.......OSPSSSSSSPSO.',
    '.OSSSMMSSSO..O.OOSSSSOO.O.........OSSSMMSSSO..',
    '..OOSSSSOO.....OYYYYYYO............OOSSSSOO...',
    '..ORRRRRRO....OYYYYYYYYO...........OGGGGGGO...',
    '.ORRRRRRRRO..OYOYYYYYYOYO.........OGGGGGGGGO..',
    'ORORRRRRRORO.OSOYYYYYYOSO........OGOGGGGGGOGO.',
    'OSORRRRRROSO..O.OYYYYO.O.........OSOGGGGGGOSO.',
    '.O.OLLLLO.O....OYYYYYYO...........O.OLLLLO.O..',
    '...OLOOLO.......OSOOSO..............OLOOLO....',
    '...OO..OO.......OO..OO..............OO..OO....'
  ],
  '也': [
    // 兩個小朋友都舉手：我也要
    '....OOOO.............OOOO........',
    '..OOHHHHOO..OO.....OOHHHHOO..OO..',
    '.OHHHHHHHHOOSSO...OHHHHHHHHOOSSO.',
    'OHHHHHHHHHHOSSO..OHHHHHHHHHHOSSO.',
    'OHHSSSSSSHHOBBO..OHHSSSSSSHHOccO.',
    'OHSSSSSSSSHOBBO..OHSSSSSSSSHOccO.',
    'OSSKSSSSKSSOBBO..OSSKSSSSKSSOccO.',
    'OSSKSSSSKSSOBBO..OSSKSSSSKSSOccO.',
    'OSPSSSSSSPSOBBO..OSPSSSSSSPSOccO.',
    '.OSSSMMSSSOOBBO...OSSSMMSSSOOccO.',
    '..OOSSSSOOOOBBO....OOSSSSOOOOccO.',
    '..OBBBBBBBBBBBO....OcccccccccccO.',
    '.OBBBBBBBBBBO.....OccccccccccO...',
    'OBOBBBBBBO.......OcOccccccO......',
    'OSOBBBBBBO.......OSOccccccO......',
    '.O.OLLLLO.........O.OLLLLO.......',
    '...OLOOLO...........OLOOLO.......',
    '...OO..OO...........OO..OO.......',
    '.................................'
  ],
  '這': [
    // 手指往下指著一本書：這是書
    '.....OOOOOO.......',
    '.....OBBBBO.......',
    '.....OOOOOO.......',
    '.....OSSSSSO......',
    '.....OSSSSSO......',
    '.....OSSSSSO......',
    '.....OSSSOSO......',
    '.....OSSSOSO......',
    '.....OOSSOSO......',
    '.......OOOSO......',
    '.OOOOOOOOOSOOOOOO.',
    '.ORRRRRRROOORRRRO.',
    '.ORRWWWWWWWWWWRRO.',
    '.ORRWQQQQQQQQWRRO.',
    '.ORRWWWWWWWWWWRRO.',
    '.ORRRRRRRRRRRRRRO.',
    '.ORRRRRRRRRRRRRRO.',
    '.ORRRRRRRRRRRRRRO.',
    '.ORRRRRRRRRRRRRRO.',
    '.OrrrrrrrrrrrrrrO.',
    '.OWWWWWWWWWWWWWWO.',
    '.OOOOOOOOOOOOOOOO.'
  ],
  '是': [
    // 綠色的勾勾：對、是
    '...............OO..',
    '..............OGGO.',
    '.............OGGGGO',
    '............OGGGGGO',
    '...........OGGGGGO.',
    '..OO......OGGGGGO..',
    '.OGGO....OGGGGGO...',
    'OGGGGO..OGGGGGO....',
    'OGGGGGOOGGGGGO.....',
    '.OGGGGGGGGGGO......',
    '..OGGGGGGGGO.......',
    '...OGGGGGGO........',
    '....OGGGGO.........',
    '.....OGGO..........',
    '......OO...........'
  ],
  '誰': [
    // 看不清楚的人（灰色影子）和問號：他是誰？
    '......OOOO..............',
    '....OOQQQQOO.....OOOOO..',
    '...OQQQQQQQQO...OYYYYYO.',
    '..OQQQQQQQQQQO..OYOOOYO.',
    '..OQQQQQQQQQQO..OOO.OYO.',
    '..OQQQQQQQQQQO.....OYYO.',
    '..OQQQQQQQQQQO....OYYO..',
    '..OQQQQQQQQQQO....OYO...',
    '..OQQQQQQQQQQO....OOO...',
    '...OQQQQQQQQO.....OYO...',
    '....OOQQQQOO......OOO...',
    '....OQQQQQQO............',
    '...OQQQQQQQQO...........',
    '..OQOQQQQQQOQO..........',
    '..OQOQQQQQQOQO..........',
    '...O.OQQQQO.O...........',
    '.....OQOOQO.............',
    '.....OO..OO.............'
  ],
  '的': [
    // 小朋友用兩隻手圈住自己的書：我的書
    '.........OOOOOO.........',
    '........OHHHHHHO........',
    '.......OHHHHHSSSO.......',
    '......OHHHHHHSSSSO......',
    '......OHHSKSSSKSSO......',
    '......OHHSKSSSKSSO......',
    '......OSSPSSSSSPSO......',
    '......OSSSMMMMMSSO......',
    '.....OOOSSSMMMSSOOO.....',
    '....ORRROSSSSSSORRRO....',
    '...ORRROOOOOOOOOORRRO...',
    '..ORRRObBBBBBBBBBORRRO..',
    '..ORROObBBBBBBBBBOORRO..',
    '..ORROObBBBBYBBBBOORRO..',
    '.ORRO.ObBBBYYYBBBO.ORRO.',
    '.ORRO.ObBYYYYYYYBO.ORRO.',
    '.ORRROObBBYYYYYBBOORRRO.',
    '..ORROOOBBBYYYBBOOORRO..',
    '..ORRROSOBYYBYYOSORRRO..',
    '...OROSSSOBBBBOSSSORO...',
    '....OSSSSSOBBOSSSSSO....',
    '.....OSSSOOOOOOSSSO.....',
    '......OSO......OSO......',
    '.......O........O.......',
    '........................'
  ],
  '我': [
    // 一個小朋友舉手：我！
    '....OOOO.......',
    '..OOHHHHOO..OO.',
    '.OHHHHHHHHOOSSO',
    'OHHHHHHHHHHOSSO',
    'OHHSSSSSSHHOGGO',
    'OHSSSSSSSSHOGGO',
    'OSSKSSSSKSSOGGO',
    'OSSKSSSSKSSOGGO',
    'OSPSSSSSSPSOGGO',
    '.OSSSMMSSSOOGGO',
    '..OOSSSSOOOOGGO',
    '..OGGGGGGGGGGGO',
    '.OGGGGGGGGGGO..',
    'OGOGGGGGGO.....',
    'OSOGGGGGGO.....',
    '.O.OLLLLO......',
    '...OLOOLO......',
    '...OO..OO......'
  ],
  '分': [
    // 披薩拿走一片：分披薩
    '..................................',
    '..................................',
    '..................................',
    '..................................',
    '.......................OO.........',
    '......................ONNO........',
    '........OOOOOOOO......OYNNO.......',
    '......OONNNNNNNNO....ORYYNNO......',
    '.....ONNNNNYYNNNNO..OYYYYNNO......',
    '....ONNNYYYYYYYYO..OYYYRRYNNO.....',
    '...ONNYYYYYRRYYYO..OYYYRRYNNO.....',
    '..ONNYYYYYYRRYYO..OYYYYYYYNNO.....',
    '..ONNYYYYYYYYYYO.OYYYYYYOOOO......',
    '.ONNYYRRYYYYYYO...OOOOOO..........',
    '.ONNYYRRYYYYYO....................',
    '.ONNYYYYYYYYYO....................',
    '.ONYYYYYYYYYOOOOOOOOOO............',
    '.ONYYYYYYYYYYYYYYYYYYNO...........',
    '.ONNRRYYYYYYYYYYYYYYNNO...........',
    '.ONNRRYYYYYYYYYYYYRRNNO...........',
    '.ONNYYYYYYYYYYYYYYRRNNO...........',
    '..ONNYYYYRRYYYYYYYYNNO............',
    '..ONNYYYYRRYYYYRRYYNNO............',
    '...ONNYYYYYYYYYRRYNNO.............',
    '....ONNNYYYYYYYYNNNO..............',
    '.....ONNNNNYYNNNNNO...............',
    '......OONNNNNNNNOO................',
    '........OOOOOOOO..................',
    '..................................'
  ],
  '好': [
    // 比讚：好！
    '...OOO......',
    '..OSSSO.....',
    '..OSSSO.....',
    '..OSSSO.....',
    'OOOSSSOOOOO.',
    'OBOSSSSSSSSO',
    'OBOSSSOOOOOO',
    'OBOSSSSSSSSO',
    'OBOSSSOOOOOO',
    'OBOSSSSSSSSO',
    'OBOSSSOOOOO.',
    'OBOSSSSSSSO.',
    'OOOOOOOOOOO.'
  ],
  '了': [
    // 吃完的空盤子，旁邊有叉子和湯匙：吃飽了
    '...............OOOOOOOO...............',
    '.............OOwwwwwwwwOO.............',
    'O.O.O......OOwwwwwwwwwwwwOO.......OOO.',
    'OwOwO.....OwwwwwwWWWWwwwwwwO.....OwwwO',
    'OwOwO....OwwwwWWWWWWWWWWwwwwO....OwwwO',
    'OwwwO...OwwwwWWWWWWWWWWWWwwwwO...OwwwO',
    '.OwO....OwwwWWWWWWWWEWWWWWwwwO....OwO.',
    '.OwO....OwwwWWWWEWWWWWWWWWwwwO....OwO.',
    '.OwO....OwwwWWWWWWWWWWWWWWwwwO....OwO.',
    '.OwO....OwwwWWWWWWWWWEWWWWwwwO....OwO.',
    '.OwO....OwwwwWWWWWWWWWWWWwwwwO....OwO.',
    '.OwO.....OwwwwWWWWWWWWWWwwwwO.....OwO.',
    '.OwO......OwwwwwwWWWWwwwwwwO......OwO.',
    '.OwO.......OOwwwwwwwwwwwwOO.......OwO.',
    '.OOO.........OOwwwwwwwwOO.........OOO.',
    '...............OOOOOOOO...............'
  ],
  '啊': [
    // 嚇一跳的臉：啊！
    '....................',
    '.......OOOOOO.......',
    '.....OOYYYYYYOO.....',
    '....OYYYYYYYYYYO....',
    '...OYyyyYYYYyyyYO...',
    '..OYYYYYYYYYYYYYYO..',
    '..OYYYWKYYYYWKYYYO..',
    '.OYYYYKKYYYYKKYYYYO.',
    '.OYYYYYYYYYYYYYYYYO.',
    '.OYYYYYYYYYYYYYYYYO.',
    '.OYYYPYYYYYYYYPYYYO.',
    '.OYYYYYYYrrYYYYYYYO.',
    '.OYYYYYYrrrrYYYYYYO.',
    '..OYYYYYrrrrYYYYYO..',
    '..OYYYYYrrrrYYYYYO..',
    '...OYYYYYrrYYYYYO...',
    '....OYYYYYYYYYYO....',
    '.....OOYYYYYYOO.....',
    '.......OOOOOO.......',
    '....................'
  ],
  '多': [
    // 一堆蘋果：好多蘋果
    '................................',
    '..........OOO.......OOO.........',
    '.........ONGGO.....ONGGO........',
    '........OONOGO....OONOGO........',
    '.......ORRRRO....ORRRRO.........',
    '......ORWRRRRO..ORWRRRRO........',
    '.....ORRRRRRRROORRRRRRRRO.......',
    '.....ORRRRRRRROORRRRRRRRO.......',
    '.....ORRRRRRRROORRRRRRRRO.......',
    '.....ORRRRRRRROORRRRRRRRO.......',
    '.....OORRRRRRO.OORRRRRRO.OOO....',
    '....ONGGOOOOO.ONGGOOOOO.ONGGO...',
    '...OONOGO....OONOGO....OONOGO...',
    '..ORRRRO....ORRRRO....ORRRRO....',
    '.ORWRRRRO..ORWRRRRO..ORWRRRRO...',
    'ORRRRRRRROORRRRRRRROORRRRRRRRO..',
    'ORRRRRRRROORRRRRRRROORRRRRRRRO..',
    'ORRRRRRRROORRRRRRRROORRRRRRRRO..',
    'ORRRRRRRROORRRRRRRROORRRRRRRRO..',
    '.ORRRRRRO..ORRRRRRO..ORRRRRRO...',
    '..OOOOOO....OOOOOO....OOOOOO....'
  ],
  'done': [
    // 成績畫面用的魚
    '........OOOOOO........',
    '......OOEEEEEEOO......',
    '....OOEEEEEEEEEEOO...O',
    '...OEEEEEEEEEEEEEEO.OO',
    '..OEEECCCCCCCCEEEEEOEO',
    '.OEKECCCCCCCCCCEEEEEEO',
    'OEEEECCCCCCCCCCEEEEEEO',
    '.OEEECCCCCCCCCCEEEEEEO',
    '..OEEECCCCCCCCEEEEEOEO',
    '...OEEEEEEEEEEEEEEO.OO',
    '....OOEEEEEEEEEEOO...O',
    '......OOEEEEEEOO......',
    '........OOOOOO........'
  ],
  '秋': [
    // 橘色的樹，葉子飄下來：秋天
    '...........OOOOOOOO...........',
    '..........OEEEEEEEEO..........',
    '.........OEEEEEEEEEEO.........',
    '........OEEEEEREEEEEEO........',
    '.......OEEEEEEEEEEEREEO.......',
    '......OEEEEyyEEEEEEEEEEO......',
    '.....OEEEEEEEEEEEyyEEEEEO.....',
    '....OEEEEEEEEEEEEEEEEEEEEO....',
    '...OEEEEEEEEEEEEEEEEEEEEEEO...',
    '.OOOEEEREEEEEyyEEEEEyyEEEEO...',
    'ORROEEEEEEEEEEEEEEEEEEEEREO...',
    'OROOEEEEyyEEEEEEEEEEEEEEEEO...',
    '.O.OEEEEEEEEEEEEyyEEEEyyEEOOO.',
    '...OEEEEEEEEEEEEEEEEEEEEEEOyyO',
    '....OEEEEEEyyEEEEEEEEEEEEOOyO.',
    '...OOOEEEEEEEEEEEEEEEEEEO..O..',
    '..OEEOOOOOOEEEEEEEEOOOOO.OO...',
    '..OEO......OOONNNOO.....ORRO..',
    '...O.........ONNNO......ORO...',
    '..........OO.ONNNO.......O....',
    '......OO.OyyOONNNO....OO......',
    '.....OyyOOyO.ONNNO...OEEO.....',
    '.....OyO..O..ONNNO...OEO..OO..',
    '......O.OOOOOONNNOOOOOO..ORRO.',
    '.......OGGGGGGGGGGGGGGGO.ORO..',
    '........OOOOOOOOOOOOOOO...O...'
  ],
  '高': [
    // 中間一棟高樓：高樓
    '.........OOOOROOOO........',
    '........OwwwwwwwwwO.......',
    '........OwwwwwwwwwO.......',
    '........OwBwBwBwBwO.......',
    '........OwBwBwBwBwO.......',
    '........OwwwwwwwwwO.......',
    '........OwBwBwBwBwO.......',
    '........OwBwBwBwBwO.......',
    '........OwwwwwwwwwO.......',
    '........OwBwBwBwBwO.......',
    '........OwBwBwBwBwO.......',
    '........OwwwwwwwwwO.......',
    '..OOOOOOOwBwBwBwBwO.......',
    '.OQQQQQQQwBwBwBwBwO.......',
    '.OQQQQQQQwwwwwwwwwO.......',
    '.OQYYQYYQwBwBwBwBwO.......',
    '.OQQQQQQQwBwBwBwBwO.......',
    '.OQQQQQQQwwwwwwwwwO.......',
    '.OQYYQYYQwBwBwBwBwOOOOOO..',
    '.OQQQQQQQwBwBwBwBwVVVVVVO.',
    '.OQQQQQQQwwwwwwwwwVVVVVVO.',
    '.OQYYQYYQwBwBwBwBwVCVCVVO.',
    '.OQQQQQQQwBwBwBwBwVVVVVVO.',
    '.OQQQQQQQwwwwwwwwwVVVVVVO.',
    '.OQYYQYYQwBwBwBwBwVCVCVVO.',
    '.OQQQQQQQwBwBwBwBwVVVVVVO.',
    '.OQQQQQQQwwwwwwwwwVVVVVVO.',
    '.OQQQQQQQwwwNNNwwwVVVVVVO.',
    '.OQQQQQQQwwwNNNwwwVVVVVVO.',
    '..OOOOOOOOOOOOOOOOOOOOOO..'
  ],
  '朋': [
    // 一個綁辮子的小女生：小朋友
    '..................',
    '......OOOO........',
    '....OOHHHHOO......',
    '...OHHHHHHHHO.....',
    '..OHHHHHHHHHHO....',
    '.OHHHSSSSSSHHHO...',
    '.OHHSSSSSSSSHHO...',
    '.OHSSKSSSSKSSHO...',
    '.OHSSKSSSSKSSHO...',
    '.OHSPSSSSSSPSHO...',
    '.OHOSSSMMSSSOHO...',
    '..O.OOSSSSOO.O....',
    '....OccccccO......',
    '...OccccccccO.....',
    '..OcOccccccOcO....',
    '..OSOccccccOSO....',
    '...O.OccccO.O.....',
    '....OccccccO......',
    '.....OSOOSO.......',
    '.....OO..OO.......',
    '..................'
  ],
  '友': [
    // 兩個小朋友牽手，頭上有愛心：友善
    '...........ORRORRO............',
    '..........ORRRRRRRO...........',
    '..........ORRRRRRRO...........',
    '...........ORRRRRO............',
    '............ORRRO.............',
    '.............ORO..............',
    '..............O...............',
    '..............................',
    '......OOOO.........OOOO.......',
    '....OOHHHHOO.....OOHHHHOO.....',
    '...OHHHHHHHHO...OHHHHHHHHO....',
    '..OHHHHHHHHHHO.OHHHHHHHHHHO...',
    '..OHHSSSSSSHHOOHHHSSSSSSHHHO..',
    '..OHSSSSSSSSHOOHHSSSSSSSSHHO..',
    '..OSSKSSSSKSSOOHSSKSSSSKSSHO..',
    '..OSSKSSSSKSSOOHSSKSSSSKSSHO..',
    '..OSPSSSSSSPSOOHSPSSSSSSPSHO..',
    '...OSSSMMSSSO.OHOSSSMMSSSOHO..',
    '....OOSSSSOO...O.OOSSSSOO.O...',
    '....OBBBBBBO.....OGGGGGGO.....',
    '...OBBBBBBBBO...OGGGGGGGGO....',
    '..OBOBBBBBBOBOOOGOGGGGGGOGO...',
    '..OSOBBBBBBOSSSOSOGGGGGGOSO...',
    '...O.OLLLLO.OOO.O.OGGGGO.O....',
    '.....OLOOLO......OGGGGGGO.....',
    '.....OO..OO.......OSOOSO......',
    '..................OO..OO......'
  ],
  '千': [
    // 藍色的千元鈔票：一千元
    '.OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO.',
    'OBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBO',
    'OBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCBO',
    'OBCCBBBBBBBBBBBBBBBBBBBBBBBBBBBBCCBO',
    'OBCCBBBBBBBBBBBBBBBBBBBBBBBBBBBBCCBO',
    'OBCCBBBBBBBBBBBBBBBBBBBBBBBbBBBBCCBO',
    'OBCCBBBbBBBbBBBbBBBbBBBBBbbCbbBBCCBO',
    'OBCCBBbbBBbBbBbBbBbBbBBBbCCCCCbBCCBO',
    'OBCCBBBbBBbBbBbBbBbBbBBBbCCCCCbBCCBO',
    'OBCCBBBbBBbBbBbBbBbBbBBBbCCCCCbBCCBO',
    'OBCCBBBbBBbBbBbBbBbBbBBBbCCCCCbBCCBO',
    'OBCCBBbbbBBbBBBbBBBbBBBBBbbCbbBBCCBO',
    'OBCCBBBBBBBBBBBBBBBBBBBBBBBbBBBBCCBO',
    'OBCCBBBBBBBBBBBBBBBBBBBBBBBBBBBBCCBO',
    'OBCCBBBBBBBBBBBBBBBBBBBBBBBBBBBBCCBO',
    'OBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCBO',
    'OBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBO',
    '.OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO.'
  ],
  '山': [
    // 山頂有雪的大山：高山
    '................................',
    '............O...................',
    '...........OWO..................',
    '..........OGWgO.................',
    '.........OGWGWgO................',
    '........OGWWGWWgO...............',
    '........OWWGGgWWO...............',
    '.......OWGGGGgggWO......O.......',
    '......OGGGGGGgggggO....OgO......',
    '.....OGGGGGGGggggggO..OgggO.....',
    '....OGGGGGGGGgggggggOOgggggO....',
    '....OGGGGGGGGgggggggOgggggggO...',
    '...OGGGGGGGGGggggggggggggggggO..',
    '..OGGGGGGGGGGggggggggggggggggO..',
    '.OGGGGGGGGGGGgggggggggggggggggO.',
    'OGGGGGGGGGGGGggggggggggggggggggO',
    'OGGGGGGGGGGGGggggggggggggggggggg',
    'GGGGGGGGGGGGGggggggggggggggggggg',
    'GGGGGGGGGGGGGggggggggggggggggggg',
    'GGGGGGGGGGGGGggggggggggggggggggg'
  ],
  '和': [
    // 兩個小朋友中間一個加號：你和我
    '..................................',
    '.....OOOO...............OOOO......',
    '...OOHHHHOO...........OOHHHHOO....',
    '..OHHHHHHHHO.........OHHHHHHHHO...',
    '.OHHHHHHHHHHO.......OHHHHHHHHHHO..',
    '.OHHSSSSSSHHO......OHHHSSSSSSHHHO.',
    '.OHSSSSSSSSHO......OHHSSSSSSSSHHO.',
    '.OSSKSSSSKSSO..OO..OHSSKSSSSKSSHO.',
    '.OSSKSSSSKSSO.OyyO.OHSSKSSSSKSSHO.',
    '.OSPSSSSSSPSOOOyyOOOHSPSSSSSSPSHO.',
    '..OSSSMMSSSOOyyyyyyOHOSSSMMSSSOHO.',
    '...OOSSSSOO.OyyyyyyOO.OOSSSSOO.O..',
    '...OBBBBBBO..OOyyOO...OEEEEEEO....',
    '..OBBBBBBBBO..OyyO...OEEEEEEEEO...',
    '.OBOBBBBBBOBO..OO...OEOEEEEEEOEO..',
    '.OSOBBBBBBOSO.......OSOEEEEEEOSO..',
    '..O.OLLLLO.O.........O.OEEEEO.O...',
    '....OLOOLO............OEEEEEEO....',
    '....OO..OO.............OSOOSO.....',
    '.......................OO..OO.....'
  ],
  '到': [
    // 紅屋頂的房子：到家了
    '............OOOOOO............',
    '...........ORRRRRRO.OOO.......',
    '..........ORRRRRRRROQQQO......',
    '.........ORRRRRRRRRRQQQO......',
    '........ORRRRRRRRRRRQQQO......',
    '.......ORRRRRRRRRRRRRRO.......',
    '......ORRRRRRRRRRRRRRRRO......',
    '.....ORRRRRRRRRRRRRRRRRRO.....',
    '....ORRRRRRRRRRRRRRRRRRRRO....',
    '...ORRRRRRRRRRRRRRRRRRRRRRO...',
    '..ORRRRRRRRRRRRRRRRRRRRRRRRO..',
    '...OCCCCCCCCCCCCCCCCCCCCCCO...',
    '...OCCCCCCCCCCCCCCCCCCCCCCO...',
    '...OCCCCCCCCCCCCCCCCCCCCCCO...',
    '...OCCBBBCCCCCCCCCCCCBBBCCO...',
    '...OCCBBBCCCNNNNNNCCCBBBCCO...',
    '...OCCBBBCCCNNNNNNCCCBBBCCO...',
    '...OCCBBBCCCNNNNNNCCCBBBCCO...',
    '...OCCCCCCCCNNNNNNCCCCCCCCO...',
    '...OCCCCCCCCNNNNYNCCCCCCCCO...',
    '...OCCCCCCCCNNNNNNCCCCCCCCO...',
    '...OCCCCCCCCNNNNNNCCCCCCCCO...',
    '...OCCCCCCCCNNNNNNCCCCCCCCO...',
    '....OOOOOOOOOOOOOOOOOOOOOO....'
  ],
  '們': [
    // 三個小朋友站一排：我們
    '..........................................',
    '...................OOOO...................',
    '.....OOOO........OOHHHHOO........OOOO.....',
    '...OOHHHHOO.....OHHHHHHHHO.....OOHHHHOO...',
    '..OHHHHHHHHO...OHHHHHHHHHHO...OHHHHHHHHO..',
    '.OHHHHHHHHHHO.OHHHSSSSSSHHHO.OHHHHHHHHHHO.',
    '.OHHSSSSSSHHO.OHHSSSSSSSSHHO.OHHSSSSSSHHO.',
    '.OHSSSSSSSSHO.OHSSKSSSSKSSHO.OHSSSSSSSSHO.',
    '.OSSKSSSSKSSO.OHSSKSSSSKSSHO.OSSKSSSSKSSO.',
    '.OSSKSSSSKSSO.OHSPSSSSSSPSHO.OSSKSSSSKSSO.',
    '.OSPSSSSSSPSO.OHOSSSMMSSSOHO.OSPSSSSSSPSO.',
    '..OSSSMMSSSO...O.OOSSSSOO.O...OSSSMMSSSO..',
    '...OOSSSSOO......OccccccO......OOSSSSOO...',
    '...OGGGGGGO.....OccccccccO.....OBBBBBBO...',
    '..OGGGGGGGGO...OcOccccccOcO...OBBBBBBBBO..',
    '.OGOGGGGGGOGO..OSOccccccOSO..OBOBBBBBBOBO.',
    '.OSOGGGGGGOSO...O.OccccO.O...OSOBBBBBBOSO.',
    '..O.OLLLLO.O.....OccccccO.....O.OLLLLO.O..',
    '....OLOOLO........OSOOSO........OLOOLO....',
    '....OO..OO........OO..OO........OO..OO....',
    '..........................................'
  ],
  '玩': [
    // 積木和球：玩具
    '..............................',
    '..............................',
    '..............................',
    '..............................',
    '......OOOOOOOO................',
    '.....OYYYYYYYYO...............',
    '.....OYYYYYYYYO...............',
    '.....OYYYYYYYYO...............',
    '.....OYYYYYYYYO...............',
    '.....OYYYYYYYYO...............',
    '.....OYYYYYYYYO......OOOOOO...',
    '.....OYYYYYYYYO.....OGGGWWGO..',
    '..OOOOyyyyyyyyOOOO.OGGGWWGGGO.',
    '.ORRRRRRRRBBBBBBBBOGGGWWGGGGGO',
    '.ORRRRRRRRBBBBBBBBOGGWWGGGGGWO',
    '.ORRRRRRRRBBBBBBBBOGWWGGGGGWWO',
    '.ORRRRRRRRBBBBBBBBOWWGGGGGWWGO',
    '.ORRRRRRRRBBBBBBBBOWGGGGGWWGGO',
    '.ORRRRRRRRBBBBBBBBOGGGGGWWGGGO',
    '.ORRRRRRRRBBBBBBBBOOGGGWWGGGO.',
    '.OrrrrrrrrbbbbbbbbO.OGWWGGGO..',
    '..OOOOOOOOOOOOOOOO...OOOOOO...'
  ],
  '大': [
    // 灰色的大象：大象
    '.........OOOOOOOO...........',
    '......OOOQQQQQQQQOO.........',
    '....OOQQQQQQQQQQQQQOO.......',
    '...OQQQQQQQQQQQQQQQQQO......',
    '..OQQQQQQQQQQQQQQQQQQQO.....',
    '.OQQQQQQQQQQQQQQQQQQQQQO....',
    '.OQQQQQQQQQQQQQQQQQQwwQQO...',
    'OQQQQQQQQQQQQQQQQQwwwwwQQO..',
    'OQQQQQQQQQQQQQQQQwwwwwwwQQO.',
    'OQQQQQQQQQQQQQQQQwwwwwwwQQQO',
    'OQQQQQQQQQQQQQQQQwwwwwwQQKQO',
    'OQQQQQQQQQQQQQQQQQwwwwQQQQQO',
    'OQQQQQQQQQQQQQQQQQQQQQQQQQQO',
    'OQQQQQQQQQQQQQQQQQQQQQQWQQQO',
    '.OQQQQQQQQQQQQQQQQQQQQOWQQO.',
    '.OQQQOOQQQOOOQQQOOQQQO.OQQO.',
    '.OQQQOOQQQO.OQQQOOQQQO.OQQO.',
    '.OQQQOOQQQO.OQQQOOQQQOOQQO..',
    '.OQQQOOQQQO.OQQQOOQQQOQQO...',
    '.OwwwOOwwwO.OwwwOOwwwOOO....',
    '..OOO..OOO...OOO..OOO.......'
  ],
  '起': [
    // 小朋友在床上坐起來、雙手舉高，旁邊有太陽：起床
    '.............................OyO....',
    '..OO..............OO......O..OO...O.',
    '.OSSO............OSSO....OyOOYYOOOyO',
    '.OSSO............OSSO.....OYYYYYYOO.',
    '.OSSO............OSSO.....OYYYYYYO..',
    '.OBBO....OOOO....OBBO...OOYYYYYYYYOO',
    '.OBBO..OOHHHHOO..OBBO..OyOYYYYYYYYOy',
    '.OBBO.OHHHHHHHHO.OBBO...O.OYYYYYYO.O',
    '.OBBBOHHHHHHHHHHOBBBO.....OYYYYYYO..',
    '.OBBBOHHSSSSSSHHOBBBO.....OOOYYOO.O.',
    '.OBBBOHSSSSSSSSHOBBBO....OyO.OO..OyO',
    '..OBBBSSKSSSSKSSBBBO......O...O...O.',
    '..OBBBSSKSSSSKSSBBBO.........OyO....',
    'OOWWWBSPSSSSSSPSBBO...........O.....',
    'NNWWWBBSSSMMSSSBBBO.................',
    'NNWWWBBOOSSSSOOBBO..................',
    'NNWWWBBBBBBBBBBBBOOOOOOOOOOOO.......',
    'NNOOOccccccccccccccccccccccccOO.....',
    'NNO.OccccccccccccccccccccccccNNO....',
    'NNO.OccccccccccccccccccccccccNNO....',
    'NNOOOccccccccccccccccccccccccNNO....',
    'NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNO....',
    'NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNO....',
    'NNOOOOOOOOOOOOOOOOOOOOOOOOOOONNO....',
    'NNO.........................ONNO....',
    'OO...........................OO.....'
  ],
  '陪': [
    // 大人和小朋友一起看書：陪伴
    '..................................',
    '......OOOO........................',
    '....OOHHHHOO......................',
    '...OHHHHHHHHO.....................',
    '..OHHHHHHHHHHO....................',
    '..OHHSSSSSSHHO....................',
    '..OHSSSSSSSSHO....................',
    '..OSSKSSSSKSSO.......OOOO.........',
    '..OSSKSSSSKSSO.....OOHHHHOO.......',
    '..OSPSSSSSSPSO....OHHHHHHHHO......',
    '...OSSSMMSSSO....OHHHHHHHHHHO.....',
    '....OOSSSSOO.....OHHSSSSSSHHO.....',
    '....OVVVVVVO.....OHSSSSSSSSHO.....',
    '...OVVVVVVVVO....OSSKSSSSKSSO.....',
    '..OVOVVVVVVOVO...OSSKSSSSKSSO.....',
    '..OSOVVVVVVOSO...OSPSSSSSSPSO.....',
    '...O.OOOOOO.O.....OSSSMMSSSO......',
    '......OOOOOOOOOOOOOOOSSSSOOO......',
    '.....OWWWWWWWWWWwwWWWWWWWWWWO.....',
    '.....OWWWWWWWWWWwwWWWWWWWWWWO.....',
    '....OSWWQQQQQQQWwwWQQQQQQQWWSO....',
    '....OSWWWWWWWWWWwwWWWWWWWWWWSO....',
    '.....OWWQQQQQQQWwwWQQQQQQQWWO.....',
    '.....OWWWWWWWWWWwwWWWWWWWWWWO.....',
    '.....OWWQQQQQQQWwwWQQQQQQQWWO.....',
    '.....OWWWWWWWWWWwwWWWWWWWWWWO.....',
    '.....OWWWWWWWWWWwwWWWWWWWWWWO.....',
    '.....ORRRRRRRRRRRRRRRRRRRRRRO.....',
    '......OOOOOOOOOOOOOOOOOOOOOO......'
  ],
  '海': [
    // 捲起來的大海浪：海浪
    '...........OOOOOOO..............',
    '........OOObbbbbbbOO............',
    '......OObbbBBBBBBBbbO...........',
    '.....ObbBBBBBWWWWWBBbO..........',
    '....ObBBBBWWWOOOOOWWBbO.........',
    '...ObBBBBWOOO.....OOWbWO........',
    '..ObBBBBWO..........OWO.........',
    '..ObBBBWO............O..........',
    '.ObBBBBWO.......................',
    '.ObBBBBBWO......................',
    '.ObBBBBBBWOO....................',
    'ObBBBBBBBBWWOOO.......O..O......',
    'ObBBBBBBBBBBWWWOOOOOOOWOOWOO....',
    'ObBBBBBBBBBBBBBWWWWWWWBWWBWWOOO.',
    'ObBBBBBBBBBBBBBBBBBBBBBBBBBBWWWO',
    'ObbBBBBBBBBBBBBBBBBBBBBBBBBBBBBO',
    'ObbbBBBBBBBBBBBBBBBBBBBBBBBBBBBO',
    'ObbbbbbBBBBBBBBBBBBBBBBBBBBBBBBO',
    'ObbbbbbbbbbbbbbbbbbbbbbbbbbbbbbO',
    '.OOOOOOOOOOOOOOOOOOOOOOOOOOOOOO.'
  ],
  '子': [
    // 木頭書桌：桌子
    '..............................',
    '.OOOOOOOOOOOOOOOOOOOOOOOOOOOO.',
    'OCCCCCCCCCCCCCCCCCCCCCCCCCCCCO',
    'ONNNNNNNNNNNNNNNNNNNNNNNNNNNNO',
    'ONNNNNNNNNNNNNNNNNNNNNNNNNNNNO',
    '.OONNHHHHHHHHHHHHHHHHHHHHNNOO.',
    '..ONNOOOHOOOOOOOOOOOOHOOONNO..',
    '..ONNO.OHO..........OHO.ONNO..',
    '..ONNOOOHOOOOOOOOOOOOHOOONNO..',
    '..ONNHHHHHHHHHHHHHHHHHHHHNNO..',
    '..ONNOOOHOOOOOOOOOOOOHOOONNO..',
    '..ONNO.OHO..........OHO.ONNO..',
    '..ONNO.OHO..........OHO.ONNO..',
    '..ONNO.OHO..........OHO.ONNO..',
    '..ONNO.OHO..........OHO.ONNO..',
    '..ONNO..O............O..ONNO..',
    '..ONNO..................ONNO..',
    '..ONNO..................ONNO..',
    '..ONNO..................ONNO..',
    '..ONNO..................ONNO..',
    '...OO....................OO...'
  ],
  '拉': [
    // 兩隻手互相拉著：拉手
    '..................................',
    '..................................',
    '..................................',
    '............OOOO..OOOO............',
    'OOOOOOOOOOOOSSSSOOSSSSOOOOOOOOOOOO',
    'BBBBBBBBBBBSSSSSSSDDSSSRRRRRRRRRRR',
    'BBBBBBBBBBSSSSSDDSSSSSSSRRRRRRRRRR',
    'BBBBBBBBBBSSSSSSSSDDSSSSRRRRRRRRRR',
    'BBBBBBBBBBSSSSSDDSSSSSSSRRRRRRRRRR',
    'BBBBBBBBBBSSSSSSSSDDSSSSRRRRRRRRRR',
    'BBBBBBBBBBBSSSSDDSSSSSSRRRRRRRRRRR',
    'OOOOOOOOOOOOSSSSOOSSSSOOOOOOOOOOOO',
    '............OOOO..OOOO............',
    '..................................',
    '..................................',
    '..................................'
  ],
  '蛙': [
    // 綠色的青蛙：青蛙
    '..............................',
    '.......OOOO........OOOO.......',
    '......OGGGGO......OGGGGO......',
    '.....OGGWWGGO....OGGWWGGO.....',
    '....OGGWWWWGGOOOOGGWWWWGGO....',
    '....OGWWWKWWGGGGGGWWWKWWGO....',
    '....OGWWKKKWGGGGGGWWKKKWGO....',
    '....OGGWWKWGGGGGGGGWWKWGGO....',
    '.....OGGWWGGGGGGGGGGWWGGO.....',
    '......OGGGGGGGGGGGGGGGGO......',
    '.....OGGGGGGCCCCCCGGGGGGO.....',
    '.....OGGGGGgggggggggGGGGO.....',
    '.....OGGGPPCCCCCCCCCPPGGO.....',
    '.....OGGGGCCCCCCCCCCGGGGO.....',
    '.....OGGGGCCCCCCCCCCGGGGO.....',
    '.....OGGGGCCCCCCCCCCGGGGO.....',
    '.....OGGGGCCCCCCCCCCGGGGO.....',
    '....OOGGGGCCCCCCCCCCGGGGOOO...',
    '...OGGGGGGGCCCCCCCCGGGGGGGGO..',
    '...OGGGGGGOGGCCCCCGGOGGGGGGO..',
    '...OGOGOGOOGGOOOOOGGOOGOGOGO..',
    '....O.O.O..OO.....OO..O.O.O...'
  ],
  '小': [
    // 小黃鳥：小鳥
    '................OOOO......',
    '...............OYYYYO.....',
    '.........OOOOOOYYYYYYO....',
    '........OYYYYYYYYYYYYYO...',
    '.......OYYYYYYYYYYYKYYOO..',
    '......OYYYYYYYYYYYYYYYEEO.',
    '.....OYYYYYYYYYYYYYYYYEEEO',
    '...OOYYYyyyyYYYYYYYYYOOOO.',
    '..OyyyYyyyyyyYYYYYYYO.....',
    '.OyyyYyyyyyyyyYYYccO......',
    '..OOOYyyyyyyyyYYYYYO......',
    '....OYyyyyyyyyYYYYYO......',
    '....OYyyyyyyyyYYYYYO......',
    '.....OYyyyyyyYYYYYO.......',
    '......OYyyyyYYYYYO........',
    '.......OYYYYYYYYO.........',
    '........OYYYYYYO..........',
    '.........OEOOOEO..........',
    '........OEEO.OEEO.........',
    '.........OO...OO..........'
  ],
  '看': [
    // 打開的書：看書
    '................................',
    '..OOOOOOOOOOOOOOOOOOOOOOOOOOOO..',
    '.OWWWWWWWWWWWWWwwWWWWWWWWWWWWWO.',
    'ObWWWWWWWWWWWWWwwWWWWWWWWWWWWWbO',
    'ObWWWWWWWWWWWWWwwWWWWWWWWWWWWWbO',
    'ObWWWQQQQQQQQWWwwWWQQQQQQQQWWWbO',
    'ObWWWWWWWWWWWWWwwWWWWWWWWWWWWWbO',
    'ObWWWWWWWWWWWWWwwWWWWWWWWWWWWWbO',
    'ObWWWQQQQQQQQWWwwWWQQQQQQQQWWWbO',
    'ObWWWWWWWWWWWWWwwWWWWWWWWWWWWWbO',
    'ObWWWWWWWWWWWWWwwWWWWWWWWWWWWWbO',
    'ObWWWQQQQQQQQWWwwWWQQQQQQQQWWWbO',
    'ObWWWWWWWWWWWWWwwWWWWWWWWWWWWWbO',
    'ObWWWWWWWWWWWWWwwWWWWWWWWWWWWWbO',
    'ObWWWQQQQQQQQWWwwWWQQQQQQQQWWWbO',
    'ObWWWWWWWWWWWWWwwWWWWWWWWWWWWWbO',
    'ObWWWWWWWWWWWWWwwWWWWWWWWWWWWWbO',
    'ObbbbbbbbbbbbbbbbbbbbbbbbbbbbbbO',
    'ObbbbbbbbbbbbbbbbbbbbbbbbbbbbbbO',
    '.OOOOOOOOOOOOOOOOOOOOOOOOOOOOOO.'
  ],
  '開': [
    // 小朋友握著門把，把門拉開：開門
    '.....................OOOOOOOOOOOOOOOOO..',
    '....................ONNNNNNNNNNNNNNNNNO.',
    '....................ONNNNNNNNNNNNNNNNNO.',
    '....................ONNYYYYYYYYYYYYYNNO.',
    '..................OOEEHYYYYYYYYYYYYYNNO.',
    '................OOEEEEHYYYYYYYYYYYYYNNO.',
    '...............OEEEEEEHYYYYYYYYYYYYYNNO.',
    '..............OEEEEEEEHYYYYYYYYYYYYYNNO.',
    '..............OEEEEEEEHYYYYYYYYYYYYYNNO.',
    '..............OEEEEEEEHYYYYYYYYYYYYYNNO.',
    '..............OEEEEEEEHYYYYYYYYYYYYYNNO.',
    '..............OEEEEEEEHYYYYYYYYYYYYYNNO.',
    '.....OOOO.....OEEEEEEEHYYYYYYYYYYYYYNNO.',
    '...OOHHHHOO...OEEEEEEEHYYYYYYYYYYYYYNNO.',
    '..OHHHHHHHHO..OEEEEEEEHYYYYYYYYYYYYYNNO.',
    '.OHHHHHHHHHHO.OEEEEEEEHYYYYYYYYYYYYYNNO.',
    '.OHHSSSSSSHHO.OEEEEEEEHYYYYYYYYYYYYYNNO.',
    '.OHSSSSSSSSHO.OESyEEEEHYYYYYYYYYYYYYNNO.',
    '.OSSKSSSSKSSO.OSSSEEEEHYYYYYYYYYYYYYNNO.',
    '.OSSKSSSSKSSOOBSSEEEEEHYYYYYYYYYYYYYNNO.',
    '.OSPSSSSSSPSOOBBEEEEEEHYYYYYYYYYYYYYNNO.',
    '..OSSSMMSSSOOBBEEEEEEEHYYYYYYYYYYYYYNNO.',
    '...OOSSSSOOOBBOEEEEEEEHYYYYYYYYYYYYYNNO.',
    '...OBBBBBBOBBBOEEEEEEEHYYYYYYYYYYYYYNNO.',
    '..OBBBBBBBBBBOOEEEEEEEHYYYYYYYYYYYYYNNO.',
    '.OBOBBBBBBOBO.OEEEEEEEHYYYYYYYYYYYYYNNO.',
    '.OSOBBBBBBOSO.OEEEEEEEHYYYYYYYYYYYYYNNO.',
    '..O.OLLLLO.O..OEEEEEEEHYYYYYYYYYYYYYNNO.',
    '....OLOOLO....OEEEEEEEHYYYYYYYYYYYYYNNO.',
    '....OO..OO....OEEEEEEEHCCCCCCCCCCCCCNNO.',
    '..............OEEOOOOOOOOOOOOOOOOOOOOO..'
  ],
  '課': [
    // 黑板上寫著 1+1=2：上課
    '.OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO.',
    'ONNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNO',
    'ONNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNO',
    'ONNggggggggggggggggggggggggggggNNO',
    'ONNggggggggggggggggggggggggggggNNO',
    'ONNggggggggggggggggggggggggggggNNO',
    'ONNggggWgggggggggWggggggggWWgggNNO',
    'ONNgggWWggggWgggWWgggWWWggggWggNNO',
    'ONNggggWgggWWWgggWggggggggggWggNNO',
    'ONNggggWggggWggggWgggWWWgggWgggNNO',
    'ONNggggWgggggggggWggggggggWggggNNO',
    'ONNgggWWWgggggggWWWgggggggWWWggNNO',
    'ONNggggggggggggggggggggggggggggNNO',
    'ONNggggggggggggggggggggggggggggNNO',
    'ONNggggggggggggggggggggggggggggNNO',
    'ONNggggggggggggggggggggggggggggNNO',
    'ONNggggggggggggggggggggggggggggNNO',
    'ONNNNNNNNNWWWWNNNNNNNNNNNNNNNNNNNO',
    'ONNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNO',
    '.OOOONOOOOOOOOOOOOOOOOOOOOOONOOOO.',
    '....ONO....................ONO....',
    '....ONO....................ONO....',
    '....ONO....................ONO....',
    '.....O......................O.....'
  ],
  '找': [
    // 放大鏡和紅色問號：找一找
    '................................',
    '.......OOOOOOOO..........OOOO...',
    '......OLLLLLLLLO........ORRRRO..',
    '.....OLLLLLLLLLLO......ORROORRO.',
    '....OLLLBBBBBBLLLO......OO.ORRO.',
    '...OLLBBWBBBBBBBLLO.......ORRO..',
    '..OLLLBWWWBBBBBBLLLO.....ORRO...',
    '..OLLBWWWWWBBBBBBLLO.....ORRO...',
    '..OLLBBWWWBBBBBBBLLO......OO....',
    '..OLLBBBWBBBBBBBBLLO.....ORRO...',
    '..OLLBBBBBBBBBBBBLLO.....ORRO...',
    '..OLLBBBBBBBBBBBBLLO......OO....',
    '..OLLBBBBBBBBBBBBLLO............',
    '..OLLLBBBBBBBBBBLLLO............',
    '...OLLBBBBBBBBBBLLO.............',
    '....OLLLBBBBBBLLNNO.............',
    '.....OLLLLLLLLLNNNNO............',
    '......OLLLLLLLLONNNNO...........',
    '.......OOOOOOOO.ONNNNO..........',
    '.................ONNNNO.........',
    '..................ONNNNO........',
    '..................ONNNNNO.......',
    '...................ONNNNNO......',
    '....................ONNNNO......',
    '.....................ONNO.......',
    '......................OO........'
  ],
  '心': [
    // 紅色的愛心：愛心
    '.....OOOOOO......OOOOOO.....',
    '....ORRRRRRO....ORRRRRRO....',
    '...OORRRRRROO..OORRRRRROO...',
    '..ORRRRRRRRRROORRRRRRRRRRO..',
    '.OORRWWRRRRRROORRRRRRRRRROO.',
    'ORRRWWRRRRRRRRRRRRRRRRRRRRRO',
    'ORRRWRRRRRRRRRRRRRRRRRRRRRRO',
    'ORRRRRRRRRRRRRRRRRRRRRRRRRRO',
    'ORRRRRRRRRRRRRRRRRRRRRRRRRRO',
    'ORRRRRRRRRRRRRRRRRRRRRRRRRRO',
    'ORRRRRRRRRRRRRRRRRRRRRRRRRRO',
    '.OORRRRRRRRRRRRRRRRRRRRRROO.',
    '..ORRRRRRRRRRRRRRRRRRRRRRO..',
    '...OORRRRRRRRRRRRRRRRRROO...',
    '....ORRRRRRRRRRRRRRRRRRO....',
    '.....OORRRRRRRRRRRRRROO.....',
    '......ORRRRRRRRRRRRRRO......',
    '.......OORRRRRRRRRROO.......',
    '........ORRRRRRRRRRO........',
    '.........OORRRRRROO.........',
    '..........ORRRRRRO..........',
    '...........OORROO...........',
    '............ORRO............',
    '.............OO.............'
  ],
  '人': [
    // 大人旁邊站著小朋友：大人
    '..............................',
    '......OOOO....................',
    '....OOHHHHOO..................',
    '...OHHHHHHHHO.................',
    '..OHHHHHHHHHHO................',
    '..OHHSSSSSSHHO................',
    '..OHSSSSSSSSHO................',
    '..OSSKSSSSKSSO................',
    '..OSSKSSSSKSSO................',
    '..OSPSSSSSSPSO......OOOO......',
    '...OSSSMMSSSO.....OOHHHHOO....',
    '....OOSSSSOO.....OHHHHHHHHO...',
    '....ObbbbbbO....OHHHHHHHHHHO..',
    '...ObbbbbbbbO...OHHSSSSSSHHO..',
    '..ObObbbbbbObO..OHSSSSSSSSHO..',
    '..OSObbbbbbOSO..OSSKSSSSKSSO..',
    '...ObbbbbbbbO...OSSKSSSSKSSO..',
    '..ObObbbbbbObO..OSPSSSSSSPSO..',
    '...O.OLLLLO.O....OSSSMMSSSO...',
    '.....OLOOLO.......OOSSSSOO....',
    '.....OLOOLO.......OEEEEEEO....',
    '.....OLOOLO......OEEEEEEEEO...',
    '.....OLOOLO.....OEOEEEEEEOEO..',
    '.....OO..OO.....OSOEEEEEEOSO..',
    '.................O.OLLLLO.O...',
    '...................OLOOLO.....',
    '...................OO..OO.....',
    '..............................'
  ],
  '兩': [
    // 兩顆蘋果和數字 2：兩個
    '.....................OObbbbbbbbOO.',
    '....................ObbbbOOOObbbbO',
    '....................ObbbbO..ObbbbO',
    '.....OOO.......OOO...OOOO...ObbbbO',
    '....ONGGO.....ONGGO........OObbbbO',
    '...OONOGO....OONOGO.......ObbbbOO.',
    '..ORRRRO....ORRRRO.......OObbbbO..',
    '.ORWRRRRO..ORWRRRRO.....ObbbbOO...',
    'ORRRRRRRROORRRRRRRRO...OObbbbO....',
    'ORRRRRRRROORRRRRRRRO..ObbbbOO.....',
    'ORRRRRRRROORRRRRRRRO.OObbbbO......',
    'ORRRRRRRROORRRRRRRROObbbbOO.......',
    '.ORRRRRRO..ORRRRRRO.ObbbbOOOOOOOO.',
    '..OOOOOO....OOOOOO..ObbbbbbbbbbbbO',
    '....................ObbbbbbbbbbbbO',
    '.....................OOOOOOOOOOOO.'
  ],
  '隻': [
    // 狗狗的臉：一隻狗
    '............................',
    '............................',
    '..........OOOOOOOO..........',
    '....O...OOEEEEEEEEOO...O....',
    '..OONOOOEEEEEEEEEEEEOOONOO..',
    '.ONNNNNEEEEEEEEEEEEEENNNNNO.',
    'ONNNNNNNEEEEEEEEEEEENNNNNNNO',
    'ONNNNNNNEEEEEEEEEEEENNNNNNNO',
    'ONNNNNNNEEEEEEEEEEEENNNNNNNO',
    'ONNNNNNNKKKEEEEEEKKKNNNNNNNO',
    'ONNNNNNNKWKEEEEEEKWKNNNNNNNO',
    'ONNNNNNNKKKCCCCCCKKKNNNNNNNO',
    'ONNNNNNNEECCCKKCCCEENNNNNNNO',
    'ONNNNNNNECCCKLKKCCCENNNNNNNO',
    '.ONNNNNNECCCKKKKCCCENNNNNNO.',
    '.ONNNNNNECCCCKKCCCCENNNNNNO.',
    '..ONNNNEECCCCCKCCCCEENNNNO..',
    '...ONNEEECCCKKCKKCCEEENNO...',
    '....OOOEECCCCcccCCCEEOOO....',
    '.......OEECCCcccCCEEO.......',
    '........OOECCCcCCEOO........',
    '..........OOOOOOOO..........',
    '............................',
    '............................'
  ],
  '青': [
    // 綠油油的草：青草
    '................................',
    '................................',
    '...O..................O.........',
    '..OGO.O..............OGOO.......',
    '...OGOgO..O..........OGOgO..O...',
    '...OGOgO.OGO.O.......OGOgO.OGO..',
    '...OGOgO.OGOOgO.O....OGOOgOGO...',
    '..OOGOOgOGO.OgOOGO..OOGOOgOGO...',
    '.OgOGOOgOGO.OgOOGO.OgOGOOgOGO...',
    '.OgOGOOgOGO.OgOOGO.OgOOGOgOOGO..',
    '.OgOOGOgOOGOgO.OGOOgO.OGOgOOGO..',
    'OgO.OGOgOOGOgO.OGOOgO.OGOgOOGO..',
    'OgOOOGOgOOGOgOOOGOOgOOOGOOgOGOOO',
    'GgGGGGGGgGGGGgGGGGGgGGGGGGgGGGGG',
    'GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG',
    'gggggggggggggggggggggggggggggggg',
    'gggggggggggggggggggggggggggggggg',
    'gggggggggggggggggggggggggggggggg'
  ]
};


function makePictureCanvas(name, maxWidth, maxHeight) {
  // 把 PIXEL_PICTURES 裡叫做 name 的圖畫在一張新的小畫布上，然後回傳這張畫布
  //   maxWidth、maxHeight：圖最大可以多寬、多高（像素）
  const picture = PIXEL_PICTURES[name];
  const width = picture[0].length;
  // 圖有幾格寬
  const height = picture.length;
  // 圖有幾格高
  let cellSize = Math.floor(Math.min(maxWidth / width, maxHeight / height, 7));
  // 一格要畫幾像素：放得下的最大整數（最多 7）。用整數，每一格才會一樣大、邊緣才會清楚
  if (cellSize < 1) {
    cellSize = 1;
  }
  const ratio = window.devicePixelRatio || 1;
  // 手機螢幕的像素倍數（通常是 2 或 3），畫布要放大這麼多倍才不會糊
  const canvas = document.createElement('canvas');
  canvas.style.width = width * cellSize + 'px';
  canvas.style.height = height * cellSize + 'px';
  // 看起來的大小
  canvas.width = width * cellSize * ratio;
  canvas.height = height * cellSize * ratio;
  // 實際的像素
  const context = canvas.getContext('2d');
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  for (let row = 0; row < height; row++) {
    for (let col = 0; col < width; col++) {
      const letter = picture[row][col];
      if (letter === '.') {
        continue;
        // 透明的格子不用畫
      }
      context.fillStyle = PICTURE_COLORS[letter];
      context.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
      // 一格畫一個方塊
    }
  }
  return canvas;
}



// ---------- 按鈕上的小圖示（取代 emoji） ----------
// 顏色一樣用上面的 PICTURE_COLORS

const PIXEL_ICONS = {
  soundOn: [
    // 音效開：喇叭和藍色的聲波
    '.....OO.........',
    '....OWO....b....',
    '...OWWO.....b...',
    'OOOWWWO.b....b..',
    'OWWWWWO..b...b..',
    'OWWWWWO..b...b..',
    'OWWWWWO..b...b..',
    'OWWWWWO..b...b..',
    'OOOWWWO.b....b..',
    '...OWWO.....b...',
    '....OWO....b....',
    '.....OO.........'
  ],
  soundOff: [
    // 音效關：喇叭和紅色的叉叉
    '.....OO.........',
    '....OWO.........',
    '...OWWO.........',
    'OOOWWWO..RR..RR.',
    'OWWWWWO...RRRR..',
    'OWWWWWO....RR...',
    'OWWWWWO...RRRR..',
    'OWWWWWO..RR..RR.',
    'OOOWWWO.........',
    '...OWWO.........',
    '....OWO.........',
    '.....OO.........'
  ],
  map: [
    // 地圖：藏寶圖（樹、小路、紅色叉叉、水）
    'OOOOOOOOOOOOOOOO',
    'OCCCCCCCCCCCCCCO',
    'OCGGCCCCCCRCCRCO',
    'OGGGGCCCCCCRRCCO',
    'OCGGCCCCCCCRRCCO',
    'OCCNCCCCCCRCCRCO',
    'OCCCCCCCCHCCCCCO',
    'OCCCCCCCHCCCCCCO',
    'OCCCCCHCCCCCCBBO',
    'OCHCHCCCCCCCBBBO',
    'OCCCCCCCCCCBBBBO',
    'OOOOOOOOOOOOOOOO'
  ],
  rod: [
    // 釣魚：釣竿和紅色的魚鉤
    '...........OO...',
    '..........ONNOQ.',
    '.........ONNO.Q.',
    '........ONNO..Q.',
    '.......ONNO...Q.',
    '......ONNO....Q.',
    '.....ONNO.....Q.',
    '..OOONNO......Q.',
    '.OQQONO.....R.R.',
    '.OQQOO......R.R.',
    'ONNOO.......RRR.',
    'OOO.............'
  ],
  book: [
    // 記錄本：打開的書
    '.OOOOOO..OOOOOO.',
    'OWWWWWWOOWWWWWWO',
    'OWQQQQWOOWQQQQWO',
    'OWWWWWWOOWWWWWWO',
    'OWQQQQWOOWQQQQWO',
    'OWWWWWWOOWWWWWWO',
    'OWQQQWWOOWQQQQWO',
    'OWWWWWWOOWWWWWWO',
    'OBBBBBBOOBBBBBBO',
    '.OOOOOOOOOOOOOO.'
  ],
  player: [
    // 玩家：小朋友的頭像
    '....OOOOOO....',
    '...OHHHHHHO...',
    '..OHHHHHHHHO..',
    '..OHSSSSSSHO..',
    '..OSSKSSKSSO..',
    '..OSPSSSSPSO..',
    '...OSSMMSSO...',
    '....OOSSOO....',
    '..OOBBBBBBOO..',
    '.OBBBBBBBBBBO.',
    '.OBBBBBBBBBBO.',
    '.OOOOOOOOOOOO.'
  ],
  sparkle: [
    // 閃亮：複習完成、釣到金色的魚
    '......O.......',
    '.....OYO......',
    '.....OYO...O..',
    '..OOOYYYOOOYO.',
    '.OYYYYYYYYOYO.',
    '..OOOYYYOO.O..',
    '.....OYO......',
    '.....OYO..O...',
    '......O..OYO..',
    '.........OYO..',
    '..O....OOYYYOO',
    '.OYO....OOYOO.',
    '..O.......YO..',
    '.........OO...'
  ],
  party: [
    // 拉炮：長大了、解鎖新地點、釣到魚
    '..R.....B..Y..',
    '.....G........',
    '.Y.......R....',
    '......B....G..',
    '...R......Y...',
    '........G.....',
    '.....OOOO..B..',
    '....OEEEEO....',
    '...OEYEEO..R..',
    '..OEEEYO......',
    '.OEYEEO...Y...',
    'OEEEYO........',
    'OOEEO.........',
    '.OOO..........'
  ],
  muscle: [
    // 加油的手臂：再試一次
    '........OOOO..',
    '.......OSSSSO.',
    '.......OSSSSO.',
    '........OSSO..',
    '..OOO...OSSO..',
    '.OSSSOO.OSSO..',
    'OSSSSSSOOSSO..',
    'OSSSSSSSSSSO..',
    'OBBSSSSSSSO...',
    'OBBOOOOOOO....',
    'OOO...........'
  ],
  pencil: [
    // 鉛筆：開始挑戰
    '..........OOO.',
    '.........OccO.',
    '........OOOOO.',
    '.......OYYYO..',
    '......OYYYO...',
    '.....OYYYO....',
    '....OYYYO.....',
    '...OYYYO......',
    '..OCCCO.......',
    '.OCCCO........',
    '.OKCO.........',
    'OKOO..........',
    'OO............'
  ],
  scene: [
    // 風景：場景的名字
    'OOOOOOOOOOOOOO',
    'OBBBBBBBBBYYBO',
    'OBBBBBBBBBYYBO',
    'OBBBBWBBBBBBBO',
    'OBBBWWWBBBBBBO',
    'OBBWWbbbBBBBBO',
    'OBbbbbbbbBBBBO',
    'OGGGGGGGGGGGGO',
    'OBBBBBBBBBBBBO',
    'ObbbbbbWWbbbbO',
    'OBBBBBBBBBBBBO',
    'OOOOOOOOOOOOOO'
  ],
  lock: [
    // 鎖頭：還沒解鎖
    '...OOOOOO...',
    '..OQQQQQQO..',
    '.OQO....OQO.',
    '.OQO....OQO.',
    '.OQO....OQO.',
    'OOOOOOOOOOOO',
    'OYYYYYYYYYYO',
    'OYYYYOOYYYYO',
    'OYYYYOOYYYYO',
    'OYYYYYOYYYYO',
    'OyyyyyyyyyyO',
    'OOOOOOOOOOOO'
  ],
  fishSmall: [
    // 小魚：白色的魚、小眼睛
    '....OOOOO........',
    '..OOWWWWWOO.....O',
    '.OWWWWWWWWWO...OO',
    'OWWKWWWWWWWWO.OWO',
    'OWWWWWWWWWWWWOWWO',
    'OWWWWWWWWWWWO.OWO',
    '.OWWWWWWWWWO...OO',
    '..OOWWWWWOO.....O',
    '....OOOOO........'
  ],
  fishMid: [
    // 中魚：圓滾滾的橘色魚
    '...OOOOOO.........',
    '.OOEEEEEEOO.....OO',
    'OEEEEEEEEEEO...OEO',
    'OEKEEEEEEEEEOOOEEO',
    'OEEEEEEEEEEEEEEEEO',
    'OEEEEEEEEEEEOOOEEO',
    '.OEEEEEEEEEO...OEO',
    '..OOEEEEEOO.....OO',
    '....OOOOO.........'
  ],
  fishBig: [
    // 大魚：灰色的鯊魚
    '..........OO..........',
    '.........OQO..........',
    '........OQQO..........',
    '.....OOOQQQQOOO.....OO',
    '...OOQQQQQQQQQQOO..OQO',
    '..OQQKQQQQQQQQQQQOOQQO',
    '.OQQQQQQQQQQQQQQQQQQQO',
    '..OOOWWWWWWWWWQQQOOQQO',
    '.OWWWWWWWWWWWWQQO..OQO',
    '..OOWWWWWWWWWQQO....OO',
    '....OOOOOWWOOOO.......',
    '........OWO...........',
    '........OO............'
  ],
  pin: [
    // 圖釘：你在這裡
    '...OOOO...',
    '..ORRRRO..',
    '.ORWRRRRO.',
    '.ORRRRRRO.',
    '.ORRRRRRO.',
    '..ORRRRO..',
    '...OQQO...',
    '...OQQO...',
    '....OO....',
    '....OO....'
  ],
  think: [
    // 想一想的臉：再想想看
    '.OOOO................',
    'OBBBBO.....OOOOOOO...',
    'OBOOBO....OYYYYYYYO..',
    '.O.OBO...OYOOYYYOYYO.',
    '..OBO...OYOYYOYYYOOYO',
    '..OBO...OYYYYYYYYYYYO',
    '..OOO..OYYYYKYYYYKYYY',
    '..OBO..OYYYYYYYYYYYYY',
    '..OOO..OYYYYYYYYYYYYY',
    '.......OYYYYYYYYYYYYY',
    '........OYYYYYYYYYYYO',
    '........OYYYYYOOYYYYO',
    '.........OYYYOYYOYYO.',
    '..........OYYYYYYYO..',
    '...........OOOOOOO...'
  ],
  star: [
    // 星星
    '......O......',
    '.....OYO.....',
    '.....OYO.....',
    '....OYYYO....',
    'OOOOOYYYOOOOO',
    '.OYYYYYYYYYO.',
    '..OYYYYYYYO..',
    '...OYYYYYO...',
    '...OYYOYYO...',
    '..OYYO.OYYO..',
    '..OOO...OOO..'
  ],
  replay: [
    // 再一次：再玩一次
    '....OOOOO.O.',
    '..OOGGGGGOGO',
    '.OGGOOOOOGGO',
    '.OGO....OGGO',
    'OGO....OGGGO',
    'OGO....OOOOO',
    'OGO.........',
    'OGO.....OGO.',
    '.OGO...OGGO.',
    '.OGGOOOOGO..',
    '..OOGGGGO...',
    '....OOOO....'
  ],
  point: [
    // 手指往右：請照著寫寫看
    '...OOOOOOOOO',
    'OOOSSSSSSSSO',
    'OBOSSSOOOOOO',
    'OBOSSSSSSO..',
    'OBOSSSSSSO..',
    'OBOSSSSSO...',
    'OOOOOOOOO...'
  ],
  arrowLeft: [
    // 往左的箭頭：返回
    '...OO.......',
    '..OHO.......',
    '.OHHOOOOOOO.',
    'OHHHHHHHHHHO',
    '.OHHOOOOOOO.',
    '..OHO.......',
    '...OO.......'
  ],
  arrowRight: [
    // 往右的箭頭：下一題
    '.......OO...',
    '.......OHO..',
    '.OOOOOOOHHO.',
    'OHHHHHHHHHHO',
    '.OOOOOOOHHO.',
    '.......OHO..',
    '.......OO...'
  ],
  open: [
    // 展開（往下的三角形）
    'OOOOOOO',
    'OCCCCCO',
    '.OCCCO.',
    '..OCO..',
    '...O...'
  ],
  closed: [
    // 收起（往右的三角形）
    'OO....',
    'OCOO..',
    'OCCCOO',
    'OCCCCO',
    'OCCCOO',
    'OCOO..',
    'OO....'
  ],
  fishSmallWhite: [
    // 小魚（木牌上用的，跟 fishSmall 一樣）
    '....OOOOO........',
    '..OOWWWWWOO.....O',
    '.OWWWWWWWWWO...OO',
    'OWWKWWWWWWWWO.OWO',
    'OWWWWWWWWWWWWOWWO',
    'OWWWWWWWWWWWO.OWO',
    '.OWWWWWWWWWO...OO',
    '..OOWWWWWOO.....O',
    '....OOOOO........'
  ],
  copy: [
    // 複製：兩張疊在一起的紙
    '....OOOOOOO.',
    '....OWWWWWO.',
    'OOOOOOOWWWO.',
    'OWWWWWOQQWO.',
    'OWQQQWOWWWO.',
    'OWWWWWOQQWO.',
    'OWQQQWOWWWO.',
    'OWWWWWOOOOO.',
    'OWQQWWO.....',
    'OWWWWWO.....',
    'OOOOOOO.....'
  ],
  chat: [
    // 傳訊息：綠色的對話框
    '.OOOOOOOOOO.',
    'OGGGGGGGGGGO',
    'OGWWGWWGWWGO',
    'OGGGGGGGGGGO',
    'OGGGGGGGGGGO',
    '.OOOGGOOOOO.',
    '...OGO......',
    '...OO.......'
  ],
  phone: [
    // 手機
    'OOOOOOOO',
    'OKKKKKKO',
    'OBBBBBBO',
    'OBWBBBBO',
    'OBBBBWBO',
    'OBBBBBBO',
    'OBBWBBBO',
    'OBBBBBBO',
    'OKKKKKKO',
    'OKKWWKKO',
    'OOOOOOOO'
  ],
  paste: [
    // 貼上：夾板上有一張紙
    '...OOOO...',
    'OOOOQQOOOO',
    'ONNOOOONNO',
    'ONWWWWWWNO',
    'ONWQQQQWNO',
    'ONWWWWWWNO',
    'ONWQQQWWNO',
    'ONWWWWWWNO',
    'ONNNNNNNNO',
    'OOOOOOOOOO'
  ],
  gear: [
    // 設定：灰色的齒輪
    '.....OOO.....',
    '..OO.OQO.OO..',
    '.OQQOOQOOQQO.',
    '.OQQQQQQQQQO.',
    '..OQQOOOQQO..',
    'OOOQOWWWOQOOO',
    'OQQQOWWWOQQQO',
    'OOOQOWWWOQOOO',
    '..OQQOOOQQO..',
    '.OQQQQQQQQQO.',
    '.OQQOOQOOQQO.',
    '..OO.OQO.OO..',
    '.....OOO.....'
  ],
  save: [
    // 存檔：藍色的磁碟片
    'OOOOOOOOOOOOO.',
    'OBBOQQQQQOBBBO',
    'OBBOQQQOQOBBBO',
    'OBBOQQQOQOBBBO',
    'OBBOQQQQQOBBBO',
    'OBBBOOOOOBBBBO',
    'OBBBBBBBBBBBBO',
    'OBBWWWWWWWWBBO',
    'OBBWQQQQQQWBBO',
    'OBBWWWWWWWWBBO',
    'OBBWQQQQWWWBBO',
    'OBBWWWWWWWWBBO',
    'OOOOOOOOOOOOOO'
  ],
  shrimpSmallWhite: [
    // 蝦子（木牌上用的，白色線條）
    'O................',
    '.O...OOOOOO......',
    '..OOOWWWWWWOO....',
    '.OWKWWWWWWWWWO...',
    'OWWWWWWWWWWWWWO..',
    '.OWWWWWWWWWWWWWOO',
    '..OOWWWWWWWWOOWWO',
    '...OOOOOOOOO.OOOO',
    '..O.O.O.O.O......'
  ],
  snailSmallWhite: [
    // 螺（木牌上用的，白色線條）
    '..............O.',
    '.............OWO',
    '...........OOWWO',
    '.........OOWWWWO',
    'O.O....OOWWWWWWO',
    '.O...OOWWWWWWWWO',
    '.OOOOWWWWWWWWWO.',
    'OWKOWWWWWWWWWO..',
    'OOOOOOOOOOOOOO..'
  ],
  frogSmallWhite: [
    // 青蛙（木牌上用的，白色線條）
    '.OOO.....OOO.',
    'OWKWO...OWKWO',
    'OWWWOOOOOWWWO',
    'OWWWWWWWWWWWO',
    'OWOWWWWWWWOWO',
    'OWWOOOOOOOWWO',
    '.OWWWWWWWWWO.',
    'OWOOOOOOOOOWO',
    'OO.........OO'
  ]
};

const iconImageCache = {};
// 畫好的小圖示先存起來，同一個圖示不用每次重畫

function iconHTML(name, width) {
  // 回傳一段 HTML：<img> 小圖示，可以直接放進按鈕的文字裡，例如 '回去釣魚 ' + iconHTML('rod')
  // 圖示的大小跟著旁邊的字變（CSS 的 .pixel-icon 在 game-style.css 裡）
  // width（可以不寫）：指定圖示要多寬（像素），高度照比例，例如 iconHTML('fishBig', 56)
  if (!iconImageCache[name]) {
    const sprite = PIXEL_ICONS[name];
    const cellSize = 4;
    // 先用一格 4 像素畫好，再用 CSS 縮放（縮放時保持方塊清楚，不會糊掉）
    const canvas = document.createElement('canvas');
    canvas.width = sprite[0].length * cellSize;
    canvas.height = sprite.length * cellSize;
    const context = canvas.getContext('2d');
    for (let row = 0; row < sprite.length; row++) {
      for (let col = 0; col < sprite[row].length; col++) {
        const letter = sprite[row][col];
        if (letter !== '.') {
          context.fillStyle = PICTURE_COLORS[letter];
          context.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
        }
      }
    }
    iconImageCache[name] = canvas.toDataURL();
    // toDataURL：把畫布變成一張圖片的網址，<img> 就可以直接用
  }
  let style = '';
  if (width) {
    style = ' style="width: ' + width + 'px; height: auto"';
    // 指定寬度時，高度自動照比例
  }
  return '<img class="pixel-icon" alt=""' + style + ' src="' + iconImageCache[name] + '">';
}

function fillIcons() {
  // 網頁上寫了 <span data-icon="rod"></span> 的地方，自動放進對應的小圖示
  const spots = document.querySelectorAll('[data-icon]');
  for (let i = 0; i < spots.length; i++) {
    spots[i].innerHTML = iconHTML(spots[i].getAttribute('data-icon'));
  }
}

function signIconName(character) {
  // 關卡木牌上的小圖示：這個字是魚、蝦子、螺還是青蛙，就畫那一種（creatureOf 在 game-data.js 裡）
  if (character === null || typeof creatureOf !== 'function') {
    return 'fishSmallWhite';
    // 沒有指定字（例如直接打開關卡）：用小魚
  }
  const creature = creatureOf(character);
  if (creature === 'shrimp') {
    return 'shrimpSmallWhite';
  }
  if (creature === 'snail') {
    return 'snailSmallWhite';
  }
  if (creature === 'frog') {
    return 'frogSmallWhite';
  }
  return 'fishSmallWhite';
}

document.addEventListener('DOMContentLoaded', fillIcons);
// 網頁載入完成時執行一次
