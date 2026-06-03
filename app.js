const PRODUCTS = [{"id":"95f7d853","brand":"Bombshell","type":"Hybrid Weft","method":"weft","length":"16 inch half pack","sbg_price":247.5},{"id":"a89e2a79","brand":"Bombshell","type":"Hybrid Weft","method":"weft","length":"18 inch half pack","sbg_price":302.5},{"id":"b8e8375c","brand":"Bombshell","type":"Hybrid Weft","method":"weft","length":"20 inch half pack","sbg_price":330},{"id":"fd184af4","brand":"Bombshell","type":"Hybrid Weft","method":"weft","length":"22 inch half pack","sbg_price":357.5},{"id":"5527879d","brand":"Bombshell","type":"Hybrid Weft","method":"weft","length":"24 inch half pack","sbg_price":398.75},{"id":"bc11bc34","brand":"Bombshell","type":"Hybrid Weft","method":"weft","length":"16 inch full pack","sbg_price":450},{"id":"8a996e46","brand":"Bombshell","type":"Hybrid Weft","method":"weft","length":"18 inch full pack","sbg_price":550},{"id":"f1139dc0","brand":"Bombshell","type":"Hybrid Weft","method":"weft","length":"20 inch full pack","sbg_price":625},{"id":"c4f953ea","brand":"Bombshell","type":"Hybrid Weft","method":"weft","length":"22 inch full pack","sbg_price":650},{"id":"600a6715","brand":"Bombshell","type":"Hybrid Weft","method":"weft","length":"24 inch full pack","sbg_price":725},{"id":"96fb3eb9","brand":"Donna Bella","type":"Hybrid","method":"weft","length":"14 inch half pack","sbg_price":160},{"id":"c8d210f9","brand":"Donna Bella","type":"Hybrid","method":"weft","length":"18 inch full pack","sbg_price":490},{"id":"8f09b866","brand":"Donna Bella","type":"Hybrid","method":"weft","length":"18 inch half pack","sbg_price":275},{"id":"44f8b310","brand":"Donna Bella","type":"Hybrid","method":"weft","length":"22 inch full pack","sbg_price":615},{"id":"02db2713","brand":"Donna Bella","type":"Hybrid","method":"weft","length":"22 inch half pack","sbg_price":425},{"id":"813ff5a1","brand":"Donna Bella","type":"Hybrid","method":"weft","length":"24 inch half pack","sbg_price":635},{"id":"3573ae1f","brand":"Bellami","type":"Volume Weft","method":"weft","length":"16 inch","sbg_price":550},{"id":"91d5de1d","brand":"Donna Bella","type":"Tape In","method":"tape-in","length":"22 inch curly/wavy","sbg_price":185},{"id":"575816f2","brand":"Donna Bella","type":"Tape In","method":"tape-in","length":"22 inch","sbg_price":140},{"id":"b0094b73","brand":"Donna Bella","type":"Tape In","method":"tape-in","length":"18 inch","sbg_price":115},{"id":"624365cb","brand":"Bellami","type":"Volume Weft","method":"weft","length":"26 inch","sbg_price":1331},{"id":"c3c27199","brand":"Bellami","type":"Volume Weft","method":"weft","length":"28 inch","sbg_price":1634},{"id":"7ef60f85","brand":"Bellami","type":"Volume Weft","method":"weft","length":"30 inch","sbg_price":1876},{"id":"45b7169c","brand":"Hair Compounds","type":"HTW Curly","method":"weft","length":"16 inch","sbg_price":220},{"id":"a51f5be6","brand":"Hair Compounds","type":"HTW Extra Body Wave","method":"weft","length":"16 inch","sbg_price":162},{"id":"34346a7c","brand":"Hair Compounds","type":"HTW Extra Body Wave","method":"weft","length":"22 inch","sbg_price":232},{"id":"96d4bcfa","brand":"Habit","type":"HTW or Hybrid","method":"weft","length":"26-28 inch","sbg_price":480.9},{"id":"f7d34e80","brand":"Bellami","type":"Volume Weft","method":"weft","length":"20 inch","sbg_price":800},{"id":"20f92e31","brand":"Bellami","type":"Volume Weft","method":"weft","length":"22 inch","sbg_price":1045},{"id":"f93fbc19","brand":"Bellami","type":"Volume Weft","method":"weft","length":"24 inch","sbg_price":1370},{"id":"9c1eb3d9","brand":"Bellami","type":"Flex Weft","method":"weft","length":"20 inch","sbg_price":810},{"id":"6d898de5","brand":"Bellami","type":"Flex Weft","method":"weft","length":"24 inch","sbg_price":1375},{"id":"a5b9a852","brand":"Bellami","type":"Infinity Weft","method":"weft","length":"16 inch","sbg_price":320},{"id":"03a92de3","brand":"Bellami","type":"Infinity Weft","method":"weft","length":"20 inch","sbg_price":555},{"id":"7b3b3a1c","brand":"Bellami","type":"Infinity Weft","method":"weft","length":"24 inch","sbg_price":785},{"id":"2f9f4e4e","brand":"Bellami","type":"Hand Tied Weft","method":"weft","length":"14 inch","sbg_price":250},{"id":"6463e660","brand":"Bellami","type":"Hand Tied Weft","method":"weft","length":"16 inch","sbg_price":370},{"id":"39ce9c52","brand":"Bellami","type":"Hand Tied Weft","method":"weft","length":"18 inch","sbg_price":495},{"id":"dfd40242","brand":"Bellami","type":"Hand Tied Weft","method":"weft","length":"20 inch","sbg_price":615},{"id":"c916771b","brand":"Bellami","type":"Hand Tied Weft","method":"weft","length":"22 inch","sbg_price":735},{"id":"7513b1b9","brand":"Bellami","type":"Hand Tied Weft","method":"weft","length":"24 inch","sbg_price":865},{"id":"543427b9","brand":"Aqua","type":"Hand Tied Weft","method":"weft","length":"18 inch","sbg_price":265},{"id":"64e86c31","brand":"Aqua","type":"Hand Tied Weft","method":"weft","length":"22 inch","sbg_price":315},{"id":"d51a512e","brand":"Aqua","type":"Machine Weft","method":"weft","length":"18 inch","sbg_price":395},{"id":"87e02ba2","brand":"Aqua","type":"Machine Weft","method":"weft","length":"22 inch","sbg_price":515},{"id":"3f3723eb","brand":"Aqua","type":"Machine Weft","method":"weft","length":"24 inch","sbg_price":685},{"id":"a251c9c5","brand":"Aqua","type":"Q-Weft","method":"weft","length":"18 inch","sbg_price":275},{"id":"ce3accc5","brand":"Aqua","type":"Q-Weft","method":"weft","length":"22 inch","sbg_price":325},{"id":"2bc086fe","brand":"Aqua","type":"Q-Weft","method":"weft","length":"24 inch","sbg_price":355},{"id":"94f5e6ad","brand":"Bombshell","type":"Machine Weft","method":"weft","length":"16 inch","sbg_price":425},{"id":"10588975","brand":"Bombshell","type":"Machine Weft","method":"weft","length":"18 inch","sbg_price":525},{"id":"e1a2ef6d","brand":"Bombshell","type":"Machine Weft","method":"weft","length":"20 inch","sbg_price":575},{"id":"86f9be9d","brand":"Bombshell","type":"Machine Weft","method":"weft","length":"22 inch","sbg_price":625},{"id":"6f824d97","brand":"Bombshell","type":"Machine Weft","method":"weft","length":"24 inch","sbg_price":700},{"id":"b336d24f","brand":"Hot Heads","type":"Hand Tied Weft","method":"weft","length":"14 inch","sbg_price":200},{"id":"24c0c726","brand":"Hot Heads","type":"Hand Tied Weft","method":"weft","length":"18 inch","sbg_price":260},{"id":"d9cc81be","brand":"Hot Heads","type":"Hand Tied Weft","method":"weft","length":"22 inch","sbg_price":370},{"id":"3cb2da09","brand":"Hot Heads","type":"Premium Machine Weft","method":"weft","length":"18 inch","sbg_price":415},{"id":"d9f3a4db","brand":"Hot Heads","type":"Premium Machine Weft","method":"weft","length":"22 inch","sbg_price":540},{"id":"69fac727","brand":"Donna Bella","type":"Tape In","method":"tape-in","length":"16 inch","sbg_price":105},{"id":"826f683d","brand":"Donna Bella","type":"Tape In","method":"tape-in","length":"14 inch","sbg_price":90},{"id":"d12ee257","brand":"Donna Bella","type":"Tape In","method":"tape-in","length":"12 inch","sbg_price":80},{"id":"95dc43d6","brand":"Aqua","type":"Tape In","method":"tape-in","length":"14 inch","sbg_price":72},{"id":"a524e159","brand":"Aqua","type":"Tape In","method":"tape-in","length":"18 inch","sbg_price":92},{"id":"e616b027","brand":"Aqua","type":"Tape In","method":"tape-in","length":"22 inch","sbg_price":115},{"id":"b585228e","brand":"Aqua","type":"Tape In Weft","method":"tape-in","length":"18 inch","sbg_price":144},{"id":"718b4bc4","brand":"Aqua","type":"Tape In Weft","method":"tape-in","length":"22 inch","sbg_price":166},{"id":"133e8c23","brand":"Hot Heads","type":"Ultimate","method":"tape-in","length":"14-16 inch","sbg_price":129},{"id":"5474ce84","brand":"Hot Heads","type":"Ultimate","method":"tape-in","length":"18-20 inch","sbg_price":168},{"id":"361672e6","brand":"Bellami","type":"Fusion","method":"fusion","length":"16 inch","sbg_price":150},{"id":"47c3b199","brand":"Bellami","type":"Fusion","method":"fusion","length":"18 inch","sbg_price":160},{"id":"e715fd03","brand":"Bellami","type":"Fusion","method":"fusion","length":"20 inch","sbg_price":185},{"id":"ed7f7cf8","brand":"Bellami","type":"Fusion","method":"fusion","length":"22 inch","sbg_price":170},{"id":"d746141a","brand":"Bellami","type":"Fusion","method":"fusion","length":"24 inch","sbg_price":200},{"id":"438ddc5e","brand":"Bombshell","type":"Fusion","method":"fusion","length":"18 inch","sbg_price":105},{"id":"34173d71","brand":"Donna Bella","type":"Fusion","method":"fusion","length":"16 inch","sbg_price":80},{"id":"20d48cc4","brand":"Donna Bella","type":"Fusion","method":"fusion","length":"18 inch","sbg_price":100},{"id":"ee7fdb4e","brand":"Donna Bella","type":"Fusion","method":"fusion","length":"22 inch","sbg_price":125},{"id":"fb9d3275","brand":"Hair Compounds","type":"Extra Body Wave Large Tips","method":"fusion","length":"18 inch","sbg_price":109},{"id":"c36f4524","brand":"Hair Compounds","type":"Extra Body Wave Large Tips","method":"fusion","length":"20 inch","sbg_price":118},{"id":"5a5a6fc9","brand":"Donna Bella","type":"Fusion","method":"fusion","length":"22 inch curly/wavy","sbg_price":130},{"id":"1c9bc543","brand":"Bombshell","type":"Fusion","method":"fusion","length":"16 inch","sbg_price":120},{"id":"c7480d29","brand":"Aqua","type":"Cylinder I Tips","method":"fusion","length":"18 inch","sbg_price":90},{"id":"05553fc5","brand":"Aqua","type":"Fusion","method":"fusion","length":"14 inch","sbg_price":70},{"id":"75c16b1c","brand":"Aqua","type":"Fusion","method":"fusion","length":"18 inch","sbg_price":92},{"id":"55634d9c","brand":"Aqua","type":"Fusion","method":"fusion","length":"22 inch","sbg_price":110},{"id":"6393d331","brand":"Aqua","type":"Fusion","method":"fusion","length":"24 inch","sbg_price":122},{"id":"f68fe37d","brand":"Hair Compounds","type":"Poly Curly Large Tips","method":"fusion","length":"16 inch","sbg_price":165},{"id":"3e6d9411","brand":"Hair Compounds","type":"Poly Curly Large Tips","method":"fusion","length":"18 inch","sbg_price":180},{"id":"04192282","brand":"Hairdreams","type":"Seven Star Fusion","method":"fusion","length":"18 inch","sbg_price":202.95},{"id":"e6a467c4","brand":"Hairdreams","type":"Seven Star Fusion","method":"fusion","length":"22 inch","sbg_price":271.7},{"id":"7d6cda0e","brand":"She","type":"Straight Fusion","method":"fusion","length":"12-14 inch","sbg_price":34},{"id":"d28d49fe","brand":"She","type":"Straight Fusion","method":"fusion","length":"18-20 inch","sbg_price":39},{"id":"0c0e40a0","brand":"She","type":"Wavy Fusion","method":"fusion","length":"12-14 inch","sbg_price":40},{"id":"8d1b5d38","brand":"She","type":"Wavy Fusion","method":"fusion","length":"18-20 inch","sbg_price":60},{"id":"485a4eff","brand":"Hairdreams","type":"Highlines 30","method":"microlines","length":"Standard","sbg_price":1250},{"id":"f47488c9","brand":"Hairdreams","type":"Lace 30","method":"microlines","length":"Standard","sbg_price":2300},{"id":"141bd929","brand":"Hairdreams","type":"MicroLines Tight 30","method":"microlines","length":"Standard","sbg_price":2200},{"id":"af7b47a6","brand":"Hairdreams","type":"MicroLines Wide 30","method":"microlines","length":"Standard","sbg_price":2230},{"id":"73243341","brand":"Hairdreams","type":"Tight Parting 30","method":"microlines","length":"Standard","sbg_price":2600},{"id":"91c2f51f","brand":"Hairdreams","type":"Tight Pushup 20","method":"microlines","length":"Standard","sbg_price":1900},{"id":"22c71cd7","brand":"Hairdreams","type":"Tight Pushup 40 (5 star)","method":"microlines","length":"Standard","sbg_price":1850},{"id":"b6a3181f","brand":"Hairdreams","type":"TopHair 35","method":"microlines","length":"Standard","sbg_price":1990},{"id":"dadcaf78","brand":"Hairdreams","type":"Wide Push up 20","method":"microlines","length":"Standard","sbg_price":1900},{"id":"63702a20","brand":"Hairdreams","type":"Wide Push up 40 (5 star)","method":"microlines","length":"Standard","sbg_price":2100},{"id":"52592bc0","brand":"Uniwigs","type":"Courtney Mono Top Topper","method":"microlines","length":"12 inch","sbg_price":520},{"id":"e9d7ce59","brand":"Uniwigs","type":"Courtney Mono Top Topper","method":"microlines","length":"14 inch","sbg_price":600},{"id":"d48622c7","brand":"Uniwigs","type":"Courtney Mono Top Topper","method":"microlines","length":"16 inch","sbg_price":800},{"id":"00d0e164","brand":"Uniwigs","type":"Courtney Mono Top Topper","method":"microlines","length":"18 inch","sbg_price":970},{"id":"9279cde8","brand":"Uniwigs","type":"Courtney Mono Top Topper","method":"microlines","length":"20 inch","sbg_price":1100},{"id":"0049ba11","brand":"Bombshell","type":"Hand Tied Weft","method":"weft","length":"14 inch full pack","sbg_price":350},{"id":"7823bcbd","brand":"Bombshell","type":"Hand Tied Weft","method":"weft","length":"14 inch half pack","sbg_price":198.75},{"id":"b49854a7","brand":"Bombshell","type":"Hand Tied Weft","method":"weft","length":"16 inch full pack","sbg_price":450},{"id":"eb6adf95","brand":"Bombshell","type":"Hand Tied Weft","method":"weft","length":"16 inch half pack","sbg_price":247.5},{"id":"ebc44ed9","brand":"Bombshell","type":"Hand Tied Weft","method":"weft","length":"18 inch full pack","sbg_price":550},{"id":"a2d42b84","brand":"Bombshell","type":"Hand Tied Weft","method":"weft","length":"18 inch half pack","sbg_price":302.5},{"id":"57e956fb","brand":"Bombshell","type":"Hand Tied Weft","method":"weft","length":"20 inch full pack","sbg_price":625},{"id":"97596e2c","brand":"Bombshell","type":"Hand Tied Weft","method":"weft","length":"20 inch half pack","sbg_price":330},{"id":"4b136b9d","brand":"Bombshell","type":"Hand Tied Weft","method":"weft","length":"22 inch full pack","sbg_price":650},{"id":"4dda7e26","brand":"Bombshell","type":"Hand Tied Weft","method":"weft","length":"22 inch half pack","sbg_price":357.5},{"id":"f18144e3","brand":"Bombshell","type":"Hand Tied Weft","method":"weft","length":"24 inch full pack","sbg_price":725},{"id":"42d4e7cc","brand":"Bombshell","type":"Hand Tied Weft","method":"weft","length":"24 inch half pack","sbg_price":398.75},{"id":"de08f256","brand":"Bombshell","type":"Wavy Hand Tied Weft","method":"weft","length":"16 inch full pack","sbg_price":475},{"id":"d99cf049","brand":"Bombshell","type":"Wavy Hand Tied Weft","method":"weft","length":"18 inch full pack","sbg_price":575},{"id":"a3f4d0f7","brand":"Bombshell","type":"Wavy Hand Tied Weft","method":"weft","length":"20 inch full pack","sbg_price":650},{"id":"e8535bac","brand":"Bombshell","type":"Wavy Hand Tied Weft","method":"weft","length":"22 inch full pack","sbg_price":675},{"id":"4ffcb6a4","brand":"Bombshell","type":"Wavy Hand Tied Weft","method":"weft","length":"24 inch full pack","sbg_price":750}];

