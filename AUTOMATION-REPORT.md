# SWADE Pro-Bending automation report

Generated from the current authoring sources. The compendium databases were not rebuilt for this report.
Configured fields show what is present in the generated documents. The rule decisions record how the source rules are handled.

## Automated and assisted rules

| Rule | Status | Implementation | Source |
| --- | --- | --- | --- |
| Impede · Region, size and duration | automated | Better Templates configures Difficult Ground, area variants and expiration. | content/rulebook-audit.md, Techniques |
| Elemental Maneuver and Leg Work · Disarm | assisted | Disarm restricts Hurl and Assault. Active Leg Work replaces the restriction with the −1 bending roll and damage penalties. The separate Hands Disabled marker suppresses a duplicate penalty. | Avatar.md, Elemental Maneuver (lines 92–110) and Leg Work (lines 1445–1451) |
| Suffocate · Resistance and breath | assisted | The action requests opposed Vigor. The timed Better Effects restriction uses structured roll flags for techniques that require the mouth or nose. | Avatar.md, Suffocate (Earth lines 773–805, Water lines 1064–1097) |
| Blind · Sight penalty and recovery | assisted | Better Effects applies −2 or −4. A successful end-of-turn Vigor recovery removes one step and a raise clears the effect. Sight penalties exclude recovery. | Avatar.md, Blind (lines 252–274) |
| Blind · Strong and area options | assisted | Apply Blind selects one of four compendium effects. Strong sets −2 on the same lingering recovery. The cast sheet prices Medium and Large Blast at −1 and −2. | Avatar.md, Blind (lines 252–274) |
| Greater Blast, Greater Burst and Greater Damage Field · Heavy Weapon | automated | Better Templates sets Heavy Weapon on the damage behavior when the named Epic modifier is selected. Base dice and authored raise changes use the existing templates; the Damage Field epic variant uses 3d6. | Avatar.md, Blast, Burst and Damage Field (lines 454–550) |
| Burst · Small Cone and Push | assisted | The single free Small Cone option uses the authored shape replacement. Push costs −2 and posts the existing template instruction. | Avatar.md, Burst (lines 495–519) |
| Blast, Burst, Damage Field, Elemental Barrage, Veil and Boost / Lower Trait · Range | assisted | The cards display Spirit, Spirit × 2, Cone, Cone or Stream, or Self as specified. Existing template behavior determines area placement. | Avatar.md, named Techniques |
| Launch · Strong | assisted | Better Powers provides one −1 choice and keeps the cast reminder that triples distance. | Avatar.md, Launch (lines 332–352) |
| Awareness · Suppression and Range | assisted | Two Strong levels remain on the casting sheet. The existing Suppress macro applies the chosen lighting and cover changes for the chosen duration. Range is listed at −1. | Avatar.md, Awareness (lines 182–201) |
| Puppet · Resistance, timer and commands | assisted | Separate Earth and Water cards request opposed Vigor and offer the one-round or five-round marker. The original SWADE item retains its ID. | Avatar.md, Puppet (Earth lines 808–825, Water lines 1099–1116) |
| Barrier · Placement and structures | assisted | The action sizes straight walls and places circular enclosures. Better Templates manages eligible placement, attached walls, cover and expiration. | Avatar.md, Barrier (lines 148–180) |
| Advanced Elemental Manipulation · Sustain Surf | assisted | Sustain Surf rolls Bending and offers to disable the existing Surf effect on failure. Prone still disables Surf. The effect is reversible. | Avatar.md, Advanced Elemental Manipulation (lines 50–89) |
| Elemental Barrage · Sweep, exclusions and duration | assisted | Uses the configured cone, Agility and damage or duck choice. Moving extends the lateral sweep to 4″. Selective honors barrage-exempt. Lasting gives the template one round. | Avatar.md, Elemental Barrage (lines 591–611) |
| Nations · Hindrance grants | assisted | Nations grant the listed SWADE Hindrances at the specified severity. Sand Nomads and Swamp People use a native choice between Illiterate and All Thumbs. | Avatar.md, Nations (lines 2814–2947) |
| Pro-Bending roster · Combat rating and league matchups | assisted | Better Setting reads the prepared roster's native attacks, traits, defenses and initiative. The five league divisions use handpicked arena kits and same-tier forecasts with no CR overrides. | Better Setting, SWADE-NPC-Balance-Guide.md (10 December 2026) |
| Character creation and advancement | assisted | The original Setting Rules journal page now carries the character-creation text. Avatar Setup applies the starting Bending kit and supports the background’s Technique choices. | Avatar.md, Creation Rules (lines 3430–3457) |
| Quicken · Mercurial and Slow | assisted | Better Powers adds the Mercurial effect alongside Speed. Better Effects reduces total MAP by two while Speed is active. | Avatar.md, Quicken (lines 548–568) |
| Pro-Bending teams · Arena setup, follow-up and counters | assisted | Each team has three complementary loadouts with current embedded Techniques, league pads and readied elemental weapons. Better Powers handles No Power Points casts. Maneuver and Boost apply timed Better Effects. Each captain has a reusable Action with a scoped once-per-bout bonus. | Avatar.md, Elemental Maneuver, Boost/Lower Trait, Bending Stances and Stance Edges |
| Pro-Bending teams · Native initiative controls | automated | The matching options are stored directly in SWADE actor Initiative for league actors. The printed Edge or Hindrance remains on the sheet. The Tweaks checkbox controls initiative without a duplicate Active Effect. | SWADE, Quick, Level Headed and Hesitant |

## Manual, partial and blocked rules

