// Initial location data
const INITIAL_LOCATIONS = [
  {"name":"Albert Kahn Associates, Inc.","address":"Fisher Bldg, 3011 W Grand Blvd #1800, Detroit, MI 48202","lat":42.32757,"lng":-83.0404},
  {"name":"Archive Design Studio","address":"615 Griswold St #916, Detroit, MI 48226","lat":42.33971,"lng":-83.0609},
  {"name":"Bedrock","address":"630 Woodward Ave, Detroit, MI 48226","lat":42.31285,"lng":-83.0326},
  {"name":"Drinks Design","address":"1051 Bellevue St, Detroit, MI 48207","lat":42.34105,"lng":-83.0554},
  {"name":"Et Al Collaborative of Detroit","address":"2020 14th St, Detroit, MI 48216","lat":42.33251,"lng":-83.048},
  {"name":"Ferlito Group","address":"440 Selden St, Detroit, MI 48201","lat":42.34046,"lng":-83.0335},
  {"name":"Gensler","address":"1265 Griswold St, Detroit, MI 48226","lat":42.3485,"lng":-83.0339},
  {"name":"Hamilton Anderson Associates","address":"1435 Randolph Street #200, Detroit, MI 48226","lat":42.3369,"lng":-83.0629},
  {"name":"Harris Design Group","address":"15 E Kirby St, Detroit, MI 48202","lat":42.32832,"lng":-83.0526},
  {"name":"Infuz Architects","address":"1451 Bagley St Suite 7, Detroit, MI 48216","lat":42.32822,"lng":-83.033},
  {"name":"Las Vegas Stone Flooring Inc","address":"11343 Schaefer Hwy, Detroit, MI 48227","lat":42.31427,"lng":-83.0461},
  {"name":"M1DTW Architects","address":"1948 Division St, Detroit, MI 48207","lat":42.33025,"lng":-83.0501},
  {"name":"NORR","address":"150 W Jefferson Ave Suite 1300, Detroit, MI 48226","lat":42.33906,"lng":-83.0359},
  {"name":"NXT Design","address":"1420 Washington Blvd #301, Detroit, MI 48226","lat":42.3363,"lng":-83.0631},
  {"name":"Pophouse","address":"1150 Griswold St, Detroit, MI 48226","lat":42.32711,"lng":-83.0387},
  {"name":"Populous","address":"19 Clifford St Suite 08-101, Detroit, MI 48226","lat":42.33496,"lng":-83.0469},
  {"name":"RVSN Studios","address":"300 Riverfront Dr, Detroit, MI 48226","lat":42.34847,"lng":-83.0554},
  {"name":"Redbird Detroit","address":"4474 3rd Ave, Detroit, MI 48201","lat":42.32412,"lng":-83.061},
  {"name":"Resendes Design Group","address":"7451 3rd Ave, Detroit, MI 48202","lat":42.33507,"lng":-83.0359},
  {"name":"Scales & Associates Inc","address":"28 W Adams Ave # 1100, Detroit, MI 48226","lat":42.3306,"lng":-83.0388},
  {"name":"Sterling Group","address":"Fort Washington Plaza, 333 W Fort St #1350, Detroit, MI 48226","lat":42.31685,"lng":-83.0625},
  {"name":"Steven C Flum Inc","address":"3105 Holbrook, Hamtramck, MI 48212","lat":42.37426,"lng":-83.0578},
  {"name":"Zac Cruse Construction Company","address":"4150 Lincoln St, Detroit, MI 48208","lat":42.32673,"lng":-83.0398},
  {"name":"Zoyes Creative - Brand Studio","address":"2111 Woodward Ave Suite 400, Detroit, MI 48201","lat":42.34234,"lng":-83.0306},
  {"name":"Avenue Group Real Estate","address":"2985 12 Mile Rd, Berkley, MI 48072","lat":42.49999,"lng":-83.1806},
  {"name":"Birmingham Kitchen Baths","address":"363 E Maple Rd, Birmingham, MI 48009","lat":42.54008,"lng":-83.2098},
  {"name":"Brian Neeper Architecture","address":"259 E Frank St, Birmingham, MI 48009","lat":42.52701,"lng":-83.201},
  {"name":"D & S Contractors","address":"3500 W Eleven Mile Rd, Berkley, MI 48072","lat":42.52277,"lng":-83.1777},
  {"name":"DesignTeam Plus, Inc.","address":"975 E Maple Rd #210, Birmingham, MI 48009","lat":42.53706,"lng":-83.1943},
  {"name":"Designs Unlimited Custom Cabinetry","address":"104 Willits St, Birmingham, MI 48009","lat":42.53542,"lng":-83.2194},
  {"name":"Glenda Meads Architects","address":"114 S Old Woodward Ave, Birmingham, MI 48009","lat":42.53233,"lng":-83.2181},
  {"name":"Gregory Aerts & Associates","address":"132 N Old Woodward Ave, Birmingham, MI 48009","lat":42.54385,"lng":-83.1965},
  {"name":"Homework Interiors","address":"s Rail District, 2239 Cole St, Birmingham, MI 48009","lat":42.54131,"lng":-83.2023},
  {"name":"James Douglas Interiors LLC - Interior Designs","address":"2007 Cole St, Birmingham, MI 48009","lat":42.53676,"lng":-83.2044},
  {"name":"Jeffrey King Interiors","address":"2253 Cole St, Birmingham, MI 48009","lat":42.5363,"lng":-83.2129},
  {"name":"Kevin Hart Associates","address":"405 S Eton St, Birmingham, MI 48009","lat":42.53601,"lng":-83.1931},
  {"name":"Luckenbach Ziegelman Architects","address":"555 S Old Woodward Ave Suite 27L, Birmingham, MI 48009","lat":42.54681,"lng":-83.202},
  {"name":"Meg Corley Interiors","address":"2051 Villa Rd #105, Birmingham, MI 48009","lat":42.52944,"lng":-83.2053},
  {"name":"Merien Daka Design Group","address":"187 S Old Woodward Ave # 250, Birmingham, MI 48009","lat":42.53213,"lng":-83.2},
  {"name":"Niagara Murano LLC","address":"2215 Cole St, Birmingham, MI 48009","lat":42.53028,"lng":-83.2282},
  {"name":"Pazzi Inc","address":"395 E Maple Rd, Birmingham, MI 48009","lat":42.5388,"lng":-83.2197},
  {"name":"Richard Ross Designs","address":"2051 Villa Rd #104, Birmingham, MI 48009","lat":42.5422,"lng":-83.1958},
  {"name":"Sanda Johnstone Design Association","address":"950 E Maple Rd, Birmingham, MI 48009","lat":42.53592,"lng":-83.2167},
  {"name":"Cobblestone Kitchen & Bath","address":"3311 12 Mile Rd, Berkley, MI 48072","lat":42.49116,"lng":-83.1928},
  {"name":"Continental Contracting Co., LLC","address":"23450 Telegraph Rd, Southfield, MI 48033","lat":42.4669,"lng":-83.2381},
  {"name":"GREENWORKS Studio","address":"28411 Northwestern Hwy #320, Southfield, MI 48034","lat":42.48419,"lng":-83.2223},
  {"name":"Gala & Associates Inc","address":"31455 Southfield Rd # 202, Beverly Hills, MI 48025","lat":42.46079,"lng":-83.2403},
  {"name":"JSK Design","address":"31333 Southfield Rd, Beverly Hills, MI 48025","lat":42.45911,"lng":-83.205},
  {"name":"Kalabat Development & Construction","address":"31333 Southfield Rd Suite 250, Beverly Hills, MI 48025","lat":42.47122,"lng":-83.2157},
  {"name":"Land Design Studio","address":"18161 13 Mile Rd # B4, Southfield, MI 48076","lat":42.48319,"lng":-83.2284},
  {"name":"Lockwood Companies","address":"27777 Franklin Rd #1410, Southfield, MI 48034","lat":42.45983,"lng":-83.2272},
  {"name":"PCI-Dailey Company","address":"21717 Republic Ave, Oak Park, MI 48237","lat":42.45113,"lng":-83.202},
  {"name":"PDC Designs","address":"31455 Southfield Rd, Beverly Hills, MI 48025","lat":42.45736,"lng":-83.2124},
  {"name":"William Ellis Co","address":"3311 12 Mile Rd #2, Berkley, MI 48072","lat":42.49459,"lng":-83.1873},
  {"name":"ZeinaDesigns","address":"29145 Telegraph Rd, Southfield, MI 48034","lat":42.4678,"lng":-83.2136},
  {"name":"Anderson, Eckstein & Westrick, Inc.","address":"51301 Schoenherr Rd, Shelby Township, MI 48315","lat":42.68561,"lng":-83.0425},
  {"name":"Beninati Custom Pools, Swim Spas and Hot Tubs","address":"6991 Auburn Rd, Utica, MI 48317","lat":42.63118,"lng":-83.0369},
  {"name":"Bobak Construction LLC","address":"54441 Arrowhead Dr, Shelby Township, MI 48315","lat":42.68078,"lng":-83.0201},
  {"name":"Frank Salamone","address":"48701 Hayes Rd, Shelby Township, MI 48315","lat":42.68311,"lng":-83.0181},
  {"name":"J M P Design & Build Inc.","address":"51456 Oro Rd, Shelby Township, MI 48315","lat":42.65635,"lng":-83.0323},
  {"name":"Nu-Way Kitchen & Bath","address":"5227 Auburn Rd, Shelby Township, MI 48317","lat":42.68131,"lng":-83.0415},
  {"name":"Russo Bennett Associates","address":"34517 Utica Rd, Fraser, MI 48026","lat":42.64253,"lng":-83.0163},
  {"name":"Shelby Floor and Tile","address":"46511 Van Dyke Ave, Shelby Township, MI 48317","lat":42.66637,"lng":-83.0461},
  {"name":"Stonescape Supply","address":"4454 22 Mile Rd, Shelby Township, MI 48317","lat":42.68834,"lng":-83.0521},
  {"name":"Szczesny Floor Covering","address":"14240 Industrial Center Dr, Shelby Township, MI 48315","lat":42.66402,"lng":-83.0323},
  {"name":"Tableau","address":"50215 Schoenherr Rd, Shelby Township, MI 48315","lat":42.6635,"lng":-83.05},
  {"name":"Eastside Tile And Marble","address":"42700 Mound Rd, Sterling Heights, MI 48314","lat":42.59984,"lng":-83.0342},
  {"name":"Great Lakes Tile & Contracting","address":"42730 Mound Rd, Sterling Heights, MI 48314","lat":42.59766,"lng":-83.0197},
  {"name":"DKI Demolition","address":"6775 Daly Rd Suite#101, West Bloomfield Township, MI 48322","lat":42.5745,"lng":-83.4023},
  {"name":"Gumma Group","address":"7419 Middlebelt Rd # 4, West Bloomfield Township, MI 48322","lat":42.56757,"lng":-83.367},
  {"name":"Independence Commercial Construction, Inc.","address":"2635 Dixie Hwy, Waterford Township, MI 48328","lat":42.64749,"lng":-83.3826},
  {"name":"Leslie McGwire & Associates","address":"4301 Orchard Lake Rd, West Bloomfield Township, MI 48323","lat":42.57308,"lng":-83.3787},
  {"name":"Winton Flooring and Design","address":"8348 Richardson Rd, Commerce Township, MI 48382","lat":42.61086,"lng":-83.4575},
  {"name":"Blackstock Alessandri Associates Llc","address":"70 Macomb Pl Suite 220, Mt Clemens, MI 48043","lat":42.58688,"lng":-82.8828},
  {"name":"CONSTRUCTEAM","address":"31780 Groesbeck Hwy, Fraser, MI 48026","lat":42.5504,"lng":-82.95},
  {"name":"Cabinets by Cantu","address":"44930 Vic Wertz Dr, Clinton Township, MI 48036","lat":42.57879,"lng":-82.9379},
  {"name":"Complete Kitchen Design","address":"33827 Harper Ave, Clinton Township, MI 48035","lat":42.59877,"lng":-82.911},
  {"name":"GTR Companies LLC","address":"65 Macomb Pl, Mt Clemens, MI 48043","lat":42.59825,"lng":-82.8789},
  {"name":"Gable and Company","address":"39103 Garfield Rd, Clinton Township, MI 48038","lat":42.58357,"lng":-82.9074},
  {"name":"Innoative Engineered Solutions","address":"17001 19 Mile Rd, Clinton Township, MI 48038","lat":42.56716,"lng":-82.9337},
  {"name":"Kulbacki Inc","address":"35480 Forton Ct, Clinton Township, MI 48035","lat":42.58308,"lng":-82.9321},
  {"name":"Leonard C Carnaghi Inc","address":"24388 Sorrentino Ct, Clinton Township, MI 48035","lat":42.57201,"lng":-82.9044},
  {"name":"Omega Floors","address":"35370 Union Lake Rd, Harrison Township, MI 48045","lat":42.57838,"lng":-82.8303},
  {"name":"Partners in Architecture, PLC","address":"65 Market St #200, Mt Clemens, MI 48043","lat":42.59145,"lng":-82.8977},
  {"name":"Quicken Stones LLC","address":"44884 Heydenreich Rd, Clinton Township, MI 48038","lat":42.60332,"lng":-82.9408},
  {"name":"Rapid Recovery Service","address":"18377 E 14 Mile Rd, Fraser, MI 48026","lat":42.5489,"lng":-82.9331},
  {"name":"SBW Architects LLC","address":"36358 Garfield Rd, Clinton Township, MI 48035","lat":42.58765,"lng":-82.9336},
  {"name":"SDA Architects","address":"42490 Garfield Rd Suite 204, Clinton Township, MI 48038","lat":42.5709,"lng":-82.9355},
  {"name":"Ultra Floors, Inc.","address":"40210 Hayes Rd, Clinton Township, MI 48038","lat":42.59042,"lng":-82.9384},
  {"name":"32205 Groesbeck Hwy","address":"32205 Groesbeck Hwy, Fraser, MI 48026","lat":42.53864,"lng":-82.9606},
  {"name":"Advanced Landscape & Builders Supply Co.","address":"890 Rochester Rd, Clawson, MI 48017","lat":42.69156,"lng":-83.1188},
  {"name":"Auger Klein Aller Architects","address":"303 E 3rd St #100, Rochester, MI 48307","lat":42.68914,"lng":-83.1504},
  {"name":"Bolyard Lumber & Design","address":"3770 S Rochester Rd, Rochester Hills, MI 48307","lat":42.66468,"lng":-83.1437},
  {"name":"D'Anna Associates","address":"1055 E South Blvd #200, Rochester Hills, MI 48307","lat":42.64245,"lng":-83.1661},
  {"name":"DMJ Interiors","address":"312 East St, Rochester, MI 48307","lat":42.70044,"lng":-83.1519},
  {"name":"Designhaus Architecture","address":"3300 Auburn Rd Suite 300, Auburn Hills, MI 48326","lat":42.67513,"lng":-83.2181},
  {"name":"Dillman & Upton","address":"607 Woodward Ave, Rochester, MI 48307","lat":42.66719,"lng":-83.1381},
  {"name":"EEI Global","address":"1601 W Hamlin Rd, Rochester Hills, MI 48309","lat":42.65565,"lng":-83.1324},
  {"name":"Finished Spaces LLC","address":"3300 Auburn Rd Suite #210, Auburn Hills, MI 48326","lat":42.69072,"lng":-83.2182},
  {"name":"French Associates","address":"236 Mill St, Rochester, MI 48307","lat":42.68139,"lng":-83.1511},
  {"name":"Kendal & Company","address":"1429 N Rochester Rd, Rochester Hills, MI 48307","lat":42.65936,"lng":-83.1525},
  {"name":"L+A Architects","address":"441 S Livernois Rd #265, Rochester Hills, MI 48307","lat":42.66807,"lng":-83.1481},
  {"name":"LoChirco Custom Homes","address":"202 Walnut Blvd Suite B, Rochester, MI 48307","lat":42.67019,"lng":-83.1419},
  {"name":"Luxury Tile & Marble Co","address":"3675 W Auburn Rd, Rochester Hills, MI 48309","lat":42.6419,"lng":-83.1599},
  {"name":"Mercury Project","address":"1806 Rochester Industrial Dr #200, Rochester Hills, MI 48309","lat":42.65583,"lng":-83.1422},
  {"name":"Perfect Floors","address":"1015 John R Rd, Rochester Hills, MI 48307","lat":42.66245,"lng":-83.1611},
  {"name":"Serra-Marko & Associates","address":"1055 E South Blvd, Rochester Hills, MI 48307","lat":42.67139,"lng":-83.1487},
  {"name":"Spire Design Group","address":"115 E 4th St, Rochester, MI 48307","lat":42.66404,"lng":-83.127},
  {"name":"Advance Tile & Marble Inc - Tile Installation with Professional Installers","address":"3250 Church Rd, Casco, MI 48064","lat":42.74624,"lng":-82.6239},
  {"name":"Quarry Gardens","address":"9376 Marine City Hwy, Casco, MI 48064","lat":42.74956,"lng":-82.6493},
  {"name":"Anderson-Miller","address":"123 S Main St #230, Royal Oak, MI 48067","lat":42.50452,"lng":-83.1295},
  {"name":"Building Detail","address":"1600 Rochester Rd, Royal Oak, MI 48067","lat":42.52651,"lng":-83.1308},
  {"name":"Comprehensive Design Group","address":"628 E Parent Ave #103, Royal Oak, MI 48067","lat":42.50138,"lng":-83.1358},
  {"name":"D MET studio architecture and design","address":"832 W 11 Mile Rd, Royal Oak, MI 48067","lat":42.5108,"lng":-83.1438},
  {"name":"Design Fabrications (DFab)","address":"1100 E Mandoline Ave suite a, Madison Heights, MI 48071","lat":42.4984,"lng":-83.1061},
  {"name":"Detroit Build, Inc.","address":"1201 N Main St, Royal Oak, MI 48067","lat":42.51,"lng":-83.1255},
  {"name":"GMB","address":"1041 S Main St #200, Royal Oak, MI 48067","lat":42.51282,"lng":-83.1343},
  {"name":"Innovative Corporation Int","address":"32384 Edward Ave, Madison Heights, MI 48071","lat":42.51142,"lng":-83.1249},
  {"name":"Kitchen & Bath By Rite-Way","address":"32090 John R Rd, Madison Heights, MI 48071","lat":42.53059,"lng":-83.1069},
  {"name":"Krieger Klatt Architects","address":"400 E Lincoln Ave, Royal Oak, MI 48067","lat":42.49253,"lng":-83.1248},
  {"name":"Live Well Custom Homes","address":"626 E 4th St, Royal Oak, MI 48067","lat":42.49873,"lng":-83.1336},
  {"name":"Moiseev-Gordon & Associates Inc","address":"4351 Delemere Ct, Royal Oak, MI 48073","lat":42.5283,"lng":-83.1547},
  {"name":"Mosher Dolan","address":"2725 Nakota Rd, Royal Oak, MI 48073","lat":42.49505,"lng":-83.1289},
  {"name":"NCS Construction Services LLC","address":"876 Horace Brown Dr, Madison Heights, MI 48071","lat":42.5257,"lng":-83.1246},
  {"name":"Namou Hotel Group","address":"31100 Stephenson Hwy, Madison Heights, MI 48071","lat":42.49896,"lng":-83.0907},
  {"name":"Silva Custom Design LLC","address":"515 E 10 Mile Rd, Madison Heights, MI 48071","lat":42.49909,"lng":-83.0928},
  {"name":"Space Care Interiors","address":"210 W 6th St, Royal Oak, MI 48067","lat":42.52419,"lng":-83.1551},
  {"name":"Wightman - Royal Oak","address":"306 S Washington Ave Suite 200, Royal Oak, MI 48067","lat":42.51871,"lng":-83.1513},
  {"name":"Brencal Contractors Inc","address":"26079 Schoenherr Rd, Warren, MI 48089","lat":42.52167,"lng":-83.0325},
  {"name":"Creative Building & Remodeling","address":"26820 Dequindre Rd, Warren, MI 48091","lat":42.50538,"lng":-83.0225},
  {"name":"Dapco Central Operations Office","address":"11020 E 9 Mile Rd, Warren, MI 48089","lat":42.52389,"lng":-83.0006},
  {"name":"MGC Granite & Design","address":"14230 E 11 Mile Rd, Warren, MI 48089","lat":42.5069,"lng":-82.9984},
  {"name":"Motor City Carpet & Flooring","address":"23957 Ryan Rd, Warren, MI 48091","lat":42.51158,"lng":-83.0328},
  {"name":"Ross & Barr Inc","address":"11800 E 9 Mile Rd, Warren, MI 48089","lat":42.50469,"lng":-83.0132},
  {"name":"Son Shine Floor Covering","address":"31065 Ryan Rd, Warren, MI 48092","lat":42.49921,"lng":-83.0218},
  {"name":"Villa Carpets, Inc","address":"30000 Ryan Rd, Warren, MI 48092","lat":42.52456,"lng":-83.0242},
  {"name":"Wakely Associates","address":"30500 Van Dyke Ave, Warren, MI 48093","lat":42.50281,"lng":-83.0133},
  {"name":"Window PlusHome Pro USA","address":"6490 E 10 Mile Rd, Center Line, MI 48015","lat":42.48797,"lng":-83.0333},
  {"name":"Wolverine Stone Co","address":"27270 Gloede Dr, Warren, MI 48088","lat":42.5062,"lng":-83.0166},
  {"name":"DAS Architects","address":"7341 Triangle Dr, Sterling Heights, MI 48314","lat":42.56826,"lng":-83.0345},
  {"name":"Eldorado Tile & Marble","address":"6506 Cotter Ave, Sterling Heights, MI 48314","lat":42.56713,"lng":-83.0354},
  {"name":"Floor 4 Life","address":"34800 Mound Rd, Sterling Heights, MI 48310","lat":42.58048,"lng":-83.0311},
  {"name":"Floorz Supplies Plus INC","address":"34832 Mound Rd, Sterling Heights, MI 48310","lat":42.56086,"lng":-83.0405},
  {"name":"Majestic Home Solutions LLC","address":"42886 Mound Rd, Sterling Heights, MI 48314","lat":42.5684,"lng":-83.0325},
  {"name":"PMS Brick Pavers We're The Guys","address":"5540 Bridgewood Dr, Sterling Heights, MI 48310","lat":42.56176,"lng":-83.0314},
  {"name":"Stone Warehouse USA - Michigan","address":"7235 19 Mile Rd, Sterling Heights, MI 48314","lat":42.56486,"lng":-83.0342},
  {"name":"AV Design Kitchen + Bath","address":"169w Clarkston Rd Suite 100, Orion Township, MI 48362","lat":42.76151,"lng":-83.257},
  {"name":"SAA Architects","address":"214 S Broadway St, Lake Orion, MI 48362","lat":42.80384,"lng":-83.227},
  {"name":"Sage Home Décor","address":"795 S Lapeer Rd, Oxford, MI 48371","lat":42.80664,"lng":-83.2581},
  {"name":"Decor and More Design Studio","address":"319 Fisher Rd, Grosse Pointe, MI 48230","lat":42.36687,"lng":-82.9241},
  {"name":"Diane Woolsey Interiors LLC","address":"86 Kercheval Ave, Grosse Pointe Farms, MI 48236","lat":42.38537,"lng":-82.919},
  {"name":"Contour Companies","address":"40950 Woodward Ave #300, Bloomfield Hills, MI 48304","lat":42.57299,"lng":-83.2421},
  {"name":"Dokan Construction","address":"42690 Woodward Ave, Bloomfield Hills, MI 48304","lat":42.59133,"lng":-83.2632},
  {"name":"Edward Rose & Sons","address":"38525 Woodward Ave, Bloomfield Hills, MI 48304","lat":42.58461,"lng":-83.2434},
  {"name":"Hunter Roberts Homes","address":"36800 Woodward Ave #200, Bloomfield Hills, MI 48304","lat":42.59301,"lng":-83.2394},
  {"name":"Kojaian Management Corporation","address":"39400 Woodward Ave #250, Bloomfield Hills, MI 48304","lat":42.58547,"lng":-83.2526},
  {"name":"MWHS","address":"330 Enterprise Ct, Bloomfield Township, MI 48302","lat":42.58574,"lng":-83.2476},
  {"name":"Marusich Architecture","address":"36880 Woodward Ave, Bloomfield Hills, MI 48304","lat":42.56749,"lng":-83.2623},
  {"name":"McLeod Carpet One Floor & Home","address":"42598 Woodward Ave, Bloomfield Hills, MI 48304","lat":42.57051,"lng":-83.2395},
  {"name":"Penske Automotive Group, Inc.","address":"2555 S Telegraph Rd, Bloomfield Hills, MI 48302","lat":42.58171,"lng":-83.265},
  {"name":"Rariden Schumacher Mio & Co","address":"35980 Woodward Ave #150, Bloomfield Hills, MI 48304","lat":42.58764,"lng":-83.259},
  {"name":"SLS Designs Inc","address":"43700 Woodward Ave, Bloomfield Township, MI 48302","lat":42.5691,"lng":-83.2575},
  {"name":"111 S Old Woodward Ave","address":"111 S Old Woodward Ave, Birmingham, MI 48009","lat":42.55823,"lng":-83.2069},
  {"name":"Brookside Residences","address":"369 N Old Woodward Ave, Birmingham, MI 48009","lat":42.55863,"lng":-83.2035},
  {"name":"Craig Steinhous & Associates Inc","address":"187 S Old Woodward Ave, Birmingham, MI 48009","lat":42.54006,"lng":-83.2267},
  {"name":"De Giulio Kitchen Studio","address":"34222 Woodward Ave, Birmingham, MI 48009","lat":42.56036,"lng":-83.2065},
  {"name":"Marianne Jones Interior Design","address":"2003 Cole St, Birmingham, MI 48009","lat":42.55751,"lng":-83.2249},
  {"name":"McIntosh Poris Architects","address":"36801 Woodward Ave, Birmingham, MI 48009","lat":42.55122,"lng":-83.2174},
  {"name":"Michael Willoughby & Associates-Architects","address":"880 S Old Woodward Ave #210, Birmingham, MI 48009","lat":42.54742,"lng":-83.231},
  {"name":"NH Ziegelman Architects LLC","address":"800 N Old Woodward Ave, Birmingham, MI 48009","lat":42.56123,"lng":-83.2293},
  {"name":"Posh Interior Studios","address":"107 Townsend St, Birmingham, MI 48009","lat":42.56288,"lng":-83.2107},
  {"name":"Ron & Roman LLC","address":"275 E Frank St, Birmingham, MI 48009","lat":42.55566,"lng":-83.2246},
  {"name":"Saroki Architecture","address":"430 N Old Woodward Ave, Birmingham, MI 48009","lat":42.55173,"lng":-83.21},
  {"name":"All American Floors","address":"1772 S Ortonville Rd, Ortonville, MI 48462","lat":42.85531,"lng":-83.4495},
  {"name":"Chris Morgan and Associates","address":"4435 Newcastle Dr, Village of Clarkston, MI 48348","lat":42.72842,"lng":-83.4033},
  {"name":"Studio Fraifogl","address":"6825 Dixie Hwy, Village of Clarkston, MI 48346","lat":42.75397,"lng":-83.4074},
  {"name":"Nitsas Interiors","address":"20445 Mack Ave, Grosse Pointe Woods, MI 48236","lat":42.43362,"lng":-82.9222},
  {"name":"American Community Developers","address":"20250 Harper Ave, Harper Woods, MI 48225","lat":42.45792,"lng":-82.9251},
  {"name":"Ann-Marie Anton","address":"1835 Fleetwood Dr, Grosse Pointe Woods, MI 48236","lat":42.44862,"lng":-82.9138},
  {"name":"Arkay-Walker Paint and Interior Design","address":"27110 Harper Ave, St Clair Shores, MI 48081","lat":42.49774,"lng":-82.8938},
  {"name":"Empire Tile & Marble Co.","address":"17255 Stephens Rd, Eastpointe, MI 48021","lat":42.45135,"lng":-82.9364},
  {"name":"North American Construction Enterprises, LLC","address":"22920 E Industrial Dr, St Clair Shores, MI 48080","lat":42.49732,"lng":-82.9158},
  {"name":"Rabaut's Interiors","address":"19513 Mack Ave, Grosse Pointe Woods, MI 48236","lat":42.45051,"lng":-82.9091},
  {"name":"Red Baron Enterprises","address":"20315 E 9 Mile Rd, St Clair Shores, MI 48080","lat":42.48954,"lng":-82.8991},
  {"name":"Shock Brothers Floor Covering","address":"20320 Cornillie Dr, Roseville, MI 48066","lat":42.51137,"lng":-82.934},
  {"name":"Shores Tile Co","address":"29975 Little Mack Ave, Roseville, MI 48066","lat":42.49659,"lng":-82.925},
  {"name":"The Cabinet Shoppe","address":"32303 Harper Ave, St Clair Shores, MI 48082","lat":42.51513,"lng":-82.9009},
  {"name":"Woodmaster Kitchens of Michigan","address":"24420 Harper Ave, St Clair Shores, MI 48080","lat":42.49924,"lng":-82.9028},
  {"name":"Alexandria Interiors LLC","address":"43155 Main St, Novi, MI 48375","lat":42.49243,"lng":-83.4804},
  {"name":"Capital Flooring Inc","address":"46969 West Rd, Wixom, MI 48393","lat":42.51486,"lng":-83.5547},
  {"name":"Martone Design Studio","address":"120 W Main St, Northville, MI 48167","lat":42.42531,"lng":-83.4954},
  {"name":"Vistal Homes","address":"46870 W Seven Mile Rd, Northville, MI 48167","lat":42.43933,"lng":-83.4799},
  {"name":"Cutting Edge Stonecraft, Inc.","address":"24420 Indoplex Cir, Farmington Hills, MI 48335","lat":42.49389,"lng":-83.3856},
  {"name":"Interior Image","address":"37680 Hills Tech Dr, Farmington Hills, MI 48331","lat":42.48463,"lng":-83.3837},
  {"name":"MFG Interiors","address":"39255 Country Club Dr, Farmington Hills, MI 48331","lat":42.5159,"lng":-83.3816},
  {"name":"Northern Equities Group","address":"39000 Country Club Dr, Farmington Hills, MI 48331","lat":42.50539,"lng":-83.3558},
  {"name":"Towers Interior Group","address":"31500 Northwestern Hwy, Farmington Hills, MI 48334","lat":42.49752,"lng":-83.3485},
  {"name":"Waldorf Floors LLC","address":"24798 Crestview, Farmington Hills, MI 48335","lat":42.4896,"lng":-83.3816},
  {"name":"Fieldstone Architecture & Engineering","address":"3400 Auburn Rd #200, Auburn Hills, MI 48326","lat":42.69471,"lng":-83.2426},
  {"name":"Heller & Associates","address":"7 S Perry St, Pontiac, MI 48342","lat":42.65288,"lng":-83.3036},
  {"name":"Studio 5","address":"40 W Howard St, Pontiac, MI 48342","lat":42.6242,"lng":-83.286},
  {"name":"TDG Architects","address":"79 Oakland Ave, Pontiac, MI 48342","lat":42.63617,"lng":-83.2819},
  {"name":"Art-Harrison Interior Design","address":"4339 Delemere Blvd, Royal Oak, MI 48073","lat":42.49165,"lng":-83.1433},
  {"name":"Bourlier's Barbecue and Fireplace Inc.","address":"32128 Woodward Ave, Royal Oak, MI 48073","lat":42.50461,"lng":-83.1427},
  {"name":"Designstruct Inc.","address":"23617 John R Rd, Hazel Park, MI 48030","lat":42.45416,"lng":-83.1155},
  {"name":"Executive Kitchens, Inc","address":"32314 Woodward Ave, Royal Oak, MI 48073","lat":42.49576,"lng":-83.1534},
  {"name":"G H Forbes Associates","address":"816 E 4th St, Royal Oak, MI 48067","lat":42.50877,"lng":-83.1637},
  {"name":"ISCG - Haworth Dealer","address":"612 N Main St, Royal Oak, MI 48067","lat":42.50151,"lng":-83.1501},
  {"name":"PARTNR HAUS Commercial Interiors","address":"2120 E 11 Mile Rd, Royal Oak, MI 48067","lat":42.51755,"lng":-83.159},
  {"name":"R J Laney Design","address":"4535 Fernlee Ave, Royal Oak, MI 48073","lat":42.50518,"lng":-83.1512},
  {"name":"Shelter Design Studio","address":"104 W 4th St #303, Royal Oak, MI 48067","lat":42.49109,"lng":-83.1425},
  {"name":"Stellar Building and Development","address":"24410 John R Rd, Hazel Park, MI 48030","lat":42.45353,"lng":-83.1113},
  {"name":"TVI Inc.","address":"28966 Woodward Ave, Royal Oak, MI 48067","lat":42.49759,"lng":-83.1476},
  {"name":"United Building Service Co","address":"2870 Hilton Rd, Ferndale, MI 48220","lat":42.48005,"lng":-83.1297},
  {"name":"Von Staden Architects","address":"504 S Washington Ave, Royal Oak, MI 48067","lat":42.50606,"lng":-83.1461},
  {"name":"Whiski Kitchen Design Studio","address":"1201 N Main St, Royal Oak, MI 48067","lat":42.49345,"lng":-83.1607},
  {"name":"Xstyles bath+more","address":"4812 Delemere Ave, Royal Oak, MI 48076","lat":42.49992,"lng":-83.1612},
  {"name":"Zoyes Creative - Ferndale","address":"1280 Hilton Rd, Ferndale, MI 48220","lat":42.44348,"lng":-83.1396},
  {"name":"Blue Mountain Construction Group","address":"20371 Hall Rd, Macomb, MI 48044","lat":42.6639,"lng":-82.9407},
  {"name":"Cwc Finished Basements","address":"23035 Angel Park Dr, Macomb, MI 48042","lat":42.6876,"lng":-82.9141},
  {"name":"Heritage Oaks","address":"51194 Romeo Plank Rd #453, Macomb, MI 48042","lat":42.68917,"lng":-82.9101},
  {"name":"Hubert Contracting LLC","address":"51410 Milano Dr, Macomb, MI 48042","lat":42.69201,"lng":-82.9139},
  {"name":"Musante Tile","address":"48895 Fairchild Rd, Macomb, MI 48042","lat":42.67745,"lng":-82.9187},
  {"name":"Romeo Kitchen & Bath LLC","address":"80720 Capac Rd, Armada, MI 48005","lat":42.83029,"lng":-82.9012},
  {"name":"BEI Architects","address":"1333 Rochester Rd, Troy, MI 48083","lat":42.61721,"lng":-83.1315},
  {"name":"Continental Interiors Inc","address":"1210 E Maple Rd, Troy, MI 48083","lat":42.60927,"lng":-83.1427},
  {"name":"Design by Choice LLC","address":"1700 Stutz Dr #104A, Troy, MI 48084","lat":42.60791,"lng":-83.1365},
  {"name":"Ehresman Architects","address":"801 W Big Beaver Rd #250, Troy, MI 48084","lat":42.60587,"lng":-83.149},
  {"name":"Excel Floors, Inc","address":"1715 Larchwood Ave, Troy, MI 48083","lat":42.62603,"lng":-83.1396},
  {"name":"Fairview Construction","address":"1700 W Big Beaver Rd #120, Troy, MI 48084","lat":42.61645,"lng":-83.1559},
  {"name":"Gillete Brothers Pool & Spa","address":"392 Oliver, Troy, MI 48084","lat":42.61252,"lng":-83.1609},
  {"name":"Gio-Con","address":"2145 Crooks Rd #210, Troy, MI 48084","lat":42.61394,"lng":-83.1685},
  {"name":"Gold Star Commercial, INC","address":"264 Executive Dr, Troy, MI 48083","lat":42.60169,"lng":-83.1466},
  {"name":"Integrated Design Solutions","address":"1441 W Long Lake Rd #200, Troy, MI 48098","lat":42.61704,"lng":-83.1345},
  {"name":"Jeff Dawkins . Architect","address":"2565 W Maple Rd #101, Troy, MI 48084","lat":42.60431,"lng":-83.1492},
  {"name":"Joseph Philip Craig Inc","address":"2025 W Long Lake Rd, Troy, MI 48098","lat":42.59035,"lng":-83.15},
  {"name":"M & N General Contracting LLC","address":"972 Rankin St, Troy, MI 48083","lat":42.61575,"lng":-83.1337},
  {"name":"Michigan Multi-King Inc","address":"4897 Rochester Rd, Troy, MI 48085","lat":42.61718,"lng":-83.1473},
  {"name":"Mondrian Properties LLC.","address":"2113 Kohli Dr, Troy, MI 48083","lat":42.58811,"lng":-83.1364},
  {"name":"National Business Supply","address":"2595 Bellingham Rd, Troy, MI 48083","lat":42.59825,"lng":-83.1472},
  {"name":"Office Express","address":"1280 E Big Beaver Rd, Troy, MI 48083","lat":42.61581,"lng":-83.1342},
  {"name":"PMP Marble & Granite","address":"1360 E Big Beaver Rd, Troy, MI 48083","lat":42.61178,"lng":-83.1354},
  {"name":"Peter Basso Associates Inc","address":"5145 Livernois Rd #100, Troy, MI 48098","lat":42.59679,"lng":-83.1399},
  {"name":"Quality Tile","address":"3331 Gerald Ave, Rochester Hills, MI 48307","lat":42.6386,"lng":-83.1331},
  {"name":"Ruth Casper Design Studio","address":"1700 Stutz Dr # 102E, Troy, MI 48084","lat":42.62313,"lng":-83.164},
  {"name":"Your Choice Flooring Inc","address":"1409 Allen Dr # E, Troy, MI 48083","lat":42.62209,"lng":-83.1631},
  {"name":"italmoda Modern Furniture","address":"950 W Maple Rd, Troy, MI 48084","lat":42.60182,"lng":-83.1427},
  {"name":"Thompson-Phelan Group Inc","address":"9834 Dixie Hwy, Ira Township, MI 48023","lat":42.59102,"lng":-82.5543}
];

