/* BiteBridge menu data
 * Edit this file to add restaurants, dishes, phrases or ingredient tags.
 * Prices and most ingredients are demo values — replace with surveyed data.
 */
/* ===== Shared icon set: used on Preferences AND on the English menu ===== */
const DIET=[ // menu tabs (order as requested)
 {id:"all",name:"All menu",icon:"🍽️",bg:"#EFEBE1"},
 {id:"halal",name:"Muslim",icon:"☪️",bg:"#D7ECE3",desc:"Halal: no pork, blood, alcohol (incl. cooking wine) or pork-based additives such as gelatin. Meat must be halal-slaughtered, and cookware must be kept separate from non-halal food."},
 {id:"pesc",name:"Pescetarian",icon:"🐟",bg:"#DAE8F1",desc:"No beef, lamb, pork, chicken or duck; fish, shrimp, crab and shellfish are OK."},
 {id:"vegan",name:"Vegan",icon:"🌱",bg:"#DCEFD4",desc:"No meat and no animal products at all: no egg, milk, honey or animal broth."},
 {id:"ovo",name:"Ovo-Lacto",icon:"🥚",bg:"#FBEFCB",desc:"No meat or seafood, but eggs and dairy (cheese, milk, yogurt) are OK."}
];
const ALG=[
 {id:"shellfish",name:"Shellfish",icon:"🦐",bg:"#FBE0D6"},
 {id:"beef",name:"Beef",icon:"🐄",bg:"#EFE3D6"},
 {id:"milk",name:"Milk",icon:"🥛",bg:"#EEF1F5"},
 {id:"nuts",name:"Nuts",icon:"🥜",bg:"#F6E6C9"}
];
/* ingredient → tags */
const ING={pork:["pork"],"pork belly":["pork"],"pork broth":["pork","broth"],lard:["pork"],"pork blood":["pork","blood"],gelatin:["pork","gelatin"],"pork floss":["pork"],"pork balls":["pork"],"minced pork sauce":["pork"],
 beef:["beef"],"beef broth":["beef","broth"],chicken:["chicken"],"chicken broth":["chicken","broth"],lamb:["lamb"],
 shrimp:["shellfish"],clams:["shellfish"],crab:["shellfish"],squid:["sea"],fish:["sea"],salmon:["sea"],tuna:["sea"],"bonito broth":["sea","broth"],"fish balls":["sea"],"fish paste":["sea"],cuttlefish:["sea"],
 egg:["egg"],"egg noodles":["egg"],"century egg":["egg"],mayonnaise:["egg"],milk:["milk"],cheese:["milk"],butter:["milk"],
 peanuts:["nuts"],"peanut sauce":["nuts"],"sesame & peanut sauce":["nuts"],cashews:["nuts"],honey:["honey"],
 "rice wine":["alcohol"],mirin:["alcohol"]};

