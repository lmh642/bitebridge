/* BiteBridge menu data
- Edit this file to add restaurants, dishes, phrases or ingredient tags.
- Prices and most ingredients are demo values — replace with surveyed data.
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

/* ingredient → tags (used by app.js for diet & allergen filtering) */
const ING={
 // Pork & pork-derived
 pork:["pork"],"pork belly":["pork"],"pork broth":["pork","broth"],"pork bone":["pork","broth"],lard:["pork"],
 "pork blood":["pork","blood"],gelatin:["pork","gelatin"],"pork floss":["pork"],
 "pork balls":["pork"],"minced pork sauce":["pork"],ham:["pork"],bacon:["pork"],
 "pork chop":["pork"],"pork sausage":["pork"],"minced pork":["pork"],
 "shredded pork":["pork"],"may include ham":["pork"],
 // Other land meats
 beef:["beef"],"beef broth":["beef","broth"],chicken:["chicken"],
 "chicken broth":["chicken","broth"],lamb:["lamb"],
 // Seafood & shellfish
 shrimp:["shellfish"],clams:["shellfish"],crab:["shellfish"],shellfish:["shellfish"],
 "shrimp paste":["shellfish"],"dried shrimp":["shellfish"],
 squid:["sea"],fish:["sea"],salmon:["sea"],tuna:["sea"],
 "bonito":["sea","broth"],"dried bonito":["sea","broth"],
 "bonito broth":["sea","broth"],"fish balls":["sea"],"fish paste":["sea"],
 cuttlefish:["sea"],"fish sauce":["sea"],
 // "May contain" items: treated as present, to be safe
 "bread (may contain dairy)":["milk"],
 "dressing (may contain anchovy)":["sea"],
 "note: may be cooked in lard":["pork"],
 // Egg & dairy
 egg:["egg"],"egg noodles":["egg"],"century egg":["egg"],mayonnaise:["egg"],
 milk:["milk"],cheese:["milk"],butter:["milk"],cream:["milk"],
 "non-dairy creamer (奶精)":["milk"],
 dairy:["milk"],"condensed milk":["milk"],
 // Nuts, honey & alcohol
 peanuts:["nuts"],"peanut sauce":["nuts"],"sesame & peanut sauce":["nuts"],
 "peanut butter":["nuts"],cashews:["nuts"],"tree nuts":["nuts"],
 "may contain cashews":["nuts"],honey:["honey"],
 "rice wine":["alcohol"],mirin:["alcohol"],"cooking wine":["alcohol"],alcohol:["alcohol"],
 // Other soup & ingredient tags
 "angelica root powder (當歸粉)":["herbal"],gluten:["wheat"],wheat:["wheat"],
 soy:["soy"],sesame:["sesame"],"vegan broth":[]
};