// Zone colors
const ZONE_COLORS = [
  '#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545',
  '#D2BA4C', '#964325', '#944454', '#13343B', '#3B82F6', '#F59E0B'
];

// Application state (in-memory storage)
let appState = {
  locations: [],
  zones: [],
  editingLocation: null,
  editingZone: null
};

// Map instance
let map = null;
let markers = [];

// Initialize app
function initApp() {
  // Load data from memory or initialize with defaults
  if (appState.locations.length === 0) {
    appState.locations = INITIAL_LOCATIONS.map((loc, idx) => ({
      id: generateId(),
      name: loc.name,
      address: loc.address,
      lat: loc.lat,
      lng: loc.lng,
      zone: null
    }));
  }

  if (appState.zones.length === 0) {
    // Auto-generate zones based on k-means clustering
    generateZones(8);
  }

  // Initialize map
  initMap();

  // Set up event listeners
  setupEventListeners();

  // Render UI
  renderZoneLegend();
  renderLocations();
  updateMap();
}

// Generate unique ID
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Initialize Leaflet map
function initMap() {
  map = L.map('map').setView([42.55, -83.0], 10);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
    maxZoom: 18
  }).addTo(map);
}

// K-means clustering algorithm
function kMeansClustering(points, k) {
  const maxIterations = 100;
  let centroids = [];
  
  // Initialize centroids randomly
  const shuffled = [...points].sort(() => 0.5 - Math.random());
  centroids = shuffled.slice(0, k).map(p => ({ lat: p.lat, lng: p.lng }));
  
  for (let iter = 0; iter < maxIterations; iter++) {
    // Assign points to nearest centroid
    const clusters = Array(k).fill(null).map(() => []);
    
    points.forEach((point, idx) => {
      let minDist = Infinity;
      let clusterIdx = 0;
      
      centroids.forEach((centroid, cIdx) => {
        const dist = Math.sqrt(
          Math.pow(point.lat - centroid.lat, 2) + 
          Math.pow(point.lng - centroid.lng, 2)
        );
        if (dist < minDist) {
          minDist = dist;
          clusterIdx = cIdx;
        }
      });
      
      clusters[clusterIdx].push(idx);
    });
    
    // Recalculate centroids
    const newCentroids = clusters.map(cluster => {
      if (cluster.length === 0) return centroids[0];
      
      const sumLat = cluster.reduce((sum, idx) => sum + points[idx].lat, 0);
      const sumLng = cluster.reduce((sum, idx) => sum + points[idx].lng, 0);
      
      return {
        lat: sumLat / cluster.length,
        lng: sumLng / cluster.length
      };
    });
    
    // Check convergence
    const hasConverged = centroids.every((c, i) => 
      Math.abs(c.lat - newCentroids[i].lat) < 0.0001 && 
      Math.abs(c.lng - newCentroids[i].lng) < 0.0001
    );
    
    centroids = newCentroids;
    
    if (hasConverged) {
      // Assign final clusters
      points.forEach((point, idx) => {
        let minDist = Infinity;
        let clusterIdx = 0;
        
        centroids.forEach((centroid, cIdx) => {
          const dist = Math.sqrt(
            Math.pow(point.lat - centroid.lat, 2) + 
            Math.pow(point.lng - centroid.lng, 2)
          );
          if (dist < minDist) {
            minDist = dist;
            clusterIdx = cIdx;
          }
        });
        
        point.cluster = clusterIdx;
      });
      
      return clusters;
    }
  }
  
  return [];
}

