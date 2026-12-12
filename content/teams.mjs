// The five league divisions and their fixed roster slots. Each member has a bout loadout and two tactical calls.
export const tiers = [
  {name:"Low",advances:0,wounds:[1,0],wildcards:[false,false],color:"#687050"},
  {name:"Mid",advances:4,wounds:[2,0],wildcards:[false,false],color:"#457777"},
  {name:"High",advances:8,wounds:[2,1],wildcards:[false,false],color:"#82613f"},
  {name:"Pro",advances:9,wounds:[3,2],wildcards:[true,false],color:"#964b43"},
  {name:"Super Pro",advances:10,wounds:[3,3],wildcards:[true,true],color:"#735385"}
];

// Keep the Actor UUIDs from 1.2.0 so existing links still find the same roster slot.
export const teamActorIds = [
  ["0e15dc60f54f0f86","b489d7406aaf4dc1","3c1252f79ea20d37"],
  ["e30d76ebb72147ca","a0c8f446dbf4331b","351be7f5b8a491c8"],
  ["88528fcd970f4dd4","787d6780ab0ab6c0","59c2016b374f6279"],
  ["e0c222f2c6d37813","82cacc33a95f37dc","415957507a45c9bd"],
  ["a0ef7b73d09fcf7e","ddd4431432d0b83c","573e1100d4e8e077"],
  ["eda9768902a3cfab","2be0ea7988acf987","fd013cfa8556bfd4"],
  ["8fc0f8c0f052fd03","b741a6d1ceaf01fd","3329a471fd4af62a"],
  ["c1f07306adcbed20","365aaa1f6cde4a90","dda7b2d94639af4d"],
  ["7b7146842ec63a17","4e973225de40c437","d2eadd56051fdd97"],
  ["3a1c73bee25c32c8","1f4f3954a6327d71","198c4c43f61c8385"],
  ["4747dd489427702d","55a005c2d39640ba","74f9bb772e8c6235"],
  ["0c2c3e809c207791","284fe51dc1d0921b","4bed2f8e3debd314"],
  ["45eebc754292dbd8","341c562858f4a1fb","a67a1770255b7da6"],
  ["3a764a7a8a243002","c7222661243817e2","2ebd56805976f70d"],
  ["aa9dc030b8c119a6","07b9704cf99f74f3","7c0abd8a884f2f8b"],
  ["6841c8cb148a3dfc","da597b13770e6a1a","fbe95453edb97f56"],
  ["0833308f119729e9","3b90c0f6adcf8b04","40d592277cd53ac9"],
  ["548d54f1a05278b9","88884bd80f83601d","244fdf44848cc146"],
  ["a0252fda292fedd8","e336c7543c4213c9","26b4b307c251df6b"],
  ["7a31b538e634524a","d27e20d1b0ae63da","0b50b2346b1ac8fa"]
];