| Rule | Status | Remaining work and reason | Source |
| --- | --- | --- | --- |
| Impede · Trappings and movement exceptions | manual | Eligibility depends on the trapping and how the token moves through the scene. | content/rulebook-audit.md, Techniques |
| Elemental Maneuver and Leg Work · Disarm | assisted | The player chooses raise benefits and spends an action to remove Disarm. Other injuries need the Hands Disabled effect because the system lacks a general hand-availability state. | Avatar.md, Elemental Maneuver (lines 92–110) and Leg Work (lines 1445–1451) |
| Suffocate · Resistance and breath | assisted | The GM checks which creatures need air, semi-aquatic timing, breath remaining, escape attempts, damage and Fatigue. The effect carries no breath clock and cannot infer airway trappings. | Avatar.md, Suffocate (Earth lines 773–805, Water lines 1064–1097) |
| Companion · Training and upkeep | manual | The setting leaves companion creation, training, maintenance and shared Bennies with the GM. | content/rulebook-audit.md, Setting Edges |
| Blind · Sight penalty and recovery | assisted | Attack and Notice rolls are recognized automatically. Tag other sight-dependent rolls requires-sight, or use no-sight-required when a task can be completed without vision. | Avatar.md, Blind (lines 252–274) |
| Blind · Strong and area options | assisted | Confirm affected creatures and use the Large cost from the modifier heading. The prose also says “+3” in power points and is inconsistent with the named penalty. | Avatar.md, Blind (lines 252–274) |
| Burst · Small Cone and Push | assisted | The GM resolves opposed Strength and movement because the result depends on the target’s Size and the path through the scene. | Avatar.md, Burst (lines 495–519) |
| Blast, Burst, Damage Field, Elemental Barrage, Veil and Boost / Lower Trait · Range | assisted | Check Touch eligibility when using Intrusive and select valid targets for standalone macros. Base damage stays on the user’s configured template rolls where supplied. | Avatar.md, named Techniques |
| Launch · Strong | assisted | The GM decides starting position, landing and the movement path. A fixed template cannot infer a destination. | Avatar.md, Launch (lines 332–352) |
| Awareness · Suppression and Range | assisted | The rule does not specify a base detection distance. The table adjudicates Range and circumstances that lack roll flags. | Avatar.md, Awareness (lines 182–201) |
| Puppet · Resistance, timer and commands | assisted | The GM judges whether a command risks harm to the target or someone they care about. Roll any harmful-command resistance and cancel that command or end control as indicated. | Avatar.md, Puppet (Earth lines 808–825, Water lines 1099–1116) |
| Barrier · Placement and structures | assisted | Bridge elevation, doors and keys, square or rectangular enclosures, hardness, armor, material choice and crossing damage depend on scene geometry and trappings. | Avatar.md, Barrier (lines 148–180) |
| Advanced Elemental Manipulation · Sustain Surf | assisted | The player decides when another action needs concentration or a damage event calls for this check. The GM can retain Surf pending a reroll. | Avatar.md, Advanced Elemental Manipulation (lines 50–89) |
| Elemental Barrage · Sweep, exclusions and duration | assisted | Mark the creatures to exclude before placing the template. End the area manually if the caster uses a reaction. | Avatar.md, Elemental Barrage (lines 591–611) |
| Nations · Hindrance grants | assisted | The player makes the choice. The GM adjudicates who counts as an Outsider. The attachment defines no separate setting-specific Hindrance documents. | Avatar.md, Nations (lines 2814–2947) |
| Pro-Bending roster · Combat rating and league matchups | assisted | The forecast uses fresh combatants, one attack action per turn and victory by incapacitation. Positioning, ring-outs, Support and coordinated plays can swing an actual bout. | Better Setting, SWADE-NPC-Balance-Guide.md (10 December 2026) |
| Character creation and advancement | assisted | 15 starting skill points and the separate free Technique and Social or Professional Edge per advance need a player’s choice and GM review. The core character sheet does not track these campaign awards as a separate entitlement. | Avatar.md, Creation Rules (lines 3430–3457) |
| Quicken · Mercurial and Slow | assisted | Slow still needs separate adjudication. Movement spends an action only on a raise, which depends on the actor’s declared action sequence. The GM checks Touch and manages recovery. | Avatar.md, Quicken (lines 548–568) |
| Pro-Bending teams · Arena setup, follow-up and counters | assisted | Choose targets and turn order, use Intrusive Boost at Touch Range, and choose End effect after the listed signature roll. Use SWADE's Support and reaction workflows. Resolve Forceful Elements movement and ring-outs on the map because the bout rules determine legal paths and scoring. | Avatar.md, Elemental Maneuver, Boost/Lower Trait, Bending Stances and Stance Edges |

## Existing rule audits

- [Pro-Bending Technique and Edge audit](content/rulebook-audit.md)
- [NPC benchmark and league matchups](content/npc-balance.md)

### Techniques

[Pro-Bending Technique and Edge audit](content/rulebook-audit.md)