// Generate zones using clustering
function generateZones(numZones) {
  const points = appState.locations.map(loc => ({
    lat: loc.lat,
    lng: loc.lng,
    id: loc.id
  }));
  
  kMeansClustering(points, numZones);
  
  // Create zone objects
  appState.zones = [];
  for (let i = 0; i < numZones; i++) {
    appState.zones.push({
      id: generateId(),
      name: `Zone ${i + 1}`,
      color: ZONE_COLORS[i % ZONE_COLORS.length]
    });
  }
  
  // Assign locations to zones
  appState.locations.forEach((loc, idx) => {
    const cluster = points[idx].cluster || 0;
    loc.zone = appState.zones[cluster].id;
  });
}

// Auto-assign zone to a location
function autoAssignZone(location) {
  if (appState.zones.length === 0) return null;
  
  let minDist = Infinity;
  let nearestZone = null;
  
  appState.zones.forEach(zone => {
    // Find centroid of zone
    const zoneLocations = appState.locations.filter(l => l.zone === zone.id);
    if (zoneLocations.length === 0) return;
    
    const avgLat = zoneLocations.reduce((sum, l) => sum + l.lat, 0) / zoneLocations.length;
    const avgLng = zoneLocations.reduce((sum, l) => sum + l.lng, 0) / zoneLocations.length;
    
    const dist = Math.sqrt(
      Math.pow(location.lat - avgLat, 2) + 
      Math.pow(location.lng - avgLng, 2)
    );
    
    if (dist < minDist) {
      minDist = dist;
      nearestZone = zone.id;
    }
  });
  
  return nearestZone || appState.zones[0].id;
}

