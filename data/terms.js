// 形态学术语数据
// 每个分类：[id, 中文名, English, [[小节标题, [[英文, 中文, 备注], ...]], ...]]
// 备注可省略；看图链接由 app.js 按英文术语自动生成
window.TERM_SECTIONS = [
  ["rank", "分类等级与命名法", "Ranks & nomenclature", [
    ["分类等级", [
      ["Kingdom", "界", "Plantae"],
      ["Division / Phylum", "门", "-phyta：Magnoliophyta；APG 体系常用非正式类群名代替"],
      ["Clade", "分支 / 演化支", "Eudicots, Asterids；APG IV 用语，无固定后缀"],
      ["Class", "纲", "-opsida：Magnoliopsida"],
      ["Order", "目", "-ales：Ericales"],
      ["Family", "科", "-aceae：Ericaceae"],
      ["Subfamily", "亚科", "-oideae：Ericoideae"],
      ["Tribe", "族", "-eae：Ericeae"],
      ["Genus", "属", "Calluna, Erica；斜体，首字母大写"],
      ["Section", "组", "sect.，属下等级"],
      ["Species", "种", "Erica cinerea；属名 + 种加词"],
      ["Subspecies", "亚种", "subsp. / ssp."],
      ["Variety", "变种", "var."],
      ["Form", "变型", "f."],
      ["Cultivar", "栽培品种", "'Silver Knight'；单引号，正体"],
      ["Hybrid", "杂交种", "× ，如 Erica × darleyensis"]
    ]],
    ["命名法常用词", [
      ["binomial nomenclature", "双名法"],
      ["specific epithet", "种加词"],
      ["author citation", "命名人引证", "如 (L.) Hull"],
      ["basionym", "基名"],
      ["synonym", "异名"],
      ["accepted name", "接受名"],
      ["type specimen / holotype / isotype / lectotype", "模式标本 / 主模式 / 等模式 / 后选模式"],
      ["herbarium / voucher specimen", "标本馆 / 凭证标本"],
      ["monophyletic / paraphyletic", "单系 / 并系"],
      ["sister group", "姐妹群"],
      ["endemic / native / naturalised / introduced", "特有 / 本土 / 归化 / 引入"],
      ["dichotomous key", "检索表（二歧检索表）"],
      ["sp. / spp. / cf. / aff.", "某种 / 多种 / 近似（待核对） / 亲缘近于"]
    ]]
  ]],

  ["habit", "植物体与茎", "Habit & stem", [
    ["", [
      ["habit", "习性 / 生活型"],
      ["tree / shrub / subshrub", "乔木 / 灌木 / 亚灌木"],
      ["dwarf shrub", "矮灌木", "帚石南即是"],
      ["herb / herbaceous", "草本 / 草质的"],
      ["annual / biennial / perennial", "一年生 / 二年生 / 多年生"],
      ["climber / liana", "攀援植物 / 木质藤本"],
      ["erect / ascending / decumbent / prostrate / procumbent", "直立 / 斜升 / 外倾 / 平卧 / 伏卧"],
      ["caespitose / tufted", "丛生"],
      ["rhizome / stolon", "根状茎 / 匍匐茎"],
      ["bulb / corm / tuber", "鳞茎 / 球茎 / 块茎"],
      ["taproot / fibrous root / adventitious root", "主根 / 须根 / 不定根"],
      ["node / internode", "节 / 节间"],
      ["axil / axillary bud / terminal bud", "叶腋 / 腋芽 / 顶芽"],
      ["branchlet / twig", "小枝"],
      ["long shoot / short shoot (brachyblast)", "长枝 / 短枝"],
      ["terete / angular / quadrangular", "圆柱形 / 有棱 / 四棱形"],
      ["lenticel", "皮孔"],
      ["bark / exfoliating", "树皮 / 剥落的"],
      ["thorn / spine / prickle", "枝刺 / 叶刺 / 皮刺"],
      ["tendril", "卷须"],
      ["stipule", "托叶"],
      ["woody / suffrutescent", "木质的 / 基部木质的"]
    ]]
  ]],

  ["leaf", "叶", "Leaf", [
    ["叶的组成与叶序", [
      ["lamina / blade", "叶片"],
      ["petiole / petiolate / sessile", "叶柄 / 有柄 / 无柄"],
      ["sheath / ligule", "叶鞘 / 叶舌"],
      ["alternate", "互生"],
      ["opposite / decussate", "对生 / 交互对生", "帚石南"],
      ["whorled / verticillate", "轮生", "多数 Erica"],
      ["rosulate / basal rosette", "莲座状 / 基生莲座"],
      ["imbricate", "覆瓦状"],
      ["evergreen / deciduous", "常绿 / 落叶"]
    ]],
    ["叶形", [
      ["linear", "线形"],
      ["acicular / needle-like", "针形", "Erica 常见"],
      ["subulate", "钻形"],
      ["lanceolate / oblanceolate", "披针形 / 倒披针形"],
      ["ovate / obovate", "卵形 / 倒卵形"],
      ["elliptic / oblong", "椭圆形 / 长圆形"],
      ["orbicular / rotund", "圆形"],
      ["cordate / obcordate", "心形 / 倒心形"],
      ["reniform", "肾形"],
      ["deltoid", "三角形"],
      ["rhomboid", "菱形"],
      ["spathulate", "匙形"],
      ["sagittate / hastate", "箭形 / 戟形"],
      ["peltate", "盾形"],
      ["falcate", "镰形"],
      ["ericoid", "石南状", "窄小、常反卷"]
    ]],
    ["叶尖与叶基", [
      ["acute / acuminate", "急尖 / 渐尖"],
      ["obtuse / rounded", "钝 / 圆"],
      ["emarginate / retuse", "微凹 / 微缺"],
      ["mucronate / cuspidate / aristate", "具短尖 / 骤尖 / 具芒"],
      ["truncate", "截形"],
      ["cuneate / attenuate", "楔形 / 渐狭"],
      ["auriculate", "耳形"],
      ["oblique", "偏斜"],
      ["amplexicaul / perfoliate", "抱茎 / 贯穿"],
      ["decurrent", "下延"]
    ]],
    ["叶缘", [
      ["entire", "全缘"],
      ["serrate / serrulate / doubly serrate", "锯齿 / 细锯齿 / 重锯齿"],
      ["dentate / denticulate", "牙齿 / 小牙齿"],
      ["crenate", "圆齿"],
      ["sinuate / undulate", "深波状 / 波状"],
      ["lobed / cleft / parted / divided", "浅裂 / 半裂 / 深裂 / 全裂"],
      ["pinnatifid / palmatifid", "羽状分裂 / 掌状分裂"],
      ["ciliate", "具缘毛"],
      ["revolute / involute", "外卷 / 内卷", "Erica 叶缘外卷成沟"]
    ]],
    ["叶脉与复叶", [
      ["midrib / costa", "中脉"],
      ["pinnate venation", "羽状脉"],
      ["palmate venation", "掌状脉"],
      ["parallel / arcuate venation", "平行脉 / 弧形脉"],
      ["reticulate venation", "网状脉"],
      ["simple / compound leaf", "单叶 / 复叶"],
      ["paripinnate / imparipinnate", "偶数 / 奇数羽状复叶"],
      ["bipinnate", "二回羽状复叶"],
      ["palmately compound / trifoliolate", "掌状复叶 / 三出复叶"],
      ["leaflet / rachis / petiolule", "小叶 / 叶轴 / 小叶柄"],
      ["adaxial / abaxial", "近轴面（上面） / 远轴面（下面）"]
    ]]
  ]],

  ["surface", "毛被与表面", "Indumentum & surface", [
    ["", [
      ["indumentum", "毛被"],
      ["glabrous / glabrescent", "无毛 / 渐无毛"],
      ["pubescent / puberulent", "被短柔毛 / 被微柔毛"],
      ["tomentose", "被绒毛"],
      ["villous / lanate", "被长柔毛 / 被绵毛"],
      ["hirsute / hispid / strigose", "被粗毛 / 被硬毛 / 被糙伏毛"],
      ["sericeous", "被绢毛"],
      ["stellate hair", "星状毛"],
      ["glandular hair / glandular trichome", "腺毛"],
      ["peltate scale / lepidote", "盾状鳞片 / 被鳞片的"],
      ["glandular-punctate", "具腺点"],
      ["glaucous / pruinose", "被白粉 / 被霜"],
      ["viscid / glutinous", "黏的"],
      ["scabrous", "粗糙"],
      ["rugose / bullate", "皱 / 泡状"],
      ["coriaceous / chartaceous / membranous", "革质 / 纸质 / 膜质"],
      ["succulent / fleshy", "肉质"],
      ["stoma (pl. stomata)", "气孔"]
    ]]
  ]],

  ["infl", "花序", "Inflorescence", [
    ["花序类型", [
      ["solitary flower", "单生花"],
      ["raceme", "总状花序", "无限；帚石南"],
      ["spike", "穗状花序", "无限"],
      ["spikelet", "小穗", "无限；禾本科"],
      ["catkin / ament", "柔荑花序", "无限"],
      ["spadix / spathe", "肉穗花序 / 佛焰苞", "无限"],
      ["corymb", "伞房花序", "无限"],
      ["umbel / compound umbel", "伞形花序 / 复伞形花序", "无限"],
      ["capitulum / head", "头状花序", "无限"],
      ["panicle", "圆锥花序", "复合"],
      ["cyme / dichasium", "聚伞花序 / 二歧聚伞", "有限"],
      ["monochasium (helicoid / scorpioid)", "单歧聚伞（螺状 / 蝎尾状）", "有限"],
      ["thyrse", "聚伞圆锥花序", "复合"],
      ["verticillaster", "轮伞花序", "有限；唇形科"],
      ["cyathium", "杯状聚伞花序", "特化；大戟属"],
      ["pseudanthium", "假花", "特化"]
    ]],
    ["花序相关结构", [
      ["peduncle / pedicel", "花序梗 / 花梗"],
      ["rachis", "花序轴"],
      ["bract / bracteole", "苞片 / 小苞片"],
      ["involucre / phyllary", "总苞 / 总苞片"],
      ["receptacle", "花托"],
      ["terminal / axillary", "顶生 / 腋生"],
      ["secund", "偏向一侧", "如 Erica 部分种"]
    ]]
  ]],

  ["flower", "花", "Flower", [
    ["花被", [
      ["perianth / tepal", "花被 / 花被片"],
      ["calyx / sepal", "花萼 / 萼片"],
      ["corolla / petal", "花冠 / 花瓣"],
      ["epicalyx", "副萼"],
      ["polysepalous / gamosepalous", "离萼 / 合萼"],
      ["polypetalous / sympetalous", "离瓣 / 合瓣"],
      ["corolla tube / limb / lobe / throat", "花冠筒 / 檐部 / 裂片 / 喉部"],
      ["urceolate", "坛状", "Erica 典型"],
      ["campanulate", "钟状"],
      ["tubular", "管状"],
      ["funnelform / infundibuliform", "漏斗状"],
      ["salverform / hypocrateriform", "高脚碟状"],
      ["rotate", "辐状"],
      ["bilabiate / labiate", "二唇形"],
      ["papilionaceous: standard, wings, keel", "蝶形：旗瓣、翼瓣、龙骨瓣"],
      ["ray floret / disc floret", "舌状花 / 管状花"],
      ["spur", "距"],
      ["aestivation: valvate / imbricate / contorted", "花被卷叠式：镊合 / 覆瓦 / 旋转"],
      ["persistent / caducous / marcescent", "宿存 / 早落 / 凋存", "帚石南花冠宿存"]
    ]],
    ["雄蕊", [
      ["stamen: filament + anther", "雄蕊：花丝 + 花药"],
      ["staminode", "退化雄蕊"],
      ["included / exserted stamens", "内藏 / 伸出"],
      ["didynamous / tetradynamous", "二强雄蕊 / 四强雄蕊"],
      ["monadelphous / diadelphous", "单体雄蕊 / 二体雄蕊"],
      ["syngenesious", "聚药雄蕊", "菊科"],
      ["epipetalous", "冠生（贴生花冠）"],
      ["longitudinal / poricidal dehiscence", "花药纵裂 / 孔裂", "孔裂见于杜鹃花科"],
      ["anther appendage / awn", "花药附属物 / 芒", "Erica 分类特征"],
      ["basifixed / dorsifixed / versatile", "基着 / 背着 / 丁字着药"],
      ["pollen tetrad / pollinium", "四合花粉 / 花粉块"]
    ]],
    ["雌蕊", [
      ["pistil: ovary + style + stigma", "雌蕊：子房 + 花柱 + 柱头"],
      ["carpel", "心皮"],
      ["apocarpous / syncarpous", "离生心皮 / 合生心皮"],
      ["locule / unilocular", "子房室 / 一室"],
      ["axile / parietal / free-central / basal placentation", "中轴 / 侧膜 / 特立中央 / 基生胎座"],
      ["ovule", "胚珠"],
      ["capitate / lobed / punctate stigma", "头状 / 分裂 / 点状柱头"],
      ["superior ovary / hypogynous", "子房上位 / 下位花"],
      ["half-inferior ovary / perigynous", "子房半下位 / 周位花"],
      ["inferior ovary / epigynous", "子房下位 / 上位花"],
      ["hypanthium", "托杯 / 花筒"],
      ["nectary / nectar disc", "蜜腺 / 花盘", "杜鹃花科子房基部"],
      ["septal / floral / extrafloral nectary", "隔膜蜜腺 / 花内蜜腺 / 花外蜜腺"]
    ]],
    ["对称性与性别", [
      ["actinomorphic / radial", "辐射对称"],
      ["zygomorphic / bilateral", "两侧对称"],
      ["4-merous / 5-merous", "四基数 / 五基数"],
      ["bisexual / perfect / hermaphrodite", "两性花"],
      ["staminate / pistillate", "雄花 / 雌花"],
      ["monoecious / dioecious", "雌雄同株 / 雌雄异株"],
      ["protandrous / protogynous", "雄蕊先熟 / 雌蕊先熟"],
      ["anthesis", "开花期"]
    ]]
  ]],

  ["fruit", "果实与种子", "Fruit & seed", [
    ["果实类型", [
      ["capsule", "蒴果", "干，开裂；帚石南、Erica"],
      ["loculicidal / septicidal / poricidal capsule", "室背开裂 / 室间开裂 / 孔裂"],
      ["follicle", "蓇葖果", "干，开裂"],
      ["legume / pod", "荚果", "干，开裂"],
      ["silique / silicle", "长角果 / 短角果", "干，开裂"],
      ["achene / cypsela", "瘦果 / 连萼瘦果", "干，不裂；连萼瘦果见于菊科"],
      ["caryopsis", "颖果", "干，不裂"],
      ["nut / nutlet", "坚果 / 小坚果", "干，不裂"],
      ["samara", "翅果", "干，不裂"],
      ["schizocarp / mericarp", "分果 / 分果爿", "干"],
      ["berry", "浆果", "肉质；越橘属"],
      ["drupe / pyrene", "核果 / 分核", "肉质"],
      ["pome", "梨果", "肉质"],
      ["hesperidium", "柑果", "肉质"],
      ["pepo", "瓠果", "肉质"],
      ["aggregate fruit", "聚合果"],
      ["multiple fruit / syncarp", "复果 / 聚花果"]
    ]],
    ["果皮与种子", [
      ["pericarp: exocarp / mesocarp / endocarp", "果皮：外 / 中 / 内果皮"],
      ["dehiscent / indehiscent", "开裂 / 不开裂"],
      ["valve", "果瓣"],
      ["seed coat / testa", "种皮"],
      ["hilum / micropyle", "种脐 / 珠孔"],
      ["aril / caruncle / elaiosome", "假种皮 / 种阜 / 油质体"],
      ["endosperm / cotyledon / embryo", "胚乳 / 子叶 / 胚"],
      ["pappus", "冠毛"],
      ["winged seed", "具翅种子"]
    ]]
  ]],

  ["erica", "杜鹃花科术语", "Ericaceae (Calluna / Erica)", [
    ["区分 Calluna 与 Erica：Calluna 花萼花瓣状、比花冠长且同色；Erica 花冠明显长于花萼", [
      ["petaloid calyx", "花瓣状花萼", "Calluna"],
      ["calyx-like bracteoles", "似萼的小苞片（4 枚）", "Calluna"],
      ["scale-like leaves with basal spurs", "鳞片状叶，基部具距（耳）", "Calluna"],
      ["leaves in whorls of 3 or 4", "叶 3–4 枚轮生", "Erica"],
      ["revolute margins concealing abaxial surface", "叶缘外卷遮蔽下表面（形成沟）", "Erica"],
      ["ericoid leaf", "石南状叶", "两者"],
      ["urceolate / tubular corolla", "坛状 / 管状花冠", "Erica"],
      ["corolla persistent in fruit", "花冠宿存于果期", "两者"],
      ["awned / muticous anthers", "花药具芒 / 无芒", "Erica 分种特征"],
      ["anthers included / exserted", "花药内藏 / 伸出", "Erica 分种特征"],
      ["bird-pollinated tubular Erica", "鸟媒长管 Erica", "开普地区"],
      ["nectariferous disc", "子房基部蜜腺盘", "两者"],
      ["pollen tetrads", "四合花粉", "两者"],
      ["ericoid mycorrhiza", "石南类菌根", "两者"],
      ["hair root", "毛根（极细的吸收根）", "两者"],
      ["heathland / fynbos / moorland", "石南荒原 / 凡波斯硬叶灌丛 / 高沼地", "生境"],
      ["pioneer / building / mature / degenerate phase", "先锋 / 建成 / 成熟 / 衰退期", "帚石南生活周期"]
    ]]
  ]],

  ["latin", "拉丁种加词词根", "Latin epithets", [
    ["看懂种加词，常能直接猜出植物的特征或产地", [
      ["vulgaris / communis", "普通的、常见的", "Calluna vulgaris"],
      ["cinerea", "灰色的", "Erica cinerea"],
      ["tetralix", "四叶轮生（希腊语）", "Erica tetralix"],
      ["arborea", "树状的", "Erica arborea"],
      ["alba / albus", "白色"],
      ["rubra / rubens / coccinea", "红色 / 微红 / 猩红", "Erica coccinea"],
      ["lutea / flava", "黄色"],
      ["caerulea / cyanea", "蓝色"],
      ["viridis", "绿色"],
      ["grandiflora / parviflora", "大花 / 小花"],
      ["multiflora / pauciflora", "多花 / 少花"],
      ["latifolia / angustifolia", "宽叶 / 窄叶"],
      ["rotundifolia", "圆叶"],
      ["hirsuta / pubescens / glabra / tomentosa", "粗毛 / 柔毛 / 无毛 / 绒毛"],
      ["odorata / fragrans", "芳香的"],
      ["officinalis", "药用的", "Rosmarinus officinalis"],
      ["sativa", "栽培的"],
      ["sylvestris / sylvatica", "林地的 / 野生的"],
      ["montana / alpina", "山地的 / 高山的"],
      ["palustris / aquatica", "沼泽的 / 水生的"],
      ["maritima / littoralis", "海滨的"],
      ["arvensis / campestris / pratensis", "田野的 / 平原的 / 草甸的"],
      ["capensis / africana / chinensis / sinensis", "好望角 / 非洲 / 中国"],
      ["nana / pumila", "矮小的"],
      ["repens / reptans", "匍匐的"],
      ["scoparia", "帚状的", "Erica scoparia"],
      ["-oides", "似……的", "ericoides = 似石南的"]
    ]]
  ]]
];
