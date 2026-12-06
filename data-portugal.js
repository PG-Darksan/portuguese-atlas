/* ==========================================================================
   Português Atlas — ポルトガル主要都市・文化・歴史・クイズデータ
   ========================================================================== */

window.PT_COUNTRY_DATA = {
  /* 1. ポルトガル主要10都市・地域ガイド（インタラクティブSVG地図座標付き） */
  cities: [
    {
      id: "lisboa",
      nameJa: "リスボン",
      namePt: "Lisboa",
      kana: "リジュボーア",
      region: "リスボン首都圏",
      regionEn: "Lisboa",
      tagline: "7つの丘と黄色い市電、テージョ川に沈む夕日の首都",
      bestSeason: "4〜6月・9〜10月（穏やかで晴天率が高い）",
      access: "ウンベルト・デルガード空港から地下鉄赤線で市内中心部へ約25分",
      population: "約55万人（都市圏約290万人）",
      mapGroup: "mainland",
      x: 112,
      y: 294,
      image: "./assets/hero-lisbon.jpg",
      imageCaption: "アルファマの坂道を登る市電28番とテージョ川の夕景",
      summary: "ユーラシア大陸最西端に位置するヨーロッパ最古級の歴史都市のひとつ。1755年の大地震後に整備された幾何学的な下町『バイシャ』と、イスラム時代の迷路のような路地が残る旧市街『アルファマ』が織りなす起伏豊かな風景が魅力。丘の上の展望台（ミラドウロ）から赤い屋根と青い川を一望できる",
      highlights: [
        { name: "アルファマ旧市街 & 市電28番", pt: "Alfama · Elétrico 28", desc: "大地震を免れた中世の路地裏。洗濯物が揺れる坂道を木製トラムが軋みながら走る" },
        { name: "ジェロニモス修道院 & ベレンの塔", pt: "Mosteiro dos Jerónimos · Torre de Belém", desc: "大航海時代の栄華を石に刻んだマヌエル様式の傑作（ユネスコ世界遺産）。ヴァスコ・ダ・ガマの棺も納められている" },
        { name: "コメルシオ広場 & サン・ジョルジェ城", pt: "Praça do Comércio · Castelo de São Jorge", desc: "テージョ川に開かれた広場と、街全体を一望する丘の上の城塞" },
        { name: "LX Factory & シアード地区", pt: "LX Factory · Chiado", desc: "紡績工場跡を再生したクリエイティブ空間と、詩人フェルナンド・ペソアゆかりの老舗カフェ『ア・ブラジレイラ』" }
      ],
      gourmet: ["パステル・デ・ベレン（発祥店の焼きたてエッグタルト）", "バカリャウ・ア・ブラス（干しダラと卵の炒め物）", "ジンジーニャ（ロシオ広場近くの立ち飲みさくらんぼ酒）"],
      localPhrase: { pt: "Uma bica e um pastel de nata, se faz favor.", kana: "ウマ・ビーカ・イ・ウン・パシュテル・デ・ナータ", ja: "エスプレッソ1杯とエッグタルトを1つお願いします。" },
      tip: "坂道と石畳（カルサーダ）は滑りやすいので歩きやすいスニーカー必須。地下鉄・市電・ケーブルカー乗り放題の『Navegante 24hカード』が便利"
    },
    {
      id: "porto",
      nameJa: "ポルト",
      namePt: "Porto",
      kana: "ポルトゥ",
      region: "北部（ノルテ）",
      regionEn: "Norte",
      tagline: "ポルトガル国名の語源となった、ドウロ川とポートワインの芸術都市",
      bestSeason: "5〜9月（夏の夜風が心地よい）",
      access: "リスボン・オリエンテ駅から特急 Alfa Pendular で約2時間50分",
      population: "約23万人（都市圏約175万人）",
      mapGroup: "mainland",
      x: 132,
      y: 128,
      image: "./assets/porto-ribeira.jpg",
      imageCaption: "世界遺産リベイラ地区とドン・ルイス1世橋、ラベーロ船",
      summary: "国名『Portugal（ポルトゥス・カレ＝カレの港）』の由来となったポルトガル第2の都市。ドウロ川の急峻な斜面にカラフルな家並みが折り重なるリベイラ地区は世界遺産。対岸のヴィラ・ノヴァ・デ・ガイアにはポートワイン熟成庫が並び、試飲ツアーも充実している",
      highlights: [
        { name: "ドン・ルイス1世橋 & リベイラ地区", pt: "Ponte Luís I · Ribeira", desc: "エッフェルの弟子が手掛けた2層構造の鉄橋。上層歩道から眺める夕暮れのドウロ川が見どころ" },
        { name: "サン・ベント駅", pt: "Estação de São Bento", desc: "構内ホールの壁面を約2万枚の青白アズレージョが埋め尽くす『世界で最も美しい駅』のひとつ" },
        { name: "レロ書店（リヴラリア・レロ）", pt: "Livraria Lello", desc: "ネオゴシック様式の真紅の螺旋階段とステンドグラスが印象的な老舗書店（事前チケット予約推奨）" },
        { name: "ヴィラ・ノヴァ・デ・ガイアのワインセラー", pt: "Caves do Vinho do Porto", desc: "ドウロ渓谷から運ばれたポートワインを熟成させる老舗蔵元。ルビーやトウニーの飲み比べができる" }
      ],
      gourmet: ["フランセジーニャ（肉とチーズを重ねて特製ソースをかけた濃厚サンド）", "トリパス・ア・モーダ・ド・ポルト（ポルト風モツと白インゲン豆の煮込み）", "ポートワイン（トウニー / ルビー / ホワイト）"],
      localPhrase: { pt: "Um cimbalino, por favor.", kana: "ウン・シンバリーヌ、プル・ファヴォール", ja: "エスプレッソを1杯お願いします。（※ポルト特有の呼び方！）" },
      tip: "ポルト人はリスボンとは異なる強い地元愛（トリペイロス）を持つ。エスプレッソも bica ではなく『cimbalino』と呼ぶと喜ばれる"
    },
    {
      id: "sintra",
      nameJa: "シントラ & ロカ岬",
      namePt: "Sintra e Cabo da Roca",
      kana: "シントラ・イ・カーブ・ダ・ローカ",
      region: "リスボン近郊",
      regionEn: "Lisboa",
      tagline: "霧と緑に抱かれた王族の避暑地、そしてユーラシア大陸最西端",
      bestSeason: "4〜10月（夏でも山間部は涼しく快適）",
      access: "リスボン・ロシオ駅から近郊電車で約40分（日帰り可能）",
      population: "約38万人（自治体全体）",
      mapGroup: "mainland",
      x: 92,
      y: 288,
      image: "./assets/hero-lisbon.jpg",
      imageCaption: "リスボンから電車40分、おとぎ話の宮殿群と大西洋の断崖へ",
      summary: "英国詩人バイロンが『栄光のエデン』と讃えた、深緑の山中に宮殿や邸宅が佇む世界遺産の街。ロマン主義建築のペーナ宮殿から神秘的なレガレイラ宮殿まで、1日では回りきれない密度。バスで西へ向かうと『ここに地果て、海始まる』の詩碑が立つユーラシア最西端・ロカ岬に着く",
      highlights: [
        { name: "ペーナ宮殿", pt: "Palácio Nacional da Pena", desc: "黄色と赤の外壁にイスラム・ゴシック・マヌエル様式が融合した、山頂のおとぎ話の宮殿" },
        { name: "レガレイラ宮殿とイニシエーションの井戸", pt: "Quinta da Regaleira", desc: "地下へ螺旋階段で降りる『逆さの塔（深さ27m）』と秘密の地下迷宮がある幻想庭園" },
        { name: "ムーアの城跡", pt: "Castelo dos Mouros", desc: "8〜9世紀のイスラム勢力が築いた城壁。尾根伝いに大西洋まで見渡せる" },
        { name: "ロカ岬（ユーラシア大陸最西端）", pt: "Cabo da Roca", desc: "北緯38度47分・西経9度30分。国民詩人カモンイスの名句が刻まれた石碑と絶壁の大西洋。" }
      ],
      gourmet: ["ケイジャーダ（チーズとシナモンの伝統焼菓子）", "トラヴェセイロ（『枕』という名のアーモンドクリーム入りパイ）"],
      localPhrase: { pt: "Aqui, onde a terra se acaba e o mar começa.", kana: "アキー、オンドゥ・ア・テーハ・ス・アカーバ・イ・ウ・マール・コメーサ", ja: "ここに地果て、海始まる。（ロカ岬のカモンイス詩碑）" },
      tip: "ペーナ宮殿は時間帯指定の事前オンライン予約が必須級。山の上はリスボンより5℃ほど涼しく風が強いので羽織物を持参"
    },
    {
      id: "coimbra",
      nameJa: "コインブラ",
      namePt: "Coimbra",
      kana: "コインブラ",
      region: "中部（セントロ）",
      regionEn: "Centro",
      tagline: "1290年創立の欧州最古級大学と黒マント、知性と青春の古都",
      bestSeason: "4〜6月（5月の学年末祭『ケイマ・ダス・フィタス』は圧巻）",
      access: "リスボンから特急で約2時間 / ポルトから約1時間15分",
      population: "約14万人",
      mapGroup: "mainland",
      x: 146,
      y: 204,
      image: "./assets/culture-stilllife.jpg",
      imageCaption: "学問とコインブラ・ファド、歴史的図書館が息づく丘の上の学園都市",
      summary: "かつてポルトガル王国の首都でもあったモンデゴ川沿いの古都。1290年創設のコインブラ大学（世界遺産）は、黒いマント『カパ』を羽織る伝統学生服でも知られ、ファンタジー作品の制服の着想源とも言われる。男性のみが歌う哀愁の『コインブラ・ファド』は、拍手ではなく咳払いで称賛するのが流儀",
      highlights: [
        { name: "ジョアニナ図書館", pt: "Biblioteca Joanina", desc: "18世紀バロック様式の黄金書架に約6万冊の古書を所蔵。害虫を食べるコウモリが書物を守る逸話でも有名" },
        { name: "コインブラ大学 旧王宮（アルカソヴァ）", pt: "Universidade de Coimbra", desc: "かつての王宮を転用した校舎群と、街のシンボルである時計塔『カブラ（ヤギ）』" },
        { name: "旧大聖堂（セ・ヴェーリャ）", pt: "Sé Velha", desc: "12世紀の要塞のようなロマネスク様式聖堂。5月の祭典では階段でセレナーデが響く" },
        { name: "サンタ・クララ＝ア＝ヴェーリャ修道院", pt: "Mosteiro de Santa Clara-a-Velha", desc: "イネス・デ・カストロの悲恋物語ゆかりの史跡と『涙の館（Quinta das Lágrimas）』" }
      ],
      gourmet: ["レイタオン・ア・バイラーダ（近郊名物・パリパリ皮の子豚丸焼き）", "パステル・デ・サンタ・クララ（修道院由来の半月型卵菓子）"],
      localPhrase: { pt: "Coimbra tem mais encanto na hora da despedida.", kana: "コインブラ・タイン・マイシュ・エンカントゥ・ナ・オーラ・ダ・デシュペディーダ", ja: "コインブラは別れの時こそ最も魅惑的だ。（有名なコインブラ・ファドの歌詞）" },
      tip: "ジョアニナ図書館は湿度管理のため厳格な時間指定入場制。午前中にチケット窓口か公式Webで予約するのが安心"
    },
    {
      id: "evora",
      nameJa: "エヴォラ",
      namePt: "Évora",
      kana: "エヴォラ",
      region: "アレンテージョ",
      regionEn: "Alentejo",
      tagline: "黄金の小麦畑とコルク樫に囲まれた、白壁の『博物館都市』",
      bestSeason: "3〜5月（草原に野花が咲く季節）・9〜10月（真夏は40℃近くになる）",
      access: "リスボン・オリエンテ駅から特急列車または長距離バスで約1時間30分",
      population: "約5.3万人",
      mapGroup: "mainland",
      x: 185,
      y: 312,
      image: "./assets/culture-stilllife.jpg",
      imageCaption: "ローマ遺跡・コルク工芸・芳醇なワインが紡ぐアレンテージョの古都",
      summary: "内陸の広大なアレンテージョ地方の中心に位置する世界遺産の城壁都市。古代ローマ時代の神殿から中世のゴシック大聖堂、16世紀の修道院建築まで2000年の歴史が凝縮。周囲には世界一の生産量を誇るコルク樫林とオリーブ畑、名醸ワインのワイナリーが広がり、素朴な郷土料理も豊富",
      highlights: [
        { name: "ローマ神殿（ディアナ神殿）", pt: "Templo Romano de Évora", desc: "紀元1世紀に築かれたコリント式円柱が青空に映える、イベリア半島屈指の保存状態の古代遺跡" },
        { name: "人骨礼拝堂（カペラ・ドス・オッソス）", pt: "Capela dos Ossos", desc: "約5,000人分の骨で壁と柱を装飾した礼拝堂。入口の『ここに眠る我らの骨、汝の骨を待つ』の銘文が人生の無常を伝える" },
        { name: "エヴォラ大聖堂", pt: "Sé de Évora", desc: "花崗岩の重厚な中世聖堂。石の屋根に登って白壁の街と黄金の平原を見渡せる" },
        { name: "アルメンドレスの環状列石（近郊）", pt: "Cromeleque dos Almendres", desc: "ストーンヘンジより古い約7,000年前の巨石遺跡群。" }
      ],
      gourmet: ["カルネ・デ・ポルコ・ア・アレンテジャーナ（豚肉とアサリのパプリカ煮）", "アソルダ・アレンテジャーナ（にんにくとパクチーの伝統パンスープ）", "アレンテージョ産フルボディ赤ワイン"],
      localPhrase: { pt: "Um vinho tinto do Alentejo, por favor.", kana: "ウン・ヴィーニュ・ティントゥ・ドゥ・アレンテージュ", ja: "アレンテージョの赤ワインを1杯お願いします。" },
      tip: "コルク製のバッグ・財布・傘など、軽くて撥水性に優れたポルトガルらしいお土産探しに向く街"
    },
    {
      id: "algarve",
      nameJa: "ファロ & アルガルヴェ",
      namePt: "Faro e Algarve",
      kana: "ファール・イ・アルガルヴ",
      region: "最南部（アルガルヴェ）",
      regionEn: "Algarve",
      tagline: "年間300日の太陽、黄金の石灰岩断崖とエメラルドの海蝕洞",
      bestSeason: "5〜10月（冬でも温暖で欧州の避寒地）",
      access: "リスボンから特急列車で約3時間（ファロ国際空港もあり）",
      population: "地方全体 約47万人（ファロ約6.7万人）",
      mapGroup: "mainland",
      x: 186,
      y: 416,
      image: "./assets/algarve-coast.jpg",
      imageCaption: "アルガルヴェ海岸の黄金の断崖とターコイズブルーの大西洋",
      summary: "ポルトガル最南端のアルガルヴェ地方は、アラビア語『Al-Gharb（西の地）』に由来する。白壁にレースのような煙突装飾の家並みが点在する。中心都市ファロの静かな旧市街とリア・フォルモーザ自然公園から、西のラゴスやベナジル洞窟まで、絶景ビーチが連なる",
      highlights: [
        { name: "ベナジル洞窟 & マリーニャ海岸", pt: "Algar de Benagil · Praia da Marinha", desc: "天井に丸い天窓が開いた海蝕洞と、欧州屈指の黄金の断崖ビーチ" },
        { name: "ラゴス & ポンタ・ダ・ピエダーデ", pt: "Lagos · Ponta da Piedade", desc: "大西洋の荒波が彫り上げた天然の岩のアーチ群。ボートやカヤックで岩の迷宮を巡れる" },
        { name: "ファロ旧市街（ヴィラ・アデントロ）", pt: "Cidade Velha de Faro", desc: "石畳とオレンジの木に彩られた城壁内の旧市街と、干潟が広がるリア・フォルモーザ自然公園" },
        { name: "サグレス岬 & サン・ヴィセンテ岬", pt: "Sagres · Cabo de São Vicente", desc: "エンリケ航海王子が航海学校を開いた伝説の地と、ヨーロッパ大陸南西端の灯台。" }
      ],
      gourmet: ["カタプラーナ（銅製の密閉鍋で蒸し上げる魚介の宝石箱）", "ドン・ロドリゴ（アーモンドと卵糸の伝統南蛮系スイーツ）", "新鮮なタコのグリル（Polvo à Lagareiro）"],
      localPhrase: { pt: "A água está boa hoje?", kana: "ア・アーグア・エシュター・ボア・オージュ？", ja: "今日の海の水温はちょうどいいですか？" },
      tip: "大西洋は真夏でも海水がひんやりしている。ベナジル洞窟は現在、自然保護のため上陸制限があるので、公認ボートツアーからの鑑賞が安全で確実"
    },
    {
      id: "aveiro",
      nameJa: "アヴェイロ",
      namePt: "Aveiro",
      kana: "アヴェイル",
      region: "中部沿岸（セントロ）",
      regionEn: "Centro",
      tagline: "運河を彩るモリセイロ船と縞模様の浜辺コスタ・ノヴァ",
      bestSeason: "4〜9月",
      access: "ポルトから近郊電車で約1時間 / リスボンから特急で約2時間15分",
      population: "約8.1万人",
      mapGroup: "mainland",
      x: 124,
      y: 170,
      image: "./assets/porto-ribeira.jpg",
      imageCaption: "運河と塩田、アール・ヌーヴォー建築が輝く『ポルトガルのヴェネツィア』",
      summary: "大西洋の潟湖（リア・デ・アヴェイロ）に沿って運河が巡る水辺の街。かつて海藻採取に使われた極彩色の木造船『モリセイロ』が運河を滑り、街角には20世紀初頭のアール・ヌーヴォー建築が並ぶ。バスで20分の海辺コスタ・ノヴァでは、赤や青のパジャマ縞の漁師小屋が写真映えする",
      highlights: [
        { name: "運河クルーズ（モリセイロ船）", pt: "Barcos Moliceiros", desc: "船首にユーモラスな絵と格言が描かれた伝統木造船で、塩田や街の橋を巡る" },
        { name: "コスタ・ノヴァの縞模様ハウス", pt: "Costa Nova do Prado", desc: "白と原色のストライプが並ぶ木造家屋群『パリェイロス』" },
        { name: "アヴェイロ塩田 & アール・ヌーヴォー美術館", pt: "Salinas de Aveiro · Museu Arte Nova", desc: "手作業の伝統天日塩『フルール・ド・セル』の産地と装飾建築群" }
      ],
      gourmet: ["オヴォシュ・モレシュ（最中の皮に卵黄あんを詰めたアヴェイロ名菓）", "ウナギのシチュー（Caldeirada de Enguias）"],
      localPhrase: { pt: "Queria uma caixa de ovos moles, por favor.", kana: "クリア・ウマ・カイシャ・デ・オーヴシュ・モーレシュ", ja: "オヴォシュ・モレシュを1箱ください。" },
      tip: "ポルトからの半日〜日帰り旅行に向く。平地で坂道が少なく、無料貸出自転車『BUGA』での散策も快適"
    },
    {
      id: "braga",
      nameJa: "ブラガ & ギマランイス",
      namePt: "Braga e Guimarães",
      kana: "ブラーガ・イ・ギマラインシュ",
      region: "北部ミーニョ（Norte）",
      regionEn: "Norte",
      tagline: "『ここにポルトガルが生まれた』建国の城と天空のバロック階段",
      bestSeason: "4〜10月",
      access: "ポルト・サン・ベント駅から近郊電車で約1時間10分",
      population: "ブラガ約19万人 / ギマランイス約15万人",
      mapGroup: "mainland",
      x: 152,
      y: 92,
      image: "./assets/porto-ribeira.jpg",
      imageCaption: "建国の城ギマランイスと、世界遺産ボン・ジェズス・ド・モンテ",
      summary: "緑豊かな北部ミーニョ地方の2大歴史都市。ギマランイスは初代国王アフォンソ・エンリケス生誕の地で、旧城壁に『Aqui nasceu Portugal（ここにポルトガルが生まれた）』と記される。近隣の古都ブラガには、白と灰色のジグザグ大階段が続く世界遺産ボン・ジェズス聖域がある",
      highlights: [
        { name: "ボン・ジェズス・ド・モンテ聖域（ブラガ）", pt: "Santuário do Bom Jesus do Monte", desc: "五感と美徳を象徴する噴水が並ぶバロック階段と、水圧式の歴史的ケーブルカー（1882年開業）" },
        { name: "ギマランイス歴史地区 & ギマランイス城", pt: "Centro Histórico de Guimarães", desc: "10世紀の城塞と中世の木組み広場（オリヴェイラ広場）が保存された世界遺産" },
        { name: "ブラガンサ公爵宮殿", pt: "Paço dos Duques de Bragança", desc: "39本ものレンガ造り煙突が並ぶ15世紀の荘厳な貴族館。" }
      ],
      gourmet: ["バカリャウ・ア・ブラガ（揚げタラと輪切りポテト・玉ねぎの料理）", "プディン・アバデ・デ・プリシュコス（ベーコンの脂を隠し味に使う濃厚プリン）", "ヴィーニョ・ヴェルデ（本場ミーニョ産）"],
      localPhrase: { pt: "Aqui nasceu Portugal.", kana: "アキー・ナセウ・ポルトゥガル", ja: "ここにポルトガルが生まれた。（ギマランイスの城壁銘文）" },
      tip: "ブラガとギマランイスはバスで約30分。ポルト拠点で1日ずつ巡るか、朝早めに出れば2都市周遊も可能"
    },
    {
      id: "obidos",
      nameJa: "オビドス",
      namePt: "Óbidos",
      kana: "オービドゥシュ",
      region: "中部オエステ（セントロ）",
      regionEn: "Centro",
      tagline: "歴代王妃に愛された『谷間の真珠』、城壁とブーゲンビリアの絵本町",
      bestSeason: "4〜10月（7月の中世祭、春のチョコレート祭も人気）",
      access: "リスボン・カンポ・グランデから直行高速バス『Rápida Verde』で約1時間",
      population: "約1.2万人",
      mapGroup: "mainland",
      x: 112,
      y: 250,
      image: "./assets/hero-lisbon.jpg",
      imageCaption: "中世の城壁に囲まれた白壁と鮮やかな花々、本の街オビドス",
      summary: "13世紀にディニス王が王妃イザベルへ贈って以来、歴代王妃の直轄領となったことから『王妃の街』と呼ばれる。中世の城壁の内側に、白壁に黄色や青の縁取り、真紅のブーゲンビリアが映える路地が伸びる。近年は『文学の街』として、教会を改装した古書店も名所",
      highlights: [
        { name: "中世の城壁ウォーク", pt: "Muralhas de Óbidos", desc: "手すりのない石造城壁の上を歩きながら、赤瓦の街並みと田園風景を一望できる" },
        { name: "ディレイタ通り & ポルタ・ダ・ヴィラ", pt: "Rua Direita · Porta da Vila", desc: "アズレージョ礼拝堂を内蔵した街の正門から、土産屋とカフェが並ぶ石畳の目抜き通りへ" },
        { name: "サンティアゴ教会書店", pt: "Livraria de Santiago", desc: "歴史ある教会堂の内部いっぱいに本棚が並ぶブックショップ" }
      ],
      gourmet: ["ジンジーニャ・デ・オビドス（食べられるチョコレートカップで飲むさくらんぼリキュール）"],
      localPhrase: { pt: "Uma ginjinha em copo de chocolate, por favor!", kana: "ウマ・ジンジーニャ・アイン・コープ・デ・ショコラートゥ", ja: "チョコカップ入りのジンジーニャを1杯お願いします！" },
      tip: "城壁の上は柵がなく高さもあるため、強風時や高所が苦手な人は低い区間だけ歩くのが安全。宿泊すると日帰り客が帰った静かな夜を楽しめる"
    },
    {
      id: "islands",
      nameJa: "マデイラ & アソーレス諸島",
      namePt: "Madeira e Açores",
      kana: "マデイラ・イ・アソーレシュ",
      region: "大西洋自治区（島嶼部）",
      regionEn: "Ilhas",
      tagline: "常春の花園マデイラと、火山湖・温泉・クジラの大自然アソーレス",
      bestSeason: "通年温暖（マデイラは5月フラワーフェス、アソーレスは6〜9月がベスト）",
      access: "リスボン空港から直行便でマデイラ約1時間45分 / アソーレス（サン・ミゲル島）約2時間25分",
      population: "マデイラ約25万人 / アソーレス約24万人",
      mapGroup: "islands",
      x: 284,
      y: 398,
      image: "./assets/algarve-coast.jpg",
      imageCaption: "大西洋に浮かぶ常春の楽園マデイラと、火山の秘境アソーレス諸島",
      summary: "マデイラ諸島（アフリカ北西沖）は『大西洋の真珠』と呼ばれ、世界遺産の照葉樹林『ラウリシルヴァ』を巡る水路ハイキング（レヴァーダ）と酒精強化ワイン『マデイラワイン』、サッカー選手クリスティアーノ・ロナウドの出身地として有名。大西洋中央の9島からなるアソーレス諸島は、カルデラ湖・天然温泉・ヨーロッパ唯一の茶畑・ホエールウォッチングが楽しめる手つかずの自然",
      highlights: [
        { name: "フンシャル & モンテのバスケットそり（マデイラ）", pt: "Funchal · Carros de Cesto", desc: "麦わら帽子の2人組が操る籐籠のそりで急坂を滑り降りる、19世紀発祥の体験" },
        { name: "ラウリシルヴァの森 & レヴァーダ散策（マデイラ）", pt: "Floresta Laurissilva · Levadas", desc: "氷河期以前から残る世界遺産の照葉樹林と、山肌に張り巡らされた灌漑水路沿いのトレイル" },
        { name: "セテ・シダデス双子湖（アソーレス）", pt: "Lagoa das Sete Cidades", desc: "青と緑に輝く2つの火口湖とアジサイ咲く道。サン・ミゲル島を代表する絶景" },
        { name: "フルナス温泉 & 地熱料理（アソーレス）", pt: "Furnas · Cozido das Furnas", desc: "火山地熱の穴に鍋を埋めて6時間蒸し上げる郷土料理と、鉄分豊富な温泉プール" }
      ],
      gourmet: ["エシュパーダ・コン・バナナ（マデイラ名物・深海魚タチウオと焼きバナナ）", "ボーロ・ド・カコ（ガーリックバター香る円盤パン）", "マデイラワイン / アソーレス産パイナップル＆紅茶"],
      localPhrase: { pt: "Que paisagem incrível!", kana: "ク・パイザージャイン・インクリーヴェル！", ja: "なんて信じられないほど素晴らしい景色でしょう！" },
      tip: "アソーレス諸島は『1日の中に四季がある』と言われるほど天気が急変する。ライブカメラアプリ『SpotAzores』で島の晴れエリアを見て回るのが現地流"
    }
  ],

  /* 2. ポルトガル文化・食・歴史・マナー深掘り百科（全16項目） */
  cultureTopics: [
    /* 音楽・芸術 */
    {
      id: "c-fado",
      category: "arts",
      pt: "Fado & Saudade",
      kana: "ファードゥ・イ・サウダードゥ",
      title: "ファドと『サウダーデ』の美学",
      badge: "ユネスコ無形文化遺産",
      body: "19世紀初頭のリスボン港町（アルファマやモウラリア）で生まれた大衆歌謡『ファド』。ラテン語の fatum（運命）が語源。涙型の12弦ギター『ギターラ・ポルトゥゲーザ』の切ない金属音に乗せ、海へ出た船乗りへの思慕や叶わぬ恋、過ぎ去った日々への愛おしさ＝『サウダーデ（Saudade）』を歌う",
      trivia: "リスボン派（男女とも歌い、感情豊か）と、コインブラ派（大学の男子学生のみが黒マントで歌い、拍手せず咳払いで称える）の2大潮流がある。演奏中は私語を控え、ろうそくの灯りの中で耳を澄ますのが礼儀"
    },
    {
      id: "c-azulejo",
      category: "arts",
      pt: "Azulejo",
      kana: "アズレージュ",
      title: "街を美術館に変える『アズレージョ』",
      badge: "建築・工芸",
      body: "教会の祭壇から鉄道駅、一般住宅の外壁までポルトガル中を彩る施釉タイル『アズレージョ』。語源は青（azul）ではなくアラビア語の al-zuleij（磨かれた小石）。17〜18世紀にオランダのデルフト焼きと中国の青花磁器の影響を受け、現在の象徴的な『コバルトブルー×白』の物語絵タイルが開花した",
      trivia: "装飾だけでなく、大西洋の強い湿気や潮風から建物の壁を守り、夏の日差しを反射する断熱材でもある。リスボンの国立アズレージョ美術館は必見"
    },
    {
      id: "c-manueline",
      category: "arts",
      pt: "Estilo Manuelino",
      kana: "エシュティール・マヌエリーヌ",
      title: "大航海時代の結晶『マヌエル様式』",
      badge: "独自建築様式",
      body: "マヌエル1世の治世（1495〜1521年）に花開いた、ポルトガル独自の後期ゴシック建築様式。インド航路開拓による富を背景に、船のロープ、錨、珊瑚、貝殻、天球儀、異国の植物といった『海と航海』のモチーフが、レースのように繊細に石灰岩へ彫刻されている",
      trivia: "ジェロニモス修道院・ベレンの塔（リスボン）、トマールのキリスト教修道院の『マヌエル様式の窓』、バターリャ修道院が代表作。いずれも世界遺産"
    },
    {
      id: "c-calcada",
      category: "arts",
      pt: "Calçada Portuguesa",
      kana: "カルサーダ・ポルトゥゲーザ",
      title: "足元の芸術『カルサーダ（石畳）』とコルク工芸",
      badge: "街並み・伝統技",
      body: "ポルトガルの歩道を埋める白（石灰岩）と黒（玄武岩）のモザイク石畳『カルサーダ』。職人がハンマーで石を砕きながら波模様や帆船を描く。ポルトガルは世界の約半分のコルクを生産する『コルク大国』でもあり、木を伐採せず9年ごとに樹皮だけを剥がすサステナブル産業",
      trivia: "ブラジル・リオのコパカバーナ海岸の波模様歩道も、ポルトガルから運ばれたカルサーダ技術と石材で作られた"
    },

    /* 食文化・スイーツ・ワイン */
    {
      id: "c-bacalhau",
      category: "food",
      pt: "Bacalhau",
      kana: "バカリャウ",
      title: "365日以上のレシピ！国民食『バカリャウ』",
      badge: "国民食",
      body: "大航海時代の長期航海に耐える保存食だった塩漬け干しダラ『バカリャウ』。ポルトガル人は敬意を込めて『O Fiel Amigo（忠実な友）』と呼び、塩抜きに丸1〜2日かけて戻す。ノルウェーやアイスランド産が多いにもかかわらず、消費量と料理のバリエーションは世界一",
      trivia: "初心者向けの定番3選：①Bacalhau à Brás（細切りポテトと卵とじ）、②Bacalhau com Natas（生クリームグラタン）、③Pastéis de Bacalhau（タラコロッケ）"
    },
    {
      id: "c-nata",
      category: "food",
      pt: "Pastel de Nata",
      kana: "パシュテル・デ・ナータ",
      title: "エッグタルトと『修道院菓子』の秘密",
      badge: "スイーツ文化",
      body: "パリパリのパイ生地にとろけるカスタード、香ばしい焼き目の『パステル・デ・ナタ』。18世紀以前、ポルトガルの修道院では修道服の糊付けやワインの澱引きに大量の『卵白』を使った。余った『卵黄』と植民地からの砂糖で作られたのが、修道院菓子（Doçaria Conventual）の原点",
      trivia: "1834年の修道院閉鎖時、ジェロニモス修道院の修道士が秘伝レシピを隣の製糖所に売ったのが名店『Pastéis de Belém』の始まり。焼きたてにシナモンと粉砂糖をかけて食べるのが本場流"
    },
    {
      id: "c-wine",
      category: "food",
      pt: "Vinho do Porto & Vinho Verde",
      kana: "ヴィーニュ・ドゥ・ポルトゥ",
      title: "ポートワイン・ヴィーニョ・ヴェルデ・ビッカ",
      badge: "飲み物文化",
      body: "ポルトガルは国土の規模のわりに固有ブドウ品種が250種以上ある。発酵途中にブランデーを加えて甘みとコクを閉じ込めた『ポートワイン』、北部産の微発泡ワイン『ヴィーニョ・ヴェルデ（緑ワイン＝若いワインの意）』、安価なテーブルワインが1杯数ユーロで楽しめる",
      trivia: "コーヒー文化も盛ん。1日に何度も小さなエスプレッソ（リスボンで bica、ポルトで cimbalino）を立ち飲みカウンターで1ユーロ前後で飲む。ミルク多めは『galão（ガラウン）』"
    },
    {
      id: "c-seafood",
      category: "food",
      pt: "Sardinhas, Polvo & Arroz",
      kana: "サルディーニャシュ・ポルヴ・アホシュ",
      title: "日本人の舌に驚くほど合う魚介とお米料理",
      badge: "美食の秘密",
      body: "ポルトガルは欧州で最も『魚介類』と『お米』を食べる国のひとつ。塩を振って炭火で焼くイワシ（Sardinhas Assadas）、オリーブオイルで柔らかく仕上げたタコ（Polvo à Lagareiro）、魚介の出汁が染み込んだ雑炊風リゾット（Arroz de Marisco）など、醤油や出汁文化に親しんだ日本人には『ヨーロッパで一番料理が合う国』と言われる",
      trivia: "味付けはオリーブオイル・ニンニク・塩・パクチー（coentros）が中心でシンプル。パクチーが苦手なら注文時に『Sem coentros, por favor（パクチー抜きで）』と伝える"
    },

    /* 歴史と日本との絆 */
    {
      id: "c-japan",
      category: "history",
      pt: "Nanban — 1543",
      kana: "ナンバン・1543ネン",
      title: "種子島から長崎へ：日本とポルトガルの480年",
      badge: "日葡交流史",
      body: "1543年、嵐で種子島に漂着したポルトガル人が日本に初めてヨーロッパ文化と火縄銃を伝えた。以後約100年間、フランシスコ・ザビエルの来日、長崎港の開港、天正遣欧少年使節のリスボン訪問、日本初の本格的日葡辞書『日葡辞書（Vocabvlario da Lingoa de Iapam, 1603年）』の編纂まで、濃密な交流が続いた",
      trivia: "パン・カステラ・ボタン・カルタ・金平糖・コップなど、現代日本人が毎日使う言葉の中に480年前のポルトガル語が生きている。ポルトガル語にも『biombo（屏風）』『catana（刀）』『quimono（着物）』など日本語由来語がある"
    },
    {
      id: "c-discoveries",
      category: "history",
      pt: "Era dos Descobrimentos",
      kana: "エーラ・ドゥシュ・デシュコブリメントゥシュ",
      title: "大航海時代と『発見のモニュメント』",
      badge: "世界史の転換点",
      body: "15世紀、エンリケ航海王子の後援のもと、ポルトガルは逆風でも航行できる三角帆の『キャラベル船』と天測航法を革新。バルトロメウ・ディアスの喜望峰到達（1488年）、ヴァスコ・ダ・ガマのインド航路開拓（1498年）、カブラルのブラジル到達（1500年）を成し遂げ、世界を海で結んだ最初の海洋帝国となった",
      trivia: "リスボン・ベレン地区の『発見のモニュメント』前の広場には世界地図の石畳が描かれ、日本列島の位置にはポルトガル人来航の年『1541 / 1543』が記されている"
    },
    {
      id: "c-earthquake",
      category: "history",
      pt: "Terramoto de 1755",
      kana: "テハモートゥ・デ・1755",
      title: "1755年リスボン大地震と耐震都市の誕生",
      badge: "防災・都市史",
      body: "1755年11月1日（諸聖人の日）の朝、巨大地震・大津波・火災がリスボンを襲い、市街の大半が崩壊した。宰相ポンバル侯爵は『死者を葬り、生者を養え』と指揮を執り、世界で初めて建築物に木造耐震枠『ガイオラ・ポンバリーナ』を導入。近代地震学と都市計画の原点となった",
      trivia: "地震を免れて屋根のないまま残されたカルモ修道院跡（Convento do Carmo）は、今も青空を天井とする遺構としてリスボン中心部に佇む"
    },
    {
      id: "c-carnation",
      category: "history",
      pt: "Revolução dos Cravos (25 de Abril)",
      kana: "フヴォルサウン・ドゥシュ・クラーヴシュ",
      title: "銃口に花を挿した『カーネーション革命』",
      badge: "現代史・自由の象徴",
      body: "1974年4月25日、約半世紀続いた独裁体制（エスタド・ノヴォ）を、若手将校と市民が『一発の銃弾も撃たずに』終わらせた無血民主化革命。花売りの女性セレステが兵士の銃口に赤いカーネーションを挿したことからこの名が付いた。4月25日は今も『自由の日』として国民が最も誇りにする祝日",
      trivia: "リスボンの赤い吊り橋『4月25日橋（Ponte 25 de Abril）』はこの革命を記念して改名された。革命開始の合図はラジオで流れた反戦歌『Grândola, Vila Morena』"
    },

    /* 暮らし・祝祭・旅マナー */
    {
      id: "c-festivals",
      category: "life",
      pt: "Santos Populares",
      kana: "サントゥシュ・ポプラールシュ",
      title: "6月の熱狂！『聖人祭』とイワシとバジル",
      badge: "伝統祭り",
      body: "6月のポルトガルは街中が色とりどりのガーランドと炭火焼きイワシの香りに包まれる。リスボンの『聖アントニオ祭（6月12〜13日）』では路地に即席グリルが並び、恋人たちは小さなバジルの鉢植え（manjerico）に恋の詩を添えて贈る。ポルトの『聖ヨハネ祭（6月23〜24日）』ではすれ違う人の頭をプラスチックハンマーで軽く叩いて祝福する",
      trivia: "バジル（manjerico）を直接鼻に近づけて嗅ぐと枯れるという迷信があり、手でそっと撫でて香りを移してから嗅ぐのがポルトガル流"
    },
    {
      id: "c-dining-etiquette",
      category: "life",
      pt: "Couvert e Etiqueta",
      kana: "クヴェール・イ・エティケータ",
      title: "知っておきたい！レストラン『お通し』と食事時間",
      badge: "旅の実践マナー",
      body: "ポルトガルのレストランでは注文前にパン・バター・オリーブ・チーズ（Couvert）が運ばれるが、無料サービスではなく『手をつけた分だけ課金される』（相場1〜4ユーロ）。不要なら触れずに『Não queremos o couvert, obrigado』と返せば無料",
      trivia: "食事時間は日本よりやや遅め（昼食12:30〜14:30、夕食20:00〜22:00）。チップは必須ではないが、良いサービスにはお釣りの端数や5〜10%をテーブルに残すとスマート"
    },
    {
      id: "c-greetings-custom",
      category: "life",
      pt: "Dois Beijinhos & Hospitalidade",
      kana: "ドイシュ・ベイジーニュシュ",
      title: "ポルトガル人の気質・挨拶・暮らしのリズム",
      badge: "暮らしと国民性",
      body: "同じイベリア半島でもスペインの陽気さとは異なり、ポルトガル人は『穏やかで礼儀正しく、控えめで温かい』気質と評され、日本人と感性が近いと言われる。初対面やビジネスは握手（aperto de mão）、親しくなると女性同士・男女間では右頬→左頬の順に2回軽く頬を合わせる挨拶（dois beijinhos）をする",
      trivia: "お店に入るとき・出るとき・バスに乗るときに『Bom dia / Boa tarde』と目を見て挨拶するだけで、現地の人の対応が柔らかくなる"
    },
    {
      id: "c-safety-tips",
      category: "life",
      pt: "Dicas Práticas de Viagem",
      kana: "ディーカシュ・プラーティカシュ",
      title: "安全・治安・現金＆カード・旅のコツ",
      badge: "実用ガイド",
      body: "ポルトガルは世界平和度指数（GPI）で常に世界トップ10に入る安全な国だが、リスボンの観光路線『市電28番』や展望台などの混雑スポットではスリ（carteiristas）対策として、リュックを前に抱え、ファスナーを閉める",
      trivia: "都市部ではキャッシュレスが進んでいるが、老舗のタスカ（大衆食堂）や市場にはポルトガル国内専用カード（Multibanco）のみ対応で海外クレカ不可の店もあるため、30〜50ユーロ程度の現金があると安心"
    }
  ],

  /* 3. 日本とポルトガル＆ポルトガル史タイムライン */
  historyTimeline: [
    { year: "1143", title: "ポルトガル王国 建国", desc: "アフォンソ1世（アフォンソ・エンリケス）がサモーラ条約で独立を承認させ、欧州最古級の国境線を持つ王国が誕生" },
    { year: "1290", title: "コインブラ大学 創立", desc: "ディニス王によりポルトガル最初の大学が設立。以後700年以上、ポルトガル語圏の学問・文化の中心となる" },
    { year: "1415–1500", title: "大航海時代の幕開け", desc: "エンリケ航海王子、喜望峰到達（1488）、ヴァスコ・ダ・ガマのインド航路開拓（1498）、ブラジル到達（1500）で世界史を刷新。" },
    { year: "1543", title: "種子島漂着・日葡交流の始まり", desc: "ポルトガル船の種子島漂着により西洋文化と火縄銃が伝来。パン・カステラ・ボタンなど多くのポルトガル語が日本語に定着" },
    { year: "1582–1603", title: "天正遣欧少年使節 & 『日葡辞書』", desc: "九州の少年使節団がリスボンに上陸。長崎ではイエズス会が約3万2千語を収録した『日葡辞書』を刊行" },
    { year: "1755", title: "リスボン大地震と近代都市再建", desc: "大地震・津波の惨禍から、ポンバル侯爵が世界初の耐震木枠構造と格子状都市計画でバイシャ地区を再建" },
    { year: "1974", title: "カーネーション革命（4月25日）", desc: "兵士の銃口に赤いカーネーションを挿した無血革命で独裁体制が終結し、民主化と欧州統合への道が開けた" },
    { year: "現在", title: "伝統とイノベーションが共存する国", desc: "再生可能エネルギー先進国・Web Summit開催地として注目されつつ、ファドやアズレージョ、温かい人情を守り続けている" }
  ],

  /* 4. ポルトガル語＆ポルトガル文化 総合力検定クイズ（全18問） */
  quizQuestions: [
    {
      id: "q01",
      category: "language",
      question: "女性がポルトガル語で「ありがとう」と伝えるとき、正しいのはどれ？",
      ptAudio: "Muito obrigada!",
      options: ["Obrigado（オブリガードゥ）", "Obrigada（オブリガーダ）", "Obrigados（オブリガードゥシュ）", "相手の性別によって決まる"],
      answer: 1,
      explanation: "obrigado / obrigada は『感謝の義務を負った』という形容詞由来のため、相手ではなく【話し手自身の性別】に合わせる。女性なら『Obrigada!』、男性なら『Obrigado!』"
    },
    {
      id: "q02",
      category: "language",
      question: "ポルトガル本土（欧州ポルトガル語）で「電車」と「バス」を何と呼ぶ？",
      ptAudio: "comboio e autocarro",
      options: ["trem / ônibus", "comboio / autocarro", "metro / táxi", "barco / elétrico"],
      answer: 1,
      explanation: "ポルトガル本土（PT-PT）では電車が『comboio』、バスが『autocarro』。ブラジル（PT-BR）の『trem / ônibus』とは異なるので、旅行では必ず覚えたい単語"
    },
    {
      id: "q03",
      category: "language",
      question: "欧州ポルトガル語の発音で、語末の「-s」（例：português, dois）はどう聞こえることが多い？",
      ptAudio: "português, dois cafés",
      options: ["「ズ（z）」と濁る", "発音せず完全に黙字になる", "「シュ（ʃ）」と発音される", "「ツ（ts）」と発音される"],
      answer: 2,
      explanation: "ポルトガル本土では語末や無声子音前の s / z が『シュ（ʃ）』になるのが最大の特徴。『português』は『ポルトゥゲーシュ』、『dois cafés』は『ドイシュ・カフェシュ』のように響く"
    },
    {
      id: "q04",
      category: "language",
      question: "ポルトガル語で「私は日本出身で、今はリスボンにいます」を正しく表す動詞の組み合わせは？",
      ptAudio: "Sou do Japão e agora estou em Lisboa.",
      options: ["Estou do Japão / sou em Lisboa", "Sou do Japão / estou em Lisboa", "Tenho do Japão / vou em Lisboa", "Falo do Japão / estou em Lisboa"],
      answer: 1,
      explanation: "出身・国籍のような変わらない本質には『ser（sou）』、一時的な現在地・状態には『estar（estou）』を使う。『Sou do Japão, estou em Lisboa.』が正解"
    },
    {
      id: "q05",
      category: "language",
      question: "ポルトガル語で「月曜日」は何と言う？",
      ptAudio: "segunda-feira",
      options: ["lunes", "primeira-feira", "segunda-feira", "domingo"],
      answer: 2,
      explanation: "ポルトガル語の曜日は日曜日（domingo＝主の日）から数えて、月曜を『第2の市日＝segunda-feira』と呼ぶ。火曜は terça-feira、金曜は sexta-feira"
    },
    {
      id: "q06",
      category: "language",
      question: "ポルトガルのカフェで「お手洗いはどこですか？」と尋ねる最も一般的な表現は？",
      ptAudio: "Onde fica a casa de banho?",
      options: ["Onde fica a casa de banho?", "Onde fica o banheiro?", "Quanto custa a conta?", "A que horas abre?"],
      answer: 0,
      explanation: "ポルトガル本土ではお手洗いを『a casa de banho（カーザ・デ・バーニュ）』と言う。『banheiro』はブラジルでの一般的な呼び方"
    },
    {
      id: "q07",
      category: "language",
      question: "前置詞「em（〜の中で）」と男性定冠詞「o」が縮約した形（例：ポルトで＝ ___ Porto）は？",
      ptAudio: "Estou no Porto.",
      options: ["do", "ao", "no", "pelo"],
      answer: 2,
      explanation: "em + o = no、em + a = na。ポルト（o Porto）や日本（o Japão）は定冠詞が付くため『no Porto（ポルトで）』『no Japão（日本で）』になる"
    },
    {
      id: "q08",
      category: "language",
      question: "ポルトガル語で「パン」「ボタン」「シャボン」に共通する鼻母音の綴りは？",
      ptAudio: "pão, botão, sabão",
      options: ["-lh", "-nh", "-ão", "-ç"],
      answer: 2,
      explanation: "pão（パン）・botão（ボタン）・sabão（シャボン）はいずれもポルトガル語特有の鼻母音『-ão』で終わる南蛮語。日本語に取り入れられたとき『ン』の音として定着した"
    },
    {
      id: "q09",
      category: "language",
      question: "ポルトガルのレストランやカフェで丁寧に「〜をいただきたいのですが」と注文するときに使う動詞形は？",
      ptAudio: "Queria um pastel de nata, se faz favor.",
      options: ["Queria（querer の線過去）", "Fui（ir の点過去）", "Serei（ser の未来形）", "Comi（comer の点過去）"],
      answer: 0,
      explanation: "『Quero（欲しい）』よりも線過去の『Queria 〜（〜をいただきたいのですが）』が、ポルトガル式の柔らかな注文フレーズ"
    },
    {
      id: "q10",
      category: "cities",
      question: "ポルトガルの国名『Portugal』の語源となった、ドウロ川沿いの北部都市はどこ？",
      ptAudio: "Porto",
      options: ["リスボン（Lisboa）", "ポルト（Porto）", "コインブラ（Coimbra）", "ファロ（Faro）"],
      answer: 1,
      explanation: "ローマ時代の港町『ポルトゥス・カレ（Portus Cale＝現在のポルトと対岸ガイア）』が『Portucale → Portugal』となり、国名の語源になった"
    },
    {
      id: "q11",
      category: "cities",
      question: "ユーラシア大陸最西端「ロカ岬」の石碑に刻まれている詩人カモンイスの言葉は？",
      ptAudio: "Aqui, onde a terra se acaba e o mar começa.",
      options: ["ここにポルトガルが生まれた", "ここに地果て、海始まる", "死者を葬り、生者を養え", "海はすべての民のもの"],
      answer: 1,
      explanation: "ロカ岬には国民的叙事詩『ウズ・ルジアダス』の一節『Aqui, onde a terra se acaba e o mar começa（ここに地果て、海始まる）』が刻まれている"
    },
    {
      id: "q12",
      category: "cities",
      question: "1290年創立の欧州最古級大学があり、書物を守る『コウモリ』が棲むジョアニナ図書館がある都市は？",
      ptAudio: "Coimbra",
      options: ["エヴォラ", "コインブラ", "アヴェイロ", "ブラガ"],
      answer: 1,
      explanation: "コインブラ大学の黄金のバロック図書館『ジョアニナ図書館』では、夜間に小さなコウモリが飛んで、古書を食べる虫を退治してくれる"
    },
    {
      id: "q13",
      category: "cities",
      question: "「ここにポルトガルが生まれた（Aqui nasceu Portugal）」と城壁に記された建国の地はどこ？",
      ptAudio: "Guimarães",
      options: ["オビドス", "ファロ", "ギマランイス", "シントラ"],
      answer: 2,
      explanation: "北部ミーニョ地方のギマランイスは初代国王アフォンソ・エンリケス生誕の地で、ポルトガル建国の揺籃と称される"
    },
    {
      id: "q14",
      category: "cities",
      question: "カラフルな木造船『モリセイロ』が運河を行き交い、名菓『オヴォシュ・モレシュ』で有名な都市は？",
      ptAudio: "Aveiro",
      options: ["アヴェイロ", "エヴォラ", "リスボン", "シントラ"],
      answer: 0,
      explanation: "『ポルトガルのヴェネツィア』と称されるアヴェイロ。近郊コスタ・ノヴァの縞模様ハウスも人気スポット"
    },
    {
      id: "q15",
      category: "culture",
      question: "ポルトガルのレストランで着席時に運ばれるパンやオリーブ（Couvert）の正しいルールは？",
      ptAudio: "couvert",
      options: ["法律で無料サービスと決まっている", "手をつけた分だけ課金され、不要なら丁寧に断ってよい", "必ず全品注文しなければならない", "観光客のみ追加料金がかかる"],
      answer: 1,
      explanation: "Couvert は食べた分だけ精算されるシステム。不要なら手をつけずに『Não queremos o couvert, obrigado』と伝えれば料金はかからない"
    },
    {
      id: "q16",
      category: "culture",
      question: "エッグタルト（パステル・デ・ナタ）などポルトガルに卵黄スイーツが多い歴史的理由は？",
      ptAudio: "pastel de nata",
      options: ["修道院で服の糊付けやワイン醸造に大量の『卵白』を使い、卵黄が余ったため", "国王が卵白を食べることを禁じたため", "鶏の品種が卵黄だけ大きかったため", "ブラジルから卵黄だけが輸入されたため"],
      answer: 0,
      explanation: "修道院で修道服の糊付けやワインの清澄に大量の卵白を使った結果、余った卵黄を砂糖と合わせた修道院菓子文化が花開いた"
    },
    {
      id: "q17",
      category: "culture",
      question: "1974年4月25日、独裁体制を無血で終わらせた革命で兵士の銃口に挿された花は？",
      ptAudio: "Revolução dos Cravos",
      options: ["赤いバラ", "白いユリ", "赤いカーネーション", "黄色いヒマワリ"],
      answer: 2,
      explanation: "『カーネーション革命（Revolução dos Cravos）』。4月25日は今もポルトガルで最も大切な祝日のひとつ『自由の日』"
    },
    {
      id: "q18",
      category: "culture",
      question: "ポルトガルが世界シェア約50％を誇り、木を伐採せずに収穫できるサステナブル名産品は？",
      ptAudio: "cortiça",
      options: ["オリーブ油", "コルク（Cortiça）", "羊毛", "陶器タイル"],
      answer: 1,
      explanation: "アレンテージョ地方などに広がるコルク樫は、木を切らず9年ごとに樹皮だけを剥がして再生させるため、CO2吸収にも貢献するサステナブル素材"
    }
  ]
};