// Update map markers
function updateMap() {
  // Clear existing markers
  markers.forEach(marker => map.removeLayer(marker));
  markers = [];
  
  // Add markers for each location
  appState.locations.forEach(location => {
    const zone = appState.zones.find(z => z.id === location.zone);
    const color = zone ? zone.color : '#999999';
    
    const marker = L.circleMarker([location.lat, location.lng], {
      radius: 8,
      fillColor: color,
      color: '#fff',
      weight: 2,
      opacity: 1,
      fillOpacity: 0.8
    });
    
    marker.bindPopup(`
      <div style="font-family: var(--font-family-base); min-width: 200px;">
        <strong style="font-size: 14px;">${location.name}</strong><br/>
        <span style="font-size: 12px; color: #666;">${location.address}</span><br/>
        <span style="font-size: 11px; color: #999; margin-top: 4px; display: inline-block;">
          Zone: ${zone ? zone.name : 'Unassigned'}
        </span>
      </div>
    `);
    
    marker.addTo(map);
    markers.push(marker);
  });
  
  // Fit bounds if there are locations
  if (appState.locations.length > 0) {
    const bounds = L.latLngBounds(appState.locations.map(l => [l.lat, l.lng]));
    map.fitBounds(bounds, { padding: [50, 50] });
  }
}