export const teams = [
  ["Canal Eels", [
    ["Nanuq", "water", "runner", "Short, with a chipped front tooth and green wraps over both wrists. She talks quietly and checks on her teammates between rounds.", ["loyal","Leaves a scoring position to cover a shaken teammate."], {
      powers: ["elemental-maneuver","boost-lower-trait","relief"],
      edges: ["quick"],
      signature: ["Undertow Feint","mark"],
      tactics: [
        "Use Elemental Maneuver to make the nearest rival Vulnerable.",
        "Call Kezan onto that rival. Use Undertow Feint to Hurl at them if they stay exposed."
      ]
    }],
    ["Tao Ren", "earth", "anchor", "Broad shoulders, close-cut hair, and a tin knee guard fixed with a kettle hinge. He argues when asked to give ground.", ["stubborn","Insists on retaking a lane he already lost."], {
      powers: ["earth-armour","elemental-maneuver","deadly-elements"],
      edges: ["mountain-stance","strong-willed"],
      tactics: [
        "Hold the middle in Defensive Stance if both lanes are under fire.",
        "Use Earth Hurl on Nanuq’s target if nobody closes."
      ]
    }],
    ["Kezan", "fire", "shooter", "A singed eyebrow, straight black hair, and cuffs he keeps spotless. He jokes when nervous and gives away more than he means to.", ["big-mouth","Tells the radio announcer which feint he plans to use."], {
      powers: ["deadly-elements","elemental-maneuver","boost-lower-trait"],
      edges: ["leg-work","elemental-onslaught"],
      tactics: [
        "Keep the target Nanuq calls inside Short Range.",
        "Hurl as soon as Nanuq makes them Vulnerable. If the setup fails, shoot the nearest rival."
      ]
    }]
  ]],
  ["Cinder Moths", [
    ["Aseno Hase", "fire", "shooter", "Tall, with a narrow face and loose white sleeves stained with soot. He grins after a miss and likes to try the harder shot.", ["overconfident","Shoots for a raise when a safe shot would win the exchange."], {
      powers: ["deadly-elements","elemental-maneuver","boost-lower-trait"],
      skills: {Shooting:10},
      edges: ["elemental-onslaught"],
      signature: ["Porchlight Feint","feint-shot"],
      tactics: [
        "Target the rival Bao Distracts. Use Porchlight Feint and Hurl.",
        "If Yuka calls a different Vulnerable rival, shoot that one instead."
      ]
    }],
    ["Yuka of the North", "water", "controller", "A long black braid and padded blue gloves with the fingertips worn through. She checks on injured opponents before arguing about points.", ["cautious","Will cede a point to check an injured opponent."], {
      powers: ["elemental-maneuver","boost-lower-trait","water-armour"],
      edges: ["reliable"],
      skills: {"Intimidation":8},
      tactics: [
        "Support Bao’s Intimidation Test with Intimidation while the teams are at range.",
        "If Bao is under pressure, use Maneuver to make his rival Vulnerable instead."
      ]
    }],
    ["Bao", "earth", "controller", "Thin, with close-set eyes and work boots cut low at the heel. He looks away when people ask how he spends his evenings.", ["secret","His family thinks he works gate security."], {
      powers: ["elemental-maneuver","earth-armour","deadly-elements"],
      edges: ["quick"],
      skills: {"Intimidation":8},
      tactics: [
        "Use Intimidation to make the opposing lead Distracted.",
        "If they’re already Distracted, throw at the rival Yuka exposes."
      ]
    }]
  ]],
  ["Tin Badgermoles", [
    ["Ren Qiao", "earth", "anchor", "Stocky, with thick forearms and a tin belt buckle worn smooth. He speaks plainly and has more patience with rookies than officials.", ["obligation","Refuses away bouts that clash with his youth class."], {
      powers: ["shield","elemental-maneuver","earth-armour"],
      edges: ["mountain-stance","iron-jaw"],
      signature: ["Badgermole Brace","brace"],
      tactics: [
        "Hold the middle in Defensive Stance and use Badgermole Brace while stationary.",
        "If a rival exposes themselves to get around you, call Ikkat’s shot."
      ]
    }],
    ["Ikkat", "water", "shooter", "A round face and a bead bracelet over his right glove. He watches people closely and asks what they mean when they joke.", ["suspicious","Reads an honest pause as a trick."], {
      powers: ["deadly-elements","boost-lower-trait","elemental-maneuver"],
      edges: ["leg-work"],
      tactics: [
        "Keep a clear sight line past Ren.",
        "Hurl at anyone Yori pushes toward the back line."
      ]
    }],
    ["Yori", "fire", "runner", "Long-legged, with red bootlaces and a dancer's warmup coat. She gets competitive when the crowd cheers for someone else.", ["jealous","Takes a risky second pass when a teammate gets the crowd."], {
      powers: ["elemental-maneuver","deadly-elements","boost-lower-trait"],
      edges: ["forceful-elements","fleet-footed"],
      tactics: [
        "Start in Offensive Stance and Hurl at a rival near the edge.",
        "Resolve Forceful Elements on a hit. Ikkat follows with a Hurl."
      ]
    }]
  ]],
  ["Harbor Kites", [
    ["Aputik", "water", "controller", "A wide face, hair tied with a sailor's knot, and scuffed blue pads. She gives short instructions and waits for an answer.", ["quirk","Will only signal and move on a completed exhale."], {
      powers: ["boost-lower-trait","elemental-maneuver","relief"],
      edges: ["reliable"],
      signature: ["Three Whistles","hurl"],
      tactics: [
        "Use Intrusive Boost on Kazumi’s Shooting from Touch Range.",
        "Target the rival your team is shooting. Use Three Whistles and Hurl."
      ]
    }],
    ["Yun-Seo Min", "earth", "anchor", "A yellow scarf under a plain collar and the posture of someone used to standing still. He listens carefully and won't press an injured opponent.", ["pacifist","Will give up a point if the only target is an injured athlete."], {
      powers: ["shield","earth-armour","elemental-maneuver"],
      edges: ["turtle-shell"],
      tactics: [
        "Start Defensive and Defend if the other team focuses you.",
        "Use Maneuver to make a rival Vulnerable while Kazumi has a shot."
      ]
    }],
    ["Kazumi", "fire", "shooter", "Small, with a blunt fringe and a tiny bell sewn inside one cuff. She is polite before a bout and takes heckling personally.", ["thin-skinned","Loses her rhythm when the crowd laughs at a miss."], {
      powers: ["deadly-elements","boost-lower-trait","elemental-maneuver"],
      edges: ["leg-work","elemental-onslaught"],
      tactics: [
        "Shoot from Short Range once Aputik boosts your Shooting.",
        "Follow Yun-Seo’s setup if it comes first."
      ]
    }]
  ]],
  ["Kiln Hounds", [
    ["Sazana Mori", "fire", "runner", "Orange ankle wraps cover an old skin graft. She leans in when she talks and moves before others have finished their sentence.", ["impulsive","Breaks formation if an opponent backs up too early."], {
      powers: ["quicken","deadly-elements","elemental-maneuver"],
      edges: ["forceful-elements","dancing-stance","deadly-hurl"],
      signature: ["Kiln Rush","close"],
      tactics: [
        "Take the outside lane in Offensive Stance. Hurl and use Forceful Elements to push a rival back.",
        "If a rival closes, use Kiln Rush with Assault."
      ]
    }],
    ["Jianhua Xu", "earth", "anchor", "Heavyset, with straight green cuffs and two fingers taped together. He downplays injuries and doesn't like being taken off the floor.", ["driven","Keeps playing through a minor injury and hides it from the corner."], {
      powers: ["earth-armour","elemental-maneuver","shield"],
      edges: ["mountain-stance","block","close-combat-specialist"],
      tactics: [
        "Hold the inner lane on Sazana’s side. Keep the rival she pushed in Hurl range.",
        "Use Maneuver to expose them if Hamu hasn’t gone yet."
      ]
    }],
    ["Hamu", "water", "controller", "A blue mouthguard and a rope scar across one palm. He remembers slights and rarely talks about a loss.", ["vengeful","Deliberately attacks the ex-coach's favorite pupil first."], {
      powers: ["elemental-maneuver","water-armour","deadly-elements"],
      edges: ["leg-work","deadly-hurl"],
      tactics: [
        "Use Maneuver on the rival Sazana pushed. Choose Vulnerable if Jianhua can follow.",
        "If they’re already Vulnerable, Hurl."
      ]
    }]
  ]],
  ["Brass Beetles", [
    ["Baijin", "earth", "anchor", "Square jaw, brass buckles, and shoulder pads one size too large. He checks everyone else's straps before tightening his own.", ["heroic","Steps out of position when anyone looks hurt."], {
      powers: ["earth-armour","shield","elemental-maneuver"],
      edges: ["mountain-stance","block","iron-jaw"],
      signature: ["Beetle Shell","cover"],
      tactics: [
        "Start Defensive and take the lane opposite their strongest thrower.",
        "Use Beetle Shell when their throwers focus you. Call the rival Amka exposes."
      ]
    }],
    ["Azan Kaji", "fire", "shooter", "Shined boots, a neatly trimmed fringe, and a grin that shows when he's anxious. He is deferential around former coaches.", ["vow","Never embarrasses a former mentor in public."], {
      powers: ["deadly-elements","analyse-foe","elemental-maneuver"],
      edges: ["leg-work","marksman","deadly-hurl"],
      tactics: [
        "Hold still in Balanced Stance for one Marksman Hurl at Amka’s target.",
        "If they change their lead, use Analyse Foe before the next exchange."
      ]
    }],
    ["Amka of Whale Harbor", "water", "runner", "A shaved temple and white soles that show every scrape. She keeps her gear mended and doesn't complain about long hours.", ["poverty","Takes an extra dock shift if the purse is delayed."], {
      powers: ["elemental-maneuver","water-armour","boost-lower-trait"],
      edges: ["combat-reflexes","quick"],
      tactics: [
        "Use Maneuver to make Baijin’s nearest rival Vulnerable for Azan.",
        "Switch lanes if a rival moves out of Azan’s range. If you can’t set up a shot, Hurl."
      ]
    }]
  ]],
  ["Lotus Otters", [
    ["Tullik", "water", "controller", "Broad hands and sleeves rolled to the same height. He speaks slowly and sometimes asks for a call to be repeated.", ["hesitant","Waits for a second signal when two openings appear."], {
      powers: ["relief","boost-lower-trait","elemental-maneuver"],
      edges: ["reliable","bolster","combat-reflexes"],
      skills: {"Fighting":8},
      signature: ["Lotus Reset","recovery"],
      tactics: [
        "Support Wen’s Fighting. Use Bolster if he’s Distracted or Vulnerable.",
        "Use Lotus Reset before a recovery roll so you can get back to supporting."
      ]
    }],
    ["Akemi Tada", "fire", "shooter", "Old jersey numbers show through a fresh coat of paint. She watches the announcer's booth and keeps her plans to herself.", ["enemy","The radio spotter feeds her rivals details between matches."], {
      powers: ["deadly-elements","elemental-maneuver","analyse-foe"],
      edges: ["elemental-onslaught","deadly-hurl"],
      tactics: [
        "Hurl at the rival trying to trade shots with Wen.",
        "If they start pressing Tullik, switch targets and cover him."
      ]
    }],
    ["Wen Qing", "earth", "anchor", "Slim, with cropped hair and an enamel pin tucked inside his glove. He sticks to routines even when the rest of the team is in a hurry.", ["habit","Must check the pin before every fresh start."], {
      powers: ["earth-armour","elemental-maneuver","deadly-elements"],
      edges: ["mountain-stance","block","close-combat-specialist"],
      tactics: [
        "Stay within Hurl range of Akemi. Use Assault when a rival enters reach.",
        "Spend Tullik’s Support on your first Fighting attack."
      ]
    }]
  ]],
  ["Stonegull Flyers", [
    ["Dai Lin", "earth", "shooter", "A faded cap and chalk ground into both thumbs. He gives the reserves the same attention as the starters.", ["loyal","Turns down better offers and protects the reserves."], {
      powers: ["deadly-elements","elemental-maneuver","analyse-foe"],
      edges: ["leg-work","marksman","deadly-hurl"],
      signature: ["Gull's Dive","hurl"],
      tactics: [
        "Hold still in Balanced Stance until Ivalu exposes a rival.",
        "Use Gull’s Dive and Hurl. Stay on the same rival until they give ground."
      ]
    }],
    ["Ivalu", "water", "runner", "A high ponytail tied with small shells and a long stride. She grins when someone takes the bait and is slow to call it off.", ["overconfident","Keeps baiting after the trap has served its purpose."], {
      powers: ["elemental-maneuver","quicken","water-armour"],
      edges: ["dancing-stance","quick"],
      tactics: [
        "Start in the lane next to Dai, then make his target Vulnerable.",
        "If a rival presses Dai first, cast Quicken and cover the open lane."
      ]
    }],
    ["Shinra", "fire", "anchor", "Square glasses, a stiff collar, and a spare pair taped inside his bag. He is calm when ahead and dislikes needless risks.", ["bad-eyes","His spare pair fits badly and long range suffers if both are lost."], {
      powers: ["deadly-elements","elemental-maneuver","boost-lower-trait"],
      edges: ["close-combat-specialist","block","counterattack"],
      tactics: [
        "Stay between Dai and the closest rival.",
        "Use Counterattack if they miss you in melee. Otherwise Hurl at Ivalu’s target."
      ]
    }]
  ]],
  ["Jade Ferrymen", [
    ["Kuan Peng", "earth", "anchor", "A boxer's nose and a ferry token sewn inside his padded vest. He is courteous with rivals and stops when someone can't defend themselves.", ["code","Will never finish a downed or clearly helpless rival."], {
      powers: ["earth-armour","elemental-maneuver","shield","deadly-elements"],
      edges: ["mountain-stance","block","deadly-assault","iron-jaw"],
      signature: ["Ferry Post","brace"],
      tactics: [
        "Hold the center in Defensive Stance. Use Ferry Post when they focus you.",
        "If they swing wide, hit the nearest with Hurl or Assault so Enzo can keep shooting."
      ]
    }],
    ["Sialuk", "water", "controller", "Light on his feet, with pale rope scars across one palm. He asks how unfamiliar moves work, even in the middle of a bout.", ["curious","Experiments with the oddest tactic an opponent brings."], {
      powers: ["elemental-maneuver","water-armour","boost-lower-trait","quicken"],
      edges: ["bending-parry-and-riposte","quick","dodge"],
      tactics: [
        "Make the rival on Kuan’s flank Vulnerable for Enzo.",
        "If they give ground instead, use Intrusive Boost on Enzo’s Shooting from Touch Range."
      ]
    }],
    ["Enzo Mori", "fire", "shooter", "Red goggles with the maker's mark painted out. He speaks softly but takes a promise about his lane seriously.", ["stubborn","Insists on winning the lane he promised to take."], {
      powers: ["deadly-elements","elemental-maneuver","analyse-foe","quicken"],
      edges: ["leg-work","deadly-hurl","marksman"],
      tactics: [
        "Use Analyse Foe on their lead. Hold still for a single Marksman Hurl if Sialuk opens the shot.",
        "If they leave Kuan alone and switch lanes, move with Sialuk and keep Short Range."
      ]
    }]
  ]],
  ["Saffron Mantises", [
    ["Azuna Hayase", "fire", "runner", "Gold cuffs, closely cropped hair, and a crooked salute. She jokes with teammates and stiffens around academy judges.", ["shamed","An academy judge can still make her lose her composure."], {
      powers: ["deadly-elements","elemental-maneuver","quicken","boost-lower-trait"],
      edges: ["forceful-elements","quick","counterattack","close-combat-specialist"],
      signature: ["Mantis Counter","counter"],
      tactics: [
        "Start Balanced if their lead is pressing. If they miss in melee, use Mantis Counter with Assault.",
        "Start Offensive against a team that hangs back. Push them with Forceful Elements instead."
      ]
    }],
    ["Ke Duan", "earth", "anchor", "Short nails, a blue sash with hidden pockets, and a habit of looking under the pads. He takes things apart to see how they work.", ["curious","Tests a gadget between rounds even when told to wait."], {
      powers: ["shield","elemental-maneuver","earth-armour","deadly-elements"],
      edges: ["mountain-stance","redirect-energy","block","deadly-assault"],
      tactics: [
        "Take the middle. In Defensive Stance, use Redirect Energy to move an adjacent melee attacker into Azuna’s reach.",
        "If they stay at range, expose Saaniq’s target with Maneuver."
      ]
    }],
    ["Saaniq", "water", "shooter", "A lacquered hair clip and thin pads that leave his shoulders free. He talks easily until someone brings up his old coach.", ["thin-skinned","Chases opponents who mention the scandal."], {
      powers: ["deadly-elements","elemental-maneuver","analyse-foe","water-armour"],
      edges: ["leg-work","deadly-hurl","combat-reflexes","dodge"],
      tactics: [
        "Hurl at the rival Ke exposes if the other side won’t close.",
        "If somebody trades shots with you, Analyse them and keep them busy while Azuna takes the other side."
      ]
    }]
  ]],
  ["Moonpool Rays", [
    ["Nuvak of the North", "water", "controller", "A narrow face and a moon patch covering a tear inside one sleeve. He speaks softly and checks where everyone is before he commits.", ["cautious","Will abandon a clever setup if a teammate is isolated."], {
      powers: ["elemental-maneuver","boost-lower-trait","water-armour","quicken"],
      edges: ["bending-parry-and-riposte","quick","efficient-bending"],
      signature: ["Moonpool Sweep","cast"],
      tactics: [
        "Use Moonpool Sweep with Maneuver to expose the rival both shooters can reach.",
        "If the defense spreads out, move to Touch Range and use Intrusive Boost on Xiulan’s Shooting."
      ]
    }],
    ["Xiulan", "earth", "shooter", "Pale throwing glove, dark chin strap, and watchful eyes. She inspects her equipment herself and doesn't trust free replacements.", ["suspicious","Distrusts gifts and checks even fresh practice discs."], {
      powers: ["deadly-elements","elemental-maneuver","analyse-foe","earth-armour"],
      edges: ["leg-work","deadly-hurl","marksman","combat-reflexes"],
      tactics: [
        "Stay put for one aimed Earth Hurl on Nuvak’s target.",
        "If that rival moves out of range, pick the nearest one and call Zerika onto them."
      ]
    }],
    ["Zerika Ito", "fire", "runner", "Bleached hair sticks out beneath her plain headgear. She taps her boots when waiting for a call and rushes when the crowd starts counting.", ["impulsive","Sprints when the audience starts counting aloud."], {
      powers: ["elemental-maneuver","deadly-elements","quicken","analyse-foe"],
      edges: ["dancing-stance","leg-work","quick"],
      tactics: [
        "Start one lane away from Xiulan. Hurl at the rival she hits.",
        "Use Quicken to cover her lane if the other team goes around her."
      ]
    }]
  ]],
  ["Basalt Jackals", [
    ["Oren Tsai", "earth", "shooter", "A low gray visor, thick collar, and quarry dust in the seams of his shoes. He treats newcomers fairly and takes his work shifts seriously.", ["obligation","Still covers quarry shifts whenever someone calls in sick."], {
      powers: ["analyse-foe","elemental-maneuver","deadly-elements","earth-armour"],
      edges: ["leg-work","deadly-hurl","marksman","combat-reflexes"],
      signature: ["Jackal's Mark","mark"],
      tactics: [
        "If Narik exposes a rival, use Jackal’s Mark and Hurl.",
        "If they stay clear of Narik, Analyse the lead and call Miri onto them."
      ]
    }],
    ["Miri Nakano", "fire", "runner", "A short jacket with mismatched sleeves and a fast, upright stride. She likes praise and checks who gets credit for a point.", ["jealous","Disregards a teammate's call after they earn a close point."], {
      powers: ["deadly-elements","elemental-maneuver","quicken","analyse-foe"],
      edges: ["forceful-elements","dancing-stance","deadly-hurl","quick"],
      tactics: [
        "Hurl in Offensive Stance from the opposite lane to Oren.",
        "On a hit, push the called rival toward a back edge. Stay on them if they keep their feet."
      ]
    }],
    ["Narik", "water", "anchor", "Blue braces and a thick neck. He speaks slowly until someone repeats a foul, then lets them hear about it.", ["hothead","Threatens repeat offenders even when the referee is watching."], {
      powers: ["water-armour","elemental-maneuver","deadly-elements","boost-lower-trait"],
      edges: ["bending-parry-and-riposte","close-combat-specialist","block","deadly-assault"],
      tactics: [
        "Use Maneuver to make Oren’s target Vulnerable.",
        "Use Assault if an opponent closes. Keep it between you and Miri’s lane."
      ]
    }]
  ]],
  ["Lantern Wolves", [
    ["Zairen Inoue", "fire", "shooter", "A red silk band over scuffed school pads. He speaks formally to reporters and refuses to go back on a promise.", ["loyal","Keeps a promise on camera even when it costs the team."], {
      powers: ["deadly-elements","analyse-foe","elemental-maneuver","quicken"],
      armor: 1,
      edges: ["elemental-onslaught","leg-work","deadly-hurl","combat-reflexes","level-headed"],
      signature: ["Lantern Volley","opening"],
      tactics: [
        "Use Lantern Volley from Balanced Stance if Ikana exposes their lead.",
        "In Offensive Stance, use Elemental Onslaught for repeated Hurls against that same rival."
      ]
    }],
    ["Ikana", "water", "controller", "A silver braid and white wraps marked with round numbers. She takes pride in clean setups and repeats them if someone calls them luck.", ["proud","Will repeat a failed play if someone calls it a lucky trick."], {
      powers: ["elemental-maneuver","boost-lower-trait","water-armour","quicken"],
      edges: ["bending-parry-and-riposte","efficient-bending","quick","dodge"],
      tactics: [
        "Open with Maneuver to expose the best target for Zairen’s volley.",
        "If they’re hard to hit, use Intrusive Boost on Zairen’s Shooting from Touch Range instead."
      ]
    }],
    ["Han Ji-Won", "earth", "anchor", "A scar splits one eyebrow above a heavy brow. He asks why before agreeing to an official's request.", ["suspicious","Assumes a warning from any official has a price attached."], {
      powers: ["earth-armour","elemental-maneuver","shield","deadly-elements"],
      edges: ["mountain-stance","redirect-energy","deadly-assault","block","iron-jaw"],
      tactics: [
        "Start Defensive. Redirect a melee attacker where Zairen can shoot them.",
        "If Ikana is pinned, use Maneuver to make her attacker Vulnerable."
      ]
    }]
  ]],
  ["Pearl Breakers", [
    ["Arnaq", "water", "controller", "A pearl button replaces her old captain's badge. She is blunt with officials and quick to notice when a teammate is hurting.", ["enemy","The league secretary wants grounds to disqualify her again."], {
      powers: ["elemental-maneuver","boost-lower-trait","water-armour","analyse-foe"],
      skills: {Shooting:10},
      edges: ["bending-parry-and-riposte","efficient-bending","quick","combat-reflexes","deadly-hurl"],
      signature: ["Breakwater Turn","takedown"],
      tactics: [
        "Use Maneuver to make the lead Distracted if Shu hasn’t done it.",
        "Use Breakwater Turn with Maneuver against that rival. Choose Vulnerable for Meiko."
      ]
    }],
    ["Shu Lian", "earth", "anchor", "A broad waist, rolled sleeves, and a grease-stained towel folded into thirds. He accepts criticism once someone shows him the problem.", ["stubborn","Won't believe a teammate unless they can show him the flaw."], {
      powers: ["earth-armour","elemental-maneuver","shield","deadly-elements"],
      edges: ["mountain-stance","block","deadly-assault","redirect-energy"],
      tactics: [
        "Make Arnaq’s target Distracted so she can use Breakwater Turn.",
        "If they close in melee, redirect them toward Meiko’s lane."
      ]
    }],
    ["Meiko", "fire", "runner", "A blunt fringe and orange soles that flash when she runs. She dislikes waiting and talks over long explanations.", ["impatient","Cuts the setup short before the opponent's back foot moves."], {
      powers: ["deadly-elements","elemental-maneuver","quicken","analyse-foe"],
      edges: ["forceful-elements","dancing-stance","deadly-hurl","leg-work","quick","dodge"],
      tactics: [
        "Hurl at the rival Arnaq makes Vulnerable. Use Forceful Elements to finish the push near an edge.",
        "If their lead escapes, switch to the rival Shu can reach."
      ]
    }]
  ]],
  ["Iron Terrapins", [
    ["Goro Zheng", "earth", "anchor", "A silver-streaked beard and faded green pads. He speaks patiently and won't waste breath chasing a taunt.", ["slow","Takes longer to shift across the ring when his lane goes quiet."], {
      powers: ["shield","earth-armour","elemental-maneuver","deadly-elements"],
      edges: ["mountain-stance","redirect-energy","block","deadly-assault","iron-jaw"],
      signature: ["Terrapin Brace","brace"],
      tactics: [
        "Start Defensive and go to the threatened lane. Use Terrapin Brace only if you can stay put.",
        "Redirect an adjacent melee attacker into Kiraza’s lane. Call her shot on the rival Sialiq exposes."
      ]
    }],
    ["Kiraza Naho", "fire", "shooter", "A porcelain elbow guard covers an old fracture. She keeps conversations with sponsors short and prefers to handle her own gear.", ["vow","Turns down time outs offered by the sponsor's doctor."], {
      powers: ["analyse-foe","deadly-elements","elemental-maneuver","quicken"],
      edges: ["leg-work","deadly-hurl","marksman","dodge","combat-reflexes"],
      tactics: [
        "Use Analyse Foe on the rival pressing Goro. Hurl as soon as Sialiq makes them Vulnerable.",
        "If they stay wide, hold still for Marksman and keep shooting their best thrower."
      ]
    }],
    ["Sialiq", "water", "controller", "Neatly mended blue sleeves and thick-soled soft boots. He can sound stubborn about safety and will step in if a rival is hurt.", ["pacifist","Will redirect force and give up damage when someone is in danger."], {
      powers: ["elemental-maneuver","water-armour","boost-lower-trait","relief"],
      edges: ["reliable","bolster","bending-parry-and-riposte","combat-reflexes"],
      skills: {"Fighting":10},
      tactics: [
        "Expose the rival pressing Goro with Maneuver.",
        "If Goro is already Vulnerable, Support his Fighting with Bolster instead so he can hold the lane."
      ]
    }]
  ]],
  ["Crimson Herons", [
    ["Rin Arai", "fire", "runner", "Crimson wraps and a straight-backed dancer's stance. She is competitive and would rather meet a rival head-on than take an easy point.", ["arrogant","Insists on meeting champions at full strength when a safer route exists."], {
      powers: ["quicken","elemental-maneuver","deadly-elements","analyse-foe"],
      edges: ["dancing-stance","forceful-elements","leg-work","deadly-hurl","quick"],
      signature: ["Heron Step","footwork"],
      tactics: [
        "Use Heron Step to open a second angle, then Hurl from Offensive Stance.",
        "Force a rival back toward the lane Ituq covers. Use dancing footwork on a hit."
      ]
    }],
    ["Ituq", "water", "shooter", "A long braid held by a shell clasp and weathered hands. He pauses to check the wind even when others say it makes no difference.", ["quirk","Takes off a glove to feel the wind before his first shot."], {
      powers: ["deadly-elements","analyse-foe","elemental-maneuver","water-armour"],
      edges: ["leg-work","deadly-hurl","marksman","dodge","combat-reflexes"],
      tactics: [
        "Hurl at the rival Rin pushes back. Stay still for Marksman if the shot is clear.",
        "If Rin is cut off, Analyse the rival cutting her off and call Kai-An’s setup."
      ]
    }],
    ["Kai-An Zhen", "earth", "anchor", "A chipped stone pendant and worn green boots. They let quieter teammates finish speaking before giving their own view.", ["obligation","Promises the reserves a say, even when the captain disagrees."], {
      powers: ["shield","elemental-maneuver","earth-armour","deadly-elements"],
      edges: ["mountain-stance","redirect-energy","block","deadly-assault","close-combat-specialist"],
      tactics: [
        "Make the rival closing on Rin Vulnerable for Ituq.",
        "In Defensive Stance, use Redirect Energy if a rival attacks you in melee."
      ]
    }]
  ]],
  ["Obsidian Cranes", [
    ["Jian Zhen", "earth", "anchor", "A black-cuffed jersey with a repaired seam and years of wear at both knees. He gives short calls and stops to check on hurt opponents.", ["code","Will concede a result before exploiting an opponent's injury."], {
      powers: ["deadly-elements","analyse-foe","elemental-maneuver","earth-armour","shield"],
      parry: 1,
      edges: ["mountain-stance","deadly-hurl","deadly-assault","combat-reflexes","iron-jaw","bending-mastery","redirect-energy"],
      signature: ["Crane's Landing","champion"],
      tactics: [
        "Start Balanced. When Vakka exposes their lead, use Crane’s Landing and Hurl at that rival.",
        "After Tazuko’s push, Hurl again next turn. If the other team closes, use Assault and have Vakka call the next target."
      ]
    }],
    ["Tazuko", "fire", "shooter", "Amber goggles, white ankle wraps, and a sprinter's stance. She likes making her own calls and accepts a fair loss.", ["proud","Won't abandon a fair challenge just because she can pass it off."], {
      powers: ["deadly-elements","analyse-foe","elemental-maneuver","quicken"],
      edges: ["forceful-elements","leg-work","deadly-hurl","quick","combat-reflexes"],
      tactics: [
        "Hurl from Offensive Stance at Jian’s target. Use Forceful Elements when it can push them off the last safe line.",
        "If Vakka is tied up, use Maneuver to make Jian’s target Vulnerable yourself."
      ]
    }],
    ["Vakka of the South", "water", "controller", "A short white braid and a dark blue jersey with pale cuffs. They remember old friends and check on them even across team lines.", ["loyal","Can be drawn away from a clean shot to help an old friend."], {
      powers: ["elemental-maneuver","boost-lower-trait","water-armour","relief"],
      edges: ["efficient-bending","bending-parry-and-riposte","quick","bolster"],
      tactics: [
        "Use Maneuver to expose the best joint target for Jian and Tazuko.",
        "If they are already exposed, use Intrusive Boost on Jian’s Shooting from Touch Range. If they reach you, choose a closer rival both teammates can still hit."
      ]
    }]
  ]],
  ["Solar Komodos", [
    ["Raezan Kaji", "fire", "runner", "A small sunburst is sewn into her jersey number. She talks fast and agrees to more public events than she can fit in.", ["driven","Keeps agreeing to publicity bouts she cannot safely fit in."], {
      powers: ["deadly-elements","quicken","elemental-maneuver","analyse-foe"],
      vigor: 12,
      edges: ["forceful-elements","leg-work","deadly-hurl","deadly-assault","dancing-stance","quick","iron-jaw"],
      signature: ["Sunline Press","close"],
      tactics: [
        "Open Offensive and push Ukuq’s Vulnerable target with Hurl and Forceful Elements.",
        "If the target closes, use Sunline Press with Assault. If they stay back, use Quicken to get another clear angle."
      ]
    }],
    ["Ukuq", "water", "controller", "Copper beads sit close against cropped hair. They check wet ground carefully before committing to a move.", ["cautious","Checks footing twice if the ring is wet."], {
      powers: ["elemental-maneuver","boost-lower-trait","water-armour","quicken"],
      edges: ["efficient-bending","bending-parry-and-riposte","quick","bolster","dodge"],
      tactics: [
        "Expose the rival Raezan can push nearest the edge.",
        "If the first target stays safe, use Intrusive Boost on Raezan’s Shooting from Touch Range and switch lanes with Deng."
      ]
    }],
    ["Deng Hao", "earth", "anchor", "A plain uniform with an old red sash and worn leather boots. He keeps to himself when sponsors come around.", ["enemy","A manufacturer's fixer has threatened to expose his old debts."], {
      powers: ["earth-armour","shield","elemental-maneuver","deadly-elements"],
      armor: 2,
      edges: ["mountain-stance","redirect-energy","block","deadly-assault","combat-reflexes"],
      tactics: [
        "Hold the other lane and redirect a melee attacker into Ukuq’s range.",
        "If rivals close around Raezan, make the nearest Vulnerable and hit them with Assault."
      ]
    }]
  ]],
  ["Whitecap Leviathans", [
    ["Issaluk", "water", "controller", "A white neck wrap, weathered cheeks, and a measured voice. They make time for reserves and don't raise their voice to hurry them.", ["obligation","Insists on giving two old reserves warmup time."], {
      powers: ["elemental-maneuver","boost-lower-trait","relief","water-armour"],
      edges: ["bending-parry-and-riposte","efficient-bending","combat-reflexes","dodge","reliable"],
      signature: ["Whitecap Recovery","recovery"],
      tactics: [
        "Draw the first volley. If Shaken or Stunned, use Whitecap Recovery before rolling to recover.",
        "Expose Yoona’s target with Maneuver. Use Intrusive Boost on Venzu’s Shooting from Touch Range if their best thrower stays back."
      ]
    }],
    ["Venzu Ishida", "fire", "shooter", "A red scarf, one clouded eye, and a shoulder brace that clicks. He is particular about which rail he starts beside.", ["one-eye","Struggles to judge distance beyond Short Range."], {
      powers: ["analyse-foe","deadly-elements","elemental-maneuver","quicken"],
      edges: ["leg-work","deadly-hurl","marksman","combat-reflexes"],
      tactics: [
        "Analyse their best thrower and stay within Short Range of Yoona’s target.",
        "When Yoona exposes a rival, hold still for Marksman and Hurl at them."
      ]
    }],
    ["Yoona Park", "earth", "anchor", "Tall and soft-footed, with close-cut hair and one knee pad tied with cord. She trusts rehearsed plans when the crowd gets loud.", ["hesitant","Favors a rehearsed line over an unexpected but stronger opening."], {
      powers: ["elemental-maneuver","earth-armour","deadly-elements","quicken"],
      edges: ["mountain-stance","redirect-energy","block","deadly-assault","dancing-stance"],
      tactics: [
        "Use Maneuver to expose the rival following Issaluk. Venzu shoots while they’re Vulnerable.",
        "If two rivals close together, start your counter in Defensive Stance and redirect the first melee attacker."
      ]
    }]
  ]],
  ["Celadon Dragons", [
    ["Ming Lan", "earth", "controller", "A green visor cracked down the middle and gloves patched at both thumbs. She explains plays patiently and refuses to call ones they haven't practiced.", ["stubborn","Rejects any play she cannot teach to the entire roster."], {
      powers: ["elemental-maneuver","boost-lower-trait","earth-armour","quicken"],
      edges: ["mountain-stance","redirect-energy","efficient-bending","combat-reflexes"],
      signature: ["Dragon Turn","footwork"],
      tactics: [
        "Use Maneuver to expose the rival Rei can push toward an edge.",
        "If they cover that lane, use Dragon Turn to shift across and call Luak onto a new rival."
      ]
    }],
    ["Rei Kazan", "fire", "runner", "Gold laces and a short cape they take off before the bout. They talk loudly and often forget the other corner can hear them.", ["big-mouth","Talks loudly enough for a nearby corner to hear the call."], {
      powers: ["deadly-elements","elemental-maneuver","quicken","analyse-foe"],
      edges: ["forceful-elements","dancing-stance","leg-work","deadly-hurl","quick"],
      tactics: [
        "Hurl from Offensive Stance at the rival Ming exposes. Use Forceful Elements to push them back.",
        "If they are still in the ring, use a hit’s dancing step to keep the lane for Luak."
      ]
    }],
    ["Luak", "water", "shooter", "A neat bun and a plain turquoise jersey. He is even-tempered and still makes time for village meetings.", ["obligation","Leaves early when the village assembly meets."], {
      powers: ["deadly-elements","analyse-foe","elemental-maneuver","boost-lower-trait"],
      edges: ["leg-work","deadly-hurl","marksman","combat-reflexes"],
      tactics: [
        "Use a stationary Hurl on Rei’s displaced target or switch when Ming calls it.",
        "If Ming spends the turn rotating, use Intrusive Boost on Rei’s Shooting from Touch Range before the next push."
      ]
    }]
  ]]
];
