/* ==========================================================================
   Português Atlas — 日本人のためのポルトガル語学習データ
   欧州ポルトガル語（ポルトガル本土：PT-PT）を基本とし、
   ブラジルポルトガル語（PT-BR）との主な差異も併記しています。
   ========================================================================== */

window.PT_LANG_DATA = {
  /* 1. 日本語に根づくポルトガル語（南蛮語） */
  nanbanWords: [
    { ja: "パン", pt: "pão", kana: "パウン", meaning: "パン", era: "16世紀・南蛮貿易", note: "鼻母音「ão」は日本語では「ン」で定着しました。複数形は pães（パインシュ）。" },
    { ja: "カステラ", pt: "pão de Castela", kana: "パウン・デ・カシュテーラ", meaning: "カスティーリャのパン", era: "長崎伝来", note: "イベリア半島の古王国カスティーリャ地方の菓子が由来。ポルトガルには原型とされる『Pão de Ló』があります。" },
    { ja: "ボタン", pt: "botão", kana: "ボタウン", meaning: "ボタン・つぼみ", era: "安土桃山時代", note: "洋服の留め具とともに伝来。語尾の「-ão」が日本語の「-アン」に聞こえた好例です。" },
    { ja: "コップ", pt: "copo", kana: "コープ", meaning: "グラス・杯", era: "16〜17世紀", note: "英語の cup ではなく、ポルトガル語 copo（あるいはオランダ語 kop）が語源とされます。" },
    { ja: "カルタ", pt: "carta", kana: "カルタ", meaning: "手紙・トランプ札", era: "天正年間", note: "ポルトガル船員が持ち込んだカード遊びが、日本の『天正かるた』『いろはかるた』へ発展しました。" },
    { ja: "金平糖", pt: "confeito", kana: "コンフェイトゥ", meaning: "砂糖菓子", era: "1569年 宣教師献上", note: "ルイス・フロイスが織田信長に献上した記録が残る象徴的な南蛮菓子です。" },
    { ja: "合羽（カッパ）", pt: "capa", kana: "カーパ", meaning: "マント・外套", era: "16世紀", note: "宣教師が羽織っていた袖なしマント『capa』が日本の雨具の呼び名になりました。" },
    { ja: "天ぷら", pt: "têmpora", kana: "テンポラ", meaning: "四季の斎日（魚食の時期）", era: "16世紀・諸説あり", note: "カトリックの断肉日（quattuor tempora）に魚介を揚げて食べた風習に由来する説が有名です。" },
    { ja: "タバコ", pt: "tabaco", kana: "タバーク", meaning: "煙草", era: "16世紀末", note: "ポルトガル商人を通じて日本へ伝わり、長崎や薩摩から全国へ広まりました。" },
    { ja: "ビードロ", pt: "vidro", kana: "ヴィードゥル", meaning: "ガラス", era: "江戸時代", note: "長崎ビードロなどガラス工芸の呼び名として現代にも美しい響きが残っています。" },
    { ja: "シャボン", pt: "sabão", kana: "サバウン", meaning: "石鹸", era: "16世紀", note: "『シャボン玉』のシャボン。ポルトガル語の石鹸 sabão に由来します。" },
    { ja: "襦袢（じゅばん）", pt: "gibão", kana: "ジバウン", meaning: "上衣・肌着", era: "桃山〜江戸", note: "和服の下に着る長襦袢の語源も、なんとポルトガル語の衣装『gibão』です。" },
    { ja: "チャルメラ", pt: "charamela", kana: "シャラメーラ", meaning: "木管楽器（オーボエの原型）", era: "16世紀", note: "屋台ラーメンでおなじみの笛の名も、ポルトガル伝来の楽器 charamela から。" },
    { ja: "おんぶ・ブランコ", pt: "balanço", kana: "バランッス", meaning: "揺れること・ブランコ", era: "江戸時代（諸説あり）", note: "揺れを意味する balanço が『ブランコ』の語源のひとつとして挙げられます。" }
  ],

  /* 2. 欧州ポルトガル語 (PT-PT) vs ブラジルポルトガル語 (PT-BR) */
  ptComparison: [
    { topic: "語末の -s / -z の発音", pt: "「シュ（ʃ）」と発音（例：português＝ポルトゥゲーシュ）", br: "地域差はあるが標準的には「ス（s）」（リオはシュ）", tip: "ポルトガルで『オブリガードシュ』『ボーシュ』のように『シュ』が多く聞こえる最大の理由です。" },
    { topic: "無強勢の母音（e / o）", pt: "非常に弱く発音、しばしば脱落（例：telefone → トゥルフォーヌ）", br: "母音をはっきり大きく開いて発音（例：テレフォーニ）", tip: "欧州ポルトガル語は少しロシア語やスラブ語にも似た子音重視の引き締まった響きになります。" },
    { topic: "t / d + i・無強勢 e", pt: "そのまま「ティ・ディ」（例：dia＝ディーア）", br: "破擦音「チ・ジ」（例：dia＝ジーア / boa noite＝ボア・ノイチ）", tip: "日本人がよく聞く『ボア・ノイチ』はブラジル発音。ポルトガル本土では『ボア・ノイトゥ』に近くなります。" },
    { topic: "進行形（〜している）", pt: "estar a + 不定詞（Estou a estudar.）", br: "estar + 現在分詞（Estou estudando.）", tip: "ポルトガル旅行・現地学習では『estar a 〜』を使うと一気に自然な欧州ポルトガル語になります。" },
    { topic: "二人称（あなた・君）", pt: "親しい相手は tu（活用あり）、丁寧は o senhor / a senhora や三人称省略", br: "広く você（三人称単数と同じ活用）を使用", tip: "ポルトガルで初対面の目上に直接『você』と呼びかけるのは少し距離感が硬いことがあるため、主語を省くか『o senhor / a senhora』がスマートです。" },
    { topic: "朝食", pt: "o pequeno-almoço（プケーヌ・アルモース）", br: "o café da manhã（カフェ・ダ・マニャン）", tip: "ホテルで朝食時間を聞くときは『A que horas é o pequeno-almoço?』が通じます。" },
    { topic: "電車 / バス", pt: "o comboio（コンボイウ） / o autocarro（アウトカーフ）", br: "o trem / o ônibus", tip: "リスボン・ポルト間の鉄道（CP）や空港バス案内板は必ず comboio・autocarro と表記されます。" },
    { topic: "携帯電話 / ジュース", pt: "o telemóvel（テレモーヴェル） / o sumo（スーム）", br: "o celular / o suco", tip: "カフェで生搾りオレンジジュースを頼むなら『Um sumo de laranja natural, por favor.』！" },
    { topic: "お手洗い（トイレ）", pt: "a casa de banho（カーザ・デ・バーニュ）", br: "o banheiro（バニェイル）", tip: "ポルトガルではレストランでも駅でも『Onde fica a casa de banho?』が定番です。" },
    { topic: "おいしい・すごい（口語）", pt: "fixe!（フィーシュ：いいね！最高！）", br: "legal!（レガウ：いいね！）", tip: "リスボンやポルトの日常会話で『Que fixe!（なんて最高！）』は頻出です。" }
  ],

  /* 3. アルファベット 26文字 */
  alphabet: [
    { letter: "A", name: "á", kana: "アー", example: "água", meaning: "水" },
    { letter: "B", name: "bê", kana: "ベー", example: "bom", meaning: "良い" },
    { letter: "C", name: "cê", kana: "セー", example: "café", meaning: "コーヒー" },
    { letter: "D", name: "dê", kana: "デー", example: "dia", meaning: "日・昼" },
    { letter: "E", name: "é", kana: "エー", example: "escola", meaning: "学校" },
    { letter: "F", name: "efe", kana: "エーフ", example: "fado", meaning: "ファド" },
    { letter: "G", name: "gê", kana: "ジェー", example: "gato", meaning: "猫" },
    { letter: "H", name: "agá", kana: "アガー", example: "hotel", meaning: "ホテル（無音）" },
    { letter: "I", name: "i", kana: "イー", example: "ilha", meaning: "島" },
    { letter: "J", name: "jota", kana: "ジョータ", example: "janela", meaning: "窓" },
    { letter: "K", name: "capa", kana: "カーパ", example: "kiwi", meaning: "キウイ（外来語）" },
    { letter: "L", name: "ele", kana: "エール", example: "livro", meaning: "本" },
    { letter: "M", name: "eme", kana: "エーム", example: "mar", meaning: "海" },
    { letter: "N", name: "ene", kana: "エーヌ", example: "noite", meaning: "夜" },
    { letter: "O", name: "ó", kana: "オー", example: "olá", meaning: "やあ・こんにちは" },
    { letter: "P", name: "pê", kana: "ペー", example: "pão", meaning: "パン" },
    { letter: "Q", name: "quê", kana: "ケー", example: "queijo", meaning: "チーズ" },
    { letter: "R", name: "erre", kana: "エーフ", example: "rua", meaning: "通り" },
    { letter: "S", name: "esse", kana: "エース", example: "sol", meaning: "太陽" },
    { letter: "T", name: "tê", kana: "テー", example: "terra", meaning: "大地・故郷" },
    { letter: "U", name: "u", kana: "ウー", example: "uva", meaning: "ぶどう" },
    { letter: "V", name: "vê", kana: "ヴェー", example: "vinho", meaning: "ワイン" },
    { letter: "W", name: "dáblio", kana: "ダブリウ", example: "wi-fi", meaning: "Wi-Fi（外来語）" },
    { letter: "X", name: "xis", kana: "シーシュ", example: "xícara", meaning: "カップ" },
    { letter: "Y", name: "ípsilon", kana: "イプシロン", example: "yoga", meaning: "ヨガ（外来語）" },
    { letter: "Z", name: "zê", kana: "ゼー", example: "zero", meaning: "ゼロ" }
  ],

  /* 4. 日本人が最初に押さえるべき発音8大ルール */
  pronunciationRules: [
    {
      title: "鼻母音（ã, õ, ão, ões, em, im）",
      badge: "最重要",
      ipa: "/ɐ̃w̃/ /õj̃ʃ/",
      rule: "チルダ（~）が付く母音や、音節末の m / n は、舌を口蓋に付けず鼻に息を抜きながら発音します。日本語の「パン」の『ン』で唇を閉じないようにするのがコツです。",
      samples: [
        { pt: "não", kana: "ナウン", ja: "いいえ" },
        { pt: "coração", kana: "コラサウン", ja: "心・ハート" },
        { pt: "limões", kana: "リモインシュ", ja: "レモン（複数）" },
        { pt: "também", kana: "タンバイン", ja: "〜もまた" }
      ]
    },
    {
      title: "欧州特有の「語末・子音前の s / z ＝ シュ」",
      badge: "PT-PT特徴",
      ipa: "/ʃ/ /ʒ/",
      rule: "ポルトガル本土では、語末や無声子音（p, t, c, f）の前の s / z は「シュ」、有声子音（b, d, g, m, n, l, r）の前では「ジュ」になります。母音に挟まれた s は「ズ」です。",
      samples: [
        { pt: "Lisboa", kana: "リジュボーア", ja: "リスボン" },
        { pt: "português", kana: "ポルトゥゲーシュ", ja: "ポルトガル語" },
        { pt: "dois cafés", kana: "ドイシュ・カフェシュ", ja: "コーヒー2つ" },
        { pt: "casa", kana: "カーザ", ja: "家（母音間＝ズ）" }
      ]
    },
    {
      title: "二重子音 lh / nh / ch",
      badge: "必須ルール",
      ipa: "/ʎ/ /ɲ/ /ʃ/",
      rule: "lh は日本語の「リャ・リュ・リョ」、nh は「ニャ・ニュ・ニョ」、ch は英語の sh と同じ「シャ・シュ・ショ」に近い音になります。",
      samples: [
        { pt: "bacalhau", kana: "バカリャウ", ja: "干しダラ" },
        { pt: "vinho", kana: "ヴィーニュ", ja: "ワイン" },
        { pt: "chá", kana: "シャー", ja: "お茶（茶＝中国語由来）" },
        { pt: "mulher", kana: "ムリェール", ja: "女性" }
      ]
    },
    {
      title: "R と RR の2つの音",
      badge: "コツあり",
      ipa: "/ʁ/ vs /ɾ/",
      rule: "語頭の r や rr はフランス語の R のように喉の奥を震わせる『強いR（ハ行に近い摩擦音）』。母音に挟まれた1つの r は日本語のラ行に近い軽いはじき音です。",
      samples: [
        { pt: "rua", kana: "フーア（喉のR）", ja: "通り" },
        { pt: "carro", kana: "カーフ（喉のR）", ja: "車" },
        { pt: "caro", kana: "カール（軽いR）", ja: "高価な" },
        { pt: "obrigado", kana: "オブリガードゥ", ja: "ありがとう" }
      ]
    },
    {
      title: "C / Ç（セディージャ）と G の変化",
      badge: "綴り法則",
      ipa: "/s/ /k/ /ʒ/ /g/",
      rule: "c と g は後ろに e / i が来ると軟音（c→サ行、g→ジャ行）、a / o / u が来ると硬音（c→カ行、g→ガ行）。a / o / u の前でもサ行にしたいときに『ç』を使います。",
      samples: [
        { pt: "praça", kana: "プラーサ", ja: "広場" },
        { pt: "cidade", kana: "シダードゥ", ja: "都市" },
        { pt: "gente", kana: "ジェントゥ", ja: "人々" },
        { pt: "guitarra", kana: "ギターハ", ja: "ギター（uは読まない）" }
      ]
    },
    {
      title: "H は常に無音！",
      badge: "安心ルール",
      ipa: "∅",
      rule: "語頭の h は一切発音しません（ただし lh / nh / ch の組み合わせは別）。英語の癖で「ホテル」と h を出さないように注意しましょう。",
      samples: [
        { pt: "hotel", kana: "オテール", ja: "ホテル" },
        { pt: "hora", kana: "オーラ", ja: "時間・時刻" },
        { pt: "hoje", kana: "オージュ", ja: "今日" },
        { pt: "homem", kana: "オーマイン", ja: "男性" }
      ]
    },
    {
      title: "無強勢の e / o が弱まる（PT-PT）",
      badge: "リスニング鍵",
      ipa: "/ɨ/ /u/",
      rule: "アクセントのない語末の o は「ウ」、アクセントのない e はごく短い「ゥ」や無音に近く発音されます。これを知ると現地リスニングが一気に楽になります。",
      samples: [
        { pt: "obrigado", kana: "オブリガードゥ", ja: "ありがとう" },
        { pt: "noite", kana: "ノイトゥ", ja: "夜" },
        { pt: "pequeno", kana: "プケーヌ", ja: "小さい" },
        { pt: "excelente", kana: "エシュスレントリー", ja: "素晴らしい" }
      ]
    },
    {
      title: "アクセント記号と強勢3原則",
      badge: "読み分け",
      ipa: "´ ^ ~ `",
      rule: "①アクセント記号（á, ê など）があればそこを強く読む。②記号がなく a, e, o, am, em (+s) で終わる語は後ろから2番目の音節。③それ以外（i, u, r, l, z, ão など）は最後の音節を強く読みます。",
      samples: [
        { pt: "café", kana: "カ『フェ』", ja: "コーヒー（記号＝開いたエ）" },
        { pt: "português", kana: "ポルトゥ『ゲー』シュ", ja: "ポルトガル語（^＝閉じたエ）" },
        { pt: "amigo", kana: "ア『ミー』グ", ja: "友達（o終わり→後ろから2番目）" },
        { pt: "falar", kana: "ファ『ラー』ル", ja: "話す（r終わり→最後）" }
      ]
    }
  ],

  /* 5. 場面別・実用フレーズ集（全42フレーズ） */
  phrases: [
    /* 挨拶・基本 */
    { id: "p01", category: "greetings", pt: "Bom dia!", ipa: "/bõ ˈdi.ɐ/", kana: "ボン・ディーア", ja: "おはようございます（正午まで）", note: "お店に入ったとき、すれ違うとき、ポルトガルでは昼12時頃まで最もよく使う基本挨拶です。" },
    { id: "p02", category: "greetings", pt: "Boa tarde!", ipa: "/ˈbo.ɐ ˈtaɾ.dɨ/", kana: "ボア・タルドゥ", ja: "こんにちは（午後〜夕方）", note: "昼食後から日没（夏は20時頃）まで使えます。" },
    { id: "p03", category: "greetings", pt: "Boa noite!", ipa: "/ˈbo.ɐ ˈnoj.tɨ/", kana: "ボア・ノイトゥ", ja: "こんばんは / おやすみなさい", note: "夜の挨拶にも、別れ際・就寝前にも使える万能表現です。", br: "ブラジルでは『ボア・ノイチ』" },
    { id: "p04", category: "greetings", pt: "Olá! Tudo bem?", ipa: "/ɔˈla ˈtu.ðu ˈbɐ̃j/", kana: "オラー！トゥードゥ・バイン？", ja: "やあ！元気ですか？", note: "答えは『Tudo bem, obrigado/a! E consigo?（元気です、ありがとう！あなたは？）』が自然です。" },
    { id: "p05", category: "greetings", pt: "Muito obrigado. / Muito obrigada.", ipa: "/ˈmũj.tu ɔ.βɾiˈɣa.ðu/", kana: "ムイントゥ・オブリガードゥ / オブリガーダ", ja: "本当にありがとうございます", note: "話し手が男性なら obrigado、女性なら obrigada。相手の性別ではなく『自分の性別』で変わります！" },
    { id: "p06", category: "greetings", pt: "De nada. / Não tem de quê.", ipa: "/dɨ ˈna.ðɐ/", kana: "デ・ナーダ / ナウン・タイン・デ・ケー", ja: "どういたしまして", note: "『Ora essa!（いやいや、とんでもない）』もポルトガルらしい温かい返答です。" },
    { id: "p07", category: "greetings", pt: "Por favor. / Se faz favor.", ipa: "/puɾ fɐˈvoɾ/ /sɨ ˈfaʃ fɐˈvoɾ/", kana: "プル・ファヴォール / ス・ファシュ・ファヴォール", ja: "お願いします", note: "ポルトガル本土では『Se faz favor（もしよろしければ）』が非常に丁寧でよく使われます！" },
    { id: "p08", category: "greetings", pt: "Com licença.", ipa: "/kõ liˈsẽ.sɐ/", kana: "コン・リセンサ", ja: "失礼します（人ごみを通るときなど）", note: "狭い市電28番や路地で前を通らせてもらうときの必須フレーズです。" },
    { id: "p09", category: "greetings", pt: "Desculpe, pode repetir?", ipa: "/dɨʃˈkuɫ.pɨ ˈpɔ.ðɨ ʁɨ.pɨˈtiɾ/", kana: "デシュクルプ、ポードゥ・フプティール？", ja: "すみません、もう一度言っていただけますか？", note: "呼びかけの『すみません』にも、謝罪の『ごめんなさい』にも使えます。" },
    { id: "p10", category: "greetings", pt: "Chamo-me Yuki. Sou do Japão.", ipa: "/ˈʃɐ.mu mɨ ˈju.ki ˈso ðu ʒɐˈpɐ̃w̃/", kana: "シャーム・ム・ユキ。ソウ・ドゥ・ジャパウン", ja: "ユキと申します。日本出身です。", note: "日本は o Japão（男性名詞＋定冠詞）なので『do Japão』になります。欧州では目的格代名詞が動詞の後ろにハイフンで付く（Chamo-me）のが基本です。" },
    { id: "p11", category: "greetings", pt: "Muito prazer!", ipa: "/ˈmũj.tu pɾɐˈzeɾ/", kana: "ムイントゥ・プラゼール", ja: "はじめまして（お会いできて嬉しいです）", note: "直訳は『大きな喜び』。握手しながら微笑んで伝えます。" },
    { id: "p12", category: "greetings", pt: "Até logo! / Adeus!", ipa: "/ɐˈtɛ ˈlɔ.ɣu/ /ɐˈðewʃ/", kana: "アテー・ローグ / アデウシュ", ja: "また後で！ / さようなら！", note: "店員さんと別れるときは『Obrigado/a, bom dia!』や『Até logo!』が爽やかです。" },

    /* カフェ・レストラン */
    { id: "p13", category: "dining", pt: "Uma mesa para dois, se faz favor.", ipa: "/ˈu.mɐ ˈme.zɐ ˈpɐ.ɾɐ ˈdojʃ/", kana: "ウマ・メーザ・パラ・ドイシュ、ス・ファシュ・ファヴォール", ja: "2人用の席をお願いします。", note: "1人なら para um（男性）/ para uma（女性）、3人なら para três。" },
    { id: "p14", category: "dining", pt: "Uma bica e um pastel de nata, por favor.", ipa: "/ˈu.mɐ ˈβi.kɐ i ũ pɐʃˈtɛɫ dɨ ˈna.tɐ/", kana: "ウマ・ビーカ・イ・ウン・パシュテル・デ・ナータ", ja: "エスプレッソ1杯とパステル・デ・ナタを1つお願いします。", note: "リスボンではエスプレッソを『bica』、ポルトでは『cimbalino』と呼びます！", br: "ブラジルでは cafezinho / café expresso" },
    { id: "p15", category: "dining", pt: "O que recomenda?", ipa: "/u kɨ ʁɨ.kuˈmẽ.dɐ/", kana: "ウ・ク・フコメンダ？", ja: "おすすめは何ですか？", note: "本日の日替わり定食を聞くなら『Qual é o prato do dia?』が通（ツウ）です。" },
    { id: "p16", category: "dining", pt: "Queria um copo de vinho verde.", ipa: "/kɨˈɾi.ɐ ũ ˈkɔ.pu dɨ ˈvi.ɲu ˈveɾ.dɨ/", kana: "クリア・ウン・コープ・デ・ヴィーニュ・ヴェルドゥ", ja: "ヴィーニョ・ヴェルデを1杯いただきたいのですが。", note: "querer の線過去『queria』を使うと『〜をいただきたいのですが』と非常に丁寧になります！" },
    { id: "p17", category: "dining", pt: "Não queremos o couvert, obrigado.", ipa: "/nɐ̃w̃ kɨˈɾe.muʃ u kuˈvɛɾ/", kana: "ナウン・ケレームシュ・ウ・クヴェール、オブリガードゥ", ja: "お通し（パン・オリーブ等）は結構です、ありがとう。", note: "ポルトガルでは着席時に運ばれるパンやチーズ（couvert）は食べた分だけ課金されます。不要なら丁寧に断ってOK！" },
    { id: "p18", category: "dining", pt: "Uma garrafa de água sem gás.", ipa: "/ˈu.mɐ ɣɐˈʁa.fɐ dɨ ˈa.ɣwɐ sɐ̃j ˈɣaʃ/", kana: "ウマ・ガハーファ・デ・アーグア・サイン・ガシュ", ja: "ガスなしの水を1本お願いします。", note: "炭酸水なら『com gás（コン・ガシュ）』。グラス1杯なら『um copo de água』。" },
    { id: "p19", category: "dining", pt: "Sou alérgico a marisco. / Sou vegetariano.", ipa: "/so ɐˈlɛɾ.ʒi.ku ɐ mɐˈɾiʃ.ku/", kana: "ソウ・アレルジク・ア・マリシュク", ja: "甲殻類アレルギーがあります。/ ベジタリアンです。", note: "女性は alérgica / vegetariana。グルテンフリーは『sem glúten』。" },
    { id: "p20", category: "dining", pt: "Estava delicioso! Muito bom!", ipa: "/ɨʃˈta.vɐ dɨ.li.siˈo.zu/", kana: "エシュターヴァ・デリシオーズ！ムイントゥ・ボン！", ja: "とても美味しかったです！", note: "食べ終えた感想には線過去『Estava』を使うと極めて自然なポルトガル語です。" },
    { id: "p21", category: "dining", pt: "A conta, se faz favor.", ipa: "/ɐ ˈkõ.tɐ sɨ ˈfaʃ fɐˈvoɾ/", kana: "ア・コンタ、ス・ファシュ・ファヴォール", ja: "お会計をお願いします。", note: "ポルトガルのレストランはテーブル会計が基本です。" },

    /* 移動・交通・観光 */
    { id: "p22", category: "travel", pt: "Onde fica a estação de comboios?", ipa: "/ˈõ.dɨ ˈfi.kɐ ɐ ɨʃ.tɐˈsɐ̃w̃ dɨ kõˈbɔ.juʃ/", kana: "オンドゥ・フィーカ・ア・エシュタサウン・デ・コンボイウシュ？", ja: "鉄道駅はどこにありますか？", note: "『Onde fica 〜?』は建物・場所を尋ねる最重要フレーズ。地下鉄駅なら『estação de metro』。", br: "ブラジルでは estação de trem" },
    { id: "p23", category: "travel", pt: "Um bilhete de ida e volta para Sintra.", ipa: "/ũ biˈʎe.tɨ dɨ ˈi.ðɐ i ˈvɔɫ.tɐ/", kana: "ウン・ビリェートゥ・デ・イーダ・イ・ヴォルタ・パラ・シントラ", ja: "シントラまでの往復切符を1枚ください。", note: "片道は『só de ida（ソー・デ・イーダ）』。" },
    { id: "p24", category: "travel", pt: "Este autocarro vai para o centro?", ipa: "/ˈeʃ.tɨ aw.tuˈka.ʁu ˈvaj ˈpɐ.ɾɐ u ˈsẽ.tɾu/", kana: "エシュトゥ・アウトカーフ・ヴァイ・パラ・ウ・セントル？", ja: "このバスは中心街へ行きますか？", note: "市電（トラム）は『elétrico（エレトリク）』です。", br: "ブラジルでは Este ônibus vai para o centro?" },
    { id: "p25", category: "travel", pt: "Onde fica a casa de banho?", ipa: "/ˈõ.dɨ ˈfi.kɐ ɐ ˈka.zɐ dɨ ˈβɐ.ɲu/", kana: "オンドゥ・フィーカ・ア・カーザ・デ・バーニュ？", ja: "お手洗いはどこですか？", note: "直訳すると『お風呂の家』。ポルトガル本土で最も一般的な表現です。", br: "ブラジルでは Onde fica o banheiro?" },
    { id: "p26", category: "travel", pt: "A que horas abre o museu?", ipa: "/ɐ kɨ ˈɔ.ɾɐʃ ˈa.βɾɨ u muˈzew/", kana: "ア・ク・オーラシュ・アーブル・ウ・ムゼウ？", ja: "美術館は何時に開きますか？", note: "閉館時間は『A que horas fecha?（フェーシャ）』。" },
    { id: "p27", category: "travel", pt: "Posso tirar uma fotografia?", ipa: "/ˈpɔ.su tiˈɾaɾ ˈu.mɐ fu.tu.ɣɾɐˈfi.ɐ/", kana: "ポース・ティラール・ウマ・フォトゥグラフィア？", ja: "写真を撮ってもいいですか？", note: "教会や歴史建築の内部では撮影可否を確認すると好印象です。" },
    { id: "p28", category: "travel", pt: "Pode tirar-nos uma foto, por favor?", ipa: "/ˈpɔ.ðɨ tiˈɾaɾ nuʃ ˈu.mɐ ˈfɔ.tu/", kana: "ポードゥ・ティラール・ヌシュ・ウマ・フォートゥ？", ja: "私たちの写真を撮っていただけますか？", note: "1人のときは『tirar-me（ティラール・ム）』に変えます。" },
    { id: "p29", category: "travel", pt: "É longe a pé?", ipa: "/ˈɛ ˈlõ.ʒɨ ɐ ˈpɛ/", kana: "エ・ロンジュ・ア・ペー？", ja: "歩いて遠いですか？", note: "リスボンは坂道が多いので、距離だけでなく徒歩の大変さを確認するのに便利です。" },

    /* 買い物・ホテル・緊急 */
    { id: "p30", category: "shopping", pt: "Quanto custa isto?", ipa: "/ˈkwɐ̃.tu ˈkuʃ.tɐ ˈiʃ.tu/", kana: "クアントゥ・クシュタ・イシュトゥ？", ja: "これはいくらですか？", note: "指さしながら使える定番表現。複数なら『Quanto custam estes?』。" },
    { id: "p31", category: "shopping", pt: "Posso pagar com cartão?", ipa: "/ˈpɔ.su pɐˈɣaɾ kõ kɐɾˈtɐ̃w̃/", kana: "ポース・パガール・コン・カルタウン？", ja: "カードで払えますか？", note: "ポルトガルでは多機能カード決済『Multibanco』が普及していますが、小さな商店では現金（dinheiro）のみの場合もあります。" },
    { id: "p32", category: "shopping", pt: "Estou só a ver, obrigado.", ipa: "/ɨʃˈto ˈsɔ ɐ ˈveɾ/", kana: "エシュトウ・ソー・ア・ヴェール、オブリガードゥ", ja: "見ているだけです、ありがとう。", note: "PT-PT 特有の進行形『estar a + 不定詞』の好例です！", br: "ブラジルでは Estou só olhando" },
    { id: "p33", category: "shopping", pt: "Tenho uma reserva em nome de...", ipa: "/ˈtɐ.ɲu ˈu.mɐ ʁɨˈzɛɾ.vɐ ɐ̃j ˈno.mɨ dɨ/", kana: "テーニュ・ウマ・フゼルヴァ・アイン・ノーム・デ…", ja: "…の名前で予約しています。", note: "ホテルチェックインやファドハウス予約確認で大活躍します。" },
    { id: "p34", category: "shopping", pt: "Qual é a palavra-passe do Wi-Fi?", ipa: "/kwaɫ ˈɛ ɐ pɐˈla.vɾɐ ˈpa.sɨ/", kana: "クアル・エ・ア・パラーヴラ・パース・ドゥ・ワイファイ？", ja: "Wi-Fiのパスワードは何ですか？", note: "英語の password をポルトガル本土では『palavra-passe』またはそのまま『password』と言います。", br: "ブラジルでは senha（セーニャ）" },
    { id: "p35", category: "shopping", pt: "Não falo muito português. Fala inglês?", ipa: "/nɐ̃w̃ ˈfa.lu ˈmũj.tu puɾ.tuˈɣeʃ/", kana: "ナウン・ファール・ムイントゥ・ポルトゥゲーシュ。ファーラ・イングレーシュ？", ja: "ポルトガル語はあまり話せません。英語は話せますか？", note: "ポルトガルは欧州でも英語習得率が非常に高い国ですが、最初に一言ポルトガル語で尋ねると笑顔で迎えてくれます。" },
    { id: "p36", category: "shopping", pt: "Preciso de ajuda, por favor!", ipa: "/pɾɨˈsi.zu dɨ ɐˈʒu.ðɐ/", kana: "プレシーズ・デ・アジューダ、プル・ファヴォール！", ja: "助けてください！", note: "緊急通報番号（警察・救急・消防共通）はEU共通の『112』です。" },
    { id: "p37", category: "shopping", pt: "Perdi o meu passaporte.", ipa: "/pɨɾˈði u ˈmew pɐ.sɐˈpɔɾ.tɨ/", kana: "ペルディー・ウ・メウ・パサポルトゥ", ja: "パスポートを紛失しました。", note: "財布なら『a minha carteira（ア・ミーニャ・カルテイラ）』。" },

    /* ポルトガル流の粋な一言 */
    { id: "p38", category: "idioms", pt: "Tenho saudades de Portugal.", ipa: "/ˈtɐ.ɲu sɐwˈða.ðɨʃ dɨ puɾ.tuˈɣaɫ/", kana: "テーニュ・サウダードゥシュ・デ・ポルトゥガル", ja: "ポルトガルが恋しい（懐かしくて愛おしい）。", note: "ポルトガル人の魂を表す語『saudade』は、主に複数形＋ter（持つ）で『〜が恋しい』と表現します。" },
    { id: "p39", category: "idioms", pt: "Pois é!", ipa: "/ˈpojʃ ˈɛ/", kana: "ポイシュ・エー", ja: "まったくその通りですね / ですよね！", note: "ポルトガル人の会話で一番よく聞こえる相槌『Pois（ポイシュ）』。共感・納得の万能ワードです。" },
    { id: "p40", category: "idioms", pt: "Que fixe!", ipa: "/kɨ ˈfi.ʃɨ/", kana: "ク・フィーシュ！", ja: "なんて素敵！かっこいい！いいね！", note: "ポルトガル本土ならではの口語。英語の cool / awesome にあたります。" },
    { id: "p41", category: "idioms", pt: "Com certeza!", ipa: "/kõ sɨɾˈte.zɐ/", kana: "コン・セルテーザ！", ja: "もちろんですとも！", note: "丁寧かつ温かく快諾するときに使う美しい表現です。" },
    { id: "p42", category: "idioms", pt: "Saúde!", ipa: "/sɐˈu.ðɨ/", kana: "サウードゥ！", ja: "乾杯！ / お大事に（くしゃみした人へ）", note: "直訳は『健康』。ポートワインやビールでグラスを合わせるときの合言葉です！" }
  ],

  /* 6. 基礎文法モジュール */
  grammarModules: [
    {
      id: "gender",
      title: "名詞の性と冠詞",
      ptTitle: "Género e Artigos",
      summary: "ポルトガル語の名詞にはすべて『男性』か『女性』の性があり、冠詞や形容詞もそれに合わせて変化します。",
      points: [
        { head: "基本の見分け方", body: "語尾が -o で終わる名詞の多くは男性（o livro＝本、o vinho＝ワイン）、-a で終わる名詞の多くは女性（a casa＝家、a música＝音楽）です。" },
        { head: "女性になりやすい語尾", body: "-ção（a estação 駅）、-dade（a cidade 都市）、-gem（a viagem 旅）はほとんど女性名詞です。" },
        { head: "要注意の例外", body: "o dia（日）、o mapa（地図）、o problema（問題）は -a 終わりでも男性！逆に a mão（手）、a foto（写真）は女性です。" },
        { head: "複数形の基本", body: "母音終わりは -s（livro → livros）、-r/-z/-s 終わりは -es（mar → mares）、-l 終わりは -is（hotel → hotéis）、-ão は -ões（limão → limões）が多いです。" }
      ],
      tableHeaders: ["種類", "男性単数", "女性単数", "男性複数", "女性複数"],
      tableRows: [
        ["定冠詞（the）", "o（o café）", "a（a água）", "os（os cafés）", "as（as águas）"],
        ["不定冠詞（a / some）", "um（um copo）", "uma（uma mesa）", "uns（uns livros）", "umas（umas fotos）"]
      ],
      examples: [
        { pt: "O vinho português é excelente.", ja: "ポルトガルのワインは素晴らしい。（男性単数一致）" },
        { pt: "A comida portuguesa é deliciosa.", ja: "ポルトガル料理はおいしい。（女性単数一致）" }
      ]
    },
    {
      id: "ser-estar",
      title: "Ser と Estar の使い分け",
      ptTitle: "Ser vs. Estar",
      summary: "英語の be 動詞にあたる語が2つあります。本質・恒常的な性質には ser、一時的な状態や居場所には estar を使います。",
      points: [
        { head: "Ser（本質・変わらないこと）", body: "出身・国籍・職業・性格・日時・場所が固定された建物（例：リスボンはポルトガルにある）などに使います。" },
        { head: "Estar（状態・気分・一時的な居場所）", body: "今の気分・体調・天気・人や物の現在地・進行形（estar a + 不定詞）に使います。" },
        { head: "意味がガラッと変わる形容詞！", body: "『Ele é bom（彼は善良な人）』vs『O bolo está bom（このケーキはおいしい）』のように、ser と estar でニュアンスが変わります。" }
      ],
      tableHeaders: ["場面", "Ser（本質・恒常）", "Estar（状態・今ここ）"],
      tableRows: [
        ["自己紹介・国籍", "Sou japonês / japonesa.（日本人です）", "Estou em Lisboa.（今リスボンにいます）"],
        ["体調・気分", "Ela é alegre.（彼女は明るい性格だ）", "Ela está cansada.（彼女は今疲れている）"],
        ["食べ物・場所", "O café é quente?（コーヒーは熱い飲み物？）", "O café está quente.（このコーヒーは今熱い）"],
        ["建物の位置", "A Torre de Belém é em Lisboa.", "Onde está o meu bilhete?（私の切符どこ？）"]
      ],
      examples: [
        { pt: "Sou do Japão, mas agora estou no Porto.", ja: "私は日本出身ですが、今はポルトに滞在しています。" },
        { pt: "Hoje está muito sol e está calor!", ja: "今日はとても晴れていて暑いです！" }
      ]
    },
    {
      id: "contractions",
      title: "前置詞＋冠詞の縮約",
      ptTitle: "Contrações",
      summary: "ポルトガル語では前置詞（de, em, a, por）と定冠詞（o, a, os, as）が必ず合体して1語になります。看板や地名でも頻出！",
      points: [
        { head: "de（〜の / 〜から）＋ 冠詞", body: "do / da / dos / das。例：Pastel de Nata（無冠詞）vs Praça do Comércio（商業広場＝de + o）。" },
        { head: "em（〜に / 〜の中で）＋ 冠詞", body: "no / na / nos / nas。例：no Porto（ポルトで：ポルト市は定冠詞 o を付ける！）、em Lisboa（リスボンは無冠詞）。" },
        { head: "a（〜へ / 〜時に）＋ 冠詞", body: "ao / à / aos / às。女性冠詞と合体すると逆アクセント記号『à（クラーゼ）』が付きます！例：às oito horas（8時に）。" },
        { head: "por（〜を通って / 〜によって）＋ 冠詞", body: "pelo / pela / pelos / pelas。例：Obrigado pela ajuda!（手助けありがとう！）" }
      ],
      tableHeaders: ["前置詞", "+ o（男単）", "+ a（女単）", "+ os（男複）", "+ as（女複）"],
      tableRows: [
        ["de（〜の・から）", "do", "da", "dos", "das"],
        ["em（〜に・で）", "no", "na", "nos", "nas"],
        ["a（〜へ・時に）", "ao", "à", "aos", "às"],
        ["por（〜を通じ）", "pelo", "pela", "pelos", "pelas"]
      ],
      examples: [
        { pt: "Vou ao restaurante da praça às oito.", ja: "8時に広場のレストランへ行きます。" },
        { pt: "Passeámos pelas ruas de Alfama.", ja: "私たちはアルファマの通りを散策しました。" }
      ]
    },
    {
      id: "syntax",
      title: "語順・疑問文・否定・丁寧表現",
      ptTitle: "Frases e Cortesia",
      summary: "日本語よりもシンプル！基本語順は SVO で、疑問文は語順を変えず語尾を上げるだけで作れます。",
      points: [
        { head: "否定文は動詞の前に não", body: "動詞の直前に『não』を置くだけで否定になります。例：Falo português → Não falo português.（ポルトガル語を話しません）。" },
        { head: "疑問文はイントネーションだけ！", body: "英語の Do/Does のような助動詞は不要。平叙文の語尾を上げるだけで質問になります。例：Fala inglês?（英語を話しますか？）" },
        { head: "主語の省略が自然", body: "動詞の語尾だけで主語が分かるため、日本語と同じように『eu（私）』『nós（私たち）』はよく省略します。" },
        { head: "ポルトガル式の丁寧表現", body: "注文には『Queria 〜（〜をいただきたいのですが）』、依頼には『Pode 〜, se faz favor?（〜していただけますか）』、目上の相手には『o senhor / a senhora』を使います。" }
      ],
      tableHeaders: ["文型", "ポルトガル語例", "日本語訳・ポイント"],
      tableRows: [
        ["肯定文", "(Eu) Gosto de fado.", "私はファドが好きです。（gostar は de を伴う）"],
        ["否定文", "Não gosto de café amargo.", "苦いコーヒーは好きではありません。"],
        ["疑問文", "Gosta de bacalhau?", "バカリャウはお好きですか？（語尾上げ）"],
        ["丁寧な注文", "Queria dois pastéis de nata.", "パステル・デ・ナタを2ついただきたいのですが。"]
      ],
      examples: [
        { pt: "O senhor fala inglês?", ja: "（男性へ丁寧に）英語はお話しになりますか？" },
        { pt: "Não percebo bem. Pode falar mais devagar?", ja: "よく分かりません。もう少しゆっくり話していただけますか？" }
      ]
    },
    {
      id: "numbers-days",
      title: "数字・曜日・月（面白い由来付き！）",
      ptTitle: "Números e Dias",
      summary: "ポルトガル語の曜日は欧州で唯一『第2の日〜第6の日』と数字で数えます！由来はカトリックの聖週間の呼称です。",
      points: [
        { head: "数字 1〜10（1と2は性変化あり！）", body: "1 um/uma, 2 dois/duas, 3 três, 4 quatro, 5 cinco, 6 seis, 7 sete, 8 oito, 9 nove, 10 dez。" },
        { head: "数字 11〜100 のコツ", body: "11 onze, 12 doze, 13 treze, 14 catorze, 15 quinze, 20 vinte, 30 trinta, 50 cinquenta, 100 cem。" },
        { head: "月曜＝第2の市日（segunda-feira）", body: "日曜（domingo＝主の日）を起点に、月〜金が『第2〜第6の市日（feira）』。だから英語の惑星名と全く違うのです！" },
        { head: "『〜時に』は às + 数字", body: "1時は à uma hora、2時以降は às duas / às três / às oito horas。半は e meia（例：às sete e meia＝7時半）。" }
      ],
      tableHeaders: ["曜日（日本語）", "ポルトガル語", "カタカナ読み", "豆知識"],
      tableRows: [
        ["月曜日", "segunda-feira", "セグンダ・フェイラ", "第2の市日（口語では segunda）"],
        ["火曜日", "terça-feira", "テルサ・フェイラ", "第3の市日"],
        ["水曜日", "quarta-feira", "クアルタ・フェイラ", "第4の市日"],
        ["木曜日", "quinta-feira", "キンタ・フェイラ", "第5の市日"],
        ["金曜日", "sexta-feira", "セシュタ・フェイラ", "第6の市日"],
        ["土曜日", "sábado", "サーバドゥ", "安息日（シャバット由来）"],
        ["日曜日", "domingo", "ドミング", "主の日（ラテン語 Dominus）"]
      ],
      examples: [
        { pt: "O museu fecha à segunda-feira.", ja: "その美術館は月曜日に休館します。" },
        { pt: "O comboio parte às dez e meia.", ja: "列車は10時30分に出発します。" }
      ]
    }
  ],

  /* 7. インタラクティブ動詞活用トレーナー（必須15動詞 × 4時制） */
  verbs: [
    {
      infinitive: "ser",
      ja: "〜である（本質・職業・出身）",
      type: "最重要・不規則",
      note: "国籍・職業・性格・日時など変わらない性質を表します。点過去は ir（行く）と全く同じ形になります！",
      tenses: {
        presente: { forms: ["sou", "és", "é", "somos", "são"], ex: "Eu sou japonês e Lisboa é linda.", exJa: "私は日本人で、リスボンは美しいです。" },
        perfeito: { forms: ["fui", "foste", "foi", "fomos", "foram"], ex: "A viagem foi inesquecível!", exJa: "その旅は忘れられないものでした！" },
        imperfeito: { forms: ["era", "eras", "era", "éramos", "eram"], ex: "Antigamente era um pequeno porto.", exJa: "昔は小さな港町でした。" },
        futuro: { forms: ["vou ser", "vais ser", "vai ser", "vamos ser", "vão ser"], ex: "Vai ser um dia maravilhoso.", exJa: "素晴らしい一日になるでしょう。" }
      }
    },
    {
      infinitive: "estar",
      ja: "〜にいる・〜の状態である",
      type: "最重要・不規則",
      note: "一時的な気分・体調・天気・現在地に使います。欧州ポルトガル語では『estar a + 不定詞』で現在進行形を作ります。",
      tenses: {
        presente: { forms: ["estou", "estás", "está", "estamos", "estão"], ex: "Estou a aprender português.", exJa: "私は今ポルトガル語を学んでいます。" },
        perfeito: { forms: ["estive", "estiveste", "esteve", "estivemos", "estiveram"], ex: "Estive no Porto na semana passada.", exJa: "先週ポルトに滞在していました。" },
        imperfeito: { forms: ["estava", "estavas", "estava", "estávamos", "estavam"], ex: "O pastel de nata estava quentinho!", exJa: "パステル・デ・ナタは焼きたて熱々でした！" },
        futuro: { forms: ["vou estar", "vais estar", "vai estar", "vamos estar", "vão estar"], ex: "Amanhã vamos estar em Sintra.", exJa: "明日はシントラにいる予定です。" }
      }
    },
    {
      infinitive: "ter",
      ja: "持っている・〜がある",
      type: "最重要・不規則",
      note: "所有・年齢（Tenho 30 anos）・予約（Tenho uma reserva）・義務（Tenho de ir＝行かなければ）まで超頻出です。",
      tenses: {
        presente: { forms: ["tenho", "tens", "tem", "temos", "têm"], ex: "Tenho uma reserva para hoje.", exJa: "本日の予約があります。" },
        perfeito: { forms: ["tive", "tiveste", "teve", "tivemos", "tiveram"], ex: "Tivemos muita sorte com o tempo.", exJa: "私たちは天気にとても恵まれました。" },
        imperfeito: { forms: ["tinha", "tinhas", "tinha", "tínhamos", "tinham"], ex: "A casa tinha azulejos azuis.", exJa: "その家には青いアズレージョがありました。" },
        futuro: { forms: ["vou ter", "vais ter", "vai ter", "vamos ter", "vão ter"], ex: "Vou ter tempo livre à tarde.", exJa: "午後に自由な時間ができる予定です。" }
      }
    },
    {
      infinitive: "ir",
      ja: "行く",
      type: "最重要・不規則",
      note: "『ir（現在形）＋ 不定詞』で日常会話で最もよく使う近接未来（〜するつもりだ）を作れます。",
      tenses: {
        presente: { forms: ["vou", "vais", "vai", "vamos", "vão"], ex: "Vamos ao miradouro ver o pôr do sol!", exJa: "展望台へ夕日を見に行きましょう！" },
        perfeito: { forms: ["fui", "foste", "foi", "fomos", "foram"], ex: "Fui a Coimbra de comboio.", exJa: "電車でコインブラへ行きました。" },
        imperfeito: { forms: ["ia", "ias", "ia", "íamos", "iam"], ex: "Todos os domingos íamos à praia.", exJa: "毎週日曜日に海へ行っていました。" },
        futuro: { forms: ["vou ir", "vais ir", "vai ir", "vamos ir", "vão ir"], ex: "No verão vou visitar o Algarve.", exJa: "夏にアルガルヴェを訪れる予定です。（※重複を避け『vou + 動詞』が自然）" }
      }
    },
    {
      infinitive: "fazer",
      ja: "する・作る",
      type: "頻出・不規則",
      note: "『Se faz favor（お願いします）』の faz もこの動詞！天気や料理、行動全般に幅広く使われます。",
      tenses: {
        presente: { forms: ["faço", "fazes", "faz", "fazemos", "fazem"], ex: "O que fazes no fim de semana?", exJa: "週末は何をしていますか？" },
        perfeito: { forms: ["fiz", "fizeste", "fez", "fizemos", "fizeram"], ex: "Fizemos um passeio pelo rio Douro.", exJa: "ドウロ川のクルーズを楽しみました。" },
        imperfeito: { forms: ["fazia", "fazias", "fazia", "fazíamos", "faziam"], ex: "A minha avó fazia caldo verde.", exJa: "祖母はよくカルド・ヴェルデを作っていました。" },
        futuro: { forms: ["vou fazer", "vais fazer", "vai fazer", "vamos fazer", "vão fazer"], ex: "Vou fazer uma viagem a Portugal.", exJa: "ポルトガルへ旅行するつもりです。" }
      }
    },
    {
      infinitive: "poder",
      ja: "〜できる（可能・許可）",
      type: "頻出・不規則",
      note: "『Posso 〜?（〜してもいいですか？）』『Pode 〜?（〜していただけますか？）』は旅行の生命線です。",
      tenses: {
        presente: { forms: ["posso", "podes", "pode", "podemos", "podem"], ex: "Posso pagar com cartão?", exJa: "カードで支払えますか？" },
        perfeito: { forms: ["pude", "pudeste", "pôde", "pudemos", "puderam"], ex: "Finalmente pude ouvir fado ao vivo.", exJa: "ついに生でファドを聴くことができました。" },
        imperfeito: { forms: ["podia", "podias", "podia", "podíamos", "podiam"], ex: "Podia trazer a conta, se faz favor?", exJa: "（丁寧）お会計を持ってきていただけますか？" },
        futuro: { forms: ["vou poder", "vais poder", "vai poder", "vamos poder", "vão poder"], ex: "Vamos poder ver o castelo amanhã.", exJa: "明日お城を見ることができるでしょう。" }
      }
    },
    {
      infinitive: "querer",
      ja: "欲しい・〜したい",
      type: "頻出・不規則",
      note: "お店での注文では現在形（quero）よりも線過去（queria＝〜をいただきたいのですが）を使うと丁寧で好印象です！",
      tenses: {
        presente: { forms: ["quero", "queres", "quer", "queremos", "querem"], ex: "Quero aprender mais sobre Portugal.", exJa: "ポルトガルについてもっと学びたいです。" },
        perfeito: { forms: ["quis", "quiseste", "quis", "quisemos", "quiseram"], ex: "Quis provar o vinho do Porto.", exJa: "ポートワインを試してみたかったのです。" },
        imperfeito: { forms: ["queria", "querias", "queria", "queríamos", "queriam"], ex: "Queria uma bica e um copo de água.", exJa: "エスプレッソと水を1杯いただきたいのですが。" },
        futuro: { forms: ["vou querer", "vais querer", "vai querer", "vamos querer", "vão querer"], ex: "Vais querer voltar a Lisboa!", exJa: "きっとリスボンに戻りたくなるよ！" }
      }
    },
    {
      infinitive: "falar",
      ja: "話す",
      type: "-ar 規則動詞（基本型）",
      note: "ポルトガル語で最も数が多い -ar 規則動詞のお手本！この語尾（-o, -as, -a, -amos, -am）を覚えれば何百語も活用できます。",
      tenses: {
        presente: { forms: ["falo", "falas", "fala", "falamos", "falam"], ex: "Falo um pouco de português.", exJa: "ポルトガル語を少し話します。" },
        perfeito: { forms: ["falei", "falaste", "falou", "falámos", "falaram"], ex: "Falámos com um guia muito simpático.", exJa: "とても親切なガイドさんと話しました。（※PT-PTでは nós 点過去に á を付けて現在形と区別！）" },
        imperfeito: { forms: ["falava", "falavas", "falava", "falávamos", "falavam"], ex: "Ele falava devagar para eu perceber.", exJa: "彼は私が理解できるようゆっくり話してくれました。" },
        futuro: { forms: ["vou falar", "vais falar", "vai falar", "vamos falar", "vão falar"], ex: "Vou falar português na minha viagem!", exJa: "旅行でポルトガル語を話すつもりです！" }
      }
    },
    {
      infinitive: "comer",
      ja: "食べる",
      type: "-er 規則動詞（基本型）",
      note: "-er 規則動詞のモデル（-o, -es, -e, -emos, -em）。beber（飲む）・viver（住む）・aprender（学ぶ）も同じ活用です。",
      tenses: {
        presente: { forms: ["como", "comes", "come", "comemos", "comem"], ex: "Em Portugal come-se muito peixe fresco.", exJa: "ポルトガルでは新鮮な魚がたくさん食べられます。" },
        perfeito: { forms: ["comi", "comeste", "comeu", "comemos", "comeram"], ex: "Comi bacalhau à Brás em Lisboa.", exJa: "リスボンでバカリャウ・ア・ブラスを食べました。" },
        imperfeito: { forms: ["comia", "comias", "comia", "comíamos", "comiam"], ex: "Todos os dias comíamos fruta fresca.", exJa: "毎日新鮮なフルーツを食べていました。" },
        futuro: { forms: ["vou comer", "vais comer", "vai comer", "vamos comer", "vão comer"], ex: "Hoje à noite vamos comer sardinhas.", exJa: "今夜はイワシの炭火焼きを食べに行きます。" }
      }
    },
    {
      infinitive: "abrir",
      ja: "開ける・開く",
      type: "-ir 規則動詞（基本型）",
      note: "-ir 規則動詞のモデル（-o, -es, -e, -imos, -em）。partir（出発する）・decidir（決める）も同じ規則です。",
      tenses: {
        presente: { forms: ["abro", "abres", "abre", "abrimos", "abrem"], ex: "A livraria abre às nove horas.", exJa: "その書店は9時に開きます。" },
        perfeito: { forms: ["abri", "abriste", "abriu", "abrimos", "abriram"], ex: "Abri a janela e vi o rio Tejo.", exJa: "窓を開けるとテージョ川が見えました。" },
        imperfeito: { forms: ["abria", "abrias", "abria", "abríamos", "abriam"], ex: "O café abria sempre muito cedo.", exJa: "そのカフェはいつもとても早く開いていました。" },
        futuro: { forms: ["vou abrir", "vais abrir", "vai abrir", "vamos abrir", "vão abrir"], ex: "O museu vai abrir uma nova exposição.", exJa: "美術館は新しい展示会を開く予定です。" }
      }
    },
    {
      infinitive: "gostar (de)",
      ja: "〜が好きである",
      type: "-ar 規則動詞（前置詞 de 必須）",
      note: "英語の like と違い、必ず前置詞『de』を後ろに付けます（gosto de + 名詞/動詞）。冠詞があれば do / da に縮約！",
      tenses: {
        presente: { forms: ["gosto", "gostas", "gosta", "gostamos", "gostam"], ex: "Gosto muito da cultura portuguesa.", exJa: "ポルトガル文化が大好きです。" },
        perfeito: { forms: ["gostei", "gostaste", "gostou", "gostámos", "gostaram"], ex: "Gostei imenso de Sintra!", exJa: "シントラが最高に気に入りました！" },
        imperfeito: { forms: ["gostava", "gostavas", "gostava", "gostávamos", "gostavam"], ex: "Gostava de visitar os Açores um dia.", exJa: "いつかアソーレス諸島を訪れてみたいです。（願望の線過去）" },
        futuro: { forms: ["vou gostar", "vais gostar", "vai gostar", "vamos gostar", "vão gostar"], ex: "Vais gostar muito do Porto.", exJa: "きっとポルトを気に入るよ。" }
      }
    },
    {
      infinitive: "saber",
      ja: "知っている（知識・方法）",
      type: "頻出・不規則",
      note: "事実や技能を知っているときは saber。人・場所と面識があるときは conhecer を使います。",
      tenses: {
        presente: { forms: ["sei", "sabes", "sabe", "sabemos", "sabem"], ex: "Desculpe, sabe onde fica o metro?", exJa: "すみません、地下鉄はどこかご存知ですか？" },
        perfeito: { forms: ["soube", "soubeste", "soube", "soubemos", "souberam"], ex: "Soube agora da história dos azulejos.", exJa: "アズレージョの歴史を今知りました。" },
        imperfeito: { forms: ["sabia", "sabias", "sabia", "sabíamos", "sabiam"], ex: "Não sabia que 'pão' vinha do português!", exJa: "『パン』がポルトガル語由来とは知りませんでした！" },
        futuro: { forms: ["vou saber", "vais saber", "vai saber", "vamos saber", "vão saber"], ex: "Em breve vais saber falar bem!", exJa: "すぐに上手に話せるようになるよ！" }
      }
    },
    {
      infinitive: "conhecer",
      ja: "知っている（人・場所）・初めて訪れる",
      type: "-er 規則（eu のみ ç）",
      note: "eu の現在形だけ c → ç（conheço）になります。点過去では『〜と出会った・初めて訪れた』という意味になります。",
      tenses: {
        presente: { forms: ["conheço", "conheces", "conhece", "conhecemos", "conhecem"], ex: "Conheço bem o bairro de Alfama.", exJa: "アルファマ地区はよく知っています。" },
        perfeito: { forms: ["conheci", "conheceste", "conheceu", "conhecemos", "conheceram"], ex: "Conheci amigos portugueses em Coimbra.", exJa: "コインブラでポルトガル人の友人と出会いました。" },
        imperfeito: { forms: ["conhecia", "conhecias", "conhecia", "conhecíamos", "conheciam"], ex: "Eu ainda não conhecia o Alentejo.", exJa: "私はまだアレンテージョを知りませんでした。" },
        futuro: { forms: ["vou conhecer", "vais conhecer", "vai conhecer", "vamos conhecer", "vão conhecer"], ex: "Vamos conhecer Évora neste outono.", exJa: "この秋にエヴォラを訪れてみる予定です。" }
      }
    },
    {
      infinitive: "vir",
      ja: "来る",
      type: "頻出・不規則",
      note: "nós の現在形（vimos）と点過去（viemos）の形に注目！出身や到着を語るときに欠かせません。",
      tenses: {
        presente: { forms: ["venho", "vens", "vem", "vimos", "vêm"], ex: "Venho de Tóquio.", exJa: "東京から来ました。" },
        perfeito: { forms: ["vim", "vieste", "veio", "viemos", "vieram"], ex: "Viemos de avião até Lisboa.", exJa: "飛行機でリスボンまで来ました。" },
        imperfeito: { forms: ["vinha", "vinhas", "vinha", "vínhamos", "vinham"], ex: "Os navios vinham da Índia e do Japão.", exJa: "船はインドや日本からやって来ていました。" },
        futuro: { forms: ["vou vir", "vais vir", "vai vir", "vamos vir", "vão vir"], ex: "Os meus amigos vão vir visitar-me.", exJa: "友人たちが私を訪ねて来る予定です。" }
      }
    },
    {
      infinitive: "dar",
      ja: "与える・渡す・うまくいく",
      type: "頻出・不規則",
      note: "『dar um passeio（散歩する）』『Não dá（都合がつかない・無理だ）』など熟語表現が豊富です。",
      tenses: {
        presente: { forms: ["dou", "dás", "dá", "damos", "dão"], ex: "Vamos dar um passeio junto ao mar.", exJa: "海沿いを散歩しましょう。" },
        perfeito: { forms: ["dei", "deste", "deu", "demos", "deram"], ex: "Dei uma volta no elétrico 28.", exJa: "市電28番でひと回りしました。" },
        imperfeito: { forms: ["dava", "davas", "dava", "dávamos", "davam"], ex: "A janela dava para o rio.", exJa: "その窓は川に面していました。" },
        futuro: { forms: ["vou dar", "vais dar", "vai dar", "vamos dar", "vão dar"], ex: "Vai dar tudo certo!", exJa: "きっとすべてうまくいくよ！" }
      }
    }
  ],

  /* 8. 単語フラッシュカード（全36枚） */
  flashcards: [
    /* 基本・日常 */
    { id: "fc01", deck: "basics", pt: "Bom dia", kana: "ボン・ディーア", ja: "おはようございます", note: "午前中の基本挨拶（正午まで）。" },
    { id: "fc02", deck: "basics", pt: "Obrigado / Obrigada", kana: "オブリガードゥ / ダ", ja: "ありがとう", note: "話し手が男性なら -o、女性なら -a。" },
    { id: "fc03", deck: "basics", pt: "Se faz favor", kana: "ス・ファシュ・ファヴォール", ja: "お願いします", note: "ポルトガル本土で特に好まれる丁寧表現。" },
    { id: "fc04", deck: "basics", pt: "Desculpe", kana: "デシュクルプ", ja: "すみません・ごめんなさい", note: "店員を呼ぶとき・謝るとき両方に使えます。" },
    { id: "fc05", deck: "basics", pt: "Sim / Não", kana: "シン / ナウン", ja: "はい / いいえ", note: "não は鼻母音で鼻に抜くのがコツ。" },
    { id: "fc06", deck: "basics", pt: "Agora / Hoje / Amanhã", kana: "アゴーラ / オージュ / アマニャン", ja: "今 / 今日 / 明日", note: "hoje の h は無音！" },
    { id: "fc07", deck: "basics", pt: "Muito / Pouco", kana: "ムイントゥ / ポウク", ja: "たくさん / 少し", note: "muito は発音上『ムイントゥ』と鼻音化します。" },
    { id: "fc08", deck: "basics", pt: "Amigo / Amiga", kana: "アミーグ / アミーガ", ja: "友達（男 / 女）", note: "男性名詞・女性名詞の基本形。" },

    /* 旅・街歩き */
    { id: "fc09", deck: "travel", pt: "o comboio", kana: "ウ・コンボイウ", ja: "電車・列車（PT-PT）", note: "ブラジルでは o trem。" },
    { id: "fc10", deck: "travel", pt: "o autocarro", kana: "ウ・アウトカーフ", ja: "バス（PT-PT）", note: "ブラジルでは o ônibus。" },
    { id: "fc11", deck: "travel", pt: "o elétrico", kana: "ウ・エレトリク", ja: "路面電車（トラム）", note: "リスボンの名物『市電28番』は Elétrico 28。" },
    { id: "fc12", deck: "travel", pt: "a casa de banho", kana: "ア・カーザ・デ・バーニュ", ja: "お手洗い（PT-PT）", note: "ブラジルでは o banheiro。" },
    { id: "fc13", deck: "travel", pt: "o miradouro", kana: "ウ・ミラドウロ", ja: "展望台", note: "丘の街リスボンには絶景の miradouro が点在します。" },
    { id: "fc14", deck: "travel", pt: "a praça", kana: "ア・プラーサ", ja: "広場", note: "セディージャ『ç』はサ行で発音。" },
    { id: "fc15", deck: "travel", pt: "o bilhete", kana: "ウ・ビリェートゥ", ja: "切符・チケット", note: "lh は『リャ行』の音。" },
    { id: "fc16", deck: "travel", pt: "esquerda / direita", kana: "エシュケルダ / ディレイタ", ja: "左 / 右", note: "まっすぐは『em frente（アイン・フレントゥ）』。" },

    /* グルメ・カフェ */
    { id: "fc17", deck: "food", pt: "o pequeno-almoço", kana: "ウ・プケーヌ・アルモース", ja: "朝食（PT-PT）", note: "直訳すると『小さな昼食』。" },
    { id: "fc18", deck: "food", pt: "uma bica", kana: "ウマ・ビーカ", ja: "エスプレッソ（リスボン）", note: "ポルトでは『um cimbalino』。" },
    { id: "fc19", deck: "food", pt: "o pastel de nata", kana: "ウ・パシュテル・デ・ナータ", ja: "エッグタルト", note: "シナモン（canela）を振るのが本場流。" },
    { id: "fc20", deck: "food", pt: "o bacalhau", kana: "ウ・バカリャウ", ja: "塩漬け干しダラ", note: "ポルトガルの国民食。365日以上レシピがあると言われます。" },
    { id: "fc21", deck: "food", pt: "o vinho verde", kana: "ウ・ヴィーニュ・ヴェルドゥ", ja: "緑ワイン（微発泡の若飲みワイン）", note: "北部ミーニョ地方名産。魚介と相性抜群！" },
    { id: "fc22", deck: "food", pt: "a água sem gás", kana: "ア・アーグア・サイン・ガシュ", ja: "ガスなしの水", note: "炭酸ありは『com gás』。" },
    { id: "fc23", deck: "food", pt: "a conta", kana: "ア・コンタ", ja: "お会計", note: "『A conta, se faz favor.』でスマートにお会計。" },
    { id: "fc24", deck: "food", pt: "o sumo de laranja", kana: "ウ・スーム・デ・ラランジャ", ja: "オレンジジュース", note: "ポルトガルはオレンジが絶品！生搾りがカフェ定番。" },

    /* 動詞・形容詞 */
    { id: "fc25", deck: "verbs", pt: "falar", kana: "ファラール", ja: "話す", note: "eu falo / tu falas / ele fala（-ar規則）。" },
    { id: "fc26", deck: "verbs", pt: "gostar de", kana: "ゴシュタール・デ", ja: "〜が好きだ", note: "必ず前置詞 de とセットで使います。" },
    { id: "fc27", deck: "verbs", pt: "querer", kana: "ケレール", ja: "欲しい・〜したい", note: "丁寧な注文では線過去『queria』を使います。" },
    { id: "fc28", deck: "verbs", pt: "perceber", kana: "ペルセベール", ja: "理解する・分かる", note: "ポルトガル本土では entender より percebo が口語定番！" },
    { id: "fc29", deck: "verbs", pt: "bonito / lindo", kana: "ボニートゥ / リンドゥ", ja: "きれいな / 美しい", note: "女性形は bonita / linda。" },
    { id: "fc30", deck: "verbs", pt: "caro / barato", kana: "カール / バラートゥ", ja: "高い / 安い", note: "r は1つなので軽いラ行の音。" },

    /* 文化・南蛮語 */
    { id: "fc31", deck: "culture", pt: "saudade", kana: "サウダードゥ", ja: "郷愁・恋しさ・愛おしさ", note: "他言語に1語で訳せないポルトガル文化の象徴語。" },
    { id: "fc32", deck: "culture", pt: "o azulejo", kana: "ウ・アズレージュ", ja: "装飾タイル（アズレージョ）", note: "アラビア語『al-zuleij（磨かれた小石）』が語源。" },
    { id: "fc33", deck: "culture", pt: "o fado", kana: "ウ・ファードゥ", ja: "ファド（運命・民族歌謡）", note: "ラテン語 fatum（運命）が語源。ユネスコ無形文化遺産。" },
    { id: "fc34", deck: "culture", pt: "o pão", kana: "ウ・パウン", ja: "パン（日本語の語源！）", note: "16世紀の南蛮貿易でそのまま日本語に入りました。" },
    { id: "fc35", deck: "culture", pt: "o copo", kana: "ウ・コープ", ja: "コップ・グラス（日本語の語源）", note: "ワイングラス1杯は『um copo de vinho』。" },
    { id: "fc36", deck: "culture", pt: "a cortiça", kana: "ア・コルティーサ", ja: "コルク", note: "ポルトガルは世界シェア約50％を誇る世界一のコルク生産国！" }
  ]
};