| Technique | Foundry workflow | Table decision |
|---|---|---|
| Knacks | Cost-free reference. | Describe the minor use. |
| Basic Elemental Manipulation | Better Powers records Strong and Reaction. | Choose amount, shape, temperature, and Cushion outcome. |
| Advanced Elemental Manipulation | Area Protection places a Better Templates region that grants Vigor while inside. Protection uses selected hazard flags. Surf increases Pace and running and turns off on Prone. Sustain Surf rolls Bending and offers to end Surf on failure. | Choose hazard flags, transport conditions and when concentration needs a roll. Resolve Air Walk, Stride, Move, Sculpt and Weaken. |
| Elemental Maneuver | Opposed Agility against the cast total. Disarm restricts Hurl and Assault until removed with the action. Leg Work replaces that restriction with the listed −1 penalties. | Pick raise benefits and reaction movement. |
| Deadly Elements | Timed bonus to Hurl and Assault. Enhancement applies AP, a reach note, or temporary Heavy Weapon. | Pick attack and enhancement. |
| Analyse Foe | Paired Better Effects markers apply the target-specific +1. | Check concealed chi and reveal an eligible defense on a raise. |
| Barrier | Place Barrier starts at 5″. Size and a raise each double the wall length. Circle is also available. Better Templates handles attached walls, cover, range and expiry. | Use independent Foundry doors for Door. Handle bridge elevation, rectangular outlines, attackable segments, material Hardness and crossing damage as scene decisions. |
| Awareness | The macro applies timed Better Effects Suppress for the specified lighting and cover bands. Better Powers offers Range and two Strong options. | The rule gives no base detector range. Apply that judgment and identify obscuration penalties without flags. |
| Relief | Better Powers offers one-hour Numb and Numb (Raise) effects. | Choose one effect. For Recover, remove eligible conditions after checking their source. |
| Boost / Lower Trait | Trait picker, raise support, d12+ and Better Effects lingering recovery for Lower. | Choose Trait, outcome and Strong. |
| Blind | Uses the installed templates and corrected costs. Standard casts offer Better Powers effects. Use Apply Blind for Strong. Better Effects handles the −2/−4 sight penalties and Vigor recovery. | Choose affected targets and flag additional sight-dependent actions. Tag actions that work without vision as no-sight-required. |
| Manipulate Emotions | Better Powers tracks the modifier costs. | Decide which emotion, memory or belief changes and confirm eligibility. |
| Impede | Better Templates sets difficult terrain, variants and duration. | Check trappings and movement modes. |
| Launch | Better Powers records each modifier once and retains the Strong reminder. | Resolve the target, trajectory, opposed result and collision. |
| Tremor | Template and variants. Request Resistance posts an Agility roll against the cast total. | Select affected tokens. Apply the appropriate conditions and resolve Quake against structures. |
| Havoc | Existing template and Distracted effect. Request Resistance posts Strength at TN 4 with raise and Strong penalties. | Select affected targets. Add any airborne penalty, then move failed targets and resolve collision or Knocking. |
| Jet | Stream template and damage. Request Resistance posts opposed Agility with the raise penalty. | Select affected tokens, apply damage to failures, and adjudicate Thrower and Propulsive. |
| Detect / Conceal Chi | Better Powers lists Strong and extra time. | Choose mode and timer and determine what the bender can sense. |
| Elemental Vortex | Better Templates attaches the region, grants cover, lowers ranged damage, and processes damage at the placer's turn end. | Check concealment and adjudicate unusual positioning. |
| Blast and Burst | Uses the authored template damage and raise variants. The Epic modifiers replace the base damage behavior with one Heavy Weapon packet. Burst has one free Small Cone and prices Push at −2. | Check targets and adjudicate Push movement. |
| Elemental Tunnel | Better Powers records Greater Tunnel. | Decide where the tunnel goes and whether it remains open. |
| Damage Field | Uses the authored Better Templates damage and duration. The Epic modifier sets Heavy Weapon on its 3d6 packet. | Review placement and which tokens qualify. |
| Quicken | Better Powers links the timed Speed effects and optional Mercurial MAP reduction. | Decide which mode or target qualifies. Adjudicate Slow movement, the action cost on a raise, and recovery. |
| Veil | Preserves the installed Better Templates cover. | Resolve dense obscuration and special senses. |
| Elemental Barrage | Medium Cone with the existing Agility, ducking choice and damage. | Moving permits 4″ of lateral sweep. Mark the targets Selective excludes with barrage-exempt. Remove the Lasting region if the caster uses a reaction before the next turn. |
| Advanced Earth Manipulation | Updated cast cost and rule text. | Resolve earth shaping, wall access and evidence. |
| Shelter (Earth) and Shelter (Water) | Template and timed region. | Track the walls, openings, Hardness and material properties. |
| Seismic Sense | Better Powers records the range options. | Determine eligible surfaces and information. |
| Armour in Earth, Armour in Ice, Shield | Retains the installed Better Powers effect assignments. | Check any alternate trapping and its material properties. |
| Entangle (Earth) and Entangle (Water) | Better Templates handles the area resistance and resulting effects. Better Effects handles configured lingering damage. | Resolve single-target casts and breaking the structure separately. |
| Move (Earth) and Move (Water) | Better Powers records the selected options. | Resolve Fling, destination and opposed movement. |
| Suffocate (Earth) and Suffocate (Water) | Request Resistance posts opposed Vigor. The timed effect restricts rolls flagged requires-mouth or requires-nose. | Apply only on a failed resistance. Track breath, escape, Fatigue, immunity and damage manually. |
| Puppet (Earth) and Puppet (Water) | Request Resistance posts opposed Vigor. Better Powers offers a timed Puppet marker. | Check eligibility and commands. Roll resistance to harmful commands and remove control when it breaks. |
| Fan the Flames | Better Powers records the modifiers and recognized duration. | Decide which flames or hazards are affected. |
| Healing and Accelerated Recovery | Treat Patient reuses the cast. The standalone macros work from the hotbar. Recovery immunity lives on the target's effect. | Confirm treatment time and eligibility. |
| Paralysis | Better Powers offers the existing Pace effect. Request Resistance posts opposed Vigor. | Resolve action restrictions and recovery. |
| Water Bubble | Sustain Bubble rolls Bending on demand. | Handle affected breathing, movement and concentration consequences. |
| Banish | Better Powers tracks area costs. | Check spirit eligibility, resistance, damage and banishment. |

### Setting Edges

[Pro-Bending Technique and Edge audit](content/rulebook-audit.md)

| Edge | Automation and table decisions |
|---|---|
| Berserk | The optional effect changes Strength, Toughness, ignored Wounds, Parry and eligible damage. Resolve Smarts entry and exit, forced Wild Attacks, nearest-ally hits and Fatigue at the table. |
| Experienced Healer | Better Effects adds +2 to Healing. The treatment macros ignore the patient Wound penalty. |
| Shadow Training | Uses element flags for opposed rolls and Toughness. Martial Bending checks its Parry benefit. Other attacks need a Parry adjustment. |
| Faith's Favoured | Better Effects uses the Face and Joker flags on Technique rolls. |
| Bending Mastery | Tag one Technique mastered-technique-2 or two mastered-technique-1 to apply the listed bonuses. |
| Extra Effort and Chakra Drain | Optional effects supply +2 and +4 to an eligible Technique roll with sufficient penalties. Disable after the roll and account for the Fatigue or Wound. |
| Leg Work | Updates Hurl range, counts reach for Martial Bending, and applies the −1 while Disarmed. Use the Hands Disabled effect for other causes. |
| Hurler | Both Assault weapons gain mixed melee and ranged use at 3/6/12. |
| Deadly Hurl, Fatal Hurl and Deadly Assault | Existing weapon damage changes apply in either hand. Fatal Hurl takes priority. |
| Close Combat Specialist | Martial Bending includes its Parry bonus and exemption from Vulnerable. |
| Elemental Onslaught | The Same Target marker reduces MAP in Offensive Stance. Judge whether the actions qualify. |
| Mountain Stance | Defensive armor and the flagged forced movement roll bonus. |
| Unleash Elements | Optional effect applies Vulnerable, extra damage and the resistance penalty through the next turn. |
| Hampering Stance | The marked departing target enables the Offensive bonus. Resolve Defensive movement checks at the table. |
| Turtle Shell | The ranged penalty uses Defensive Stance and Defending. |
| Sandbending, Mudbending and Pigmentbending | Toggle to apply the appropriate +1 to Veil or Impede, or to Blind or Disguise. |
| Metalbending | Adds +2 AP to elemental weapons. Resolve structure Hardness and Hook manually. |
| Glassbending and Crystalbending | The material effects add damage and, for crystal, AP. Set crystal armor and structure Hardness at the table. |
| Ice Claws | Toggle +1 AP. Handle ammunition, climbing and unloaded hands manually. |
| Icebending | Toggle +1 Technique damage. Handle structural Hardness and material resistances manually. |
| Lightningbending | Toggle Heavy Weapon and AP. Applies +2 to hit targets flagged metallic. Handle Slow Cast and extra damage dice manually. |
| Blue Flames | Toggle +2 AP for Fire attacks. Increase the damage dice at resolution. |
| Bonebending, Bloodbending and Spiritbending | Link to the unlocked Techniques and Avatar Setup checks prerequisites. Resolve the full moon and special spirit uses at the table. |
| Companion | Create the companion and manage training, maintenance and shared Bennies at the table. |
| Lightning Reflexes and Efficient Bending | Track free activation and timing limits at the table. |
| Epic Bending | The cast sheet labels Epic options. Check eligibility. |
| Channeling Mastery and Concentration Mastery | Set the timer and maintenance penalty or use the normal Preparation control after the required action. |
| Careful Bending | Use the placer's exclusion in applicable templates and adjudicate the optional Benny for Backlash. |
| Chakra Overflow | Adjust the penalties and handle a failed cast’s Backlash at the table. |
| Elemental Crush and Explosive Bending | Resolve landing, area, secondary attack, push and splash outcomes at the table. |
| Rock Gloves | Set the glove mode, hand ammunition, and Parry. Adjudicate the called shots. |
| Attack is the Best Defense and Sweeping Techniques | Pick the qualifying action and targets. Resolve the push, resistance, damage and ring template. |
| Fluid Stance | Use the stance macro. Track reactions and MAP manually. |
| Forceful Elements and Pummeling Strikes | Use the qualifying hit, location or Wound to decide resistance, push, conditions and recovery. |
| Dancing Stance | Move the token after a qualifying result. |
| Redirect Energy, Bending Parry and Riposte, Dampening Parry, Reflecting Parry | Resolve the reaction and its specific hit or opposed result, Vulnerable status and armor at the table. |
| Additional Techniques | Select three eligible Techniques and drag them onto the sheet. |
| Lavabending, Heatbending, Combustionbending, Plasmabending, Plantbending | Resolve special damage dice, hazard and structural changes when the relevant material or trigger is present. |