// Render zone legend
function renderZoneLegend() {
  const legend = document.getElementById('zoneLegend');
  
  if (appState.zones.length === 0) {
    legend.innerHTML = '<p style="color: var(--color-text-secondary); font-size: var(--font-size-sm);">No zones defined</p>';
    return;
  }
  
  legend.innerHTML = appState.zones.map(zone => {
    const count = appState.locations.filter(l => l.zone === zone.id).length;
    return `
      <div class="zone-item">
        <div class="zone-color" style="background-color: ${zone.color};"></div>
        <div class="zone-info">
          <div class="zone-name">${zone.name}</div>
          <div class="zone-count">${count} locations</div>
        </div>
        <div class="zone-actions">
          <button class="icon-btn" onclick="editZone('${zone.id}')" title="Edit zone">✏️</button>
          <button class="icon-btn" onclick="deleteZone('${zone.id}')" title="Delete zone">🗑️</button>
        </div>
      </div>
    `;
  }).join('');
}

// Render locations list
function renderLocations() {
  const list = document.getElementById('locationsList');
  const searchTerm = document.getElementById('searchInput').value.toLowerCase();
  
  const filtered = appState.locations.filter(loc => 
    loc.name.toLowerCase().includes(searchTerm) || 
    loc.address.toLowerCase().includes(searchTerm)
  );
  
  document.getElementById('locationCount').textContent = filtered.length;
  
  if (filtered.length === 0) {
    list.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: var(--space-24); color: var(--color-text-secondary);">No locations found</div>';
    return;
  }
  
  list.innerHTML = filtered.map(location => {
    const zone = appState.zones.find(z => z.id === location.zone);
    return `
      <div class="location-card">
        <div class="location-card-header">
          <div class="location-name">${location.name}</div>
          <div class="location-actions">
            <button class="icon-btn" onclick="editLocation('${location.id}')" title="Edit">✏️</button>
            <button class="icon-btn" onclick="deleteLocation('${location.id}')" title="Delete">🗑️</button>
          </div>
        </div>
        <div class="location-address">${location.address}</div>
        <div class="location-zone" style="background-color: ${zone ? zone.color + '20' : 'var(--color-secondary)'}; color: var(--color-text);">
          <span class="location-zone-dot" style="background-color: ${zone ? zone.color : '#999'};"></span>
          ${zone ? zone.name : 'No zone'}
        </div>
      </div>
    `;
  }).join('');
}