const COLORS = [{"brand":"Donnabella","color":"#2N/5N Dark Brown Balayage"},{"brand":"Donnabella","color":"#3N-5N/7G Medium Brown Balayage"},{"brand":"Donnabella","color":"#4N-8N/11N Blended Balayage"},{"brand":"Donnabella","color":"#5N-7N/9N Blended Balayage"},{"brand":"Donnabella","color":"#7N/11N Light Blonde Balayage"},{"brand":"Donnabella","color":"#5R/6C Copper Red Balayage"},{"brand":"Donnabella","color":"#1N Natural Black"},{"brand":"Donnabella","color":"#2N Natural Darkest Brown"},{"brand":"Donnabella","color":"#3N Natural Dark Brown"},{"brand":"Donnabella","color":"#4N Medium Brown"},{"brand":"Donnabella","color":"#7/9 Rosegold Blend"},{"brand":"Donnabella","color":"#7C Light Copper Blonde"},{"brand":"Donnabella","color":"#7N/9N Blonde Blend"},{"brand":"Donnabella","color":"#7N/10N Rooted"},{"brand":"Donnabella","color":"#5N/7G Warm Brown Blend"},{"brand":"Donnabella","color":"#5R/6R Red Blend"},{"brand":"Donnabella","color":"#10N Lightest Blonde"},{"brand":"Donnabella","color":"#11N Platinum Blonde"},{"brand":"Donnabella","color":"#8N Blonde"},{"brand":"Donnabella","color":"Platinum Blonde #12N"},{"brand":"Donnabella","color":"Signature Tape-In Straight Light Blond #613"},{"brand":"Donnabella","color":"Signature Tape-In Straight Light Gold Blond #24"},{"brand":"Donnabella","color":"Signature Tape-In Straight Platinum Blond #1001"},{"brand":"Donnabella","color":"#6N Dark Blonde"},{"brand":"Donnabella","color":"#7N Medium Blonde"},{"brand":"Donnabella","color":"#9N Light Blonde"},{"brand":"Donnabella","color":"#5N Light Brown"},{"brand":"Donnabella","color":"#3R Dark Red Brown"},{"brand":"Donnabella","color":"Caramel #5B"},{"brand":"Donnabella","color":"#0 Dark Blend"},{"brand":"Donnabella","color":"#00 Medium Blend"},{"brand":"Donnabella","color":"#000 Light Blend"},{"brand":"Donnabella","color":"#2N/10N Rooted Ombre"},{"brand":"Donnabella","color":"#3N/7C Rooted Ombre"},{"brand":"Donnabella","color":"Signature Tape-In Straight Ombre #12/60"},{"brand":"Donnabella","color":"Signature Tape-In Straight Ombre #12/600"},{"brand":"Donnabella","color":"Signature Tape-In Straight Ombre #1B/6"},{"brand":"Donnabella","color":"Signature Tape-In Straight Ombre #4/30/613"},{"brand":"Donnabella","color":"#3N-5N/7G Rooted"},{"brand":"Donnabella","color":"#4N/10N Rooted"},{"brand":"Donnabella","color":"#5-7N/9N Rooted"},{"brand":"Donnabella","color":"#6C Natural Copper"},{"brand":"Donnabella","color":"Signature Tape-In Straight Dark Copper #38"},{"brand":"Donnabella","color":"Signature Tape-In Straight Black Wine"},{"brand":"Aqua","color":"1 Black"},{"brand":"Aqua","color":"16 Blonde"},{"brand":"Aqua","color":"18/22 Balayage"},{"brand":"Aqua","color":"18/22 Duo Tone"},{"brand":"Aqua","color":"1B Soft Black"},{"brand":"Aqua","color":"1B/4 Balayage"},{"brand":"Aqua","color":"1B/4 Duo Tone"},{"brand":"Aqua","color":"1B/60 Rooted"},{"brand":"Aqua","color":"1N Natural Black"},{"brand":"Aqua","color":"2 Dark Brown"},{"brand":"Aqua","color":"22 Light Blonde"},{"brand":"Aqua","color":"24 Light Golden Blonde"},{"brand":"Aqua","color":"33 Copper Red"},{"brand":"Aqua","color":"4 Medium Brown"},{"brand":"Aqua","color":"4/12 Balayage"},{"brand":"Aqua","color":"4/12 Duo Tone"},{"brand":"Aqua","color":"4/22 Rooted"},{"brand":"Aqua","color":"4AB Medium Ash Brown"},{"brand":"Aqua","color":"6 Light Brown"},{"brand":"Aqua","color":"60 Most Platinum"},{"brand":"Aqua","color":"60A Most Platinum Ash"},{"brand":"Aqua","color":"613 Platinum"},{"brand":"Aqua","color":"62 Icy Blonde"},{"brand":"Aqua","color":"66/46 Mahogany Red/Intense Red"},{"brand":"Aqua","color":"8 Golden Brown"},{"brand":"Aqua","color":"8/24 Balayage"},{"brand":"Aqua","color":"8/24 Duo Tone"},{"brand":"Aqua","color":"8AB Ash Brown"},{"brand":"Aqua","color":"8AB/60A Rooted"},{"brand":"Aqua","color":"Arabian Root Tap"},{"brand":"Aqua","color":"Arctic Rooted"},{"brand":"Aqua","color":"Atlantic Duo Tone"},{"brand":"Aqua","color":"Como Root Tap"},{"brand":"Aqua","color":"Echo Root Tap"},{"brand":"Aqua","color":"Erie Root Tap"},{"brand":"Aqua","color":"J99 Dark Burgundy"},{"brand":"Aqua","color":"Pacific Balayage"},{"brand":"Aqua","color":"Tahoe Root Tap"},{"brand":"Aqua","color":"Victoria Root Tap"},{"brand":"Bellami","color":"Jet Black #1 Natural"},{"brand":"Bellami","color":"Off Black #1B Natural"},{"brand":"Bellami","color":"Ash Blonde #60 Natural"},{"brand":"Bellami","color":"Ash Brown/Ash Blonde #8/60 Balayage"},{"brand":"Bellami","color":"Ash Brown/Golden Blonde #8/610 Rooted"},{"brand":"Bellami","color":"Ash Brown/Golden Blonde #8/610 Ombre"},{"brand":"Bellami","color":"Beach Blonde #613 Natural"},{"brand":"Bellami","color":"Beige Blonde #90 Natural"},{"brand":"Bellami","color":"Bronde #4/22 Marble Blends"},{"brand":"Bellami","color":"Brown Blonde #8/12 Rooted"},{"brand":"Bellami","color":"Butter Blonde #10/16/60 Natural"},{"brand":"Bellami","color":"Caramel Blonde #18/46 Marble Blends"},{"brand":"Bellami","color":"Cool Mochachino Brown/White Blonde #1CC/80 Balayage"},{"brand":"Bellami","color":"Dark Brown/Creamy Blonde #2/24 Ombre"},{"brand":"Bellami","color":"Dirty Blonde #18 Natural"},{"brand":"Bellami","color":"Dirty Blonde/Platinum #18/70 Sombre"},{"brand":"Bellami","color":"Golden Amber Blonde #18/6 Highlight"},{"brand":"Bellami","color":"Golden Blonde #610 Natural"},{"brand":"Bellami","color":"Honey Blonde #20/24/60 Natural"},{"brand":"Bellami","color":"Hot Toffee Blonde #6/18 Highlight"},{"brand":"Bellami","color":"Icy Silver #66 Natural"},{"brand":"Bellami","color":"Midnight Ice Blonde #8C/60 Balayage"},{"brand":"Bellami","color":"Mochachino Brown/Caramel Blonde #1C/18/46 Rooted"},{"brand":"Bellami","color":"Mochachino Brown/Dirty Blonde #1C/18 Balayage"},{"brand":"Bellami","color":"Pearl Blonde #8C/88 Hybrid Blends"},{"brand":"Bellami","color":"Pure Platinum #88 Natural"},{"brand":"Bellami","color":"Sandy Blonde/Ash Blonde #24/60 Natural"},{"brand":"Bellami","color":"Sandy Blonde/Platinum Ash Blonde #24/60 Sombre"},{"brand":"Bellami","color":"Strawberry Blonde #27 Natural"},{"brand":"Bellami","color":"Sunkissed Golden Blonde #18/60/610 Marble Blends"},{"brand":"Bellami","color":"Walnut Brown/Ash Blonde #3/60 Rooted"},{"brand":"Bellami","color":"White Blonde #80 Natural"},{"brand":"Bellami","color":"White Gold #18/16/24 Natural"},{"brand":"Bellami","color":"Chocolate Bronzed #4/16 Ombre"},{"brand":"Bellami","color":"Chocolate Brown #4 Natural"},{"brand":"Bellami","color":"Chocolate Mahogany #1B/2/4 Sombre"},{"brand":"Bellami","color":"Dark Brown #2 Natural"},{"brand":"Bellami","color":"Dark Brown/Chestnut Brown #2/6 Balayage"},{"brand":"Bellami","color":"Dark Chestnut Brown #10 Natural"},{"brand":"Bellami","color":"Mochachino Brown #1C Natural"},{"brand":"Bellami","color":"Walnut Brown #3 Natural"},{"brand":"Bellami","color":"Ginger #30 Natural"},{"brand":"Bellami","color":"Mulberry Wine #510 Natural"},{"brand":"Bellami","color":"Spiced Crimson #570 Natural"},{"brand":"Bellami","color":"Strawberry Dream #590 Natural"},{"brand":"Bellami","color":"Tangerine Red #130 Natural"}];