### League teams

[NPC benchmark and league matchups](content/npc-balance.md)

| Division | Team | Captain | Strength | Win range |
|---|---|---|---:|---:|
| Low | Canal Eels | Nanuq | 1.12 | 48–49% |
| Low | Cinder Moths | Aseno Hase | 1.12 | 52–53% |
| Low | Harbor Kites | Aputik | 1.15 | 47–51% |
| Low | Tin Badgermoles | Ren Qiao | 1.09 | 47–51% |
| Mid | Brass Beetles | Baijin | 2.16 | 49–53% |
| Mid | Kiln Hounds | Sazana Mori | 2.18 | 47–51% |
| Mid | Lotus Otters | Tullik | 2.24 | 51–52% |
| Mid | Stonegull Flyers | Dai Lin | 2.21 | 49–49% |
| High | Basalt Jackals | Oren Tsai | 4.25 | 52–58% |
| High | Jade Ferrymen | Kuan Peng | 3.84 | 46–57% |
| High | Moonpool Rays | Nuvak of the North | 3.47 | 39–43% |
| High | Saffron Mantises | Azuna Hayase | 4.03 | 48–61% |
| Pro | Crimson Herons | Rin Arai | 5.56 | 54–59% |
| Pro | Iron Terrapins | Goro Zheng | 5.26 | 46–57% |
| Pro | Lantern Wolves | Zairen Inoue | 5.13 | 41–44% |
| Pro | Pearl Breakers | Arnaq | 5.29 | 45–56% |
| Super Pro | Celadon Dragons | Ming Lan | 6.71 | 39–44% |
| Super Pro | Obsidian Cranes | Jian Zhen | 7.08 | 52–61% |
| Super Pro | Solar Komodos | Raezan Kaji | 6.56 | 48–60% |
| Super Pro | Whitecap Leviathans | Issaluk | 6.64 | 41–56% |

### Arena playbook

[NPC benchmark and league matchups](content/npc-balance.md)

| Tier | Team | Setup → follow-up | If the setup fails |
|---|---|---|---|
| Low | Canal Eels | Nanuq exposes a rival. Kezan throws at them. Tao Ren holds the middle. | Throw at the nearest rival while Tao holds. |
| Low | Cinder Moths | Yuka Supports Bao. Bao Distracts a rival. Aseno uses Porchlight Feint on that rival. | Yuka uses Maneuver to give Aseno a Vulnerable target. |
| Low | Tin Badgermoles | Ren holds the middle. Yori pushes a rival with Forceful Elements. Ikkat hits the displaced rival. | Ikkat shoots whoever tries to get around Ren. |
| Low | Harbor Kites | Aputik boosts Kazumi’s Shooting. Yun-Seo exposes her target. Kazumi throws. | Aputik joins Kazumi’s volley while Yun-Seo Defends. |
| Mid | Kiln Hounds | Sazana pushes on the outside. Hamu exposes that rival. Jianhua covers the inside and follows up. | Jianhua exposes the rival if Hamu has yet to act. Sazana can use Kiln Rush if they close. |
| Mid | Brass Beetles | Baijin draws shots. Amka exposes the nearest threat. Azan takes a stationary Marksman shot. | Azan stays at range and Analyses the new lead. |
| Mid | Lotus Otters | Tullik Supports and clears conditions with Bolster. Wen trades near the middle. Akemi shoots the rival engaging Wen. | Akemi switches to anyone pressing Tullik. |
| Mid | Stonegull Flyers | Ivalu exposes a rival. Dai takes Gull’s Dive. Shinra covers the space in front of Dai. | Ivalu rotates to cover Dai if rivals close first. |
| High | Jade Ferrymen | Kuan braces in the middle. Sialuk exposes the flanker. Enzo hits from a stationary position. | Sialuk boosts Enzo at Touch Range so he can take a longer shot. |
| High | Saffron Mantises | Ke redirects a melee attacker into Azuna’s reach. Azuna threatens the counter if the attacker then misses her. | Ke exposes a ranged rival for Saaniq. Azuna uses Forceful Elements when opponents stay wide. |
| High | Moonpool Rays | Nuvak uses Moonpool Sweep to expose a rival within both throwers’ reach. Xiulan and Zerika focus their Hurls. | Nuvak boosts Xiulan if they spread out. Zerika covers any lane the rivals leave open. |
| High | Basalt Jackals | Narik exposes a rival. Oren uses Jackal’s Mark. Miri follows with Forceful Elements from another angle. | Oren Analyses the lead and calls Miri onto that rival. |
| Pro | Lantern Wolves | Ikana exposes the lead or boosts Zairen’s Shooting. Zairen focuses repeated Hurls with Elemental Onslaught. | Han redirects an adjacent melee attacker or exposes a new target if Ikana is pinned. |
| Pro | Pearl Breakers | Shu Distracts the lead. Arnaq uses Breakwater Turn to make them Vulnerable. Meiko hits from the side and pushes. | If the rival gets clear, keep the team together and switch to Shu’s nearest target. |
| Pro | Iron Terrapins | Goro braces and redirects melee pressure. Sialiq exposes the lead. Kiraza Analyses and fires through the cleared lane. | If Goro is exposed, Sialiq Supports him with Bolster. Kiraza uses Marksman against a team that stays wide. |
| Pro | Crimson Herons | Rin changes angles and pushes. Ituq hits the displaced rival. Kai-An uses Maneuver to protect or reclaim Rin’s lane. | Ituq Analyses the rival cutting Rin off. Kai-An sets up a new shot. |
| Super Pro | Obsidian Cranes | Vakka exposes the target or boosts Jian. Jian uses Crane’s Landing. Tazuko uses Forceful Elements to push the same rival off their last safe line. | Tazuko can expose a target herself. Jian can fight at close range while Vakka calls the next target. |
| Super Pro | Solar Komodos | Ukuq exposes a rival near the edge. Raezan pushes from Offensive Stance. Deng controls the other lane and redirects eligible melee attackers. | Ukuq boosts Raezan at Touch Range and switches lanes with Deng. Raezan can use Sunline Press if a rival closes. |
| Super Pro | Whitecap Leviathans | Issaluk draws the first volley. Yoona exposes the rival following up. Venzu takes a prepared Marksman shot. | Issaluk can expose a replacement target or boost Venzu against a distant rival. Yoona can redirect the close attacker. |
| Super Pro | Celadon Dragons | Ming exposes a rival. Rei pushes and steps to keep the angle. Luak takes a stationary Hurl. | Ming uses Dragon Turn to change lanes. Luak covers the new target or boosts Rei at Touch Range. |


