/* =========================================================
   LE SSERAFIM — FEARNOT TAIWAN 全站共用資料庫
   收錄 16 張主要發行（55 首原創曲目）、跨界合作單曲、5 位成員檔案、
   25 首官方應援歌單與台灣歷次來台演出紀錄（均已查核確認）
   ========================================================= */
(function (global) {
  'use strict';

  // 1. 完整 16 張主要發行、55 首原創曲目（依發行時間排序）
  const albums = [
    {
      key: 'fearless',
      shortName: 'FEARLESS',
      title: 'FEARLESS',
      year: '2022',
      releaseDate: '2022.05.02',
      category: 'kr-album',
      meta: '01 // 1ST MINI ALBUM · 2022.05.02',
      cover: 'images/album_fearless.jpg',
      vinylColor: '#1f1f1f',
      subtitle: 'LE SSERAFIM 正式出道迷你一輯，以俐落編舞與無畏姿態宣告登場。',
      tracks: [
        { id: 't01', num: '01', name: 'The World Is My Oyster', isTitle: false, desc: '三國語言旁白交織時尚伸展台節奏，宣告「世界屬於我」的霸氣開場曲。' },
        { id: 't02', num: '02', name: 'FEARLESS', isTitle: true, fanchantId: 'fc01', desc: '洗腦俐落的貝斯旋律，唱出不被過往束縛、無所畏懼前行的自信宣言。' },
        { id: 't03', num: '03', name: 'BLUE FLAME', isTitle: false, fanchantId: 'fc02', desc: '清涼輕快的迪斯可貝斯線，金采源與許允眞參與作詞的人氣收錄曲。' },
        { id: 't04', num: '04', name: 'The Great Mermaid', isTitle: false, fanchantId: 'fc03', desc: '翻轉美人魚童話視角，展現不願妥協、要將夢想握在手心的野心。' },
        { id: 't05', num: '05', name: 'Sour Grapes', isTitle: false, desc: '溫柔吉他旋律描寫對愛情既期待又怕受傷的心情，音源長紅代表作。' }
      ]
    },
    {
      key: 'antifragile',
      shortName: 'ANTIFRAGILE',
      title: 'ANTIFRAGILE',
      year: '2022',
      releaseDate: '2022.10.17',
      category: 'kr-album',
      meta: '02 // 2ND MINI ALBUM · 2022.10.17',
      cover: 'images/album_antifragile.jpg',
      vinylColor: '#b8251e',
      subtitle: '迷你二輯，傳達「面對越強的考驗與衝擊，反而越堅不可摧」的核心信念。',
      tracks: [
        { id: 't06', num: '01', name: 'The Hydra', isTitle: false, desc: '以多頭蛇神話比喻越挫越勇的生命力，氣場十足的暗黑序曲。' },
        { id: 't07', num: '02', name: 'ANTIFRAGILE', isTitle: true, fanchantId: 'fc04', desc: '極具律動感的拉丁節拍與標誌性貓咪肌肉舞，讓全球人氣直線飆升。' },
        { id: 't08', num: '03', name: 'Impurities', isTitle: false, fanchantId: 'fc05', desc: '細膩柔和的節奏藍調，許允眞參與創作，訴說所有傷痕與不完美都是成長留下的勳章。' },
        { id: 't09', num: '04', name: 'No Celestial', isTitle: false, fanchantId: 'fc06', desc: '爽快熱血的龐克搖滾曲風，直率宣告自己不是完美天使而是真實的凡人。' },
        { id: 't10', num: '05', name: 'Good Parts (when the quality is bad but I am)', isTitle: false, desc: '宮脇咲良與許允眞參與創作，溫柔擁抱自己的不完美，極具療癒力。' }
      ]
    },
    {
      key: 'fearless-jp',
      shortName: 'FEARLESS (JP)',
      title: 'FEARLESS - Japan 1st Single',
      year: '2023',
      releaseDate: '2023.01.25',
      category: 'jp-release',
      meta: '03 // JAPAN 1ST SINGLE · 2023.01.25',
      cover: 'images/album_fearless.jpg',
      vinylColor: '#4a5568',
      subtitle: '日本正式出道單曲，收錄首支日語原創歌曲〈Choices〉（2023.01.08 先行公開）。',
      tracks: [
        { id: 't54', num: '01', name: 'Choices', isTitle: true, desc: 'LE SSERAFIM 首支日語原創曲，亦為日劇《三千圓的用法》主題曲，以溫柔旋律陪伴每個選擇的瞬間。' }
      ]
    },
    {
      key: 'unforgiven',
      shortName: 'UNFORGIVEN',
      title: 'UNFORGIVEN',
      year: '2023',
      releaseDate: '2023.05.01',
      category: 'kr-album',
      meta: '04 // 1ST STUDIO ALBUM · 2023.05.01',
      cover: 'images/album_unforgiven.jpg',
      vinylColor: '#c73a1b',
      subtitle: '首張正規專輯收錄之 7 首全新曲目，打破既定框架、開拓屬於自己的道路。',
      tracks: [
        { id: 't11', num: '01', name: 'Burn the Bridge', isTitle: false, desc: '以破釜沉舟的姿態揭開正規專輯全新篇章，象徵五人攜手跨越界線。' },
        { id: 't12', num: '02', name: 'UNFORGIVEN (feat. Nile Rodgers)', isTitle: true, fanchantId: 'fc07', desc: '取樣經典西部電影配樂並攜手傳奇吉他手 Nile Rodgers 合作，展現走自己路的霸氣宣言。' },
        { id: 't13', num: '03', name: 'No-Return (Into the unknown)', isTitle: false, fanchantId: 'fc08', desc: '明快奔放的冒險舞曲，唱出踏入未知領域前的雀躍與期待。' },
        { id: 't14', num: '04', name: 'Eve, Psyche & the Bluebeard\'s wife', isTitle: false, fanchantId: 'fc09', desc: '憑藉極具中毒性的 Jersey Club 節拍與張力十足的編舞席捲全球的爆紅神曲。' },
        { id: 't15', num: '05', name: 'FEARNOT (Between you, me and the lamppost)', isTitle: false, desc: '五位成員全員參與作詞、許允眞參與製作，獻給 FEARNOT 最真摯的粉絲曲。' },
        { id: 't16', num: '06', name: 'Flash Forward', isTitle: false, desc: '復古輕快的合成器流行曲，表達即便預見結局仍願勇敢去愛的直率。' },
        { id: 't17', num: '07', name: 'Fire in the belly', isTitle: false, fanchantId: 'fc10', desc: '熱情如嘉年華般的拉丁舞曲，也是演唱會安可全場最嗨的壓軸神曲。' }
      ]
    },
    {
      key: 'bastions',
      shortName: 'BASTIONS OST',
      title: 'BASTIONS OST Part.4',
      year: '2023',
      releaseDate: '2023.06.09',
      category: 'single-ost',
      meta: '05 // ANIMATION OST · 2023.06.09',
      cover: 'images/album_bastions.jpg',
      vinylColor: '#2466a8',
      subtitle: '3D 動畫《BASTIONS》原聲帶 Part.4，展現充滿力量與守護信念的聲線。',
      tracks: [
        { id: 't18', num: '01', name: 'Guardian', isTitle: true, desc: '節奏明快且具正向能量的動畫原聲帶主題曲，唱出勇敢守護彼此的堅定心意。' }
      ]
    },
    {
      key: 'unforgiven-jp',
      shortName: 'UNFORGIVEN (JP)',
      title: 'UNFORGIVEN - Japan 2nd Single',
      year: '2023',
      releaseDate: '2023.08.23',
      category: 'jp-release',
      meta: '06 // JAPAN 2ND SINGLE · 2023.08.23',
      cover: 'images/album_unforgiven_jp.jpg',
      vinylColor: '#7a4f8a',
      subtitle: '第二張日語單曲收錄之日語原創曲，由日本創作歌手 imase 量身打造。',
      tracks: [
        { id: 't19', num: '01', name: 'Jewelry (Prod. imase)', isTitle: true, desc: '由日本創作歌手 imase 製作，輕快復古且帶有閃耀質感的城市流行（City Pop）舞曲。' }
      ]
    },
    {
      key: 'perfect-night',
      shortName: 'Perfect Night',
      title: 'Perfect Night',
      year: '2023',
      releaseDate: '2023.10.27',
      category: 'single-ost',
      meta: '07 // 1ST ENGLISH SINGLE · 2023.10.27',
      cover: 'images/album_perfect_night.jpg',
      vinylColor: '#b0488e',
      subtitle: '首支英文數位單曲，攜手《鬥陣特攻 2》聯動並橫掃韓國音源榜冠軍。',
      tracks: [
        { id: 't20', num: '01', name: 'Perfect Night', isTitle: true, fanchantId: 'fc11', desc: '許允眞參與作詞，輕快絲滑的車庫舞曲節奏，唱出與夥伴共度夜晚就足夠完美的療癒感。' }
      ]
    },
    {
      key: 'dresscode',
      shortName: 'Dresscode',
      title: 'Dresscode (Prod. imase)',
      year: '2023',
      releaseDate: '2023.11.19',
      category: 'jp-release',
      meta: '08 // JAPAN DIGITAL SINGLE · 2023.11.19',
      cover: 'images/album_dresscode.jpg',
      vinylColor: '#a66b28',
      subtitle: '再度攜手 imase 打造的日本電視台日劇《SEXY田中小姐》主題曲。',
      tracks: [
        { id: 't21', num: '01', name: 'Dresscode (Prod. imase)', isTitle: true, desc: '融合爵士與律動感十足的流行編曲，呼應劇中主角勇敢展現真實自我的魅力。' }
      ]
    },
    {
      key: 'easy',
      shortName: 'EASY',
      title: 'EASY',
      year: '2024',
      releaseDate: '2024.02.19',
      category: 'kr-album',
      meta: '09 // 3RD MINI ALBUM · 2024.02.19',
      cover: 'images/album_easy.jpg',
      vinylColor: '#9c7864',
      subtitle: '迷你三輯，褪去華麗光環，坦誠訴說自信背後的不安與無數汗水。',
      tracks: [
        { id: 't22', num: '01', name: 'Good Bones', isTitle: false, desc: '強烈硬搖滾吉他搭配三語旁白，直率回應外界審視的震撼序曲。' },
        { id: 't23', num: '02', name: 'EASY', isTitle: true, fanchantId: 'fc12', desc: '看似輕鬆寫意實則歷經千錘百鍊，憑藉絲滑律動首度打入 Billboard Hot 100。' },
        { id: 't24', num: '03', name: 'Swan Song', isTitle: false, fanchantId: 'fc13', desc: '以水面下奮力划水的天鵝比喻努力過程，多位成員參與作詞，優雅動人。' },
        { id: 't25', num: '04', name: 'Smart', isTitle: false, fanchantId: 'fc14', desc: '許允眞參與創作，充滿夏日度假風情的洗腦神曲，全球串流播放量驚人。' },
        { id: 't26', num: '05', name: 'We got so much', isTitle: false, desc: '許允眞與洪恩採參與作詞，感謝一路以來給予滿滿愛意的 FEARNOT。' }
      ]
    },
    {
      key: 'crazy',
      shortName: 'CRAZY',
      title: 'CRAZY',
      year: '2024',
      releaseDate: '2024.08.30',
      category: 'kr-album',
      meta: '10 // 4TH MINI ALBUM · 2024.08.30',
      cover: 'images/album_crazy.jpg',
      vinylColor: '#2b5cc4',
      subtitle: '迷你四輯，號召大家拋開顧慮、跟著電流節拍一起瘋狂一次！',
      tracks: [
        { id: 't27', num: '01', name: 'Chasing Lightning', isTitle: false, desc: '閃電般俐落的電子節拍揭開派對序幕，傳遞追逐悸動瞬間的衝動。' },
        { id: 't28', num: '02', name: 'CRAZY', isTitle: true, fanchantId: 'fc15', desc: '高能量浩室舞曲結合高難度 Voguing 舞蹈，將舞台化作電流四射的派對現場。' },
        { id: 't29', num: '03', name: '1-800-hot-n-fun', isTitle: false, fanchantId: 'fc16', desc: '早在《FEARNADA 2024》粉絲見面會搶先公開的派對搖滾曲，副歌全場大合唱氣氛炸裂。' },
        { id: 't30', num: '04', name: 'Pierrot', isTitle: false, fanchantId: 'fc17', desc: '取樣韓國經典金曲旋律，以叛逆俏皮的嘻哈風格唱出「一起笑著瘋狂」。' },
        { id: 't31', num: '05', name: 'Crazier', isTitle: false, desc: '由許允眞參與製作與詞曲創作的抒情曲，細膩安慰每個孤單的靈魂。' }
      ]
    },
    {
      key: 'crazy-jp',
      shortName: 'CRAZY (JP)',
      title: 'CRAZY - Japan 3rd Single',
      year: '2024',
      releaseDate: '2024.12.11',
      category: 'jp-release',
      meta: '11 // JAPAN 3RD SINGLE · 2024.12.11',
      cover: 'images/album_crazy_jp.jpg',
      vinylColor: '#3a5f82',
      subtitle: '第三張日語單曲收錄之日語原創曲，洋溢冬季星光般的溫暖氛圍。',
      tracks: [
        { id: 't32', num: '01', name: 'Star Signs', isTitle: true, desc: '帶有城市流行與柔和吉他音色的日語原創曲，描繪星座與彼此相遇的緣分。' }
      ]
    },
    {
      key: 'hot',
      shortName: 'HOT',
      title: 'HOT',
      year: '2025',
      releaseDate: '2025.03.14',
      category: 'kr-album',
      meta: '12 // 5TH MINI ALBUM · 2025.03.14',
      cover: 'images/album_hot.jpg',
      vinylColor: '#d9341a',
      subtitle: '迷你五輯，以流暢溫暖的新面貌宣告「即使未知結局，也要為所愛全力燃燒」。',
      tracks: [
        { id: 't33', num: '01', name: 'Born Fire', isTitle: false, desc: '描繪火焰燃起、化作灰燼再重生的生命循環，揭開專輯序幕。' },
        { id: 't34', num: '02', name: 'HOT', isTitle: true, fanchantId: 'fc18', desc: '融合搖滾吉他與復古迪斯可律動，許允眞參與創作，展現滾燙真摯的情感。' },
        { id: 't35', num: '03', name: 'Come Over', isTitle: false, fanchantId: 'fc19', desc: '攜手英國樂團 Jungle 跨國打造，復古迷幻的節奏讓人忍不住跟著搖擺。' },
        { id: 't36', num: '04', name: 'Ash', isTitle: false, desc: '許允眞參與創作，以空靈迷幻的合成器營造出在灰燼之中發現美麗的氛圍。' },
        { id: 't37', num: '05', name: 'So Cynical (Badum)', isTitle: false, desc: '許允眞、金采源與洪恩採共同參與創作，用輕快俏皮的節拍鼓勵勇敢去愛。' }
      ]
    },
    {
      key: 'different',
      shortName: 'DIFFERENT',
      title: 'DIFFERENT - Japan 4th Single',
      year: '2025',
      releaseDate: '2025.06.24',
      category: 'jp-release',
      meta: '13 // JAPAN 4TH SINGLE · 2025.06.24',
      cover: 'images/album_different.jpg',
      vinylColor: '#00807a',
      subtitle: '第四張日語單曲，首度以日語原創曲擔任主打（6/9 數位先行），並收錄星野源製作之 Netflix 主題曲。',
      tracks: [
        { id: 't38', num: '01', name: 'DIFFERENT', isTitle: true, fanchantId: 'fc20', desc: '首支日語原創主打歌，以時髦迪斯可放克（Disco-Funk）律動唱出擁抱與眾不同的自信魅力。' },
        { id: 't55', num: '02', name: 'Kawaii (Prod. Gen Hoshino)', isTitle: false, desc: '由日本音樂人星野源製作，並獲選為 Netflix 動畫影集《My Melody & Kuromi》主題曲。' }
      ]
    },
    {
      key: 'spaghetti',
      shortName: 'SPAGHETTI',
      title: 'SPAGHETTI',
      year: '2025',
      releaseDate: '2025.10.24',
      category: 'single-ost',
      meta: '14 // 1ST SINGLE ALBUM · 2025.10.24',
      cover: 'images/album_spaghetti.jpg',
      vinylColor: '#cf5318',
      subtitle: '首張韓語單曲專輯，以趣味十足的另類放克魅力與重量級合作引爆話題。',
      tracks: [
        { id: 't39', num: '01', name: 'SPAGHETTI (feat. j-hope of BTS)', isTitle: true, fanchantId: 'fc21', desc: '攜手 BTS 成員 j-hope 合作，宮脇咲良與許允眞參與創作，以另類放克流行展現讓人一聽上癮的洗腦魅力。' },
        { id: 't40', num: '02', name: 'Pearlies (My oyster is the world)', isTitle: false, desc: '呼應出道序曲並由許允眞參與創作，將歷經時間淬鍊而成的珍貴時刻化作珍珠獻給 FEARNOT。' }
      ]
    },
    {
      key: 'pureflow',
      shortName: 'PUREFLOW pt.1',
      title: 'PUREFLOW pt.1',
      year: '2026',
      releaseDate: '2026.05.22',
      category: 'kr-album',
      meta: '15 // 2ND STUDIO ALBUM · 2026.05.22',
      cover: 'images/album_pureflow.jpg',
      vinylColor: '#257099',
      subtitle: '第二張正規專輯（完整 11 首，先行曲〈CELEBRATION〉於 2026.04.24 搶先公開），成員參與詞曲創作幅度創下歷年新高。',
      tracks: [
        { id: 't41', num: '01', name: 'Pureflow', isTitle: false, desc: '正規二輯同名序曲，為整張專輯流暢揭開聽覺帷幕。' },
        { id: 't42', num: '02', name: 'BOOMPALA', isTitle: true, fanchantId: 'fc22', desc: '取樣經典名曲〈Macarena〉的拉丁浩室（Latin House）主打歌，以充滿狂歡張力的節拍點燃全場。' },
        { id: 't43', num: '03', name: 'CELEBRATION', isTitle: false, fanchantId: 'fc23', desc: '2026 年 4 月 24 日搶先公開的 Techno 風格先行單曲，洋溢自信慶典氛圍。' },
        { id: 't44', num: '04', name: 'Creatures', isTitle: false, desc: '結合流行搖滾質感與流暢人聲表現的口碑收錄曲，旋律抓耳且極具張力。' },
        { id: 't45', num: '05', name: 'iffy iffy', isTitle: false, desc: '輕快討喜的浩室舞曲節奏，展現成員率真活潑的舞台魅力。' },
        { id: 't46', num: '06', name: 'Need Your Company (우리 어떻게 더 사귈 수 있을까)', isTitle: false, desc: '許允眞參與創作，以與成員間深厚羈絆為靈感，真摯唱出想更加親近彼此的溫暖心意。' },
        { id: 't47', num: '07', name: 'Sonder', isTitle: false, desc: '細膩抒情流行曲，描繪意識到每個人背後都有深刻人生故事的情感共鳴。' },
        { id: 't48', num: '08', name: 'Saki (feat. Aliyah\'s Interlude)', isTitle: false, desc: '攜手 Aliyah\'s Interlude 跨界合作，時髦前衛的節奏讓人耳目一新。' },
        { id: 't49', num: '09', name: 'Irony', isTitle: false, fanchantId: 'fc24', desc: '極具律動反差感的人氣收錄曲，現場舞台表現力十足。' },
        { id: 't50', num: '10', name: 'Trust Exercise', isTitle: false, desc: '多位成員共同參與詞曲創作，唱出團隊與彼此間最堅定的信任。' },
        { id: 't51', num: '11', name: 'Liminal Space', isTitle: false, desc: '收錄成員日常互動與氛圍配樂的特別收尾音軌，作為邁向下一篇章的過渡。' }
      ]
    },
    {
      key: 'made-my-night',
      shortName: 'Made My Night',
      title: 'Made My Night',
      year: '2026',
      releaseDate: '2026.09.11',
      category: 'single-ost',
      meta: '16 // 2ND SINGLE ALBUM · 2026.09.11',
      cover: 'images/album_made_my_night.jpg',
      vinylColor: '#6d39a6',
      subtitle: '第二張單曲專輯，繼〈Perfect Night〉後二度攜手暴雪《鬥陣特攻》推出聯動 MV 與遊戲內主題活動。',
      tracks: [
        { id: 't52', num: '01', name: 'Made My Night', isTitle: true, fanchantId: 'fc25', desc: '全英語輕快 Dance-Pop 主打歌，描繪與特別對象盡情共舞的愉悅夜晚，MV 與《鬥陣特攻》聯動打造。' },
        { id: 't53', num: '02', name: 'AEIOU', isTitle: false, desc: '擁有強烈中毒性旋律的 House 舞曲，唱出毫不隱藏心意、直率投入的態度。' }
      ]
    }
  ];

  // 特別聯名合作單曲補充（供音樂室附註呈現）
  const specialCollabs = [
    {
      title: 'the NOISE (Contains a sample of 夜に駆ける)',
      partner: 'LE SSERAFIM × YOASOBI',
      date: '2025.09.26',
      note: '紀念 ZOZOTOWN 20 週年推出之跨界合作單曲，取樣 YOASOBI 代表作〈向夜晚奔去〉。'
    }
  ];

  // 2. 衍生全 55 首平面陣列（供歌曲世界盃與隨機抽歌共用）
  const allTracks = albums.flatMap(function (album, albumIdx) {
    return album.tracks.map(function (track, trackIdx) {
      return {
        id: track.id,
        num: track.num,
        title: track.name,
        album: album.title,
        albumKey: album.key,
        albumIdx: albumIdx,
        trackIdx: trackIdx,
        year: album.year,
        cover: album.cover,
        isTitle: track.isTitle,
        fanchantId: track.fanchantId || null,
        desc: track.desc
      };
    });
  });

  // 3. LE SSERAFIM 台灣演出重要足跡（2024–2026 已核實）
  const taiwanMilestones = [
    {
      date: '2024.01.27',
      venue: '台北小巨蛋',
      event: '《2024 超級巨星紅白藝能大賞》錄影（2/9 除夕播出）',
      note: '五人首度合體登台演出'
    },
    {
      date: '2025.07.19–20',
      venue: '林口體育館',
      event: '2025 TOUR \'EASY CRAZY HOT\' IN TAIPEI',
      note: '首度在台舉辦專場巡演，連開兩場'
    },
    {
      date: '2025.12.06',
      venue: '高雄國家體育場',
      event: '第 10 屆亞洲明星盛典（AAA 2025）',
      note: '首度南下高雄世運主場館獻唱'
    },
    {
      date: '2026.01.10',
      venue: '臺北大巨蛋',
      event: '第 40 屆金唱片獎（Golden Disc Awards）',
      note: '登大巨蛋舞台並於北捷獻聲歡迎廣播'
    },
    {
      date: '2026.11.14–15',
      venue: '林口體育館',
      event: '2026 TOUR \'PUREFLOW\' IN TAIPEI',
      note: '二度在台舉辦專場巡演，連開兩場'
    }
  ];

  // 4. 五位成員完整資料庫（依官方應援喊名順序）
  const members = [
    {
      slug: 'chaewon',
      order: '01',
      engName: 'KIM CHAEWON',
      chName: '金采源',
      krName: '김채원',
      biasOption: '金采源 KIM CHAEWON',
      birthday: '2000.08.01',
      zodiac: '獅子座',
      nation: '韓國（首爾江南區）',
      height: '約 164 cm',
      role: 'LEADER / 隊長',
      emoji: '🐯',
      photo: 'images/member_chaewon.jpg',
      ig: '@_chaechae_1',
      igUrl: 'https://www.instagram.com/_chaechae_1/',
      fimsName: 'KIMACHI (김아치)',
      fimsPhoto: 'images/fims_kimachi.jpg',
      fimsDesc: '想成為潮人的小獵豹（아기 치타），熱愛薄荷巧克力，結合采源名字與獵豹意象的酷帥角色。',
      bio: 'LE SSERAFIM 的隊長，畢業於翰林演藝藝術高等學校（2019 年），曾以限定女團 IZ*ONE 成員身分活動。舞台上以俐落精準的舞步、清亮穩定的音色與招牌短髮造型備受矚目，私下直率可愛的反差魅力深受粉絲喜愛。',
      tags: ['#隊長', '#清亮音色', '#俐落舞線', '#短髮代表', '#KIMACHI'],
      credits: '曾為 IZ*ONE 成員（2018–2021），並參與 Tori Kelly〈Spruce〉、JVKE〈Butterflies〉等跨國合作；於 LE SSERAFIM 參與《BLUE FLAME》、《FEARNOT》、《Swan Song》、《So Cynical (Badum)》及正規二輯《PUREFLOW pt.1》中 3 首作品之詞曲創作。',
      featuredCredits: [
        { label: 'BLUE FLAME', albumKey: 'fearless' },
        { label: 'FEARNOT', albumKey: 'unforgiven' },
        { label: 'Swan Song', albumKey: 'easy' },
        { label: 'So Cynical', albumKey: 'hot' },
        { label: 'PUREFLOW pt.1', albumKey: 'pureflow' }
      ]
    },
    {
      slug: 'sakura',
      order: '02',
      engName: 'SAKURA',
      chName: '宮脇咲良',
      krName: '사쿠라',
      biasOption: '宮脇咲良 SAKURA',
      birthday: '1998.03.19',
      zodiac: '雙魚座',
      nation: '日本（鹿兒島市）',
      height: '約 163 cm',
      role: 'ELDEST / 團內大姊',
      emoji: '🌸',
      photo: 'images/member_sakura.jpg',
      ig: '@39saku_chan',
      igUrl: 'https://www.instagram.com/39saku_chan/',
      fimsName: 'SAKKUKKU (사꾸꾸)',
      fimsPhoto: 'images/fims_sakkukku.jpg',
      fimsDesc: '一旦專注於興趣就停不下來的金手白貓（금손 고양이），反映咲良熱愛編織與手作的巧手特質。',
      bio: '擁有超過十年演藝歷練的資深成員，曾活躍於 HKT48、AKB48（兼任）與 IZ*ONE，因冷靜果斷與高度自律被粉絲敬稱為「宮脇專業」。舞台表現力細膩亮眼，私下熱愛電玩與毛線編織，巧手作品多次引發話題。',
      tags: ['#宮脇專業', '#金手編織職人', '#電玩愛好者', '#無畏的Kkura', '#SAKKUKKU'],
      credits: '主持個人網路綜藝《無畏的Kkura》展現出色反應力；於 LE SSERAFIM 參與《Good Parts (when the quality is bad but I am)》、《FEARNOT》、《Swan Song》與《SPAGHETTI》等歌曲創作。',
      featuredCredits: [
        { label: 'Good Parts', albumKey: 'antifragile' },
        { label: 'FEARNOT', albumKey: 'unforgiven' },
        { label: 'Swan Song', albumKey: 'easy' },
        { label: 'SPAGHETTI', albumKey: 'spaghetti' }
      ]
    },
    {
      slug: 'yunjin',
      order: '03',
      engName: 'HUH YUNJIN',
      chName: '許允眞',
      krName: '허윤진',
      biasOption: '許允眞 HUH YUNJIN',
      birthday: '2001.10.08',
      zodiac: '天秤座',
      nation: '美國（首爾出生／紐約成長）',
      height: '約 172 cm',
      role: 'VOCAL & SONGWRITER / 實力聲線・創作核心',
      emoji: '🐍',
      photo: 'images/member_yunjin.jpg',
      ig: '@jenaissante',
      igUrl: 'https://www.instagram.com/jenaissante/',
      fimsName: 'HEURIMONG (흐리몽)',
      fimsPhoto: 'images/fims_heurimong.jpg',
      fimsDesc: 'FIM\'S CLUB 中唯一的非動物角色，是從書本、電影與音符中汲取創作靈感的感性小幽靈。',
      bio: '英文名 Jennifer Huh，出生於韓國首爾、幼年移居美國紐約成長，具備古典聲樂訓練背景。除了渾厚具爆發力的唱功，更是團隊音樂敘事的核心創作者，並受邀成為美國錄音學院（Recording Academy）會員。',
      tags: ['#實力聲線', '#創作製作人', '#閱讀愛好者', '#個人自作曲', '#HEURIMONG'],
      credits: '發表《Raise y_our glass》、《I ≠ DOLL》、《love you twice》、《blessing in disguise》、《jellyfish》等個人單曲，並與 GroovyRoom、MAX、j-hope 合作；團體作品參與《BLUE FLAME》、《Impurities》、《Good Parts》、《FEARNOT》、《Perfect Night》、《Smart》、《Crazier》、《HOT》、《Ash》、《SPAGHETTI》、《Pearlies》及《PUREFLOW pt.1》中多達 8 首曲目創作。',
      featuredCredits: [
        { label: 'Impurities', albumKey: 'antifragile' },
        { label: 'Perfect Night', albumKey: 'perfect-night' },
        { label: 'Smart', albumKey: 'easy' },
        { label: 'Crazier', albumKey: 'crazy' },
        { label: 'HOT / Ash', albumKey: 'hot' },
        { label: 'Pearlies', albumKey: 'spaghetti' },
        { label: 'PUREFLOW pt.1', albumKey: 'pureflow' }
      ]
    },
    {
      slug: 'kazuha',
      order: '04',
      engName: 'KAZUHA',
      chName: '中村一葉',
      krName: '카즈하',
      biasOption: '中村一葉 KAZUHA',
      birthday: '2003.08.09',
      zodiac: '獅子座',
      nation: '日本（高知出生／大阪成長）',
      height: '約 170 cm',
      role: 'PERFORMANCE / 芭蕾底蘊・舞台線條',
      emoji: '🦢',
      photo: 'images/member_kazuha.jpg',
      ig: '@zuhazana',
      igUrl: 'https://www.instagram.com/zuhazana/',
      fimsName: 'ZUHARONG (즈하롱)',
      fimsPhoto: 'images/fims_zuharong.jpg',
      fimsDesc: '無論何時何地都散發無限正向能量的白色薩摩耶犬（무한긍정 사모예드），帶著治癒系微笑。',
      bio: '擁有長達 15 年專業芭蕾舞底子，曾赴荷蘭阿姆斯特丹的荷蘭國立芭蕾舞學院留學進修，隨後通過線上徵選赴韓追夢。憑藉修長柔軟的肢體線條、高難度抬腿編舞與自律鍛鍊的舞台張力驚豔眾人，低沉磁性的聲線極具辨識度。',
      tags: ['#15年芭蕾經歷', '#荷蘭國立芭蕾學院', '#自律健身', '#低音反差', '#ZUHARONG'],
      credits: '於 LE SSERAFIM 參與《FEARNOT (Between you, me and the lamppost)》、《Swan Song》以及《PUREFLOW pt.1》中《Trust Exercise》等 2 首歌曲創作，並多次在頒獎典禮帶來結合芭蕾與現代舞的個人舞台。',
      featuredCredits: [
        { label: 'FEARNOT', albumKey: 'unforgiven' },
        { label: 'Swan Song', albumKey: 'easy' },
        { label: 'Trust Exercise', albumKey: 'pureflow' }
      ]
    },
    {
      slug: 'eunchae',
      order: '05',
      engName: 'HONG EUNCHAE',
      chName: '洪恩採',
      krName: '홍은채',
      biasOption: '洪恩採 HONG EUNCHAE',
      birthday: '2006.11.10',
      zodiac: '天蠍座',
      nation: '韓國（首爾）',
      height: '約 169–170 cm',
      role: 'MAKNAE / 團內忙內',
      emoji: '🐣',
      photo: 'images/member_eunchae.jpg',
      ig: '@hhh.e_c.v',
      igUrl: 'https://www.instagram.com/hhh.e_c.v/',
      fimsName: 'HONGPPIPPI (홍삐삐)',
      fimsPhoto: 'images/fims_hongppippi.jpg',
      fimsDesc: '充滿勇氣的感性小雞（용기 있는 감성 병아리），更是官方設定的 FIM\'S CLUB 隊長！',
      bio: '於首爾成長的團內忙內，以極快的編舞消化速度與高挑舒展的舞台比例著稱，加入出道組時曾僅花兩小時便熟記整首編舞；台下開朗真誠的笑容充滿感染力，主持表現同樣亮眼。',
      tags: ['#團內忙內', '#編舞吸收王', '#音樂銀行MC', '#恩採的明星日記', '#HONGPPIPPI'],
      credits: '曾擔任 KBS《音樂銀行》固定主持人（2023–2024）與《恩採的明星日記》主持，並於 2023 KBS 演藝大賞獲獎；於 LE SSERAFIM 參與《FEARNOT》、《We got so much》、《So Cynical (Badum)》及《PUREFLOW pt.1》中 3 首作品創作。',
      featuredCredits: [
        { label: 'FEARNOT', albumKey: 'unforgiven' },
        { label: 'We got so much', albumKey: 'easy' },
        { label: 'So Cynical', albumKey: 'hot' },
        { label: 'PUREFLOW pt.1', albumKey: 'pureflow' }
      ]
    }
  ];

  // 5. 全部 25 首官方應援曲（已驗證可播放）
  const fanchants = [
    { id: 'fc01', title: 'FEARLESS', album: 'FEARLESS', year: '2022', cover: 'images/album_fearless.jpg', youtubeId: 'IAHhaE4E-_w', channel: '산 (ง`0´)ง', langType: '中文應援', tip: '前奏與副歌間奏喊成員序，副歌重點齊喊「FEARLESS」！' },
    { id: 'fc02', title: 'BLUE FLAME', album: 'FEARLESS', year: '2022', cover: 'images/album_fearless.jpg', youtubeId: '3GCO0s9boOo', channel: '醃蘿蔔片金采源台灣首站', langType: '中文空耳', tip: '節奏輕快，注意副歌「Will-o\'-the-wisp」後的拍點接喊。' },
    { id: 'fc03', title: 'The Great Mermaid', album: 'FEARLESS', year: '2022', cover: 'images/album_fearless.jpg', youtubeId: 'cdZieeRVMyg', channel: 'Golden Disc (JTBC)', langType: '典禮舞台', cheeringGuideId: 'hvhxUF8zOqI', cheeringGuideLabel: 'YouTube 中文空耳應援', tip: '副歌段落氣勢強烈，跟緊重低音鼓點喊出關鍵英文句。（本曲開場即為〈The Great Mermaid〉）' },
    { id: 'fc04', title: 'ANTIFRAGILE', album: 'ANTIFRAGILE', year: '2022', cover: 'images/album_antifragile.jpg', youtubeId: 'rGCEO8dDLoQ', channel: '醃蘿蔔片金采源台灣首站', langType: '中文空耳', tip: '現場最炸應援！「Anti-ti-ti-ti fragile」連音切記穩住節拍不搶拍。' },
    { id: 'fc05', title: 'Impurities', album: 'ANTIFRAGILE', year: '2022', cover: 'images/album_antifragile.jpg', youtubeId: 'mR6OOES5wDY', channel: '醃蘿蔔片金采源台灣首站', langType: '中文空耳', tip: '中板 R&B 律動，留白處輕巧補上應援，避免蓋過主歌細膩人聲。' },
    { id: 'fc06', title: 'No Celestial', album: 'ANTIFRAGILE', year: '2022', cover: 'images/album_antifragile.jpg', youtubeId: 'jMc-3YPp_FY', channel: '산 (ง`0´)ง', langType: '中文應援', tip: '龐克搖滾現場必嗨曲，副歌跟著電吉他重拍熱血接喊！' },
    { id: 'fc07', title: 'UNFORGIVEN', album: 'UNFORGIVEN', year: '2023', cover: 'images/album_unforgiven.jpg', youtubeId: 'dLDikZHeeNg', channel: '醃蘿蔔片金采源台灣首站', langType: '中文空耳', tip: '開頭吉他 Riff 結束後立刻接成員喊名，副歌尾音俐落收尾。' },
    { id: 'fc08', title: 'No-Return', album: 'UNFORGIVEN', year: '2023', cover: 'images/album_unforgiven.jpg', youtubeId: 't4OVs3SsCX0', channel: '산 (ง`0´)ง', langType: '中文空耳', tip: '輕快奔放的冒險感，副歌拍手與呼喊聲同步效果絕佳。' },
    { id: 'fc09', title: 'Eve, Psyche & the Bluebeard\'s wife', album: 'UNFORGIVEN', year: '2023', cover: 'images/album_unforgiven.jpg', youtubeId: 'hYAw1psfOVY', channel: '산 (ง`0´)ง', langType: '中文空耳', tip: '招牌「Boom, boom, boom」段落全場最震撼，注意 Jersey Club 五連拍！' },
    { id: 'fc10', title: 'Fire in the belly', album: 'UNFORGIVEN', year: '2023', cover: 'images/album_unforgiven.jpg', youtubeId: 'WmZi-o4D2b0', channel: 'NPOP 官方舞台', langType: '官方舞台', cheeringGuideId: 'glM9AkKLLVA', cheeringGuideLabel: 'YouTube 中文空耳應援', tip: '安可必嗨神曲！開頭金采源喊完「成為我的夥伴吧」後全場爆喊接歌！' },
    { id: 'fc11', title: 'Perfect Night', album: 'Perfect Night', year: '2023', cover: 'images/album_perfect_night.jpg', youtubeId: '6AOjwLeMKfk', channel: 'STUDIO CHOOM', langType: '4K 官方舞台', cheeringGuideId: 'eyIwll3sUUM', cheeringGuideLabel: 'YouTube 中文空耳應援', tip: '全英語輕快合唱曲，副歌「Ooh~」與「Girls\' night」全場大合唱最溫馨。' },
    { id: 'fc12', title: 'EASY', album: 'EASY', year: '2024', cover: 'images/album_easy.jpg', youtubeId: 'zvHuvq_CKc4', channel: '醃蘿蔔片金采源台灣首站', langType: '中文空耳', tip: '切分拍較多，建議先多練兩次副歌「Make it look easy」切點。' },
    { id: 'fc13', title: 'Swan Song', album: 'EASY', year: '2024', cover: 'images/album_easy.jpg', youtubeId: '3JVn5Z1d7so', channel: '醃蘿蔔片金采源台灣首站', langType: '中文空耳', tip: '優雅抒情氛圍，手燈隨拍子輕晃並柔和跟唱關鍵詞。' },
    { id: 'fc14', title: 'Smart', album: 'EASY', year: '2024', cover: 'images/album_easy.jpg', youtubeId: 'oLfpeoEsrmY', channel: '醃蘿蔔片金采源台灣首站', langType: '中文空耳', tip: '「Smarter baby, smarter」洗腦副歌，律動感強烈非常好記！' },
    { id: 'fc15', title: 'CRAZY', album: 'CRAZY', year: '2024', cover: 'images/album_crazy.jpg', youtubeId: 'yd5xM5SDNbI', channel: '醃蘿蔔片金采源台灣首站', langType: '中文空耳', tip: '「Da-da-da-da」與「Act like an angel and dress like crazy」全場齊吼超爽快！' },
    { id: 'fc16', title: '1-800-hot-n-fun', album: 'CRAZY', year: '2024', cover: 'images/album_crazy.jpg', youtubeId: '2dhDzZlbMSA', channel: '醃蘿蔔片金采源台灣首站', langType: '中文空耳', tip: '演唱會必玩口號曲！「Where the heck is Saki?」段落別忘了跟成員互動。' },
    { id: 'fc17', title: 'Pierrot', album: 'CRAZY', year: '2024', cover: 'images/album_crazy.jpg', youtubeId: '6KElY6A-Ua8', channel: '醃蘿蔔片金采源台灣首站', langType: '中文空耳', tip: '副歌旋律辨識度極高，跟隨嘻哈重拍俐落點喊。' },
    { id: 'fc18', title: 'HOT', album: 'HOT', year: '2025', cover: 'images/album_hot.jpg', youtubeId: '0ysh7PIAOhE', channel: '산 (ง`0´)ง', langType: '中文空耳', tip: '溫暖搖滾迪斯可節拍，注意 Bridge 轉入最後副歌前的成員喊名。' },
    { id: 'fc19', title: 'Come Over', album: 'HOT', year: '2025', cover: 'images/album_hot.jpg', youtubeId: '-GetJ5lFebg', channel: 'M2', langType: '4K 官方舞台', cheeringGuideId: '_mDy1EkH50o', cheeringGuideLabel: 'YouTube 中文應援版', tip: '復古律動感極強，副歌跟著節拍搖擺大合唱「Come over」。' },
    { id: 'fc20', title: 'DIFFERENT', album: 'DIFFERENT', year: '2025', cover: 'images/album_different.jpg', youtubeId: 'eEQjMYSta1E', channel: 'M2', langType: '4K 官方舞台', cheeringGuideId: 'zSoHVtKmtDM', cheeringGuideLabel: 'YouTube 中文空耳應援', tip: 'Disco-Funk 輕快拍點，日文副歌空耳很好上手！' },
    { id: 'fc21', title: 'SPAGHETTI', album: 'SPAGHETTI', year: '2025', cover: 'images/album_spaghetti.jpg', youtubeId: 'uLIGNLViCjY', channel: '醃蘿蔔片金采源台灣首站', langType: '中文空耳', tip: '另類放克俏皮語氣，留意 Rap 與副歌切換時的頓點。' },
    { id: 'fc22', title: 'BOOMPALA', album: 'PUREFLOW pt.1', year: '2026', cover: 'images/album_pureflow.jpg', youtubeId: 'GvtNBLn6_Ik', channel: 'STUDIO CHOOM', langType: '4K 官方舞台', cheeringGuideId: 'uwUD26YHrvM', cheeringGuideLabel: 'YouTube 應援字幕版', tip: '拉丁浩室嘉年華氛圍，副歌「BOOMPALA」口號一聽就會！' },
    { id: 'fc23', title: 'CELEBRATION', album: 'PUREFLOW pt.1', year: '2026', cover: 'images/album_pureflow.jpg', youtubeId: 'xCgKUDFE97w', channel: '醃蘿蔔片金采源台灣首站', langType: '中文空耳', tip: 'Techno 強拍推進，保持穩定四拍節奏一起吶喊。' },
    { id: 'fc24', title: 'Irony', album: 'PUREFLOW pt.1', year: '2026', cover: 'images/album_pureflow.jpg', youtubeId: 'jV__3tNongc', channel: 'PUREFLOW 現場 4K', langType: '4K 現場舞台', cheeringGuideId: 'IozMvTaLbMU', cheeringGuideLabel: 'YouTube 應援字幕版', tip: '律動反差感十足，特別注意主副歌間的速度體感切換。' },
    { id: 'fc25', title: 'Made My Night', album: 'Made My Night', year: '2026', cover: 'images/album_made_my_night.jpg', youtubeId: 'BZDZBUyaJbA', channel: 'STUDIO CHOOM', langType: '4K 官方舞台', cheeringGuideId: '-N4Jfn69Lgs', cheeringGuideLabel: 'YouTube 應援字幕版', tip: '全英語輕快舞曲，適合跟著副歌旋律大聲合唱。' }
  ];

  // 6. 年度重要紀念日與成員生日（已查核確認）
  const anniversaries = [
    { month: 3, day: 19, title: '宮脇咲良 SAKURA 生日', tag: 'BIRTHDAY', memberSlug: 'sakura', emoji: '🌸' },
    { month: 5, day: 2, title: 'LE SSERAFIM 出道紀念日', tag: 'DEBUT 2022', memberSlug: null, emoji: '🔥' },
    { month: 8, day: 1, title: '金采源 KIM CHAEWON 生日', tag: 'BIRTHDAY', memberSlug: 'chaewon', emoji: '🐯' },
    { month: 8, day: 8, title: 'FEARNOT 粉絲名誕生紀念日', tag: 'FANDOM 2022', memberSlug: null, emoji: '💙' },
    { month: 8, day: 9, title: '中村一葉 KAZUHA 生日', tag: 'BIRTHDAY', memberSlug: 'kazuha', emoji: '🦢' },
    { month: 10, day: 8, title: '許允眞 HUH YUNJIN 生日', tag: 'BIRTHDAY', memberSlug: 'yunjin', emoji: '🐍' },
    { month: 11, day: 10, title: '洪恩採 HONG EUNCHAE 生日', tag: 'BIRTHDAY', memberSlug: 'eunchae', emoji: '🐣' }
  ];

  // 7. 台灣踩點與真實足跡索引（供全站搜尋使用）
  const taiwanSpots = [
    { id: 'fp-dome', name: '臺北大巨蛋', sub: '2026.01.10 第 40 屆金唱片獎 GDA', region: '台北' },
    { id: 'fp-ningxia', name: '寧夏夜市', sub: '2026.11 金采源＆許允眞私下造訪巧遇粉絲', region: '台北' },
    { id: 'fp-yaboo', name: '鴉埠咖啡 YABOO', sub: '宮脇咲良、中村一葉、洪恩採永康街跑咖足跡', region: '台北' },
    { id: 'fp-tartclub', name: 'Tart Club 蛋塔俱樂部', sub: '許允眞大推中山區杜拜開心果巧克力蛋塔', region: '台北' },
    { id: 'fp-jiufen', name: '九份老街', sub: '許允眞、中村一葉山城散步吃芋圓與放天燈', region: '新北' },
    { id: 'spot-arena', name: '台北小巨蛋', sub: '2024.01.27 紅白藝能大賞首度來台登台', region: '台北' },
    { id: 'spot-linkou', name: '林口體育館（國體大綜合體育館）', sub: '2025 EASY CRAZY HOT & 2026 PUREFLOW 台北專場', region: '桃園／林口' },
    { id: 'spot-kaohsiung', name: '高雄國家體育場（世運主場館）', sub: '2025.12.06 AAA 2025 十週年盛會', region: '高雄' },
    { id: 'spot-xinyi', name: '信義商圈 × 臺北大巨蛋', sub: '台北都會地標、快閃店與認證照商圈', region: '台北' },
    { id: 'spot-ximen', name: '西門町＆中山商圈', sub: '生咖聚落、唱片行與成員同款美食生活圈', region: '台北' },
    { id: 'spot-raohe', name: '饒河街觀光夜市', sub: '鄰近小巨蛋散場宵夜夜市', region: '台北' },
    { id: 'spot-dintaifung', name: '鼎泰豐（台北 101 店）', sub: '信義區看控慶功經典台味聚餐', region: '台北' },
    { id: 'spot-gloria', name: '華泰名品城（高鐵桃園站）', sub: '林口專場中南部看控中繼寄物站', region: '桃園／林口' }
  ];

  // 8. 演唱會必嗨精選應援曲 ID
  const concertHighlightFanchants = [
    'fc01', 'fc04', 'fc07', 'fc09', 'fc10', 'fc11',
    'fc12', 'fc14', 'fc15', 'fc16', 'fc18', 'fc21', 'fc22'
  ];

  global.LSF_DATA = {
    albums: albums,
    specialCollabs: specialCollabs,
    allTracks: allTracks,
    taiwanMilestones: taiwanMilestones,
    anniversaries: anniversaries,
    taiwanSpots: taiwanSpots,
    concertHighlightFanchants: concertHighlightFanchants,
    members: members,
    fanchants: fanchants
  };
})(window);