const METHOD_META = {
  weft: {
    name: 'Weft',
    unitLabel: 'Row',
    unitLabelPlural: 'Rows',
    typical: 'Typical: 1-5 rows',
    defaultQty: 1, minQty: 1, maxQty: 10, stepQty: 1,
    serviceBase: 60, servicePerLevel: 15
  },
  'tape-in': {
    name: 'Tape-In',
    unitLabel: 'Pack',
    unitLabelPlural: 'Packs',
    typical: 'Typical: 2-4 packs (40-80 pieces)',
    defaultQty: 1, minQty: 1, maxQty: 10, stepQty: 1,
    serviceBase: 35, servicePerLevel: 8
  },
  fusion: {
    name: 'Fusion',
    unitLabel: 'Bond',
    unitLabelPlural: 'Bonds',
    typical: 'Typical: 80-150 bonds',
    defaultQty: 20, minQty: 10, maxQty: 200, stepQty: 10,
    serviceBase: 1.5, servicePerLevel: 0.4
  },
  microlines: {
    name: 'Microlines',
    unitLabel: 'Unit',
    unitLabelPlural: 'Units',
    typical: 'Typical: 1 unit',
    defaultQty: 1, minQty: 1, maxQty: 3, stepQty: 1,
    serviceBase: 80, servicePerLevel: 25
  }
};