## Validation

Local compendium IDs, references and declared flag modules passed.

## Configured mechanics by document

A document without detected fields may still be handled by setting scripts. Rule decisions and the linked audits document those workflows.
| Compendium | Document | Configured mechanics |
| --- | --- | --- |
| techniques | Knacks | Native power stats, Better Effects flags |
| techniques | Basic Elemental Manipulation | Native power stats, Power modifiers or raises, Better Effects flags |
| techniques | Advanced Elemental Manipulation | Native power stats, Additional actions, Power modifiers or raises, Template placement and region automation, Better Effects flags |
| techniques | Elemental Maneuver | Native power stats, Additional actions, Better Effects flags |
| techniques | Deadly Elements | Native power stats, Additional actions, Power modifiers or raises, Better Effects flags |
| techniques | Analyse Foe | Native power stats, Additional actions, Power modifiers or raises, Better Effects flags |
| techniques | Barrier | Native power stats, Additional actions, Power modifiers or raises, Template placement and region automation, Better Effects flags |
| techniques | Awareness | Native power stats, Additional actions, Power modifiers or raises, Better Effects flags |
| techniques | Relief | Native power stats, Power modifiers or raises, Base or raised power effects, Better Effects flags |
| techniques | Boost/Lower Trait | Native power stats, Additional actions, Power modifiers or raises, Better Effects flags |
| techniques | Blind | Native power stats, Additional actions, Power modifiers or raises, Base or raised power effects, Template placement and region automation, Better Effects flags |
| techniques | Manipulate Emotions | Native power stats, Power modifiers or raises, Better Effects flags |
| techniques | Impede | Native power stats, Power modifiers or raises, Template placement and region automation, Better Effects flags |
| techniques | Launch | Native power stats, Power modifiers or raises, Better Effects flags |
| techniques | Tremor | Native power stats, Additional actions, Power modifiers or raises, Template placement and region automation, Better Effects flags |
| techniques | Havoc | Native power stats, Additional actions, Power modifiers or raises, Base or raised power effects, Template placement and region automation, Better Effects flags |
| techniques | Jet | Native power stats, Additional actions, Power modifiers or raises, Template placement and region automation, Better Effects flags |
| techniques | Detect/Conceal Chi | Native power stats, Power modifiers or raises, Better Effects flags |
| techniques | Elemental Vortex | Native power stats, Template placement and region automation, Better Effects flags |
| techniques | Blast | Native power stats, Power modifiers or raises, Template placement and region automation, Better Effects flags |
| techniques | Elemental Tunnel | Native power stats, Power modifiers or raises, Better Effects flags |
| techniques | Burst | Native power stats, Power modifiers or raises, Template placement and region automation, Better Effects flags |
| techniques | Damage Field | Native power stats, Power modifiers or raises, Template placement and region automation, Better Effects flags |
| techniques | Quicken | Native power stats, Power modifiers or raises, Base or raised power effects, Better Effects flags |
| techniques | Veil | Native power stats, Power modifiers or raises, Template placement and region automation, Better Effects flags |
| techniques | Elemental Barrage | Native power stats, Power modifiers or raises, Template placement and region automation, Better Effects flags |
| techniques | Advanced Earth Manipulation | Native power stats, Better Effects flags |
| techniques | Shelter (Earth) | Native power stats, Power modifiers or raises, Template placement and region automation, Better Effects flags |
| techniques | Seismic Sense | Native power stats, Power modifiers or raises, Better Effects flags |
| techniques | Armour in Earth | Native power stats, Power modifiers or raises, Base or raised power effects, Better Effects flags |
| techniques | Entangle (Earth) | Native power stats, Power modifiers or raises, Template placement and region automation, Better Effects flags |
| techniques | Shield | Native power stats, Power modifiers or raises, Base or raised power effects, Better Effects flags |
| techniques | Move (Earth) | Native power stats, Power modifiers or raises, Better Effects flags |
| techniques | Suffocate (Earth) | Native power stats, Additional actions, Power modifiers or raises, Base or raised power effects, Better Effects flags |
| techniques | Puppet (Earth) | Native power stats, Additional actions, Power modifiers or raises, Base or raised power effects, Better Effects flags |
| techniques | Fan the Flames | Native power stats, Power modifiers or raises, Better Effects flags |
| techniques | Healing | Native power stats, Additional actions, Power modifiers or raises, Better Effects flags |
| techniques | Accelerated Recovery | Native power stats, Additional actions, Power modifiers or raises, Better Effects flags |
| techniques | Paralysis | Native power stats, Additional actions, Power modifiers or raises, Base or raised power effects, Better Effects flags |
| techniques | Shelter (Water) | Native power stats, Power modifiers or raises, Template placement and region automation, Better Effects flags |
| techniques | Armour in Ice | Native power stats, Power modifiers or raises, Base or raised power effects, Better Effects flags |
| techniques | Entangle (Water) | Native power stats, Power modifiers or raises, Template placement and region automation, Better Effects flags |
| techniques | Water Bubble | Native power stats, Additional actions, Power modifiers or raises, Better Effects flags |
| techniques | Banish | Native power stats, Power modifiers or raises, Better Effects flags |
| techniques | Move (Water) | Native power stats, Power modifiers or raises, Better Effects flags |
| techniques | Suffocate (Water) | Native power stats, Additional actions, Power modifiers or raises, Base or raised power effects, Better Effects flags |
| techniques | Puppet (Water) | Native power stats, Additional actions, Power modifiers or raises, Base or raised power effects, Better Effects flags |
| techniques | Puppet | Native power stats, Additional actions, Power modifiers or raises, Better Effects flags |
| backgrounds | Earthbending | Better Effects flags, Active Effect changes or statuses, Conditional Better Effects rules |
| backgrounds | Firebending | Better Effects flags |
| backgrounds | Waterbending | Better Effects flags |
| stances | Defensive Stance | Active Effect changes or statuses, Better Effects flags, Conditional Better Effects rules |
| stances | Balanced Stance | Better Effects flags |
| stances | Offensive Stance | Active Effect changes or statuses, Better Effects flags, Conditional Better Effects rules |
| edges | Berserk | None detected |
| edges | Experienced Healer | Active Effect changes or statuses, Conditional Better Effects rules |
| edges | Shadow Training | Active Effect changes or statuses, Conditional Better Effects rules |
| edges | Companion | None detected |
| edges | Faith's Favoured | Active Effect changes or statuses, Conditional Better Effects rules |
| edges | Lightning Reflexes | None detected |
| edges | Bending Mastery | Active Effect changes or statuses, Conditional Better Effects rules |
| edges | Epic Bending | None detected |
| edges | Channeling Mastery | None detected |
| edges | Concentration Mastery | None detected |
| edges | Careful Bending | None detected |
| edges | Extra Effort | Active Effect changes or statuses, Conditional Better Effects rules |
| edges | Chakra Drain | Active Effect changes or statuses, Conditional Better Effects rules |
| edges | Elemental Crush | None detected |
| edges | Chakra Overflow | None detected |
| edges | Efficient Bending | None detected |
| edges | Rock Gloves | None detected |
| edges | Attack is the best Defense | None detected |
| edges | Sweeping Techniques | None detected |
| edges | Explosive Bending | None detected |
| edges | Ice Claws | Active Effect changes or statuses, Conditional Better Effects rules |
| edges | Leg Work | Active Effect changes or statuses, Better Effects flags |
| edges | Hurler | Active Effect changes or statuses |
| edges | Deadly Hurl | Active Effect changes or statuses |
| edges | Fatal Hurl | Active Effect changes or statuses |
| edges | Deadly Assault | Active Effect changes or statuses |
| edges | Close Combat Specialist | None detected |
| edges | Fluid Stance | None detected |
| edges | Elemental Onslaught | Active Effect changes or statuses, Conditional Better Effects rules |
| edges | Forceful Elements | None detected |
| edges | Pummeling Strikes | None detected |
| edges | Mountain Stance | Active Effect changes or statuses, Conditional Better Effects rules |
| edges | Unleash Elements | None detected |
| edges | Hampering Stance | Active Effect changes or statuses, Conditional Better Effects rules |
| edges | Turtle Shell | Active Effect changes or statuses, Conditional Better Effects rules |
| edges | Dancing Stance | None detected |
| edges | Redirect Energy | None detected |
| edges | Bending Parry and Riposte | None detected |
| edges | Dampening Parry | None detected |
| edges | Reflecting Parry | None detected |
| edges | Additional Techniques | None detected |
| edges | Sandbending | Active Effect changes or statuses, Conditional Better Effects rules |
| edges | Metalbending | Active Effect changes or statuses, Conditional Better Effects rules |
| edges | Glassbending | Active Effect changes or statuses, Conditional Better Effects rules |
| edges | Crystalbending | Active Effect changes or statuses, Conditional Better Effects rules |
| edges | Lavabending | None detected |
| edges | Pigmentbending | Active Effect changes or statuses, Conditional Better Effects rules |
| edges | Mudbending | Active Effect changes or statuses, Conditional Better Effects rules |
| edges | Bonebending | None detected |
| edges | Lightningbending | Active Effect changes or statuses, Conditional Better Effects rules |
| edges | Heatbending | None detected |
| edges | Combustionbending | None detected |
| edges | Plasmabending | None detected |
| edges | Blue Flames | Active Effect changes or statuses, Conditional Better Effects rules |
| edges | Plantbending | None detected |
| edges | Bloodbending | None detected |
| edges | Spiritbending | None detected |
| edges | Icebending | Active Effect changes or statuses, Conditional Better Effects rules |
| nations | Earth Kingdom | Embedded item grants, Active Effect changes or statuses |
| nations | Fire Nation | Embedded item grants, Active Effect changes or statuses |
| nations | Water Tribe | Embedded item grants, Active Effect changes or statuses, Conditional Better Effects rules |
| nations | Swamp People | Embedded item grants, Active Effect changes or statuses |
| nations | Sand Nomads | Embedded item grants, Active Effect changes or statuses |
| nations | Republican | None detected |
| bending-kit | Athletics | None detected |
| bending-kit | Eloquence | None detected |
| bending-kit | Intimidation | None detected |
| bending-kit | Science | None detected |
| bending-kit | Academics | None detected |
| bending-kit | Riding | None detected |
| bending-kit | Boating | None detected |
| bending-kit | Knowledge | None detected |
| bending-kit | Notice | None detected |
| bending-kit | Performance | None detected |
| bending-kit | Healing | None detected |
| bending-kit | Sleight of Hand | None detected |
| bending-kit | Shooting | None detected |
| bending-kit | Stealth | None detected |
| bending-kit | Survival | None detected |
| bending-kit | Vehicles | None detected |
| bending-kit | Fighting | None detected |
| bending-kit | Common Knowledge | None detected |
| bending-kit | Language | None detected |
| bending-kit | Workshop | None detected |
| bending-kit | Bending | None detected |
| bending-kit | Fire Hurl | Native weapon stats, Better Effects flags, Gear storage or natural weapon metadata |
| bending-kit | Fire Hurl (Off-Hand) | Native weapon stats, Better Effects flags, Gear storage or natural weapon metadata |
| bending-kit | Fire Assault | Native weapon stats, Better Effects flags, Gear storage or natural weapon metadata |
| bending-kit | Fire Assault (Off-Hand) | Native weapon stats, Better Effects flags, Gear storage or natural weapon metadata |
| bending-kit | Water Hurl | Native weapon stats, Better Effects flags, Gear storage or natural weapon metadata |
| bending-kit | Water Hurl (Off-Hand) | Native weapon stats, Better Effects flags, Gear storage or natural weapon metadata |
| bending-kit | Water Assault | Native weapon stats, Better Effects flags, Gear storage or natural weapon metadata |
| bending-kit | Water Assault (Off-Hand) | Native weapon stats, Better Effects flags, Gear storage or natural weapon metadata |
| bending-kit | Earth Hurl | Native weapon stats, Better Effects flags, Gear storage or natural weapon metadata |
| bending-kit | Earth Hurl (Off-Hand) | Native weapon stats, Better Effects flags, Gear storage or natural weapon metadata |
| bending-kit | Earth Assault | Native weapon stats, Better Effects flags, Gear storage or natural weapon metadata |
| bending-kit | Earth Assault (Off-Hand) | Native weapon stats, Better Effects flags, Gear storage or natural weapon metadata |
| effects | Bending Backlash | None detected |
| effects | Martial Bending | None detected |
| effects | Leg Work: Hands Disabled | Active Effect changes or statuses, Better Effects flags, Conditional Better Effects rules |
| effects | Elemental Onslaught: Same Target | Better Effects flags |
| effects | Water Tribe: Resist Cold | Better Effects flags |
| effects | Earthbending: Resist Forced Movement | Better Effects flags |
| effects | Turtle Shell: Defending | Better Effects flags |
| effects | Unleash Elements | Active Effect changes or statuses, Conditional Better Effects rules |
| effects | Leaving a Threat Zone | Better Effects flags |
| effects | Berserk (Avatar) | Active Effect changes or statuses, Conditional Better Effects rules |
| effects | Deadly Elements | Active Effect changes or statuses, Conditional Better Effects rules |
| effects | Deadly Elements (Raise) | Active Effect changes or statuses, Conditional Better Effects rules |
| effects | Armour in Earth: Invulnerable | Active Effect changes or statuses, Conditional Better Effects rules |
| effects | Armour in Earth (Raise) | Active Effect changes or statuses |
| effects | Armour in Ice | Active Effect changes or statuses, Better Effects flags |
| effects | Armour in Ice (Raise) | Active Effect changes or statuses, Better Effects flags |
| effects | Havoc: Distracted | Active Effect changes or statuses |
| effects | Relief: Numb | Active Effect changes or statuses |
| effects | Relief: Numb (Raise) | Active Effect changes or statuses |
| effects | Elemental Vortex | Active Effect changes or statuses, Conditional Better Effects rules |
| effects | Paralysis | Active Effect changes or statuses |
| effects | Quicken: Speed | Active Effect changes or statuses |
| effects | Quicken: Speed (Raise) | Active Effect changes or statuses |
| effects | Quicken: Mercurial | Active Effect changes or statuses, Conditional Better Effects rules |
| effects | Suffocate (Earth) | Active Effect changes or statuses |
| effects | Puppet (Earth) | None detected |
| effects | Suffocate (Water) | Active Effect changes or statuses |
| effects | Puppet (Water) | None detected |
| effects | Elemental Surf | Active Effect changes or statuses |
| effects | Blind (Raise) | Active Effect changes or statuses, Conditional Better Effects rules |
| effects | Armour in Ice (Raise) | Active Effect changes or statuses, Conditional Better Effects rules |
| effects | Reduced Blindness | None detected |
| effects | Effect: Shield Technique (Medium) | Active Effect changes or statuses, Conditional Better Effects rules |
| effects | Armour in Earth | Active Effect changes or statuses, Conditional Better Effects rules |
| effects | Effect: Shield Technique (Small) | Active Effect changes or statuses, Conditional Better Effects rules |
| effects | Awareness | None detected |
| effects | Strong Blind | Active Effect changes or statuses, Conditional Better Effects rules |
| effects | Armour in Earth (Raise) | Active Effect changes or statuses, Conditional Better Effects rules |
| effects | Armour in Ice | Active Effect changes or statuses, Conditional Better Effects rules |
| effects | Effect: Shield Technique (Large) | Active Effect changes or statuses, Conditional Better Effects rules |
| effects | Blind | Active Effect changes or statuses, Conditional Better Effects rules |
| effects | Armour in Ice: Invulnerable | Active Effect changes or statuses, Conditional Better Effects rules |
| effects | Strong Blind (Raise) | Active Effect changes or statuses, Conditional Better Effects rules |
| macros | Avatar Setup | Macro command |
| macros | Change Bending Stance | Macro command |
| macros | Review Martial Bending | Macro command |
| macros | Sustain Water Bubble | Macro command |
| macros | Mundane Healing | Macro command |
| macros | Waterbending Healing | Macro command |
| macros | Accelerated Recovery | Macro command |
| macros | Avatar World Settings | Macro command |
| macros | Use Signature Action | Macro command |
| macros | End Signature Effect | Macro command |
| macros | Reset Signature Action | Macro command |
| macros | Boost / Lower Trait | Macro command |
| macros | Deadly Elements | Macro command |
| macros | Elemental Maneuver | Macro command |
| macros | Elemental Protection | Macro command |
| macros | Area Protection | Macro command |
| macros | Elemental Surf | Macro command |
| macros | Sustain Surf | Macro command |
| macros | Analyse Foe | Macro command |
| macros | Awareness | Macro command |
| macros | Resolve Bending Area | Macro command |
| macros | Resolve Avatar Technique | Macro command |
| macros | Detach Template | Macro command |
| rules | Avatar: Pro-Bending | None detected |
| pro-benders | Nanuq | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Tao Ren | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Additional actions, Native armor or shield stats |
| pro-benders | Kezan | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Native armor or shield stats |
| pro-benders | Aseno Hase | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Native armor or shield stats |
| pro-benders | Yuka of the North | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Bao | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Ren Qiao | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Additional actions, Native armor or shield stats |
| pro-benders | Ikkat | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Native armor or shield stats |
| pro-benders | Yori | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Native armor or shield stats |
| pro-benders | Aputik | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Yun-Seo Min | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Additional actions, Native armor or shield stats |
| pro-benders | Kazumi | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Native armor or shield stats |
| pro-benders | Sazana Mori | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Additional actions, Native armor or shield stats |
| pro-benders | Jianhua Xu | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Additional actions, Native armor or shield stats |
| pro-benders | Hamu | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Baijin | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Additional actions, Native armor or shield stats |
| pro-benders | Azan Kaji | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Native armor or shield stats |
| pro-benders | Amka of Whale Harbor | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Tullik | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Additional actions, Native armor or shield stats |
| pro-benders | Akemi Tada | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Native armor or shield stats |
| pro-benders | Wen Qing | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Additional actions, Native armor or shield stats |
| pro-benders | Dai Lin | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Native armor or shield stats |
| pro-benders | Ivalu | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Shinra | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Native armor or shield stats |
| pro-benders | Kuan Peng | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Additional actions, Native armor or shield stats |
| pro-benders | Sialuk | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Enzo Mori | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Azuna Hayase | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Ke Duan | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Additional actions, Native armor or shield stats |
| pro-benders | Saaniq | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Nuvak of the North | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Xiulan | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Zerika Ito | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Oren Tsai | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Miri Nakano | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Narik | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Additional actions, Native armor or shield stats |
| pro-benders | Zairen Inoue | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Ikana | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Han Ji-Won | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Additional actions, Native armor or shield stats |
| pro-benders | Arnaq | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Shu Lian | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Additional actions, Native armor or shield stats |
| pro-benders | Meiko | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Goro Zheng | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Additional actions, Native armor or shield stats |
| pro-benders | Kiraza Naho | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Sialiq | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Rin Arai | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Additional actions, Native armor or shield stats |
| pro-benders | Ituq | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Kai-An Zhen | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Additional actions, Native armor or shield stats |
| pro-benders | Jian Zhen | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats, Active Effect changes or statuses |
| pro-benders | Tazuko | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Vakka of the South | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Raezan Kaji | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Ukuq | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Deng Hao | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Additional actions, Native armor or shield stats |
| pro-benders | Issaluk | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Venzu Ishida | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Yoona Park | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Ming Lan | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Rei Kazan | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Luak | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Native armor or shield stats |
| pro-benders | Qannik of Whale Harbor | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects |
| pro-benders | Jae-Sun Ryu | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Template placement and region automation, Additional actions, Native armor or shield stats |
| pro-benders | Nozami | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Template placement and region automation, Additional actions, Base or raised power effects |
| pro-benders | Akiak | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Additional actions |
| pro-benders | Yin-Hua Wen | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Template placement and region automation |
| pro-benders | Azemi Takara | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Template placement and region automation, Additional actions |
| pro-benders | Minik | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Template placement and region automation, Additional actions |
| pro-benders | Woon Hae-Jin | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Template placement and region automation |
| pro-benders | Zanro | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Template placement and region automation |
| pro-benders | Kassiq of Seal Bay | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Template placement and region automation, Base or raised power effects |
| pro-benders | Lin-Qiao Sun | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Template placement and region automation, Additional actions |
| pro-benders | Ayazu Senda | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Template placement and region automation, Base or raised power effects, Native armor or shield stats |
| pro-benders | Police Officer | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Template placement and region automation, Base or raised power effects, Additional actions, Native armor or shield stats |
| pro-benders | Police Sergeant | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Template placement and region automation, Base or raised power effects, Native armor or shield stats |
| pro-benders | Detective | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Template placement and region automation |
| pro-benders | Chief of Police — Seiran Toma | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Template placement and region automation, Base or raised power effects, Native armor or shield stats, Additional actions |
| pro-benders | Triad Corner Lookout | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Template placement and region automation, Additional actions, Base or raised power effects |
| pro-benders | Triad Debt Collector | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Template placement and region automation |
| pro-benders | Triple Threat Crew Boss — Tokhan | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Template placement and region automation, Additional actions, Native armor or shield stats |
| pro-benders | Red Monsoon Wharf Runner | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Template placement and region automation, Additional actions |
| pro-benders | Red Monsoon Ice Hand | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Template placement and region automation, Additional actions |
| pro-benders | Red Monsoon Lieutenant — Kaali of the North | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Template placement and region automation, Base or raised power effects, Native armor or shield stats, Additional actions |
| pro-benders | Silk-Line Acrobat | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Template placement and region automation |
| pro-benders | Living Statue Performer | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Additional actions, Template placement and region automation |
| pro-benders | Water Ribbon Ringmaster | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Template placement and region automation, Base or raised power effects, Additional actions |
| pro-benders | Mover Effects Rigger | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Template placement and region automation |
| pro-benders | 1st Battalion Fire Rifleman | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Template placement and region automation, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | 1st Battalion Fire Sergeant | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Template placement and region automation, Native armor or shield stats |
| pro-benders | 2nd Battalion Sapper | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Template placement and region automation, Native armor or shield stats |
| pro-benders | 2nd Battalion Earth Captain | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Template placement and region automation, Base or raised power effects, Native armor or shield stats |
| pro-benders | 3rd Battalion River Scout | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Native armor or shield stats |
| pro-benders | 3rd Battalion Field Medic | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Template placement and region automation, Native armor or shield stats |
| pro-benders | 4th Battalion Mecha Tank Pilot | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Template placement and region automation, Additional actions, Base or raised power effects, Native armor or shield stats |
| pro-benders | Fire support mecha tank | Native weapon stats |
| pro-benders | 4th Battalion Mecha Mechanic | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Additional actions, Template placement and region automation, Native armor or shield stats |
| pro-benders | 5th Battalion Mecha Tank Pilot | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Additional actions, Template placement and region automation, Native armor or shield stats |
| pro-benders | Line breaker mecha tank | Native weapon stats |
| pro-benders | 5th Battalion Recovery Sergeant | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Template placement and region automation, Additional actions, Native armor or shield stats |
| pro-benders | Deckhand | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects |
| pro-benders | Firebending Gunnery Mate | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Template placement and region automation, Additional actions, Native armor or shield stats |
| pro-benders | Naval Rescue Diver | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions |
| pro-benders | Commander — Zaiyo Naho | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Template placement and region automation, Native armor or shield stats |
| pro-benders | Waterbending Clinic Medic | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects |
| pro-benders | Fire Brigade Responder | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Template placement and region automation, Additional actions, Base or raised power effects |
| pro-benders | Lightning Plant Operator | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Base or raised power effects, Template placement and region automation |
| pro-benders | Tram Track Bender | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Template placement and region automation |
| pro-benders | Arena Equipment Marshal | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Base or raised power effects, Template placement and region automation, Additional actions, Native armor or shield stats |
| pro-benders | Harbor Salvage Diver | Spellcasting entry configuration, Better Effects flags, Native weapon stats, Gear storage or natural weapon metadata, Native power stats, Power modifiers or raises, Additional actions, Template placement and region automation |