// Setup event listeners
function setupEventListeners() {
  // Header buttons
  document.getElementById('addLocationBtn').addEventListener('click', () => openLocationModal());
  document.getElementById('addZoneBtn').addEventListener('click', () => openZoneModal());
  document.getElementById('recalibrateBtn').addEventListener('click', () => recalibrateZones());
  document.getElementById('sortBtn').addEventListener('click', () => sortLocations());
  
  // Search
  document.getElementById('searchInput').addEventListener('input', () => renderLocations());
  
  // Location modal
  document.getElementById('closeModal').addEventListener('click', () => closeLocationModal());
  document.getElementById('cancelModal').addEventListener('click', () => closeLocationModal());
  document.getElementById('saveLocation').addEventListener('click', () => saveLocation());
  
  // Zone modal
  document.getElementById('closeZoneModal').addEventListener('click', () => closeZoneModal());
  document.getElementById('closeZoneManagement').addEventListener('click', () => closeZoneModal());
  
  // Confirmation dialog
  document.getElementById('cancelConfirm').addEventListener('click', () => closeConfirmDialog());
  
  // Close modals on outside click
  document.getElementById('locationModal').addEventListener('click', (e) => {
    if (e.target.id === 'locationModal') closeLocationModal();
  });
  document.getElementById('zoneModal').addEventListener('click', (e) => {
    if (e.target.id === 'zoneModal') closeZoneModal();
  });
  document.getElementById('confirmDialog').addEventListener('click', (e) => {
    if (e.target.id === 'confirmDialog') closeConfirmDialog();
  });
}