const COLOR_BRAND_MAP = { 'Donna Bella': 'Donnabella', 'Aqua': 'Aqua', 'Bellami': 'Bellami' };

const state = {
  step: 1,
  method: null,
  brand: null,
  type: null,
  length: null,
  color: null,
  qty: 1,
  level: 2,
  product: null
};

const el = {};
function q(s) { return document.querySelector(s); }
function qi(id) { return document.getElementById(id); }

function init() {
  el.backBtn = qi('back-btn');
  el.screenDashboard = qi('screen-dashboard');
  el.screenCalculator = qi('screen-calculator');
  el.openCalcBtn = qi('open-calc-btn');
  el.stepIndicator = qi('step-indicator');
  el.methodsGrid = qi('methods-grid');
  el.sectionConfig = qi('section-config');
  el.configTitle = qi('config-title');
  el.groupBrand = qi('group-brand');
  el.brandTrigger = qi('brand-trigger');
  el.brandVal = qi('brand-val');
  el.brandOptions = qi('brand-options');
  el.groupType = qi('group-type');
  el.typeTrigger = qi('type-trigger');
  el.typeVal = qi('type-val');
  el.typeOptions = qi('type-options');
  el.groupLength = qi('group-length');
  el.lengthTrigger = qi('length-trigger');
  el.lengthVal = qi('length-val');
  el.lengthOptions = qi('length-options');
  el.groupColor = qi('group-color');
  el.colorSearch = qi('color-search');
  el.colorGrid = qi('color-grid');
  el.colorSelected = qi('color-selected');
  el.groupQty = qi('group-qty');
  el.qtyLabel = qi('qty-label');
  el.qtyTypical = qi('qty-typical');
  el.qtyMinus = qi('qty-minus');
  el.qtyPlus = qi('qty-plus');
  el.qtyVal = qi('qty-val');
  el.qtyCalc = qi('qty-calc');
  el.groupLevel = qi('group-level');
  el.levelGrid = qi('level-grid');
  el.levelMarkup = qi('level-markup');
  el.levelHint = qi('level-hint');
  el.sectionPricing = qi('section-pricing');
  el.pricingMethod = qi('pricing-method');
  el.pricingDetails = qi('pricing-details');
  el.pricingSbg = qi('pricing-sbg');
  el.pricingRetail = qi('pricing-retail');
  el.pricingQtyText = qi('pricing-qty-text');
  el.pricingHair = qi('pricing-hair');
  el.pricingService = qi('pricing-service');
  el.pricingLevelBadge = qi('pricing-level-badge');
  el.pricingTotal = qi('pricing-total');
  el.resetBtn = qi('reset-btn');

  el.backBtn.addEventListener('click', goDashboard);
  el.openCalcBtn.addEventListener('click', goCalculator);
  el.methodsGrid.querySelectorAll('.method-card').forEach(c => {
    c.addEventListener('click', () => selectMethod(c.dataset.method, c));
  });
  el.brandTrigger.addEventListener('click', e => toggleDropdown(e, el.brandTrigger, el.brandOptions));
  el.typeTrigger.addEventListener('click', e => toggleDropdown(e, el.typeTrigger, el.typeOptions));
  el.lengthTrigger.addEventListener('click', e => toggleDropdown(e, el.lengthTrigger, el.lengthOptions));
  el.qtyMinus.addEventListener('click', () => adjustQty(-1));
  el.qtyPlus.addEventListener('click', () => adjustQty(1));
  el.colorSearch.addEventListener('input', renderColors);
  el.resetBtn.addEventListener('click', resetAll);
  document.addEventListener('click', closeDropdowns);
}