/* ===== Restaurants (from the team's Figma; prices & ingredients are demo values) ===== */
const R=[
 {id:"bafang",en:"Bafang Dumpling",zh:"八方雲集",sub:"BAFANG DUMPLING · 政大指南店",desc:"Online or over-the-counter, bus your tray",cuisine:"Taiwanese",walk:4,tags:"Dumplings · Potstickers · Noodles · Beef · Pork",
  sign:{bg:"#C8221B",fg:"#FFE27A"},x:232,y:62,q:"八方雲集 政大",
  cats:[
   {c:"Potstickers 鍋貼",items:[
    {en:"Original Potsticker",zh:"招牌鍋貼",must:1,py:"zhāopái guōtiē",pr:"$7/pc",e:"🥟",bg:"#F5E1B5",u:"一顆",ing:["pork","cabbage","scallion","wheat wrapper"]},
    {en:"Chive Potsticker",zh:"韭菜鍋貼",py:"jiǔcài guōtiē",pr:"$7/pc",e:"🥟",bg:"#E5EEDA",u:"一顆",ing:["pork","chives","wheat wrapper"]},
    {en:"Spicy Korean Potsticker",zh:"韓式辣味鍋貼",must:1,py:"hánshì làwèi guōtiē",pr:"$7/pc",e:"🌶️",bg:"#F4CFC2",u:"一顆",ing:["pork","kimchi","chili","wheat wrapper"]}, // ⚠️ 泡菜有沒有魚露/蝦醬要確認
    {en:"Curry Potsticker",zh:"咖哩鍋貼",must:1,py:"gālí guōtiē",pr:"$7/pc",e:"🥟",bg:"#F3D9A8",u:"一顆",ing:["pork","curry","onion","wheat wrapper"]}, // ⚠️ 咖哩是不是豬肉餡要確認
    {en:"Corn Potsticker",zh:"玉米鍋貼",py:"yùmǐ guōtiē",pr:"$7/pc",e:"🌽",bg:"#FBEFC4",u:"一顆",ing:["pork","corn","wheat wrapper"]},
    {en:"Plant-based Potsticker",zh:"新蔬食鍋貼",py:"xīn shūshí guōtiē",pr:"$7.5/pc",e:"🥬",bg:"#DCEFD4",u:"一顆",ing:["cabbage","mushrooms","tofu","wheat wrapper"]}]}, // ⚠️ 蔬食餡料要確認（菜單標示素食）
   {c:"Dumplings 水餃",items:[
    {en:"Original Dumpling",zh:"招牌水餃",must:1,py:"zhāopái shuǐjiǎo",pr:"$7/pc",e:"🥟",bg:"#F5E1B5",u:"一顆",ing:["pork","cabbage","scallion","wheat wrapper"]},
    {en:"Chive Dumpling",zh:"韭菜水餃",py:"jiǔcài shuǐjiǎo",pr:"$7/pc",e:"🥟",bg:"#E5EEDA",u:"一顆",ing:["pork","chives","wheat wrapper"]},
    {en:"Spicy Korean Dumpling",zh:"韓式辣味水餃",must:1,py:"hánshì làwèi shuǐjiǎo",pr:"$7/pc",e:"🌶️",bg:"#F4CFC2",u:"一顆",ing:["pork","kimchi","chili","wheat wrapper"]}, // ⚠️ 泡菜有沒有魚露/蝦醬要確認
    {en:"Curry Dumpling",zh:"咖哩水餃",must:1,py:"gālí shuǐjiǎo",pr:"$7/pc",e:"🥟",bg:"#F3D9A8",u:"一顆",ing:["pork","curry","onion","wheat wrapper"]}, // ⚠️ 咖哩是不是豬肉餡要確認
    {en:"Corn Dumpling",zh:"玉米水餃",py:"yùmǐ shuǐjiǎo",pr:"$7/pc",e:"🌽",bg:"#FBEFC4",u:"一顆",ing:["pork","corn","wheat wrapper"]},
    {en:"Plant-based Dumpling",zh:"新蔬食水餃",py:"xīn shūshí shuǐjiǎo",pr:"$7.5/pc",e:"🥬",bg:"#DCEFD4",u:"一顆",ing:["cabbage","mushrooms","tofu","wheat wrapper"]}, // ⚠️ 蔬食餡料要確認
    {en:"Shrimp Dumpling",zh:"鮮蝦水餃",py:"xiānxiā shuǐjiǎo",pr:"$10.5/pc",e:"🍤",bg:"#F8DBCB",u:"一顆",ing:["shrimp","pork","cabbage","wheat wrapper"]}]}, // ⚠️ 有沒有豬肉要確認
   {c:"Dumplings in Soup 湯餃",items:[
    {en:"Dumplings in Hot & Sour Soup (8 pc)",zh:"酸辣湯餃",py:"suānlà tāngjiǎo",pr:"$90/bowl",e:"🍲",bg:"#F1D9C2",u:"一碗",ing:["pork","cabbage","wheat wrapper","tofu","egg","wood ear mushrooms","bamboo shoots","pork broth"]},
    {en:"Dumplings in Corn Soup (8 pc)",zh:"玉米湯餃",py:"yùmǐ tāngjiǎo",pr:"$90/bowl",e:"🌽",bg:"#FBF0CF",u:"一碗",ing:["pork","cabbage","wheat wrapper","corn","egg","milk","butter"]}]},
   {c:"Beef Noodles 金牌牛肉系列",items:[
    {en:"Braised Beef Noodle Soup (noodles or glass noodles)",zh:"紅燒牛肉麵／冬粉",py:"hóngshāo niúròu miàn / dōngfěn",pr:"$168/bowl",e:"🍜",bg:"#F0D3BE",u:"一碗",ing:["beef","beef broth","wheat noodles or glass noodles","bok choy","soy sauce"]},
    {en:"Clear Beef Noodle Soup (noodles or glass noodles)",zh:"清燉牛肉麵／冬粉",py:"qīngdùn niúròu miàn / dōngfěn",pr:"$168/bowl",e:"🍜",bg:"#F2EEE3",u:"一碗",ing:["beef","beef broth","wheat noodles or glass noodles","bok choy"]},
    {en:"Mala Spicy Beef Noodle Soup (noodles or glass noodles)",zh:"麻辣牛肉麵／冬粉",py:"málà niúròu miàn / dōngfěn",pr:"$178/bowl",e:"🌶️",bg:"#F4CFC2",u:"一碗",ing:["beef","beef broth","wheat noodles or glass noodles","chili","sichuan pepper"]},
    {en:"Braised Beef Soup (no noodles)",zh:"紅燒牛肉湯",py:"hóngshāo niúròu tāng",pr:"$158/bowl",e:"🍲",bg:"#F0D3BE",u:"一碗",ing:["beef","beef broth","soy sauce"]},
    {en:"Clear Beef Soup (no noodles)",zh:"清燉牛肉湯",py:"qīngdùn niúròu tāng",pr:"$158/bowl",e:"🍲",bg:"#F2EEE3",u:"一碗",ing:["beef","beef broth"]},
    {en:"Mala Spicy Beef Soup (no noodles)",zh:"麻辣牛肉湯",py:"málà niúròu tāng",pr:"$168/bowl",e:"🌶️",bg:"#F4CFC2",u:"一碗",ing:["beef","beef broth","chili","sichuan pepper"]},
    {en:"Dumplings in Braised Beef Soup (8 pc)",zh:"紅燒牛湯餃",py:"hóngshāo niú tāngjiǎo",pr:"$120/bowl",e:"🥟",bg:"#F0D3BE",u:"一碗",ing:["pork","cabbage","wheat wrapper","beef broth","soy sauce"]}, // ⚠️ 湯裡有沒有牛肉塊要確認
    {en:"Dumplings in Mala Beef Soup (8 pc)",zh:"麻辣牛湯餃",py:"málà niú tāngjiǎo",pr:"$125/bowl",e:"🌶️",bg:"#F4CFC2",u:"一碗",ing:["pork","cabbage","wheat wrapper","beef broth","chili","sichuan pepper"]},
    {en:"Mini Wontons in Braised Beef Soup",zh:"紅燒牛湯珍珠餛飩",py:"hóngshāo niú tāng zhēnzhū húntun",pr:"$125/bowl",e:"🥣",bg:"#F0D3BE",u:"一碗",ing:["pork","wheat wrapper","beef broth","soy sauce"]},
    {en:"Mini Wontons in Mala Beef Soup",zh:"麻辣牛湯珍珠餛飩",py:"málà niú tāng zhēnzhū húntun",pr:"$130/bowl",e:"🌶️",bg:"#F4CFC2",u:"一碗",ing:["pork","wheat wrapper","beef broth","chili","sichuan pepper"]},
    {en:"Pork & Veggie Wontons in Braised Beef Soup",zh:"紅燒牛湯菜肉大餛飩",py:"hóngshāo niú tāng càiròu dà húntun",pr:"$125/bowl",e:"🥣",bg:"#F0D3BE",u:"一碗",ing:["pork","vegetables","wheat wrapper","beef broth","soy sauce"]},
    {en:"Pork & Veggie Wontons in Mala Beef Soup",zh:"麻辣牛湯菜肉大餛飩",py:"málà niú tāng càiròu dà húntun",pr:"$130/bowl",e:"🌶️",bg:"#F4CFC2",u:"一碗",ing:["pork","vegetables","wheat wrapper","beef broth","chili","sichuan pepper"]}]},
   {c:"Dry Noodles 乾麵",items:[
    {en:"Classic Dry Noodles",zh:"古早味乾麵",py:"gǔzǎowèi gānmiàn",pr:"$45/bowl",e:"🍝",bg:"#F6E7BF",u:"一碗",ing:["wheat noodles","minced pork sauce","scallion"]}, // ⚠️ 醬料要確認
    {en:"Sesame Dry Noodles",zh:"麻醬乾麵",py:"májiàng gānmiàn",pr:"$55/bowl",e:"🍝",bg:"#EADBC1",u:"一碗",ing:["wheat noodles","sesame & peanut sauce","cucumber","soy sauce"]},
    {en:"Signature Spicy Dry Noodles (mildly spicy)",zh:"招牌乾麵（微辣）",must:1,py:"zhāopái gānmiàn (wēi là)",pr:"$55/bowl",e:"🌶️",bg:"#F4CFC2",u:"一碗",ing:["wheat noodles","chili sauce","soy sauce","scallion"]}]}, // ⚠️ 醬料要確認
   {c:"Noodle Soups 湯麵",items:[
    {en:"Classic Noodle Soup",zh:"古早味湯麵",py:"gǔzǎowèi tāngmiàn",pr:"$45/bowl",e:"🍜",bg:"#F6E7BF",u:"一碗",ing:["wheat noodles","pork broth","vegetables"]}, // ⚠️ 配料要確認
    {en:"Hot & Sour Noodle Soup",zh:"酸辣湯麵",py:"suānlà tāngmiàn",pr:"$55/bowl",e:"🍜",bg:"#F1D9C2",u:"一碗",ing:["wheat noodles","tofu","egg","wood ear mushrooms","bamboo shoots","pork broth"]},
    {en:"Mini Wonton Noodle Soup",zh:"珍珠餛飩湯麵",py:"zhēnzhū húntun tāngmiàn",pr:"$70/bowl",e:"🍜",bg:"#F2EEE3",u:"一碗",ing:["pork","wheat wrapper","wheat noodles","pork broth"]},
    {en:"Pork & Veggie Wonton Noodle Soup",zh:"菜肉大餛飩湯麵",py:"càiròu dà húntun tāngmiàn",pr:"$80/bowl",e:"🍜",bg:"#E5EEDA",u:"一碗",ing:["pork","vegetables","wheat wrapper","wheat noodles","pork broth"]},
    {en:"Hot & Sour Mini Wonton Noodle Soup",zh:"酸辣珍珠餛飩湯麵",py:"suānlà zhēnzhū húntun tāngmiàn",pr:"$80/bowl",e:"🍜",bg:"#F1D9C2",u:"一碗",ing:["pork","wheat wrapper","wheat noodles","tofu","egg","wood ear mushrooms","bamboo shoots","pork broth"]}]},
   {c:"Wontons 抄手",items:[
    {en:"Mini Wontons in Chili Oil (8 pc)",zh:"紅油珍珠抄手",must:1,py:"hóngyóu zhēnzhū chāoshǒu",pr:"$60/8pc",e:"🌶️",bg:"#F4CFC2",u:"一份",ing:["pork","wheat wrapper","chili sauce","sesame","peanuts"]}, // ⚠️ 紅油有沒有花生要確認
    {en:"Pork & Veggie Wontons in Chili Oil (6 pc)",zh:"紅油菜肉大抄手",py:"hóngyóu càiròu dà chāoshǒu",pr:"$75/6pc",e:"🌶️",bg:"#F4CFC2",u:"一份",ing:["pork","vegetables","wheat wrapper","chili sauce","sesame","peanuts"]}]},
   {c:"Soups 湯品",items:[
    {en:"Hot & Sour Soup",zh:"酸辣湯",must:1,py:"suānlà tāng",pr:"$35/bowl",e:"🍲",bg:"#F1D9C2",u:"一碗",ing:["tofu","egg","wood ear mushrooms","bamboo shoots","pork broth"]},
    {en:"Corn Soup",zh:"玉米濃湯",must:1,py:"yùmǐ nóngtāng",pr:"$35/bowl",e:"🥣",bg:"#FBF0CF",u:"一碗",ing:["corn","egg","milk","butter"]}, // ⚠️ 有沒有奶要確認
    {en:"Fish & Cuttlefish Ball Soup",zh:"鱈魚花枝丸湯",py:"xuěyú huāzhī wán tāng",pr:"$35/bowl",e:"🍥",bg:"#DAE8F1",u:"一碗",ing:["fish balls","cuttlefish","celery"]}, // ⚠️ 品名看不太清楚，要確認
    {en:"Mini Wonton Soup",zh:"珍珠餛飩湯",py:"zhēnzhū húntun tāng",pr:"$50/bowl",e:"🥣",bg:"#F2EEE3",u:"一碗",ing:["pork","wheat wrapper","pork broth"]},
    {en:"Pork & Veggie Wonton Soup",zh:"菜肉大餛飩湯",py:"càiròu dà húntun tāng",pr:"$60/bowl",e:"🥣",bg:"#E5EEDA",u:"一碗",ing:["pork","vegetables","wheat wrapper","pork broth"]}]},
   {c:"Drinks & Sides 飲品・小菜",items:[
    {en:"Soy Milk",zh:"豆漿",py:"dòujiāng",pr:"$20/cup",e:"🥤",bg:"#F2EEE3",u:"一杯",ing:["soybeans","sugar"]},
    {en:"Braised Egg",zh:"滷蛋",py:"lǔdàn",pr:"$15",e:"🥚",bg:"#FBEEB8",u:"一個",ing:["egg","braising sauce"]},
    {en:"Golden Kimchi (pickled cabbage)",zh:"黃金泡菜",py:"huángjīn pàocài",pr:"$30",e:"🥬",bg:"#FBEFC4",u:"一份",ing:["cabbage","carrot","chili","garlic"]},
    {en:"Blanched Greens",zh:"燙青菜",py:"tàng qīngcài",pr:"$35",e:"🥬",bg:"#DDEBD3",u:"一份",ing:["vegetables","garlic","soy sauce"]}]} // ⚠️ 有沒有淋肉燥要確認
  ]},
 {id:"hotpot",en:"Fantastic Roast Pot",zh:"花漾夯夯鍋",sub:"FANTASTIC ROAST POT",desc:"Friendly serving staff, cash only, NCCU discount",cuisine:"Hot pot",walk:6,tags:"Noodles · Vegetable buffet",
  sign:{bg:"#F2C21B",fg:"#7B1F12"},x:120,y:52,q:"花漾夯夯鍋 政大",
  cats:[
   {c:"Hot Pots 個人鍋",items:[
    {en:"Pork Belly Hot Pot",zh:"梅花豬鍋",py:"méihuā zhū guō",pr:"$180/pot",e:"🍲",bg:"#F2D6C6",u:"一鍋",ing:["pork belly","cabbage","tofu","pork broth","fish balls"]},
    {en:"Beef Hot Pot",zh:"牛肉鍋",py:"niúròu guō",pr:"$200/pot",e:"🥩",bg:"#EED0C0",u:"一鍋",ing:["beef","cabbage","tofu","beef broth","corn"]},
    {en:"Seafood Hot Pot",zh:"海鮮鍋",py:"hǎixiān guō",pr:"$230/pot",e:"🦀",bg:"#F6CDBF",u:"一鍋",ing:["shrimp","clams","fish","cabbage","tofu","bonito broth"]},
    {en:"Milk Hot Pot (Fish)",zh:"牛奶魚片鍋",py:"niúnǎi yúpiàn guō",pr:"$210/pot",e:"🥛",bg:"#F3F0EA",u:"一鍋",ing:["fish","milk","cheese","cabbage","corn"]},
    {en:"Vegetable Kelp Hot Pot",zh:"昆布蔬菜鍋",py:"kūnbù shūcài guō",pr:"$170/pot",e:"🥬",bg:"#DDEBD3",u:"一鍋",ing:["kelp broth","tofu","mushrooms","cabbage","corn","pumpkin"]},
    {en:"Tomato Egg Hot Pot",zh:"番茄蛋鍋",py:"fānqié dàn guō",pr:"$170/pot",e:"🍅",bg:"#F7D3C4",u:"一鍋",ing:["tomato","egg","tofu","cabbage","kelp broth"]}]},
   {c:"Add-ons 加點",items:[
    {en:"Instant Noodles",zh:"王子麵",py:"wángzǐ miàn",pr:"$15",e:"🍜",bg:"#F6E7BF",u:"一份",ing:["wheat noodles"]},
    {en:"Rice (free refill)",zh:"白飯",py:"báifàn",pr:"Free",e:"🍚",bg:"#F2EEE3",u:"一碗",ing:["rice"]}]}
  ]},
 {id:"onigiri",en:"Onigiri Honoruka",zh:"おにぎり ほのるか",sub:"ONIGIRI HONORUKA · 政大校內",desc:"Within campus, student discount",cuisine:"Japanese",walk:2,tags:"Rice balls · Miso soup · Quick bite",
  sign:{bg:"#1F3B2E",fg:"#F6EBD0"},x:120,y:140,q:"政治大學 飯糰",
  cats:[
   {c:"Onigiri おにぎり",items:[
    {en:"Tuna Mayo Onigiri",zh:"鮪魚美乃滋飯糰",must:1,py:"wěiyú měinǎizī fàntuán",pr:"$45/pc",e:"🍙",bg:"#E9EEF2",u:"一個",ing:["rice","tuna","mayonnaise","seaweed"]},
    {en:"Salmon Onigiri",zh:"鮭魚飯糰",py:"guīyú fàntuán",pr:"$50/pc",e:"🍙",bg:"#F7DCCF",u:"一個",ing:["rice","salmon","seaweed","salt"]},
    {en:"Pickled Plum Onigiri",zh:"梅子飯糰",py:"méizi fàntuán",pr:"$40/pc",e:"🍙",bg:"#F3DDE2",u:"一個",ing:["rice","pickled plum","seaweed","sesame"]},
    {en:"Teriyaki Chicken Onigiri",zh:"照燒雞肉飯糰",py:"zhàoshāo jīròu fàntuán",pr:"$50/pc",e:"🍙",bg:"#EFDDC6",u:"一個",ing:["rice","chicken","soy sauce","mirin","seaweed"]},
    {en:"Shrimp Tempura Onigiri",zh:"炸蝦飯糰",py:"zháxiā fàntuán",pr:"$55/pc",e:"🍤",bg:"#F8E0C5",u:"一個",ing:["rice","shrimp","wheat flour","egg","seaweed"]},
    {en:"Pork Floss & Egg Onigiri",zh:"肉鬆蛋飯糰",py:"ròusōng dàn fàntuán",pr:"$45/pc",e:"🍙",bg:"#F5E6C3",u:"一個",ing:["rice","pork floss","egg","seaweed"]}]},
   {c:"Sides 小菜",items:[
    {en:"Miso Soup",zh:"味噌湯",py:"wèicēng tāng",pr:"$30/bowl",e:"🥣",bg:"#EFE3CB",u:"一碗",ing:["miso","tofu","seaweed","bonito broth"]},
    {en:"Japanese Rolled Omelet",zh:"玉子燒",py:"yùzǐ shāo",pr:"$35",e:"🍳",bg:"#FBEEB8",u:"一份",ing:["egg","sugar","milk"]},
    {en:"Edamame",zh:"毛豆",py:"máodòu",pr:"$30",e:"🫛",bg:"#DDEBD3",u:"一份",ing:["edamame","salt"]}]}
  ]},
  {id:"hot thick soup",en:"Geng Da Wang",zh:"焿大王",sub:"Geng Da Wang · 政大店",desc:"Foreigner tip: try the chicken rice!",cuisine:"Taiwanese",walk:2,tags:"Rice · Noodles · Thick soup · Pork",
  sign:{bg:"#23234D",fg:"#e12f1bd4"},x:232,y:62,q:"焿大王 政大",
    cats:[
   {c:"Thick Soup 焿（湯）",items:[
    {en:"Mixed Thick Soup",zh:"綜合焿",py:"zònghé gēng",pr:"$60/bowl",e:"🥣",bg:"#F1D9C2",u:"一碗",ing:["pork","squid","cuttlefish","fish paste","egg","bamboo shoots","cornstarch"]}, // ⚠️ 綜合裡面有哪幾種料，要再確認
    {en:"Pork Thick Soup",zh:"肉焿",py:"ròu gēng",pr:"$55/bowl",e:"🥣",bg:"#F1D9C2",u:"一碗",ing:["pork","fish paste","egg","bamboo shoots","cornstarch"]},
    {en:"Cuttlefish Thick Soup",zh:"花枝焿",py:"huāzhī gēng",pr:"$55/bowl",e:"🦑",bg:"#F6E3D6",u:"一碗",ing:["cuttlefish","fish paste","egg","bamboo shoots","cornstarch"]},
    {en:"Squid Thick Soup",zh:"魷魚焿",py:"yóuyú gēng",pr:"$55/bowl",e:"🦑",bg:"#F6E3D6",u:"一碗",ing:["squid","egg","bamboo shoots","cornstarch"]},
    {en:"Milkfish Thick Soup",zh:"虱目魚焿",py:"shīmùyú gēng",pr:"$55/bowl",e:"🐟",bg:"#DAE8F1",u:"一碗",ing:["fish","fish paste","egg","bamboo shoots","cornstarch"]}]},
   {c:"Thick Soup + Noodles/Rice 焿麵・焿飯・焿米粉・焿粄條",items:[
    {en:"Mixed Thick Soup with Noodles or Rice",zh:"綜合焿麵／飯",must:1,py:"zònghé gēng miàn / fàn",pr:"$75/bowl",e:"🍜",bg:"#F0D3BE",u:"一碗",ing:["pork","squid","cuttlefish","fish paste","egg","bamboo shoots","cornstarch","noodles or rice"]},
    {en:"Pork Thick Soup with Noodles or Rice",zh:"肉焿麵／飯",py:"ròu gēng miàn / fàn",pr:"$70/bowl",e:"🍜",bg:"#F0D3BE",u:"一碗",ing:["pork","fish paste","egg","bamboo shoots","cornstarch","noodles or rice"]},
    {en:"Cuttlefish Thick Soup with Noodles or Rice",zh:"花枝焿麵／飯",py:"huāzhī gēng miàn / fàn",pr:"$70/bowl",e:"🍜",bg:"#F6E3D6",u:"一碗",ing:["cuttlefish","fish paste","egg","bamboo shoots","cornstarch","noodles or rice"]},
    {en:"Squid Thick Soup with Noodles or Rice",zh:"魷魚焿麵／飯",py:"yóuyú gēng miàn / fàn",pr:"$70/bowl",e:"🍜",bg:"#F6E3D6",u:"一碗",ing:["squid","egg","bamboo shoots","cornstarch","noodles or rice"]},
    {en:"Milkfish Thick Soup with Noodles or Rice",zh:"虱目魚焿麵／飯",py:"shīmùyú gēng miàn / fàn",pr:"$70/bowl",e:"🍜",bg:"#DAE8F1",u:"一碗",ing:["fish","fish paste","egg","bamboo shoots","cornstarch","noodles or rice"]}]},
   {c:"Rice 飯類",items:[
    {en:"Pork Knuckle Rice",zh:"豬腳飯",py:"zhūjiǎo fàn",pr:"$115/bowl",e:"🍖",bg:"#F2D6C6",u:"一碗",ing:["pork","rice","braising sauce"]},
    {en:"Braised Pork Leg Rice (lean thigh)",zh:"知高飯",py:"zhīgāo fàn",pr:"$105/bowl",e:"🍖",bg:"#F2D6C6",u:"一碗",ing:["pork","rice","braising sauce"]},
    {en:"Braised Chicken Bento",zh:"雞魯便當",py:"jī lǔ biàndāng",pr:"$90/box",e:"🍱",bg:"#F5E6C3",u:"一個",ing:["chicken","rice","braising sauce","vegetables"]}, // ⚠️ 便當配菜要確認
    {en:"Braised Pork Bento",zh:"魯肉便當",py:"lǔròu biàndāng",pr:"$75/box",e:"🍱",bg:"#F2D6C6",u:"一個",ing:["pork","rice","braising sauce","vegetables"]},
    {en:"Braised Shredded Chicken Rice",zh:"雞魯飯",must:1,py:"jī lǔ fàn",pr:"$40 S / $55 L",e:"🍚",bg:"#F5E6C3",u:"一碗",ing:["chicken","rice","braising sauce"]},
    {en:"Chicken Rice",zh:"雞肉飯",must:1,py:"jīròu fàn",pr:"$35 S / $50 L",e:"🍚",bg:"#F5E6C3",u:"一碗",ing:["chicken","rice","braising sauce"]}, // ⚠️ 有沒有淋滷汁
    {en:"Braised Pork Rice",zh:"魯肉飯",py:"lǔròu fàn",pr:"$30 S / $45 L",e:"🍚",bg:"#F2D6C6",u:"一碗",ing:["pork","rice","braising sauce"]}]},
   {c:"Soups 湯類",items:[
    {en:"Pork Diaphragm Soup",zh:"肝連湯",py:"gānlián tāng",pr:"$50/bowl",e:"🍲",bg:"#F1D9C2",u:"一碗",ing:["pork","ginger","scallion"]},
    {en:"Pork Cheek Soup",zh:"嘴邊肉湯",py:"zuǐbiānròu tāng",pr:"$50/bowl",e:"🍲",bg:"#F1D9C2",u:"一碗",ing:["pork","ginger","scallion"]},
    {en:"Pork Intestine Soup",zh:"粉腸湯",py:"fěncháng tāng",pr:"$50/bowl",e:"🍲",bg:"#F1D9C2",u:"一碗",ing:["pork","ginger","scallion"]},
    {en:"Daylily Soup",zh:"金針湯",py:"jīnzhēn tāng",pr:"$40/bowl",e:"🌼",bg:"#FBEFCB",u:"一碗",ing:["daylily","pork"]}, // ⚠️ 有沒有加肉絲
    {en:"Pork Ball Soup",zh:"貢丸湯",must:1,py:"gòngwán tāng",pr:"$35/bowl",e:"🍡",bg:"#EFE3CB",u:"一碗",ing:["pork balls","celery"]}]}, // ⚠️ 配料要確認
   {c:"Noodle Soups & Dry Noodles 湯麵・乾麵",items:[
    {en:"Pork Ball Soup with Yellow Noodles",zh:"貢丸湯油麵",py:"gòngwán tāng yóumiàn",pr:"$60/bowl",e:"🍜",bg:"#F6E7BF",u:"一碗",ing:["pork balls","wheat noodles"]},
    {en:"Pork Ball Soup with Rice Vermicelli",zh:"貢丸湯米粉",py:"gòngwán tāng mǐfěn",pr:"$60/bowl",e:"🍜",bg:"#F2EEE3",u:"一碗",ing:["pork balls","rice noodles"]},
    {en:"Pork Ball Soup with Egg Noodles",zh:"貢丸湯意麵",py:"gòngwán tāng yìmiàn",pr:"$60/bowl",e:"🍜",bg:"#FBEFC4",u:"一碗",ing:["pork balls","egg noodles"]},
    {en:"Pork Ball Soup with Flat Rice Noodles",zh:"貢丸湯粄條",py:"gòngwán tāng bǎntiáo",pr:"$60/bowl",e:"🍜",bg:"#F2EEE3",u:"一碗",ing:["pork balls","flat rice noodles"]},
    {en:"Dry Yellow Noodles",zh:"乾油麵",py:"gān yóumiàn",pr:"$40 S / $60 L",e:"🍝",bg:"#F6E7BF",u:"一碗",ing:["wheat noodles","minced pork sauce","bean sprouts"]}, // ⚠️ 有沒有肉燥
    {en:"Dry Flat Rice Noodles",zh:"乾粄條",py:"gān bǎntiáo",pr:"$40 S / $60 L",e:"🍝",bg:"#F2EEE3",u:"一碗",ing:["flat rice noodles","minced pork sauce","bean sprouts"]},
    {en:"Dry Egg Noodles",zh:"乾意麵",py:"gān yìmiàn",pr:"$40 S / $60 L",e:"🍝",bg:"#FBEFC4",u:"一碗",ing:["egg noodles","minced pork sauce","bean sprouts"]}]},
   {c:"Sides 小菜",items:[
    {en:"Braised Pork Knuckle",zh:"魯豬腳",py:"lǔ zhūjiǎo",pr:"$75",e:"🍖",bg:"#F2D6C6",u:"一份",ing:["pork","braising sauce"]},
    {en:"Blanched Squid",zh:"燙魷魚",py:"tàng yóuyú",pr:"$70",e:"🦑",bg:"#F6E3D6",u:"一份",ing:["squid","ginger","scallion"]},
    {en:"Pork Diaphragm",zh:"肝連",py:"gānlián",pr:"$60",e:"🥩",bg:"#F2D6C6",u:"一份",ing:["pork","ginger","scallion"]},
    {en:"Pork Cheek",zh:"嘴邊肉",py:"zuǐbiānròu",pr:"$60",e:"🥩",bg:"#F2D6C6",u:"一份",ing:["pork","ginger","scallion"]},
    {en:"Pork Intestine",zh:"粉腸",py:"fěncháng",pr:"$55",e:"🥩",bg:"#F2D6C6",u:"一份",ing:["pork","ginger","scallion"]},
    {en:"Century Egg Tofu",zh:"皮蛋豆腐",py:"pídàn dòufu",pr:"$35",e:"🥚",bg:"#EEF1F5",u:"一份",ing:["century egg","tofu","soy sauce","scallion"]}, // ⚠️ 有沒有柴魚片
    {en:"Blanched Greens (ask for no braising sauce = vegetarian)",zh:"燙青菜",py:"tàng qīngcài",pr:"$35",e:"🥬",bg:"#DDEBD3",u:"一份",ing:["vegetables","garlic"]}, // 預設清燙；滷汁是另外選的
    {en:"Braised Bamboo Shoots",zh:"魯筍干",py:"lǔ sǔngān",pr:"$35",e:"🎋",bg:"#EADBC1",u:"一份",ing:["bamboo shoots","braising sauce"]},
    {en:"Pork Head Skin",zh:"豬頭皮",py:"zhūtóupí",pr:"$30",e:"🥩",bg:"#F2D6C6",u:"一份",ing:["pork","ginger","scallion"]},
    {en:"Braised Tofu & Kelp Combo",zh:"豆干海帶（雙拼）",py:"dòugān hǎidài (shuāngpīn)",pr:"$25",e:"🟫",bg:"#EADBC1",u:"一份",ing:["dried tofu","kelp","braising sauce"]},
    {en:"Fried Tofu",zh:"油豆腐",py:"yóu dòufu",pr:"$20",e:"🟨",bg:"#FBEFC4",u:"一份",ing:["fried tofu","braising sauce"]},
    {en:"Steamed Rice",zh:"白飯",py:"báifàn",pr:"$15/bowl",e:"🍚",bg:"#F2EEE3",u:"一碗",ing:["rice"]},
    {en:"Braised Egg",zh:"魯蛋",py:"lǔdàn",pr:"$12",e:"🥚",bg:"#FBEEB8",u:"一個",ing:["egg","braising sauce"]},
    {en:"Braised Pork Ball (1 pc)",zh:"魯貢丸一顆",py:"lǔ gòngwán yì kē",pr:"$10",e:"🍡",bg:"#EFE3CB",u:"一個",ing:["pork balls","braising sauce"]}]}
  ]}
];
const PHR=[
 {en:"Excuse me, where are the utensils?",zh:"請問餐具在哪裡？",py:"qǐngwèn cānjù zài nǎlǐ?"},
 {en:"I'd like this one, please.",zh:"我想要這個，謝謝。",py:"wǒ xiǎngyào zhège, xièxie."},
 {en:"No chili, please.",zh:"請不要加辣椒，謝謝。",py:"qǐng búyào jiā làjiāo, xièxie."},
 {en:"To go, please.",zh:"我要外帶，謝謝。",py:"wǒ yào wàidài, xièxie."},
 {en:"For here, please.",zh:"我要內用，謝謝。",py:"wǒ yào nèiyòng, xièxie."},
 {en:"Excuse me, where's the restroom?",zh:"請問廁所在哪裡？",py:"qǐngwèn cèsuǒ zài nǎlǐ?"},
 {en:"Does this have pork or lard?",zh:"請問這個有豬肉或豬油嗎？",py:"qǐngwèn zhège yǒu zhūròu huò zhūyóu ma?"},
 {en:"I'm vegetarian.",zh:"我吃素。",py:"wǒ chī sù."},
 {en:"I'm allergic to shellfish.",zh:"我對蝦蟹類過敏。",py:"wǒ duì xiā xiè lèi guòmǐn."},
 {en:"I'm allergic to nuts.",zh:"我對堅果過敏。",py:"wǒ duì jiānguǒ guòmǐn."},
 {en:"How much is it?",zh:"請問多少錢？",py:"qǐngwèn duōshǎo qián?"},
 {en:"Can I pay by card?",zh:"可以刷卡嗎？",py:"kěyǐ shuākǎ ma?"},
 {en:"Can I have a student discount?",zh:"請問有學生優惠嗎？",py:"qǐngwèn yǒu xuéshēng yōuhuì ma?"}
];