// Open location modal
function openLocationModal(locationId = null) {
  const modal = document.getElementById('locationModal');
  const title = document.getElementById('modalTitle');
  
  if (locationId) {
    appState.editingLocation = appState.locations.find(l => l.id === locationId);
    title.textContent = 'Edit Location';
    
    document.getElementById('businessName').value = appState.editingLocation.name;
    document.getElementById('address').value = appState.editingLocation.address;
    document.getElementById('latitude').value = appState.editingLocation.lat;
    document.getElementById('longitude').value = appState.editingLocation.lng;
  } else {
    appState.editingLocation = null;
    title.textContent = 'Add Location';
    
    document.getElementById('businessName').value = '';
    document.getElementById('address').value = '';
    document.getElementById('latitude').value = '';
    document.getElementById('longitude').value = '';
  }
  
  // Populate zone select
  const zoneSelect = document.getElementById('zoneSelect');
  zoneSelect.innerHTML = '<option value="auto">Auto-assign</option>' + 
    appState.zones.map(zone => 
      `<option value="${zone.id}" ${appState.editingLocation && appState.editingLocation.zone === zone.id ? 'selected' : ''}>${zone.name}</option>`
    ).join('');
  
  modal.classList.add('active');
}

function closeLocationModal() {
  document.getElementById('locationModal').classList.remove('active');
  appState.editingLocation = null;
}