function navigate(screen) {
  el.screenDashboard.classList.toggle('hidden', screen !== 'dashboard');
  el.screenCalculator.classList.toggle('hidden', screen !== 'calculator');
  el.backBtn.classList.toggle('hidden', screen !== 'calculator');
}

function goDashboard() { navigate('dashboard'); resetAll(); }
function goCalculator() { navigate('calculator'); }

function selectMethod(method, card) {
  el.methodsGrid.querySelectorAll('.method-card').forEach(c => c.classList.remove('selected'));
  card.classList.add('selected');
  state.method = method;
  state.brand = null;
  state.type = null;
  state.length = null;
  state.color = null;
  state.qty = METHOD_META[method].defaultQty;
  state.level = 2;
  state.product = null;
  updateStep(2);
  renderConfig();
}

function updateStep(step) {
  state.step = step;
  document.querySelectorAll('.step-dot').forEach((d, i) => {
    d.classList.toggle('active', i < step);
  });
}

function getProducts(method, brand, type) {
  return PRODUCTS.filter(p =>
    p.method === method &&
    (!brand || p.brand === brand) &&
    (!type || p.type === type)
  );
}

function getBrands(method) {
  const brands = new Set();
  PRODUCTS.forEach(p => { if (p.method === method) brands.add(p.brand); });
  return [...brands];
}