/* ===== Restaurants (prices & some ingredients are demo values) ===== */
const R=[
 {id:"bafang",en:"Bafang Dumpling",zh:"八方雲集",sub:"BAFANG DUMPLING · 政大指南店",photo:"images/restaurant/Bafang.webp",desc:"Online or over-the-counter, bus your tray",cuisine:"Taiwanese",walk:4,tags:"Dumplings · Potstickers · Noodles · Beef · Pork",
  sign:{bg:"#C8221B",fg:"#FFE27A"},x:232,y:62,q:"八方雲集 政大",
  cats:[
   {c:"Potstickers 鍋貼",items:[
    {en:"Original Potsticker",zh:"招牌鍋貼",must:1,py:"zhāopái guōtiē",pr:"$7/pc",e:"🥟",bg:"#F5E1B5",u:"一顆",ing:["pork","cabbage","scallion","wheat wrapper"]},
    {en:"Chive Potsticker",zh:"韭菜鍋貼",py:"jiǔcài guōtiē",pr:"$7/pc",e:"🥟",bg:"#E5EEDA",u:"一顆",ing:["pork","chives","wheat wrapper"]},
    {en:"Spicy Korean Potsticker",zh:"韓式辣味鍋貼",must:1,py:"hánshì làwèi guōtiē",pr:"$7/pc",e:"🌶️",bg:"#F4CFC2",u:"一顆",ing:["pork","kimchi","chili","wheat wrapper"]},
    {en:"Curry Potsticker",zh:"咖哩鍋貼",must:1,py:"gālí guōtiē",pr:"$7/pc",e:"🥟",bg:"#F3D9A8",u:"一顆",ing:["pork","curry","onion","wheat wrapper"]},
    {en:"Corn Potsticker",zh:"玉米鍋貼",py:"yùmǐ guōtiē",pr:"$7/pc",e:"🌽",bg:"#FBEFC4",u:"一顆",ing:["pork","corn","wheat wrapper"]},
    {en:"Plant-based Potsticker",zh:"新蔬食鍋貼",py:"xīn shūshí guōtiē",pr:"$7.5/pc",e:"🥬",bg:"#DCEFD4",u:"一顆",ing:["cabbage","mushrooms","tofu","wheat wrapper"]}]},
   {c:"Dumplings 水餃",items:[
    {en:"Original Dumpling",zh:"招牌水餃",must:1,py:"zhāopái shuǐjiǎo",pr:"$7/pc",e:"🥟",bg:"#F5E1B5",u:"一顆",ing:["pork","cabbage","scallion","wheat wrapper"]},
    {en:"Chive Dumpling",zh:"韭菜水餃",py:"jiǔcài shuǐjiǎo",pr:"$7/pc",e:"🥟",bg:"#E5EEDA",u:"一顆",ing:["pork","chives","wheat wrapper"]},
    {en:"Spicy Korean Dumpling",zh:"韓式辣味水餃",py:"hánshì làwèi shuǐjiǎo",pr:"$7/pc",e:"🌶️",bg:"#F4CFC2",u:"一顆",ing:["pork","kimchi","chili","wheat wrapper"]},
    {en:"Curry Dumpling",zh:"咖哩水餃",py:"gālí shuǐjiǎo",pr:"$7/pc",e:"🥟",bg:"#F3D9A8",u:"一顆",ing:["pork","curry","onion","wheat wrapper"]},
    {en:"Corn Dumpling",zh:"玉米水餃",py:"yùmǐ shuǐjiǎo",pr:"$7/pc",e:"🌽",bg:"#FBEFC4",u:"一顆",ing:["pork","corn","wheat wrapper"]},
    {en:"Plant-based Dumpling",zh:"新蔬食水餃",py:"xīn shūshí shuǐjiǎo",pr:"$7.5/pc",e:"🥬",bg:"#DCEFD4",u:"一顆",ing:["cabbage","mushrooms","tofu","wheat wrapper"]},
    {en:"Shrimp Dumpling",zh:"鮮蝦水餃",py:"xiānxiā shuǐjiǎo",pr:"$10.5/pc",e:"🍤",bg:"#F8DBCB",u:"一顆",ing:["shrimp","pork","cabbage","wheat wrapper"]}]},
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
    {en:"Dumplings in Braised Beef Soup (8 pc)",zh:"紅燒牛湯餃",py:"hóngshāo niú tāngjiǎo",pr:"$120/bowl",e:"🥟",bg:"#F0D3BE",u:"一碗",ing:["pork","cabbage","wheat wrapper","beef broth","soy sauce"]},
    {en:"Dumplings in Mala Beef Soup (8 pc)",zh:"麻辣牛湯餃",py:"málà niú tāngjiǎo",pr:"$125/bowl",e:"🌶️",bg:"#F4CFC2",u:"一碗",ing:["pork","cabbage","wheat wrapper","beef broth","chili","sichuan pepper"]},
    {en:"Mini Wontons in Braised Beef Soup",zh:"紅燒牛湯珍珠餛飩",py:"hóngshāo niú tāng zhēnzhū húntun",pr:"$125/bowl",e:"🥣",bg:"#F0D3BE",u:"一碗",ing:["pork","wheat wrapper","beef broth","soy sauce"]},
    {en:"Mini Wontons in Mala Beef Soup",zh:"麻辣牛湯珍珠餛飩",py:"málà niú tāng zhēnzhū húntun",pr:"$130/bowl",e:"🌶️",bg:"#F4CFC2",u:"一碗",ing:["pork","wheat wrapper","beef broth","chili","sichuan pepper"]},
    {en:"Pork & Veggie Wontons in Braised Beef Soup",zh:"紅燒牛湯菜肉大餛飩",py:"hóngshāo niú tāng càiròu dà húntun",pr:"$125/bowl",e:"🥣",bg:"#F0D3BE",u:"一碗",ing:["pork","vegetables","wheat wrapper","beef broth","soy sauce"]},
    {en:"Pork & Veggie Wontons in Mala Beef Soup",zh:"麻辣牛湯菜肉大餛飩",py:"málà niú tāng càiròu dà húntun",pr:"$130/bowl",e:"🌶️",bg:"#F4CFC2",u:"一碗",ing:["pork","vegetables","wheat wrapper","beef broth","chili","sichuan pepper"]}]},
   {c:"Dry Noodles 乾麵",items:[
    {en:"Classic Dry Noodles",zh:"古早味乾麵",py:"gǔzǎowèi gānmiàn",pr:"$45/bowl",e:"🍝",bg:"#F6E7BF",u:"一碗",ing:["wheat noodles","minced pork sauce","scallion"]},
    {en:"Sesame Dry Noodles",zh:"麻醬乾麵",py:"májiàng gānmiàn",pr:"$55/bowl",e:"🍝",bg:"#EADBC1",u:"一碗",ing:["wheat noodles","sesame & peanut sauce","cucumber","soy sauce"]},
    {en:"Signature Spicy Dry Noodles (mildly spicy)",zh:"招牌乾麵（微辣）",must:1,py:"zhāopái gānmiàn (wēi là)",pr:"$55/bowl",e:"🌶️",bg:"#F4CFC2",u:"一碗",ing:["wheat noodles","chili sauce","soy sauce","scallion"]}]},
   {c:"Noodle Soups 湯麵",items:[
    {en:"Classic Noodle Soup",zh:"古早味湯麵",py:"gǔzǎowèi tāngmiàn",pr:"$45/bowl",e:"🍜",bg:"#F6E7BF",u:"一碗",ing:["wheat noodles","pork broth","vegetables"]},
    {en:"Hot & Sour Noodle Soup",zh:"酸辣湯麵",py:"suānlà tāngmiàn",pr:"$55/bowl",e:"🍜",bg:"#F1D9C2",u:"一碗",ing:["wheat noodles","tofu","egg","wood ear mushrooms","bamboo shoots","pork broth"]},
    {en:"Mini Wonton Noodle Soup",zh:"珍珠餛飩湯麵",py:"zhēnzhū húntun tāngmiàn",pr:"$70/bowl",e:"🍜",bg:"#F2EEE3",u:"一碗",ing:["pork","wheat wrapper","wheat noodles","pork broth"]},
    {en:"Pork & Veggie Wonton Noodle Soup",zh:"菜肉大餛飩湯麵",py:"càiròu dà húntun tāngmiàn",pr:"$80/bowl",e:"🍜",bg:"#E5EEDA",u:"一碗",ing:["pork","vegetables","wheat wrapper","wheat noodles","pork broth"]},
    {en:"Hot & Sour Mini Wonton Noodle Soup",zh:"酸辣珍珠餛飩湯麵",py:"suānlà zhēnzhū húntun tāngmiàn",pr:"$80/bowl",e:"🍜",bg:"#F1D9C2",u:"一碗",ing:["pork","wheat wrapper","wheat noodles","tofu","egg","wood ear mushrooms","bamboo shoots","pork broth"]}]},
   {c:"Wontons 抄手",items:[
    {en:"Mini Wontons in Chili Oil (8 pc)",zh:"紅油珍珠抄手",must:1,py:"hóngyóu zhēnzhū chāoshǒu",pr:"$60/8pc",e:"🌶️",bg:"#F4CFC2",u:"一份",ing:["pork","wheat wrapper","chili sauce","sesame","peanuts"]},
    {en:"Pork & Veggie Wontons in Chili Oil (6 pc)",zh:"紅油菜肉大抄手",py:"hóngyóu càiròu dà chāoshǒu",pr:"$75/6pc",e:"🌶️",bg:"#F4CFC2",u:"一份",ing:["pork","vegetables","wheat wrapper","chili sauce","sesame","peanuts"]}]},
   {c:"Soups 湯品",items:[
    {en:"Hot & Sour Soup",zh:"酸辣湯",must:1,py:"suānlà tāng",pr:"$35/bowl",e:"🍲",bg:"#F1D9C2",u:"一碗",ing:["tofu","egg","wood ear mushrooms","bamboo shoots","pork broth"]},
    {en:"Corn Soup",zh:"玉米濃湯",must:1,py:"yùmǐ nóngtāng",pr:"$35/bowl",e:"🥣",bg:"#FBF0CF",u:"一碗",ing:["corn","egg","milk","butter"]},
    {en:"Fish & Cuttlefish Ball Soup",zh:"鱈魚花枝丸湯",py:"xuěyú huāzhī wán tāng",pr:"$35/bowl",e:"🍥",bg:"#DAE8F1",u:"一碗",ing:["fish balls","cuttlefish","celery"]},
    {en:"Mini Wonton Soup",zh:"珍珠餛飩湯",py:"zhēnzhū húntun tāng",pr:"$50/bowl",e:"🥣",bg:"#F2EEE3",u:"一碗",ing:["pork","wheat wrapper","pork broth"]},
    {en:"Pork & Veggie Wonton Soup",zh:"菜肉大餛飩湯",py:"càiròu dà húntun tāng",pr:"$60/bowl",e:"🥣",bg:"#E5EEDA",u:"一碗",ing:["pork","vegetables","wheat wrapper","pork broth"]}]},
   {c:"Drinks & Sides 飲品・小菜",items:[
    {en:"Soy Milk",zh:"豆漿",py:"dòujiāng",pr:"$20/cup",e:"🥤",bg:"#F2EEE3",u:"一杯",ing:["soybeans","sugar"]},
    {en:"Braised Egg",zh:"滷蛋",py:"lǔdàn",pr:"$15",e:"🥚",bg:"#FBEEB8",u:"一個",ing:["egg","braising sauce"]},
    {en:"Golden Kimchi (pickled cabbage)",zh:"黃金泡菜",py:"huángjīn pàocài",pr:"$30",e:"🥬",bg:"#FBEFC4",u:"一份",ing:["cabbage","carrot","chili","garlic"]},
    {en:"Blanched Greens",zh:"燙青菜",py:"tàng qīngcài",pr:"$35",e:"🥬",bg:"#DDEBD3",u:"一份",ing:["vegetables","garlic","soy sauce"]}]}
  ]},
 {id:"hotpot",en:"Fantastic Roast Pot",zh:"花漾夯夯鍋",sub:"FANTASTIC ROAST POT",photo:"images/restaurant/FantasticRoastHotPot.jpg",desc:"Friendly serving staff, cash only, NCCU discount",cuisine:"Hot pot",walk:6,tags:"Soup bases · Hot pot · Customizable",
  sign:{bg:"#F2C21B",fg:"#7B1F12"},x:120,y:52,q:"花漾夯夯鍋 政大",
  cats:[
   {c:"Soup Bases 湯底",items:[
    {en:"Spicy Milk Hot Pot 🌶️",zh:"麻辣牛奶鍋",must:1,py:"málà niúnǎi guō",pr:"$210/pot",e:"🥛",bg:"#F4CFC2",u:"一鍋",ing:["chili","soy","gluten","sesame","non-dairy creamer (奶精)","pork broth","lard","fish","shellfish"]},
    {en:"Truffle Milk Hot Pot",zh:"松露牛奶鍋",py:"sōnglù niúnǎi guō",pr:"$210/pot",e:"🍄",bg:"#F3F0EA",u:"一鍋",ing:["non-dairy creamer (奶精)","pork broth","lard","soy","fish","shellfish"]},
    {en:"Sukiyaki Hot Pot",zh:"京都壽喜鍋",must:1,py:"jīngdū shòuxǐ guō",pr:"$180/pot",e:"🍲",bg:"#EADBC1",u:"一鍋",ing:["fish","soy","wheat"]},
    {en:"Garlic Clam Hot Pot",zh:"蒜香蛤蜊鍋",py:"suànxiāng gélì guō",pr:"$195/pot",e:"🐚",bg:"#DAE8F1",u:"一鍋",ing:["clams","garlic","dried bonito"]},
    {en:"Japanese Kombu Hot Pot",zh:"和風昆布鍋",py:"héfēng kūnbù guō",pr:"$175/pot",e:"🌊",bg:"#E5EEDA",u:"一鍋",ing:["fish","lard","pork bone","soy","wheat"]},
    {en:"Herb-Flavored Hot Pot",zh:"藥膳養生鍋",py:"yàoshàn yǎngshēng guō",pr:"$185/pot",e:"🌿",bg:"#EFE3CB",u:"一鍋",ing:["pork","angelica root powder (當歸粉)","soy","wheat"]},
    {en:"Korean Kimchi Hot Pot 🌶️",zh:"韓式泡菜鍋",py:"hánshì pàocài guō",pr:"$180/pot",e:"🥬",bg:"#F4CFC2",u:"一鍋",ing:["soy","fish","kimchi"]},
    {en:"Spicy Hot Pot 🌶️",zh:"上癮麻辣鍋",must:1,py:"shàngyǐn málà guō",pr:"$180/pot",e:"🌶️",bg:"#F4CFC2",u:"一鍋",ing:["chili","soy","gluten","sesame"]},
    {en:"Sichuan Green Peppercorns Spicy Hot Pot 🌶️",zh:"青花椒麻鍋",py:"qīnghuājiāo má guō",pr:"$190/pot",e:"🌶️",bg:"#F4CFC2",u:"一鍋",ing:["chicken","soy","gluten","sesame","sichuan pepper"]},
    {en:"Dried Bonito Hot Pot",zh:"花漾涮涮鍋",py:"huāyàng shuànshuànguō",pr:"$170/pot",e:"🍲",bg:"#F2EEE3",u:"一鍋",ing:["dried bonito"]},
    {en:"Vegan Vegetable Hot Pot",zh:"素食蔬菜鍋",must:1,py:"sùshí shūcài guō",pr:"$170/pot",e:"🌱",bg:"#DCEFD4",u:"一鍋",ing:["vegan broth"]}]}
  ]},
 {id:"woodink",en:"Wood Ink",zh:"木硯",sub:"WOOD INK · 政大早午餐",photo:"images/restaurant/Woodink.webp",desc:"Popular NCCU brunch spot, egg pancakes, toast & fried rice",cuisine:"Taiwanese",walk:3,tags:"Egg Pancakes · Toast · Burgers · Fried Rice · Vegetarian-friendly",
  sign:{bg:"#3B2A20",fg:"#F5E6D3"},x:165,y:58,q:"Wood Ink 木硯 政大",
  cats:[
   {c:"Egg Pancakes 蛋餅",items:[
    {en:"Original Egg Pancake",zh:"原味蛋餅",py:"yuánwèi dànbǐng",pr:"$35 Soft / $45 Crispy",e:"🌯",bg:"#FBEFC4",u:"一份",ing:["egg","wheat crepe","scallion"]},
    {en:"Cheese Egg Pancake",zh:"起司蛋餅",py:"qǐsī dànbǐng",pr:"$40 Soft / $50 Crispy",e:"🧀",bg:"#FBF0CF",u:"一份",ing:["egg","cheese","wheat crepe"]},
    {en:"Vegetable Egg Pancake",zh:"蔬菜蛋餅",py:"shūcài dànbǐng",pr:"$40 Soft / $50 Crispy",e:"🥬",bg:"#DDEBD3",u:"一份",ing:["egg","cabbage","corn","wheat crepe"]},
    {en:"Pork Floss Egg Pancake",zh:"肉鬆蛋餅",py:"ròusōng dànbǐng",pr:"$40 Soft / $50 Crispy",e:"🌯",bg:"#F5E6C3",u:"一份",ing:["egg","pork floss","wheat crepe"]},
    {en:"Ham Egg Pancake",zh:"火腿蛋餅",py:"huǒtuǐ dànbǐng",pr:"$40 Soft / $50 Crispy",e:"🌯",bg:"#F2D6C6",u:"一份",ing:["egg","ham","wheat crepe"]},
    {en:"Hash Brown & Cheese Egg Pancake",zh:"薯餅起司蛋餅",py:"shǔbǐng qǐsī dànbǐng",pr:"$55 Soft / $65 Crispy",e:"🥔",bg:"#F6E7BF",u:"一份",ing:["egg","cheese","potato","wheat crepe"]},
    {en:"Tuna & Corn Egg Pancake",zh:"鮪魚玉米蛋餅",py:"wěiyú yùmǐ dànbǐng",pr:"$60 Soft / $70 Crispy",e:"🐟",bg:"#DAE8F1",u:"一份",ing:["egg","tuna","corn","wheat crepe"]},
    {en:"Shrimp Patty Egg Pancake",zh:"蝦排蛋餅",py:"xiāpái dànbǐng",pr:"$65 Soft / $75 Crispy",e:"🍤",bg:"#F8DBCB",u:"一份",ing:["egg","shrimp","fish","wheat crepe"]}]},
   {c:"Toast Sandwiches 吐司",items:[
    {en:"Fried Egg Toast",zh:"煎蛋吐司",py:"jiāndàn tǔsī",pr:"$30 / $35 (w/ veggies)",e:"🥪",bg:"#FBEFC4",u:"一份",ing:["egg","bread"]},
    {en:"Ham & Egg Toast",zh:"火腿蛋吐司",py:"huǒtuǐ dàn tǔsī",pr:"$40 / $45 (w/ veggies)",e:"🥪",bg:"#F2D6C6",u:"一份",ing:["egg","ham","bread"]},
    {en:"Bacon & Egg Toast",zh:"培根蛋吐司",py:"péigēn dàn tǔsī",pr:"$45 / $50 (w/ veggies)",e:"🥓",bg:"#F2D6C6",u:"一份",ing:["egg","bacon","bread"]},
    {en:"Pork Floss & Egg Toast",zh:"肉鬆蛋吐司",py:"ròusōng dàn tǔsī",pr:"$45 / $50 (w/ veggies)",e:"🥪",bg:"#F5E6C3",u:"一份",ing:["egg","pork floss","bread"]},
    {en:"Peanut Butter, Ham & Egg Toast",zh:"花生火腿蛋",must:1,py:"huāshēng huǒtuǐ dàn",pr:"$45 / $50 (w/ veggies)",e:"🥜",bg:"#F6E6C9",u:"一份",ing:["peanut butter","egg","ham","bread"]},
    {en:"Hash Brown & Omelet Toast",zh:"薯餅歐姆蛋",py:"shǔbǐng ōumǔdàn",pr:"$70 / $75 (w/ veggies)",e:"🥪",bg:"#F6E7BF",u:"一份",ing:["egg","potato","bread"]},
    {en:"Tuna, Corn & Egg Toast",zh:"鮪魚玉米蛋吐司",py:"wěiyú yùmǐ dàn tǔsī",pr:"$60 / $65 (w/ veggies)",e:"🐟",bg:"#DAE8F1",u:"一份",ing:["egg","tuna","corn","bread"]},
    {en:"Shrimp Patty & Egg Toast",zh:"蝦排蛋吐司",py:"xiāpái dàn tǔsī",pr:"$70 / $75 (w/ veggies)",e:"🍤",bg:"#F8DBCB",u:"一份",ing:["egg","shrimp","bread"]}]},
   {c:"Burgers 漢堡",items:[
    {en:"Deluxe Pork Burger",zh:"總匯豬肉堡",py:"zǒnghuì zhūròu bǎo",pr:"$75",e:"🍔",bg:"#F2D6C6",u:"一份",ing:["pork","egg","cheese","lettuce","bun"]},
    {en:"Crispy Chicken Burger",zh:"卡啦雞肉堡",py:"kǎlā jīròu bǎo",pr:"$80",e:"🍔",bg:"#EFDDC6",u:"一份",ing:["chicken","egg","lettuce","bun"]},
    {en:"Deluxe Chicken Burger ⓘ",zh:"總匯香雞堡",py:"zǒnghuì xiāngjī bǎo",pr:"$80",e:"🍔",bg:"#EFDDC6",u:"一份",ing:["chicken","egg","cheese","may include ham","bun"]},
    {en:"Thai-Style Chicken Burger 🌶️",zh:"泰式香煎雞胸堡",py:"tàishì xiāngjiān jīxiōng bǎo",pr:"$95",e:"🌶️",bg:"#F4CFC2",u:"一份",ing:["chicken","egg","fish sauce","chili","bun"]}]},
   {c:"Sweet & Savory Toast 烤吐司",items:[
    {en:"Peanut Butter Toast ⓘ",zh:"花生厚片",py:"huāshēng hòupiàn",pr:"$25 Thin / $35 Thick",e:"🥜",bg:"#F6E6C9",u:"一份",ing:["peanut butter","bread (may contain dairy)"]},
    {en:"Chocolate Toast",zh:"巧克力厚片",py:"qiǎokèlì hòupiàn",pr:"$25 Thin / $35 Thick",e:"🍫",bg:"#EADBC1",u:"一份",ing:["chocolate","dairy","soy","bread"]},
    {en:"Garlic Butter Toast",zh:"香蒜厚片",py:"xiāngsuàn hòupiàn",pr:"$25 Thin / $35 Thick",e:"🧄",bg:"#F5E6C3",u:"一份",ing:["garlic","butter","bread"]},
    {en:"Milk Butter Spread Toast",zh:"奶酥厚片",py:"nǎisū hòupiàn",pr:"$25 Thin / $35 Thick",e:"🍞",bg:"#FBF0CF",u:"一份",ing:["butter","milk","sugar","bread"]},
    {en:"Strawberry Jam Toast ⓘ",zh:"草莓厚片",py:"cǎoméi hòupiàn",pr:"$25 Thin / $35 Thick",e:"🍓",bg:"#F8E1DB",u:"一份",ing:["strawberry jam","bread (may contain dairy)"]},
    {en:"Kaya Toast",zh:"Kaya 厚片",py:"kaya hòupiàn",pr:"$40 (+$15 butter)",e:"🍞",bg:"#E5EEDA",u:"一份",ing:["kaya jam","egg","bread"]}]},
   {c:"Light Salads 輕食主義",items:[
    {en:"Apple & Garden Salad ⓘ",zh:"香蘋鮮蔬沙拉",py:"xiāngpíng xiānshū shālā",pr:"$70",e:"🥗",bg:"#DCEFD4",u:"一份",ing:["apple","lettuce","egg","dressing (may contain anchovy)"]},
    {en:"Pan-Seared Chicken Salad",zh:"香煎嫩雞沙拉",py:"xiāngjiān nènjī shālā",pr:"$100",e:"🥗",bg:"#E5EEDA",u:"一份",ing:["chicken","lettuce","egg"]}]},
   {c:"Teppanyaki Noodles 鐵板麵",items:[
    {en:"Mushroom Sauce Noodles",zh:"蘑菇鐵板麵",py:"mógū tiěbǎnmiàn",pr:"$60",e:"🍝",bg:"#EADBC1",u:"一份",ing:["wheat noodles","mushrooms","dairy","pork","cooking wine"]},
    {en:"Black Pepper Sauce Noodles 🌶️",zh:"黑胡椒鐵板麵",py:"hēihújiāo tiěbǎnmiàn",pr:"$60",e:"🌶️",bg:"#F4CFC2",u:"一份",ing:["wheat noodles","black pepper","pork","cooking wine"]},
    {en:"Thai Basil Minced Pork Noodles 🌶️🌶️",zh:"泰式打拋豬肉鐵板麵",py:"tàishì dǎpāo zhūròu tiěbǎnmiàn",pr:"$75",e:"🌶️",bg:"#F4CFC2",u:"一份",ing:["wheat noodles","minced pork","basil","chili","fish sauce"]},
    {en:"Three-Cup Chicken Noodles",zh:"三杯雞鐵板麵",must:1,py:"sānbēijī tiěbǎnmiàn",pr:"$75",e:"🍝",bg:"#EFDDC6",u:"一份",ing:["wheat noodles","chicken","cooking wine","sesame","soy sauce"]},
    {en:"Bacon Cream Sauce Noodles",zh:"培根奶油白醬鐵板麵",py:"péigēn nǎiyóu báijiàng tiěbǎnmiàn",pr:"$75",e:"🍝",bg:"#F3F0EA",u:"一份",ing:["wheat noodles","bacon","cream","milk"]},
    {en:"Pesto Noodles ⓘ",zh:"羅勒青醬鐵板麵",py:"luólè qīngjiàng tiěbǎnmiàn",pr:"$75",e:"🌿",bg:"#DCEFD4",u:"一份",ing:["wheat noodles","basil pesto","tree nuts","dairy"]}]},
   {c:"Rice & Noodles 中式炒飯",items:[
    {en:"Egg Fried Rice ⓘ",zh:"蛋炒飯",py:"dàn chǎofàn",pr:"$80",e:"🍳",bg:"#FBEFC4",u:"一份",ing:["rice","egg","scallion","note: may be cooked in lard"]},
    {en:"Ham & Egg Fried Rice",zh:"火腿蛋炒飯",py:"huǒtuǐ dàn chǎofàn",pr:"$90",e:"🍛",bg:"#F2D6C6",u:"一份",ing:["rice","egg","ham","scallion"]},
    {en:"Shredded Pork & Egg Fried Rice",zh:"肉絲蛋炒飯",py:"ròusī dàn chǎofàn",pr:"$100",e:"🍛",bg:"#F2D6C6",u:"一份",ing:["rice","egg","shredded pork","scallion"]},
    {en:"Shrimp & Egg Fried Rice",zh:"蝦仁蛋炒飯",py:"xiārén dàn chǎofàn",pr:"$100",e:"🍤",bg:"#F8DBCB",u:"一份",ing:["rice","egg","shrimp","scallion"]},
    {en:"Thai Basil Pork & Egg Fried Rice 🌶️🌶️",zh:"打拋肉絲蛋炒飯",py:"dǎpāo ròusī dàn chǎofàn",pr:"$100",e:"🌶️",bg:"#F4CFC2",u:"一份",ing:["rice","egg","pork","basil","chili","fish sauce"]},
    {en:"Turmeric Pineapple Shrimp Fried Rice ⓘ",zh:"薑黃鳳梨蝦仁炒飯",py:"jiānghuáng fènglí xiārén chǎofàn",pr:"$100",e:"🍍",bg:"#FBF0CF",u:"一份",ing:["rice","egg","shrimp","pineapple","turmeric","may contain cashews"]}]},
   {c:"Sides 單點",items:[
    {en:"Fried Egg",zh:"荷包蛋",py:"hébāodàn",pr:"$20",e:"🍳",bg:"#FBEEB8",u:"一個",ing:["egg"]},
    {en:"Hash Brown ⓘ",zh:"薯餅",py:"shǔbǐng",pr:"$25",e:"🥔",bg:"#F6E7BF",u:"一片",ing:["potato","note: shared fryer with meat"]},
    {en:"Mini Sausage Bites",zh:"小肉豆",py:"xiǎoròudòu",pr:"$35",e:"🌭",bg:"#F2D6C6",u:"一份",ing:["pork sausage"]},
    {en:"Pan-Fried Radish Cake ⓘ",zh:"煎蘿蔔糕",py:"jiān luóbogāo",pr:"$35",e:"🥟",bg:"#F2EEE3",u:"一份",ing:["radish","rice flour","may contain dried shrimp or pork"]},
    {en:"French Fries ⓘ",zh:"薯條",py:"shǔtiáo",pr:"$40",e:"🍟",bg:"#FBEFC4",u:"一份",ing:["potato","salt","note: shared fryer with meat"]},
    {en:"Onion Rings",zh:"洋蔥圈",py:"yángcōngquān",pr:"$40",e:"🧅",bg:"#F5E6C3",u:"一份",ing:["onion","egg","milk","wheat flour"]},
    {en:"Corn Custard Pastry",zh:"玉米布丁酥",py:"yùmǐ bùdīngsū",pr:"$45",e:"🌽",bg:"#FBF0CF",u:"一份",ing:["corn","egg","milk","wheat flour"]},
    {en:"Cheese Omelet",zh:"起司歐姆蛋",py:"qǐsī ōumǔdàn",pr:"$50",e:"🧀",bg:"#FBEEB8",u:"一份",ing:["egg","cheese","milk"]},
    {en:"Hash Brown Cheese Stack",zh:"薯餅起司塔",py:"shǔbǐng qǐsī tǎ",pr:"$75",e:"🧀",bg:"#F6E7BF",u:"一份",ing:["potato","cheese"]}]},
   {c:"Specials 木硯獨家",items:[
    {en:"Pork Chop Egg Pancake",zh:"豬排蛋餅",must:1,py:"zhūpái dànbǐng",pr:"$75",e:"🌯",bg:"#F2D6C6",u:"一份",ing:["pork chop","egg","wheat crepe"]},
    {en:"Pork Chop & Egg Toast",zh:"豬排蛋吐司",py:"zhūpái dàn tǔsī",pr:"$70",e:"🥪",bg:"#F2D6C6",u:"一份",ing:["pork chop","egg","bread"]},
    {en:"Spicy Chicken Wrap 🌶️🌶️",zh:"辣雞捲餅",py:"làjī juǎnbǐng",pr:"$80",e:"🌶️",bg:"#F4CFC2",u:"一份",ing:["chicken","egg","chili","wheat wrap"]},
    {en:"Spicy Chicken Breast Egg Pancake 🌶️🌶️",zh:"辣煎雞胸蛋餅",py:"làjiān jīxiōng dànbǐng",pr:"$85",e:"🌶️",bg:"#F4CFC2",u:"一份",ing:["chicken","egg","chili","wheat crepe"]},
    {en:"Nyonya Fried Rice 🌶️🌶️",zh:"娘惹炒飯",must:1,py:"niángrě chǎofàn",pr:"$110",e:"🍛",bg:"#F8DBCB",u:"一份",ing:["rice","shrimp paste","chili","spices"]}]},
   {c:"Drinks 飲料",items:[
    {en:"Unsweetened Black Tea",zh:"無糖紅茶",py:"wútáng hóngchá",pr:"$25/cup",e:"🧋",bg:"#EADBC1",u:"一杯",ing:["black tea"]},
    {en:"Black Tea",zh:"紅茶",py:"hóngchá",pr:"$25/cup",e:"🧋",bg:"#EADBC1",u:"一杯",ing:["black tea","sugar"]},
    {en:"Milk Tea",zh:"奶茶",must:1,py:"nǎichá",pr:"$30/cup",e:"🧋",bg:"#F5E6C3",u:"一杯",ing:["black tea","milk","sugar"]},
    {en:"Unsweetened Soy Milk",zh:"無糖豆漿",py:"wútáng dòujiāng",pr:"$30/cup",e:"🥤",bg:"#F2EEE3",u:"一杯",ing:["soybeans"]},
    {en:"Soy Milk",zh:"豆漿",py:"dòujiāng",pr:"$30/cup",e:"🥤",bg:"#F2EEE3",u:"一杯",ing:["soybeans","sugar"]},
    {en:"White Coffee",zh:"白咖啡",py:"bái kāfēi",pr:"$40/cup",e:"☕",bg:"#EFE3D6",u:"一杯",ing:["coffee","milk","sugar"]},
    {en:"Fresh Milk Tea",zh:"鮮奶茶",py:"xiān nǎichá",pr:"$50/cup",e:"🧋",bg:"#F5E6C3",u:"一杯",ing:["black tea","milk"]},
    {en:"Chocolate (drink)",zh:"巧克力",py:"qiǎokèlì",pr:"$50/cup",e:"🍫",bg:"#EADBC1",u:"一杯",ing:["cocoa","milk","sugar"]},
    {en:"Matcha Latte",zh:"抹茶歐蕾",py:"mǒchá ōulěi",pr:"$50/cup",e:"🍵",bg:"#DCEFD4",u:"一杯",ing:["matcha","milk"]},
    {en:"Thai Milk Tea",zh:"泰式奶茶",py:"tàishì nǎichá",pr:"$50/cup",e:"🧋",bg:"#F6D9BE",u:"一杯",ing:["thai tea","condensed milk","milk"]},
    {en:"Latte",zh:"原味拿鐵",py:"yuánwèi nátiě",pr:"$80/cup",e:"☕",bg:"#EFE3D6",u:"一杯",ing:["espresso","milk"]},
    {en:"Buckwheat Tea",zh:"蕎麥茶",py:"qiáomàichá",pr:"$35/cup",e:"🍵",bg:"#F5E6C3",u:"一杯",ing:["buckwheat"]},
    {en:"Winter Melon Lemon (L, iced)",zh:"冬瓜檸檬（大）",py:"dōngguā níngméng",pr:"$35/cup",e:"🍋",bg:"#FBF0CF",u:"一杯",ing:["winter melon","lemon","sugar"]},
    {en:"Americano",zh:"美式咖啡",py:"měishì kāfēi",pr:"$65/cup",e:"☕",bg:"#EADBC1",u:"一杯",ing:["espresso","water"]},
    {en:"Muzha Tieguanyin Black Tea (hot)",zh:"熱木柵鐵觀音紅茶",py:"rè mùzhà tiěguānyīn hóngchá",pr:"$50/cup",e:"🍵",bg:"#EADBC1",u:"一杯",ing:["tieguanyin black tea"]},
    {en:"Muzha Baozhong Tea (hot)",zh:"熱木柵包種茶",py:"rè mùzhà bāozhǒngchá",pr:"$50/cup",e:"🍵",bg:"#DCEFD4",u:"一杯",ing:["baozhong tea"]},
    {en:"Muzha Tieguanyin Oolong (hot)",zh:"熱木柵鐵觀音茶",py:"rè mùzhà tiěguānyīnchá",pr:"$50/cup",e:"🍵",bg:"#E5EEDA",u:"一杯",ing:["tieguanyin oolong tea"]}]}
  ]},
 {id:"gengdawang",en:"Geng Da Wang",zh:"焿大王",sub:"Geng Da Wang · 政大店",photo:"images/restaurant/GengDaWang.jpg",desc:"Foreigner tip: try the chicken rice!",cuisine:"Taiwanese",walk:2,tags:"Rice · Noodles · Thick soup · Pork",
  sign:{bg:"#23234D",fg:"#e12f1bd4"},x:232,y:62,q:"焿大王 政大",
  cats:[
   {c:"Thick Soup 焿（湯）",items:[
    {en:"Mixed Thick Soup",zh:"綜合焿",py:"zònghé gēng",pr:"$60/bowl",e:"🥣",bg:"#F1D9C2",u:"一碗",ing:["pork","squid","cuttlefish","fish paste","egg","bamboo shoots","cornstarch"]},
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
    {en:"Braised Chicken Bento",zh:"雞魯便當",py:"jī lǔ biàndāng",pr:"$90/box",e:"🍱",bg:"#F5E6C3",u:"一個",ing:["chicken","rice","braising sauce","vegetables"]},
    {en:"Braised Pork Bento",zh:"魯肉便當",py:"lǔròu biàndāng",pr:"$75/box",e:"🍱",bg:"#F2D6C6",u:"一個",ing:["pork","rice","braising sauce","vegetables"]},
    {en:"Braised Shredded Chicken Rice",zh:"雞魯飯",must:1,py:"jī lǔ fàn",pr:"$40 S / $55 L",e:"🍚",bg:"#F5E6C3",u:"一碗",ing:["chicken","rice","braising sauce"]},
    {en:"Chicken Rice",zh:"雞肉飯",must:1,py:"jīròu fàn",pr:"$35 S / $50 L",e:"🍚",bg:"#F5E6C3",u:"一碗",ing:["chicken","rice","braising sauce"]},
    {en:"Braised Pork Rice",zh:"魯肉飯",py:"lǔròu fàn",pr:"$30 S / $45 L",e:"🍚",bg:"#F2D6C6",u:"一碗",ing:["pork","rice","braising sauce"]}]},
   {c:"Soups 湯類",items:[
    {en:"Pork Diaphragm Soup",zh:"肝連湯",py:"gānlián tāng",pr:"$50/bowl",e:"🍲",bg:"#F1D9C2",u:"一碗",ing:["pork","ginger","scallion"]},
    {en:"Pork Cheek Soup",zh:"嘴邊肉湯",py:"zuǐbiānròu tāng",pr:"$50/bowl",e:"🍲",bg:"#F1D9C2",u:"一碗",ing:["pork","ginger","scallion"]},
    {en:"Pork Intestine Soup",zh:"粉腸湯",py:"fěncháng tāng",pr:"$50/bowl",e:"🍲",bg:"#F1D9C2",u:"一碗",ing:["pork","ginger","scallion"]},
    {en:"Daylily Soup",zh:"金針湯",py:"jīnzhēn tāng",pr:"$40/bowl",e:"🌼",bg:"#FBEFCB",u:"一碗",ing:["daylily","pork"]},
    {en:"Pork Ball Soup",zh:"貢丸湯",must:1,py:"gòngwán tāng",pr:"$35/bowl",e:"🍡",bg:"#EFE3CB",u:"一碗",ing:["pork balls","celery"]}]},
   {c:"Noodle Soups & Dry Noodles 湯麵・乾麵",items:[
    {en:"Pork Ball Soup with Yellow Noodles",zh:"貢丸湯油麵",py:"gòngwán tāng yóumiàn",pr:"$60/bowl",e:"🍜",bg:"#F6E7BF",u:"一碗",ing:["pork balls","wheat noodles"]},
    {en:"Pork Ball Soup with Rice Vermicelli",zh:"貢丸湯米粉",py:"gòngwán tāng mǐfěn",pr:"$60/bowl",e:"🍜",bg:"#F2EEE3",u:"一碗",ing:["pork balls","rice noodles"]},
    {en:"Pork Ball Soup with Egg Noodles",zh:"貢丸湯意麵",py:"gòngwán tāng yìmiàn",pr:"$60/bowl",e:"🍜",bg:"#FBEFC4",u:"一碗",ing:["pork balls","egg noodles"]},
    {en:"Pork Ball Soup with Flat Rice Noodles",zh:"貢丸湯粄條",py:"gòngwán tāng bǎntiáo",pr:"$60/bowl",e:"🍜",bg:"#F2EEE3",u:"一碗",ing:["pork balls","flat rice noodles"]},
    {en:"Dry Yellow Noodles",zh:"乾油麵",py:"gān yóumiàn",pr:"$40 S / $60 L",e:"🍝",bg:"#F6E7BF",u:"一碗",ing:["wheat noodles","minced pork sauce","bean sprouts"]},
    {en:"Dry Flat Rice Noodles",zh:"乾粄條",py:"gān bǎntiáo",pr:"$40 S / $60 L",e:"🍝",bg:"#F2EEE3",u:"一碗",ing:["flat rice noodles","minced pork sauce","bean sprouts"]},
    {en:"Dry Egg Noodles",zh:"乾意麵",py:"gān yìmiàn",pr:"$40 S / $60 L",e:"🍝",bg:"#FBEFC4",u:"一碗",ing:["egg noodles","minced pork sauce","bean sprouts"]}]},
   {c:"Sides 小菜",items:[
    {en:"Braised Pork Knuckle",zh:"魯豬腳",py:"lǔ zhūjiǎo",pr:"$75",e:"🍖",bg:"#F2D6C6",u:"一份",ing:["pork","braising sauce"]},
    {en:"Blanched Squid",zh:"燙魷魚",py:"tàng yóuyú",pr:"$70",e:"🦑",bg:"#F6E3D6",u:"一份",ing:["squid","ginger","scallion"]},
    {en:"Pork Diaphragm",zh:"肝連",py:"gānlián",pr:"$60",e:"🥩",bg:"#F2D6C6",u:"一份",ing:["pork","ginger","scallion"]},
    {en:"Pork Cheek",zh:"嘴邊肉",py:"zuǐbiānròu",pr:"$60",e:"🥩",bg:"#F2D6C6",u:"一份",ing:["pork","ginger","scallion"]},
    {en:"Pork Intestine",zh:"粉腸",py:"fěncháng",pr:"$55",e:"🥩",bg:"#F2D6C6",u:"一份",ing:["pork","ginger","scallion"]},
    {en:"Century Egg Tofu",zh:"皮蛋豆腐",py:"pídàn dòufu",pr:"$35",e:"🥚",bg:"#EEF1F5",u:"一份",ing:["century egg","tofu","soy sauce","scallion"]},
    {en:"Blanched Greens (ask for no braising sauce = vegetarian)",zh:"燙青菜",py:"tàng qīngcài",pr:"$35",e:"🥬",bg:"#DDEBD3",u:"一份",ing:["vegetables","garlic"]},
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