/* Ingredient words understood in Notes → Chinese, and → tags */
const ZH={cilantro:"香菜",coriander:"香菜",scallion:"蔥","green onion":"蔥",garlic:"蒜",onion:"洋蔥",ginger:"薑",egg:"蛋",eggs:"蛋",pork:"豬肉",beef:"牛肉",chicken:"雞肉",shrimp:"蝦",shellfish:"蝦蟹貝類",seafood:"海鮮",fish:"魚",peanut:"花生",peanuts:"花生",nuts:"堅果",milk:"牛奶",dairy:"奶製品",cheese:"起司",chili:"辣椒",spicy:"辣",mushroom:"香菇",mushrooms:"香菇",msg:"味精",sesame:"芝麻",tofu:"豆腐",sugar:"糖",ice:"冰塊",alcohol:"酒",wine:"酒",corn:"玉米",cabbage:"高麗菜",carrot:"紅蘿蔔",meat:"肉",mayonnaise:"美乃滋",mayo:"美乃滋",seaweed:"海苔",butter:"奶油",curry:"咖哩",tomato:"番茄",lard:"豬油"};
const KTAG={pork:["pork"],lard:["pork"],beef:["beef"],chicken:["chicken"],shrimp:["shellfish"],shellfish:["shellfish"],crab:["shellfish"],seafood:["sea","shellfish"],fish:["sea"],egg:["egg"],eggs:["egg"],mayo:["egg"],milk:["milk"],dairy:["milk"],cheese:["milk"],butter:["milk"],nuts:["nuts"],peanut:["nuts"],peanuts:["nuts"],alcohol:["alcohol"],wine:["alcohol"],meat:["pork","beef","chicken","lamb"]};