function getTypes(method, brand) {
  const types = new Set();
  PRODUCTS.forEach(p => { if (p.method === method && p.brand === brand) types.add(p.type); });
  return [...types];
}

function getLengths(method, brand, type) {
  return getProducts(method, brand, type).map(p => ({ length: p.length, sbg_price: p.sbg_price }));
}

function renderConfig() {
  const meta = METHOD_META[state.method];
  el.configTitle.textContent = meta.name + ' Configuration';
  el.sectionConfig.classList.remove('hidden');
  renderBrands();
}

function renderBrands() {
  const brands = getBrands(state.method);
  populateSelect(el.brandOptions, brands, state.brand, val => {
    state.brand = val;
    el.brandVal.textContent = val;
    state.type = null;
    state.length = null;
    state.color = null;
    state.product = null;
    renderConfig();
    updatePricing();
  });
  el.brandVal.textContent = state.brand || 'Select brand';
  el.groupBrand.classList.remove('hidden');
  showGroup('type', !!state.brand);
  if (state.brand) renderTypes();
}

function renderTypes() {
  const types = getTypes(state.method, state.brand);
  populateSelect(el.typeOptions, types, state.type, val => {
    state.type = val;
    el.typeVal.textContent = val;
    state.length = null;
    state.color = null;
    state.product = null;
    renderConfig();
    updatePricing();
  });
  el.typeVal.textContent = state.type || 'Select type';
  showGroup('length', !!state.type);
  if (state.type) renderLengths();
}