// Save location
function saveLocation() {
  const name = document.getElementById('businessName').value.trim();
  const address = document.getElementById('address').value.trim();
  const lat = parseFloat(document.getElementById('latitude').value);
  const lng = parseFloat(document.getElementById('longitude').value);
  const zoneId = document.getElementById('zoneSelect').value;
  
  if (!name || !address || isNaN(lat) || isNaN(lng)) {
    alert('Please fill in all fields correctly');
    return;
  }
  
  if (appState.editingLocation) {
    // Update existing
    appState.editingLocation.name = name;
    appState.editingLocation.address = address;
    appState.editingLocation.lat = lat;
    appState.editingLocation.lng = lng;
    appState.editingLocation.zone = zoneId === 'auto' ? autoAssignZone({ lat, lng }) : zoneId;
  } else {
    // Add new
    const newLocation = {
      id: generateId(),
      name,
      address,
      lat,
      lng,
      zone: zoneId === 'auto' ? autoAssignZone({ lat, lng }) : zoneId
    };
    appState.locations.push(newLocation);
  }
  
  closeLocationModal();
  renderZoneLegend();
  renderLocations();
  updateMap();
}

// Edit location
window.editLocation = function(locationId) {
  openLocationModal(locationId);
};

// Delete location
window.deleteLocation = function(locationId) {
  const location = appState.locations.find(l => l.id === locationId);
  showConfirmDialog(
    'Delete Location',
    `Are you sure you want to delete "${location.name}"?`,
    () => {
      appState.locations = appState.locations.filter(l => l.id !== locationId);
      renderZoneLegend();
      renderLocations();
      updateMap();
    }
  );
};

// Open zone modal
function openZoneModal() {
  const modal = document.getElementById('zoneModal');
  renderZoneManagement();
  modal.classList.add('active');
}

function closeZoneModal() {
  document.getElementById('zoneModal').classList.remove('active');
}

// Render zone management
function renderZoneManagement() {
  const container = document.getElementById('zonesList');
  
  container.innerHTML = appState.zones.map(zone => {
    const count = appState.locations.filter(l => l.zone === zone.id).length;
    return `
      <div class="zone-edit-item">
        <div class="zone-edit-header">
          <input type="color" class="zone-edit-color" value="${zone.color}" 
                 onchange="updateZoneColor('${zone.id}', this.value)" />
          <input type="text" class="form-control" value="${zone.name}" 
                 onchange="updateZoneName('${zone.id}', this.value)" 
                 style="flex: 1;" />
        </div>
        <div style="font-size: var(--font-size-sm); color: var(--color-text-secondary); margin-bottom: var(--space-8);">
          ${count} locations
        </div>
        <div class="zone-edit-actions">
          <button class="btn btn--sm btn--danger" onclick="deleteZone('${zone.id}')">Delete Zone</button>
        </div>
      </div>
    `;
  }).join('') + `
    <button class="btn btn--primary" onclick="addNewZone()" style="width: 100%; margin-top: var(--space-16);">+ Add New Zone</button>
  `;
}

// Update zone color
window.updateZoneColor = function(zoneId, color) {
  const zone = appState.zones.find(z => z.id === zoneId);
  if (zone) {
    zone.color = color;
    renderZoneLegend();
    renderLocations();
    updateMap();
  }
};

// Update zone name
window.updateZoneName = function(zoneId, name) {
  const zone = appState.zones.find(z => z.id === zoneId);
  if (zone && name.trim()) {
    zone.name = name.trim();
    renderZoneLegend();
    renderLocations();
    renderZoneManagement();
  }
};

// Add new zone
window.addNewZone = function() {
  const newZone = {
    id: generateId(),
    name: `Zone ${appState.zones.length + 1}`,
    color: ZONE_COLORS[appState.zones.length % ZONE_COLORS.length]
  };
  appState.zones.push(newZone);
  renderZoneManagement();
  renderZoneLegend();
};

// Delete zone
window.deleteZone = function(zoneId) {
  const zone = appState.zones.find(z => z.id === zoneId);
  const count = appState.locations.filter(l => l.zone === zoneId).length;
  
  showConfirmDialog(
    'Delete Zone',
    `Are you sure you want to delete "${zone.name}"? ${count} locations will need to be reassigned.`,
    () => {
      appState.zones = appState.zones.filter(z => z.id !== zoneId);
      
      // Reassign locations
      appState.locations.forEach(loc => {
        if (loc.zone === zoneId) {
          loc.zone = autoAssignZone(loc);
        }
      });
      
      renderZoneManagement();
      renderZoneLegend();
      renderLocations();
      updateMap();
    }
  );
};

// Edit zone
window.editZone = function(zoneId) {
  openZoneModal();
};

// Recalibrate zones
function recalibrateZones() {
  showConfirmDialog(
    'Recalibrate Zones',
    'This will regenerate all zones based on location proximity. Continue?',
    () => {
      const numZones = Math.max(6, Math.min(12, appState.zones.length || 8));
      generateZones(numZones);
      renderZoneLegend();
      renderLocations();
      updateMap();
    }
  );
}

// Sort locations
function sortLocations() {
  appState.locations.sort((a, b) => a.name.localeCompare(b.name));
  renderLocations();
}

// Show confirmation dialog
function showConfirmDialog(title, message, onConfirm) {
  document.getElementById('confirmTitle').textContent = title;
  document.getElementById('confirmMessage').textContent = message;
  
  const confirmBtn = document.getElementById('confirmAction');
  const newConfirmBtn = confirmBtn.cloneNode(true);
  confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);
  
  newConfirmBtn.addEventListener('click', () => {
    onConfirm();
    closeConfirmDialog();
  });
  
  document.getElementById('confirmDialog').classList.add('active');
}

function closeConfirmDialog() {
  document.getElementById('confirmDialog').classList.remove('active');
}

// Initialize app on load
window.addEventListener('DOMContentLoaded', initApp);