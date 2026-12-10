(function(){
  var phrases={
    "Language":["言語","भाषा"],"Skip to content":["本文へスキップ","मुख्य सामग्रीमा जानुहोस्"],"Rara, Nepal home":["ララ、ネパールのホーム","रारा, नेपालको मुख्य पृष्ठ"],
    "Main navigation":["メインナビゲーション","मुख्य नेभिगेसन"],"Zoom in":["拡大","ठूलो बनाउनुहोस्"],"Zoom out":["縮小","सानो बनाउनुहोस्"],"NEPAL · FIELD GUIDE":["ネパール · 旅のガイド","नेपाल · यात्रा गाइड"],
    "The lake":["湖","ताल"],"Photos":["写真","तस्बिरहरू"],"Trekking":["トレッキング","ट्रेकिङ"],"Map":["地図","नक्सा"],"History":["歴史","इतिहास"],"Portfolio ↗":["ポートフォリオ ↗","पोर्टफोलियो ↗"],
    "Mugu · Karnali · Nepal":["ムグ · カルナリ · ネパール","मुगु · कर्णाली · नेपाल"],"A quieter":["いつもより静かな","अझ शान्त"],"kind of ":["","निलोपनको"],"blue.":["青。","छाया।"],
    "At the edge of Nepal’s high Himalaya, Rara rewards the long way in: still water, pine-scented trails and room to breathe.":["ネパールの高いヒマラヤの奥にあるララでは、長い道のりの先に、静かな湖面や松の香る道、ゆったりとした時間が待っています。","नेपालको उच्च हिमालयको छेउमा रहेको रारामा लामो यात्रा गरेपछि शान्त पानी, सल्लाको बास्ना आउने बाटो र खुला श्वास फेर्ने ठाउँले स्वागत गर्छ।"],
    "Meet Rara ":["ララを知る ","रारालाई भेट्नुहोस् "],"Rara National Park · Far-western Nepal":["ララ国立公園 · ネパール極西部","रारा राष्ट्रिय निकुञ्ज · सुदूरपश्चिम नेपाल"],
    "A small guide to going a little farther":["もう少し遠くへ行くための小さなガイド","अलि परसम्म पुग्ने सानो गाइड"],
    "01 / The lake":["01 / 湖","०१ / ताल"],"Some places ask you to slow down.":["ゆっくり過ごしたくなる場所があります。","केही ठाउँले तपाईंलाई बिस्तारै चल्न भन्छन्।"],
    "Rara Lake is Nepal’s largest lake, set within Rara National Park in the remote Karnali region. Framed by forested slopes and mountain ridges, its color shifts with the sky—from deep blue to a softer, silvery green.":["ララ湖はネパール最大の湖で、辺境のカルナリ地方にあるララ国立公園の中に位置します。森に覆われた斜面と山並みに囲まれ、空に合わせて深い青から銀がかった柔らかな緑へと色を変えます。","रारा ताल नेपालको सबैभन्दा ठूलो ताल हो र दुर्गम कर्णाली क्षेत्रको रारा राष्ट्रिय निकुञ्जभित्र पर्छ। वनले ढाकिएका डाँडा र पहाडी शृङ्खलाले घेरिएको यसको रङ आकाशसँगै गाढा नीलोबाट नरम चाँदीझैँ हरियोसम्म बदलिन्छ।"],
    "Come for the wide-open views, the quiet lakeside paths and the feeling of being far from the rush. Give the journey time; the landscape is part of the destination.":["広々とした景色、静かな湖畔の道、慌ただしさから離れた感覚を楽しみに来てください。道のりにも時間をかけましょう。風景も旅の目的地の一部です。","खुला दृश्य, तालछेउका शान्त बाटो र हतारबाट टाढा भएको अनुभूतिका लागि आउनुहोस्। यात्रालाई पर्याप्त समय दिनुहोस्; यहाँको भू-दृश्य पनि गन्तव्यकै हिस्सा हो।"],
    "Rara Lake at a glance":["ララ湖の概要","रारा ताल एक नजरमा"],"Nepal’s largest":["ネパール最大","नेपालकै सबैभन्दा ठूलो"],"Lake":["湖","ताल"],"Above sea level":["海抜","समुद्री सतहबाट"],"Rara National Park":["ララ国立公園","रारा राष्ट्रिय निकुञ्ज"],
    "02 / Photo journal":["02 / 写真日記","०२ / तस्बिर डायरी"],"Rara, in a thousand shades.":["千の表情を見せるララ。","हजारौँ रङमा रारा।"],"Look out across the water, follow the wooded shoreline and let the mountain light do the rest.":["湖を眺め、木々に囲まれた岸辺を歩き、あとは山の光に身をゆだねてください。","पानीपारि हेर्नुहोस्, वनले ढाकिएको किनार पछ्याउनुहोस् र बाँकी काम पहाडको उज्यालोलाई गर्न दिनुहोस्।"],
    "Panoramic view of Rara Lake surrounded by forested mountains":["森林に覆われた山々に囲まれたララ湖のパノラマビュー","वनले ढाकिएका पहाडले घेरिएको रारा तालको मनोरम दृश्य"],
    "Wide view of Rara Lake and its forested mountain shore":["森林に覆われた山の湖岸とララ湖の広い眺め","रारा ताल र वनले ढाकिएको पहाडी किनारको फराकिलो दृश्य"],
    "A double rainbow arches over Rara Lake":["ララ湖の上にかかる二重の虹","रारा तालमाथि देखिएको दोहोरो इन्द्रेणी"],
    "Morning light over Rara Lake in Mugu, Nepal":["ネパール・ムグのララ湖に差す朝の光","नेपालको मुगुस्थित रारा तालमाथिको बिहानको उज्यालो"],
    "Trees and cattle beside Rara Lake":["ララ湖畔の木々と牛","रारा तालछेउका रूख र गाईवस्तु"],
    "Rara Lake · ":["ララ湖 · ","रारा ताल · "],"Rainbow over Rara · ":["ララにかかる虹 · ","रारामाथिको इन्द्रेणी · "],"Morning at Rara · ":["ララの朝 · ","राराको बिहान · "],"By the lakeshore · ":["湖畔にて · ","तालको किनारमा · "]," (cropped)":["（トリミング）","(काटछाँट गरिएको)"],
    "03 / Trek to Rara":["03 / ララへのトレッキング","०३ / राराको ट्रेक"],"Two ways into the quiet.":["静けさへ向かう二つの道。","शान्तितर्फ जाने दुई बाटा।"],
    "Rara sits high and remote. Choose a route that matches your time and fitness, and check current flights, weather, permits and trail conditions before leaving.":["ララは高地の辺境にあります。所要時間や体力に合うルートを選び、出発前に最新の航空便、天候、許可証、登山道の状況を確認してください。","रारा अग्लो र दुर्गम स्थानमा छ। आफ्नो समय र शारीरिक क्षमताअनुसार बाटो छान्नुहोस्, र निस्कनुअघि उडान, मौसम, अनुमति र पदमार्गको पछिल्लो अवस्था जाँच्नुहोस्।"],
    "Short approach · Talcha":["短いルート · タルチャ","छोटो बाटो · ताल्चा"],"about 2 hours on foot":["徒歩で約2時間","पैदल करिब २ घण्टा"],"Fly close, then walk in.":["近くまで飛び、そこから歩く。","नजिकसम्म उडेर, त्यसपछि पैदल जानुहोस्।"],
    "Fly from Kathmandu to Nepalgunj (about one hour), then allow time for your connection. Confirm current schedules.":["カトマンズからネパールガンジまで飛行機で約1時間です。乗り継ぎ時間も確保し、最新の運航時刻を確認してください。","काठमाडौँबाट नेपालगञ्जसम्म करिब एक घण्टा उड्नुहोस् र अर्को उडानका लागि पर्याप्त समय राख्नुहोस्। हालको उडान तालिका पुष्टि गर्नुहोस्।"],
    "Fly from Nepalgunj to Talcha Airport (about 35 minutes). Flights and luggage limits can change; verify details with the airline.":["ネパールガンジからタルチャ空港までは約35分です。運航便や手荷物制限は変更されることがあるため、航空会社に確認してください。","नेपालगञ्जबाट ताल्चा विमानस्थलसम्म करिब ३५ मिनेट उड्नुहोस्। उडान र सामानको सीमा परिवर्तन हुन सक्छ; विमान कम्पनीसँग विवरण पुष्टि गर्नुहोस्।"],
    "From Talcha, follow the established trail to the lakeshore. The Nepal Tourism Board lists an approximately two-hour trek; ask locally about conditions and a guide.":["タルチャから整備された道を湖畔まで歩きます。ネパール観光局の目安は約2時間です。現地で道の状況やガイドについて確認してください。","ताल्चाबाट चिनिएको पदमार्ग हुँदै तालको किनारसम्म जानुहोस्। नेपाल पर्यटन बोर्डले करिब दुई घण्टाको ट्रेक उल्लेख गरेको छ; अवस्था र गाइडबारे स्थानीयसँग सोध्नुहोस्।"],
    "Take time to rest and acclimatize before longer walks. Plan your return transport before setting out.":["長く歩く前に休息と高地順応の時間を取りましょう。出発前に帰りの交通手段も計画してください。","लामो पैदल यात्राअघि आराम र उचाइसँग अभ्यस्त हुन समय दिनुहोस्। निस्कनुअघि फर्कने यातायातको योजना बनाउनुहोस्।"],
    "Multi-day approach · Jumla":["複数日ルート · ジュムラ","धेरै दिनको बाटो · जुम्ला"],"about 2–3 days trekking":["トレッキング約2〜3日","ट्रेकिङ करिब २–३ दिन"],"Make the trail the journey.":["道のりそのものを旅に。","बाटोलाई नै यात्रा बनाउनुहोस्।"],
    "First reach Jumla using current available transport. Reconfirm road or flight service before travel.":["利用可能な交通手段でまずジュムラへ向かいます。出発前に道路や航空便の運行状況を再確認してください。","हाल उपलब्ध यातायातबाट पहिले जुम्ला पुग्नुहोस्। यात्रा गर्नुअघि सडक वा उडान सेवा पुनः पुष्टि गर्नुहोस्।"],
    "Set aside about 2–3 days for the walk to Rara; the Nepal Tourism Board gives 2–3 days, or 2.5 days on its park page.":["ララまでの徒歩行程には約2〜3日を見込みましょう。ネパール観光局は2〜3日、国立公園のページでは2.5日を目安としています。","रारासम्मको पैदल यात्राका लागि करिब २–३ दिन छुट्याउनुहोस्; नेपाल पर्यटन बोर्डले २–३ दिन र निकुञ्जको पृष्ठमा २.५ दिन उल्लेख गरेको छ।"],
    "One sample walks Jumla to Patmara (6–7 hours), then Chautha (about 6 hours), and on via Bhulbule and Ghurchi Lagna toward Jhyari Khola and Rara (about 5–6 hours).":["一例では、ジュムラからパトマラまで6〜7時間、次にチャウタまで約6時間、さらにブルブルとグルチ・ラグナを経由してジャリ・コラ、ララへ約5〜6時間歩きます。","एउटा उदाहरणमा जुम्लाबाट पाटमारा (६–७ घण्टा), त्यसपछि चौथा (करिब ६ घण्टा), र भुलभुले तथा घुर्ची लग्न हुँदै झ्यारी खोलाबाट रारासम्म (करिब ५–६ घण्टा) हिँडिन्छ।"],
    "Other itineraries go through Sinja Valley. Stages and walking hours vary, so arrange overnight stops with a local guide.":["シンジャ渓谷を通る別ルートもあります。区間や所要時間は異なるため、現地ガイドと宿泊地を手配してください。","सिञ्जा उपत्यका हुँदै जाने अन्य बाटा पनि छन्। चरण र हिँड्ने समय फरक हुन्छ, त्यसैले स्थानीय गाइडसँग रात बिताउने ठाउँ मिलाउनुहोस्।"],
    "These stage names and walking hours are examples from trekking operators, not an official or standardized trail itinerary. ":["区間名と所要時間はトレッキング事業者による一例で、公式または標準化されたルートではありません。","यी चरणका नाम र हिँड्ने समय ट्रेकिङ सञ्चालकका उदाहरण हुन्, आधिकारिक वा मानकीकृत पदमार्ग होइनन्।"],
    "See one sample route":["ルート例を見る","एउटा उदाहरण मार्ग हेर्नुहोस्"],"another uses Sinja Valley":["もう一つはシンジャ渓谷を通ります","अर्को मार्ग सिञ्जा उपत्यका हुँदै जान्छ"],
    "Carry warm layers, rain protection, water and essentials, and leave a weather buffer.":["防寒着、雨具、水、必需品を携帯し、天候に備えて日程に余裕を持たせてください。","न्यानो कपडा, वर्षाबाट जोगिने सामग्री, पानी र आवश्यक वस्तु बोक्नुहोस्, र मौसमका लागि अतिरिक्त समय राख्नुहोस्।"],
    ". Carry warm layers, rain protection, water and essentials, and leave a weather buffer.":["。防寒着、雨具、水、必需品を携帯し、天候に備えて日程に余裕を持たせてください。","। न्यानो कपडा, वर्षाबाट जोगिने सामग्री, पानी र आवश्यक वस्तु बोक्नुहोस्, र मौसमका लागि अतिरिक्त समय राख्नुहोस्।"],
    "Before you hike:":["出発前に：","हिँड्नुअघि:"],
    "Rara is about 2,990 m above sea level and services are limited. Walk at a steady pace, tell someone your plan, carry out all rubbish, and follow park staff and local guide advice. This guide is not a substitute for current local directions.":["ララは海抜約2,990mで、利用できるサービスは限られています。無理のないペースで歩き、予定を誰かに伝え、ごみはすべて持ち帰り、公園職員や現地ガイドの助言に従ってください。このガイドは最新の現地案内に代わるものではありません。","रारा समुद्री सतहबाट करिब २,९९० मिटर उचाइमा छ र सेवा सीमित छन्। स्थिर गतिमा हिँड्नुहोस्, आफ्नो योजना कसैलाई बताउनुहोस्, सबै फोहोर आफैँ फिर्ता लैजानुहोस् र निकुञ्ज कर्मचारी तथा स्थानीय गाइडको सल्लाह मान्नुहोस्। यो गाइड हालको स्थानीय निर्देशनको विकल्प होइन।"],
    "04 / Route map":["04 / ルートマップ","०४ / बाटोको नक्सा"],    "Find your way to the lake.":["湖への道を見つける。","तालसम्मको बाटो पत्ता लगाउनुहोस्।"],
    "Real locations on an OpenStreetMap basemap. Route lines show approximate trekking corridors, not surveyed trails or turn-by-turn directions.":["OpenStreetMapの地図上に実際の場所を表示しています。ルート線はおおよそのトレッキング経路で、測量済みの登山道や逐次案内ではありません。","OpenStreetMap नक्सामा वास्तविक स्थानहरू देखाइएका छन्। बाटाका रेखाहरू अनुमानित ट्रेकिङ मार्ग हुन्, सर्वेक्षण गरिएका पदमार्ग वा पालना गर्नुपर्ने निर्देशन होइनन्।"],
    "Interactive OpenStreetMap showing Rara Lake, Talcha Airport, Gamgadhi, Jumla Airport and an approximate trekking route":["ララ湖、タルチャ空港、ガムガディ、ジュムラ空港、おおよそのトレッキングルートを示すインタラクティブなOpenStreetMap","रारा ताल, ताल्चा विमानस्थल, गमगढी, जुम्ला विमानस्थल र अनुमानित ट्रेकिङ मार्ग देखाउने अन्तरक्रियात्मक OpenStreetMap"],
    "OpenStreetMap · approximate routes only":["OpenStreetMap · ルートは概略のみ","OpenStreetMap · अनुमानित बाटो मात्र"],"Open lake location ↗":["湖の場所を開く ↗","तालको स्थान खोल्नुहोस् ↗"],
    "Choose an approach":["ルートを選択","बाटो छान्नुहोस्"],"Talcha is the short walk. Jumla is the long trek.":["タルチャは短い徒歩ルート、ジュムラは長いトレッキングルートです。","ताल्चाबाट छोटो पैदल यात्रा हुन्छ; जुम्लाबाट लामो ट्रेक हुन्छ।"],
    "Highlight an approach on the map":["地図上のルートを強調表示","नक्सामा एउटा बाटो देखाउनुहोस्"],"Talcha · ~2 hr":["タルチャ · 約2時間","ताल्चा · ~२ घण्टा"],"Jumla · 2–3 days":["ジュムラ · 2〜3日","जुम्ला · २–३ दिन"],
    "Markers use OpenStreetMap coordinates for the lake, Talcha Airport, Gamgadhi, Jumla Airport, Patmara and Ghurchi Lagna. The Jumla line is an approximate corridor, not an exact trail. Check local conditions and use a current map or guide for navigation.":["湖、タルチャ空港、ガムガディ、ジュムラ空港、パトマラ、グルチ・ラグナの位置にはOpenStreetMapの座標を使用しています。ジュムラの線はおおよその経路で、正確な登山道ではありません。現地の状況を確認し、最新の地図やガイドを利用してください。","ताल, ताल्चा विमानस्थल, गमगढी, जुम्ला विमानस्थल, पाटमारा र घुर्ची लग्नका लागि OpenStreetMap का निर्देशाङ्क प्रयोग गरिएका छन्। जुम्लाको रेखा अनुमानित बाटो हो, ठ्याक्कै पदमार्ग होइन। स्थानीय अवस्था जाँच्नुहोस् र बाटो पत्ता लगाउन पछिल्लो नक्सा वा गाइड प्रयोग गर्नुहोस्।"],
    "05 / History & protection":["05 / 歴史と保護","०५ / इतिहास र संरक्षण"],"A place worth protecting.":["守る価値のある場所。","संरक्षण गर्न लायक ठाउँ।"],
    "Rara National Park established":["ララ国立公園の設立","रारा राष्ट्रिय निकुञ्ज स्थापना"],"Nepal established the park to protect the lake and its surrounding mountain ecosystem.":["湖と周辺の山岳生態系を守るため、ネパールは国立公園を設立しました。","ताल र वरपरको पहाडी पारिस्थितिक प्रणाली जोगाउन नेपालले निकुञ्ज स्थापना गर्‍यो।"],
    "Buffer zone established":["緩衝地帯の設置","मध्यवर्ती क्षेत्र स्थापना"],"A 198 km² buffer zone was established around the park.":["国立公園の周囲に198 km²の緩衝地帯が設置されました。","निकुञ्ज वरिपरि १९८ km² को मध्यवर्ती क्षेत्र स्थापना गरियो।"],
    "Recognized as a Ramsar wetland":["ラムサール条約湿地に登録","रामसार सिमसार क्षेत्रका रूपमा मान्यता"],"Rara Lake was designated a Wetland of International Importance under the Ramsar Convention on 23 September.":["9月23日、ララ湖はラムサール条約に基づく国際的に重要な湿地に指定されました。","सेप्टेम्बर २३ मा रारा ताल रामसार महासन्धिअन्तर्गत अन्तर्राष्ट्रिय महत्त्वको सिमसारका रूपमा सूचीकृत भयो।"],
    "Care continues":["保全への取り組みは続く","संरक्षण जारी"],"The park covers 106 km², with a 198 km² buffer zone. Visitors can help by following local rules and keeping the lake clean.":["国立公園の面積は106 km²、緩衝地帯は198 km²です。訪問者は地域の規則を守り、湖をきれいに保つことで保全に協力できます。","निकुञ्ज १०६ km² र मध्यवर्ती क्षेत्र १९८ km² मा फैलिएको छ। स्थानीय नियम पालना गरेर र ताल सफा राखेर आगन्तुकले सहयोग गर्न सक्छन्।"],
    "06 / Travel gently":["06 / 自然に配慮した旅","०६ / जिम्मेवार यात्रा"],"Leave the lake as you found it.":["訪れたときのまま湖を残しましょう。","ताललाई जस्तो भेट्नुभयो, त्यस्तै छोड्नुहोस्।"],
    "Rara’s quiet is part of its beauty. Small choices help protect the park, its wildlife and the communities who call this region home.":["ララの静けさもその美しさの一部です。小さな心がけが、公園や野生動物、この地域に暮らす人々を守ります。","राराको शान्ति यसको सुन्दरताको हिस्सा हो। साना निर्णयले निकुञ्ज, वन्यजन्तु र यस क्षेत्रलाई घर मान्ने समुदायको संरक्षण गर्न मद्दत गर्छ।"],
    "Carry out everything you bring in; avoid single-use plastics.":["持ち込んだものはすべて持ち帰り、使い捨てプラスチックを避けましょう。","आफूले ल्याएका सबै कुरा फिर्ता लैजानुहोस्; एकपटक प्रयोग हुने प्लास्टिकबाट बच्नुहोस्।"],
    "Keep to established paths and give wildlife plenty of space.":["決められた道を歩き、野生動物から十分な距離を保ちましょう。","चिनिएका बाटोमै हिँड्नुहोस् र वन्यजन्तुलाई पर्याप्त दूरी दिनुहोस्।"],
    "Ask before photographing people, homes or places of worship.":["人々や住居、礼拝所を撮影する前に許可を得ましょう。","मानिस, घर वा पूजास्थलको तस्बिर खिच्नुअघि अनुमति लिनुहोस्।"],
    "Choose local guides and services, and follow park rules.":["地元のガイドやサービスを選び、公園の規則に従いましょう。","स्थानीय गाइड र सेवा रोज्नुहोस्, अनि निकुञ्जका नियम पालना गर्नुहोस्।"],
    "Travel information sources":["旅行情報の出典","यात्रा जानकारीका स्रोतहरू"],
    "Use this page for inspiration, then verify routes, weather and park rules before travelling. Conditions and services may change.":["このページを旅の参考にし、出発前にルート、天候、公園の規則を確認してください。状況やサービスは変わる場合があります。","यो पृष्ठबाट यात्रा प्रेरणा लिनुहोस्, तर यात्रा गर्नुअघि बाटो, मौसम र निकुञ्जका नियम पुष्टि गर्नुहोस्। अवस्था र सेवा परिवर्तन हुन सक्छन्।"],
    "Official information: ":["公式情報：","आधिकारिक जानकारी:"],"Jumla trek examples: ":["ジュムラのトレッキング例：","जुम्ला ट्रेकका उदाहरणहरू:"],
    "Nepal Tourism Board · Rara":["ネパール観光局 · ララ","नेपाल पर्यटन बोर्ड · रारा"],"Department of National Parks and Wildlife Conservation":["ネパール国立公園・野生生物保全局","राष्ट्रिय निकुञ्ज तथा वन्यजन्तु संरक्षण विभाग"],
    "Ramsar Sites Information Service":["ラムサール条約湿地情報サービス","रामसार सिमसार सूचना सेवा"],"Ramsar site map":["ラムサール条約湿地の地図","रामसार क्षेत्रको नक्सा"],
    "Their routes and timings differ; use current local advice.":["ルートや所要時間は異なるため、最新の現地情報を確認してください。","उनीहरूका बाटा र समय फरक छन्; हालको स्थानीय सल्लाह लिनुहोस्।"],
    ". Their routes and timings differ; use current local advice.":["。ルートや所要時間は異なるため、最新の現地情報を確認してください。","। बाटो र समय फरक हुन्छ; हालको स्थानीय सल्लाह लिनुहोस्।"],
    "Hero photo: ":["メイン写真：","मुख्य तस्बिर:"]," (cropped for layout).":["（レイアウトに合わせてトリミング）","(लेआउटका लागि काटछाँट गरिएको)।"],
    "RARA · KARNALI, NEPAL":["ララ · カルナリ、ネパール","रारा · कर्णाली, नेपाल"],"Back to portfolio ↑":["ポートフォリオへ戻る ↑","पोर्टफोलियोमा फर्कनुहोस् ↑"],"Today":["現在","आज"],
    "The interactive map could not load. Use the Open lake location link to view Rara on OpenStreetMap.":["インタラクティブ地図を読み込めませんでした。「湖の場所を開く」リンクからOpenStreetMapでララをご覧ください。","अन्तरक्रियात्मक नक्सा लोड हुन सकेन। OpenStreetMap मा रारा हेर्न तालको स्थान खोल्ने लिङ्क प्रयोग गर्नुहोस्।"],
    "Map tiles are unavailable. Open the lake location link for the map.":["地図タイルを利用できません。「湖の場所を開く」リンクから地図をご覧ください。","नक्साका टाइल उपलब्ध छैनन्। नक्साका लागि तालको स्थान खोल्ने लिङ्क प्रयोग गर्नुहोस्。"]
  };
  Object.keys(phrases).forEach(function(key){
    if(key!==key.trim()){
      phrases[key.trim()]=phrases[key];
      delete phrases[key];
    }
  });
  var titles={
    en:"Rara Lake, Nepal — A Quiet Place in the Himalaya",
    ja:"ララ湖、ネパール — ヒマラヤの静かな場所",
    ne:"रारा ताल, नेपाल — हिमालयको शान्त ठाउँ"
  };
  var descriptions={
    en:"A thoughtful travel guide to Rara Lake in Nepal's remote Karnali region.",
    ja:"ネパールの辺境カルナリ地方にあるララ湖を紹介する旅行ガイド。",
    ne:"नेपालको दुर्गम कर्णाली क्षेत्रमा रहेको रारा तालको जानकारीमूलक यात्रा गाइड।"
  };
  var language=document.getElementById("language");
  function translateNode(node,code){
    if(!Object.prototype.hasOwnProperty.call(node,"sourceText"))node.sourceText=node.nodeValue;
    var source=node.sourceText.trim(),value=phrases[source];
    if(!value)return;
    var lead=node.sourceText.match(/^\s*/)[0],tail=node.sourceText.match(/\s*$/)[0];
    node.nodeValue=lead+(code==="en"?source:value[code==="ja"?0:1])+tail;
  }
  function applyLanguage(code){
    code=code==="ja"||code==="ne"?code:"en";
    window.siteLanguage=code;
    document.documentElement.lang=code;
    document.title=titles[code];
    document.querySelector('meta[name="description"]').setAttribute("content",descriptions[code]);
    var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),node;
    while(node=walker.nextNode()){
      if(node.parentElement.closest("script,style,select,option"))continue;
      translateNode(node,code);
    }
    document.querySelectorAll("img[alt], [aria-label]").forEach(function(element){
      ["alt","aria-label"].forEach(function(attribute){
        if(!element.hasAttribute(attribute))return;
        var source=element.getAttribute("data-i18n-"+attribute)||element.getAttribute(attribute);
        if(!element.hasAttribute("data-i18n-"+attribute))element.setAttribute("data-i18n-"+attribute,source);
        var value=phrases[source];
        if(value)element.setAttribute(attribute,code==="en"?source:value[code==="ja"?0:1]);
      });
    });
    updateRouteStatus();
  }
  function updateRouteStatus(){
    var status=document.getElementById("map-route-status");
    if(!status)return;
    var pressed=document.querySelector('[data-map-select][aria-pressed="true"]');
    var selected=pressed?pressed.dataset.mapSelect:"talcha";
    var messages={
      en:{
        talcha:"Talcha approach highlighted: Talcha Airport to Rara Lake, about 2 hours on foot.",
        jumla:"Jumla approach highlighted: Jumla Airport via Patmara and Ghurchi Lagna; allow about 2–3 days."
      },
      ja:{
        talcha:"タルチャルートを表示中：タルチャ空港からララ湖まで徒歩約2時間。",
        jumla:"ジュムラルートを表示中：パトマラとグルチ・ラグナ経由で、約2〜3日を見込んでください。"
      },
      ne:{
        talcha:"ताल्चा बाटो देखाइएको छ: ताल्चा विमानस्थलबाट रारा तालसम्म पैदल करिब २ घण्टा।",
        jumla:"जुम्ला बाटो देखाइएको छ: पाटमारा र घुर्ची लग्न हुँदै करिब २–३ दिन लाग्छ।"
      }
    };
    if(pressed)status.textContent=messages[window.siteLanguage||"en"][selected];
  }
  language.addEventListener("change",function(){
    localStorage.setItem("siteLanguage",language.value);
    applyLanguage(language.value);
  });
  document.querySelectorAll("[data-map-select]").forEach(function(button){
    button.addEventListener("click",updateRouteStatus);
  });
  var saved=localStorage.getItem("siteLanguage");
  language.value=saved==="ja"||saved==="ne"?saved:"en";
  applyLanguage(language.value);
})();