function renderLengths() {
  const lengths = getLengths(state.method, state.brand, state.type);
  const labels = lengths.map(l => l.length + ' ($' + l.sbg_price.toFixed(2) + ')');
  const values = lengths.map(l => l.length);
  populateSelect(el.lengthOptions, labels, state.length ? state.length + ' ($' + getSbgPrice() + ')' : null, (val, idx) => {
    state.length = values[idx];
    state.product = lengths[idx];
    el.lengthVal.textContent = state.length;
    renderConfig();
    renderColors();
    renderQty();
    renderLevels();
    updatePricing();
  });
  el.lengthVal.textContent = state.length || 'Select length';
  showGroup('color', !!state.length);
  if (state.length) {
    renderColors();
    renderQty();
    renderLevels();
  }
}

function getSbgPrice() {
  if (state.product) return state.product.sbg_price;
  const match = PRODUCTS.find(p =>
    p.method === state.method &&
    p.brand === state.brand &&
    p.type === state.type &&
    p.length === state.length
  );
  return match ? match.sbg_price : 0;
}

function renderColors() {
  const brandKey = COLOR_BRAND_MAP[state.brand];
  const brandColors = brandKey ? COLORS.filter(c => c.brand === brandKey) : [];
  el.groupColor.classList.remove('hidden');

  if (brandColors.length === 0) {
    el.colorGrid.innerHTML = '<span class="no-colors-msg">No color data available for this brand</span>';
    el.colorSearch.value = '';
    return;
  }

  el.colorGrid.innerHTML = '';
  const query = (el.colorSearch.value || '').toLowerCase();
  const filtered = brandColors.filter(c => c.color.toLowerCase().includes(query));
  filtered.forEach(c => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'color-chip' + (state.color === c.color ? ' selected' : '');
    chip.textContent = c.color;
    chip.addEventListener('click', () => {
      state.color = c.color;
      el.colorGrid.querySelectorAll('.color-chip').forEach(ch => ch.classList.remove('selected'));
      chip.classList.add('selected');
      el.colorSelected.textContent = 'Selected: ' + c.color;
    });
    el.colorGrid.appendChild(chip);
  });
  if (filtered.length === 0) {
    el.colorGrid.innerHTML = '<span class="no-colors-msg">No colors match your search</span>';
  }
}

function renderQty() {
  const meta = METHOD_META[state.method];
  el.qtyLabel.textContent = 'NUMBER OF ' + meta.unitLabelPlural.toUpperCase();
  el.qtyTypical.textContent = meta.typical;
  el.qtyVal.textContent = state.qty;
  const price = getSbgPrice();
  const retailPrice = price * (1 + state.level * 0.25);
  el.qtyCalc.textContent = state.qty + ' ' + (state.qty === 1 ? meta.unitLabel.toLowerCase() : meta.unitLabelPlural.toLowerCase()) + ' × $' + retailPrice.toFixed(2);
  el.groupQty.classList.remove('hidden');
}

function adjustQty(dir) {
  const meta = METHOD_META[state.method];
  const step = meta.stepQty || 1;
  const next = state.qty + dir * step;
  if (next >= meta.minQty && next <= meta.maxQty) {
    state.qty = next;
    renderQty();
    updatePricing();
  }
}

function renderLevels() {
  el.levelGrid.innerHTML = '';
  for (let i = 0; i < 10; i++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'level-btn' + (state.level === i ? ' active' : '');
    btn.textContent = i;
    btn.addEventListener('click', () => {
      state.level = i;
      el.levelGrid.querySelectorAll('.level-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderQty();
      updatePricing();
    });
    el.levelGrid.appendChild(btn);
  }
  const markup = state.level * 25;
  el.levelMarkup.textContent = 'Markup: ' + markup + '% (+$' + (getSbgPrice() * state.level * 0.25).toFixed(2) + ')';
  el.levelHint.textContent = state.level === 2 ? 'Default level' : '';
  el.groupLevel.classList.remove('hidden');
}

function showGroup(name, show) {
  const map = { brand: el.groupBrand, type: el.groupType, length: el.groupLength, color: el.groupColor, qty: el.groupQty, level: el.groupLevel };
  if (map[name]) map[name].classList.toggle('hidden', !show);
}

function populateSelect(container, items, current, cb) {
  container.innerHTML = '';
  items.forEach((item, idx) => {
    const opt = document.createElement('div');
    opt.className = 'select-option' + (item === current ? ' selected' : '');
    opt.textContent = item;
    opt.addEventListener('click', e => {
      e.stopPropagation();
      cb(item, idx);
      container.classList.add('hidden');
      container.previousElementSibling.classList.remove('open');
    });
    container.appendChild(opt);
  });
}

function toggleDropdown(e, trigger, options) {
  e.stopPropagation();
  document.querySelectorAll('.select-trigger.open').forEach(t => {
    if (t !== trigger) { t.classList.remove('open'); t.nextElementSibling.classList.add('hidden'); }
  });
  const isOpen = trigger.classList.contains('open');
  trigger.classList.toggle('open', !isOpen);
  options.classList.toggle('hidden', isOpen);
}

function closeDropdowns() {
  document.querySelectorAll('.select-trigger.open').forEach(t => {
    t.classList.remove('open');
    t.nextElementSibling.classList.add('hidden');
  });
}

function updatePricing() {
  const price = getSbgPrice();
  if (!price || !state.length) {
    el.sectionPricing.classList.add('hidden');
    el.resetBtn.classList.add('hidden');
    return;
  }

  el.sectionPricing.classList.remove('hidden');
  el.resetBtn.classList.remove('hidden');

  const retailPrice = price * (1 + state.level * 0.25);
  const hairTotal = retailPrice * state.qty;
  const meta = METHOD_META[state.method];
  const serviceUnit = meta.serviceBase + state.level * meta.servicePerLevel;
  const serviceTotal = serviceUnit * state.qty;
  const grandTotal = hairTotal + serviceTotal;

  el.pricingMethod.textContent = METHOD_META[state.method].name;
  el.pricingDetails.textContent = state.brand + ' ' + state.type + ' • ' + state.length + (state.color ? ' • ' + state.color : '');
  el.pricingSbg.textContent = '$' + price.toFixed(2);
  el.pricingRetail.textContent = '$' + retailPrice.toFixed(2);
  el.pricingQtyText.textContent = state.qty + ' × $' + retailPrice.toFixed(2);
  el.pricingHair.textContent = '$' + hairTotal.toFixed(2);
  el.pricingService.textContent = '$' + serviceTotal.toFixed(2) + ' ($' + serviceUnit.toFixed(2) + '/' + meta.unitLabel.toLowerCase() + ')';
  el.pricingLevelBadge.textContent = 'Lv.' + state.level;
  el.pricingTotal.textContent = '$' + grandTotal.toFixed(2);

  updateStep(3);
}

function resetAll() {
  state.method = null;
  state.brand = null;
  state.type = null;
  state.length = null;
  state.color = null;
  state.qty = 1;
  state.level = 2;
  state.product = null;
  el.methodsGrid.querySelectorAll('.method-card').forEach(c => c.classList.remove('selected'));
  el.sectionConfig.classList.add('hidden');
  el.sectionPricing.classList.add('hidden');
  el.resetBtn.classList.add('hidden');
  el.colorSearch.value = '';
  document.querySelectorAll('.form-group').forEach(g => {
    if (g.id !== 'group-brand') g.classList.add('hidden');
  });
  updateStep(1);
}

document.addEventListener('DOMContentLoaded', init);
