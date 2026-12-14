
document.addEventListener('DOMContentLoaded', function() {

    const obtainsJson = 'data/obtains.json?v=20261211-obtains-translation-v1',
        dropLabelsJson = 'data/drop_labels.json',
        weaponsJson = 'data/weapons.json',
        armorJson = 'data/armor.json',
        sundriesJson = 'data/sundries.json?v=20261210-templanza';

    Promise.all([fetchJSON(obtainsJson), fetchJSON(dropLabelsJson)]).then(([items, dropLabels]) => {
        items = items.filter((rows) => (rows['obtained_en'] && (/Dropped by|Stolen from/).test(rows['obtained_en'])));

        const translateTarget = (targetName) => {
            const known = dropLabels.targets && dropLabels.targets[targetName];
            if (known) return known;
            let translated = targetName;
            const substitutions = [
                [/^Male /i, 'Masculino '], [/^Female /i, 'Femenino '], [/^Human /i, 'Humano '],
                [/^Hawkman /i, 'Hombre halcón '], [/^Lizardman /i, 'Hombre lagarto '],
                [/^Orc /i, 'Orco '], [/^Skeleton /i, 'Esqueleto '], [/^Lamia /i, 'Lamia '],
                [/^Gremlin /i, 'Gremlin '], [/^Ghost /i, 'Espectro '], [/^Zombie /i, 'Zombi '],
                [/\bNephalem\b/gi, 'Nefalem'], [/\bSellsword\b/gi, 'Mercenario'],
                [/\bSlayer\b/gi, 'Verdugo'], [/\bDreadnought\b/gi, 'Acorazado'],
                [/\bOverlord\b/gi, 'Monarca Supremo'], [/\bDragonlord\b/gi, 'Monarca Dragón'],
                [/\bDeadeye\b/gi, 'Tirador certero'], [/\bSniper\b/gi, 'Francotirador'],
                [/\bMarauder\b/gi, 'Saqueador'], [/\bCannibal\b/gi, 'Caníbal'],
                [/\bOutlaw\b/gi, 'Forajido'], [/\bArcher\b/gi, 'Arquero'], [/\bWizard\b/gi, 'Mago'],
                [/\bSorceress\b/gi, 'Hechicera'], [/\bWitch\b/gi, 'Bruja'], [/\bRogue\b/gi, 'Pícaro'],
                [/\bWarrior\b/gi, 'Guerrero'], [/\bDragoon\b/gi, 'Dragón'],
                [/\bTerror Knight\b/gi, 'Caballero Tétrico'], [/\bBeast Tamer\b/gi, 'Domador de bestias'],
                [/\bHoplite\b/gi, 'Hoplita'], [/\bBerserker\b/gi, 'Berserker'],
                [/\bJuggernaut\b/gi, 'Juggernaut'], [/\bFusilier\b/gi, 'Mosquetero'],
                [/\bValkyrie\b/gi, 'Valquiria'], [/\bBlademaiden\b/gi, 'Doncella de guerra'],
                [/\bHexblade\b/gi, 'Hoja maldita'], [/\bGorgon\b/gi, 'Gorgona'],
                [/\bGryphon\b/gi, 'Grifo'], [/\bCherub\b/gi, 'Querubín'],
                [/\bIncubus\b/gi, 'Íncubo'], [/\bBasilisk\b/gi, 'Basilisco']
            ];
            substitutions.forEach(([pattern, replacement]) => { translated = translated.replace(pattern, replacement); });
            return translated.replace(/\(1h sword\)/gi, '(espada de 1 mano)')
                             .replace(/\(2h sword\)/gi, '(espada de 2 manos)')
                             .replace(/\(1h katana\)/gi, '(katana de 1 mano)')
                             .replace(/\(2h katana\)/gi, '(katana de 2 manos)')
                             .replace(/\(crossbow\)/gi, '(ballesta)').replace(/\(spear\)/gi, '(lanza)')
                             .replace(/\(hammer\)/gi, '(martillo)').replace(/\(axe\)/gi, '(hacha)')
                             .replace(/\(dagger\)/gi, '(daga)').replace(/\(whip\)/gi, '(látigo)')
                             .replace(/\(fist\)/gi, '(puños)');
        };

        const translateArea = (areaName) => {
            if (!areaName || areaName === 'a') return '—';
            areaName = areaName.replace(/\s+(?:random|story) battles?(?: \(.*\))?$/i, '')
                                 .replace(/\s+heavenly general battle(?: \(.*\))?$/i, '');
            const known = dropLabels.areas && (dropLabels.areas[areaName] || dropLabels.areas[areaName.replace(/^The /, '')]);
            if (known) return known;
            const floorMatch = /^Floor (\d+)(.*)$/i.exec(areaName);
            if (floorMatch) {
                let suffix = floorMatch[2].replace(/^\s*-\s*/, '').trim().replace(/^The /, '');
                const translatedSuffix = (dropLabels.areas && dropLabels.areas[suffix]) || suffix;
                return 'Planta ' + floorMatch[1] + (translatedSuffix ? ' - ' + translatedSuffix : '');
            }
            const replacements = [
                [/^Palace of the Dead$/i, 'Palacio de los Muertos'],
                [/^Pirate's Graveyard$/i, 'Cementerio de piratas'],
                [/^San Bronsa - Tower of Law Eternal$/i, 'San Bronsa - Torre de la Ley Eterna'],
                [/^San Bronsa - Floating Ruins$/i, 'San Bronsa - Ruinas flotantes'],
                [/^Sanctum$/i, 'Santuario'], [/^Temple of /i, 'Templo de '],
                [/^Golyat - North Village$/i, 'Golyat - Aldea del norte'],
                [/^Golyat - South Village$/i, 'Golyat - Aldea del sur'],
                [/^Golyat - Quayside$/i, 'Golyat - Muelle'],
                [/^Golyat - Sailor's Way$/i, 'Golyat - Camino del Marinero'],
                [/^Golyat during ambush$/i, 'Golyat durante la emboscada'],
                [/^Chapter 4 after completing the Six Temples quest$/i, 'Capítulo 4, tras completar la misión de los Seis Templos'],
                [/^1st Descent$/i, '1.er descenso'], [/^2nd Descent$/i, '2.º descenso'],
                [/^3rd Descent$/i, '3.er descenso'], [/^4th Descent$/i, '4.º descenso']
            ];
            for (const [pattern, replacement] of replacements) if (pattern.test(areaName)) return areaName.replace(pattern, replacement);
            return areaName;
        };

        let campaign = {
            act1: [],
            act2: [],
            act3: [],
            act4: [],
            act4hg: [],
            act4c: []
        }
        let phorampa = [];
        let pirates = [];
        let palace = [];
        let temples = {
            air: [],
            earth: [],
            lightning: [],
            water: [],
            fire: [],
            ice: []
        };
        let sanbronsa = {
            tower: [],
            ruins: []
        };
        let randoms = [];
        let itemList = [];

        items.forEach( (item) => {
            let obtainWays = item.obtained_en.split(' | ');
            obtainWays.forEach( (obt) => {

                let source = '';
                if ((/Dropped by .* in /).test(obt) || obt.includes('Stolen from ') || (/^Dropped by .+ Temple of /).test(obt)) {
                    if (obt.startsWith('Dropped by '))
                        source = 'd';
                    else if (obt.includes('Stolen from '))
                        source = 's';
                    obt = obt.replace('Dropped by ','');
                    obt = obt.replace('Stolen from ','');

                    let locations = obt.split(/, | \| /);
                    locations.forEach( (loc) => {
                        let location = {};
                        let separator = loc.indexOf(' in ');
                        let targetName = '';
                        let area = '';
                        if (separator >= 0) {
                            targetName = loc.slice(0, separator);
                            area = loc.slice(separator + 4);
                        } else {
                            let templeSeparator = loc.indexOf(' Temple of ');
                            if (templeSeparator < 0) return;
                            targetName = loc.slice(0, templeSeparator);
                            area = loc.slice(templeSeparator + 1);
                        }

                        location.id = item.id;
                        location.item = item.name;
                        location.target = targetName;
                        location.source = source;
                        if (area && ((area.startsWith('Chapter') && !area.includes('Phorampa'))
                            || (area.startsWith('CODA') && !area.includes('Palace of the Dead'))
                            || area.includes('main campaign'))) {
                            let act = '';
                            if (area.startsWith('CODA'))
                                act = '4c';
                            else if (area.includes('main campaign'))
                                act = 'a';
                            else act = (/Chapter (\d+)/).exec(area)[1];

                            if (area.includes('Hanging Gardens') || area.includes('Heart of the Gardens')) {
                                act += 'hg';
                                location.area = (/#\d+[a-z]? - (.+)/i).exec(area)?.[1] || area;
                            } else if (area.startsWith('CODA')) {
                                let codaArea = (/ - (.+)/).exec(area)?.[1] || area;
                                location.area = (/^Pirate's Graveyard #\d+ - (.+)/i).exec(codaArea)?.[1] || codaArea;
                            } else if (area.includes('main campaign')) {
                                location.area = 'a';
                            } else {
                                location.area = (/#\d+[a-z]? - (.+)/i).exec(area)?.[1]
                                    || (/ - (.+)/).exec(area)?.[1]
                                    || area;
                            }

                            if (location.area.includes('(rank')) {
                                location.rank = (/\(rank(\d)/).exec(location.area)[1];
                                location.area = (/(.+?) ?\(rank/).exec(location.area)[1];
                            }
                            if (location.area.includes(' (level')) {
                                location.level = (/\(level (<\d+|\d+\+)/).exec(location.area)[1];
                                location.area = location.area.split(' (level', 2)[0];
                            }

                            if (area.includes(' Chaos'))
                                location.path = 'c';
                            else if (area.includes(' Neutral'))
                                location.path = 'n';
                            else if (area.includes(' Law'))
                                location.path = 'l';

                            if (area.includes('optional battle'))
                                location.battle = 400;
                            else if (area.includes('end battle'))
                                location.battle = 200;
                            else if (area.includes('Heart of the Gardens'))
                                location.battle = 300 + parseInt((/#(\d+)/).exec(area)[1]);
                            else if (area.startsWith('CODA'))
                                location.battle = (/Episode (\d)/).exec(area)[1];
                            else if (area.includes('main campaign'))
                                location.battle = 500;
                            else location.battle = (/#(\d+)/).exec(area)[1];

                            if (act === 'a') {
                                [1,2,3,4].forEach(act => {
                                    campaign['act' + act].push(location);
                                });
                            } else {
                                campaign['act' + act].push(location);
                            }
                        } else if (area && (area.includes('Phorampa')
                            || area.includes('Pirate\'s Graveyard')
                            || area.startsWith('Temple'))) {
                            if (area.includes('Chapter'))
                                location.act = (/Chapter (\d+)/).exec(area)[1];

                            if (area.includes('heavenly general')) location.hg = 1;
                            else location.hg = 0;

                            if ((/#\d/).test(area))
                                location.area = (/#\d+ - (.+)/).exec(area)[1];
                            else location.area = 'a';

                            if (area.includes(' #'))
                                location.battle = (/#(\d+)/).exec(area)[1];
                            else if (location.area === 'a') {
                                location.battle = 500;
                            }

                            if (location.area.includes('(rank')) {
                                location.rank = (/\(rank(\d)/).exec(location.area)[1];
                                location.area = (/(.+?) ?\(rank/).exec(location.area)[1];
                            }
                            if (location.area.includes(' (level')) {
                                location.level = (/\(level (<\d+|\d+\+)/).exec(location.area)[1];
                                location.area = location.area.split(' (level', 2)[0];
                            }
                            if (location.area.includes(' heavenly general'))
                                location.area = location.area.split(' heavenly general', 2)[0];

                            if (area.includes('Phorampa')) {
                                phorampa.push(location);
                                if (area.includes('Phorampa or Pirate\'s Graveyard'))
                                    pirates.push(location);
                            } else if (area.startsWith('Temple')) {
                                if (area.includes('Hahnela')) {
                                    temples.air.push(location);
                                } else if (area.includes('Vaasa')) {
                                    temples.earth.push(location);
                                } else if (area.includes('Nestharot')) {
                                    temples.lightning.push(location);
                                } else if (area.includes('Greuza')) {
                                    temples.water.push(location);
                                } else if (area.includes('Xoshonell')) {
                                    temples.fire.push(location);
                                } else if (area.includes('Lyuneram')) {
                                    temples.ice.push(location);
                                } else {
                                    for (const key in temples) {
                                        temples[key].push(location);
                                    }
                                }
                            } else pirates.push(location);
                        } else if (area && (area.includes('Palace of the Dead') || area.startsWith('San Bronsa '))) {
                            if (area.includes('heavenly general')) location.hg = 1;
                            else location.hg = 0;

                            if (area.includes(' #')) {
                                location.battle = (/#(\d+)/).exec(area)[1];
                                location.area = 'Floor ' + location.battle + (/#\d+(.*)/).exec(area)[1];
                            } else {
                                location.area = 'a';
                                location.battle = 500;
                            }

                            if (location.area.includes('(rank')) {
                                location.rank = (/\(rank(\d)/).exec(location.area)[1];
                                location.area = (/(.+?) ?\(rank/).exec(location.area)[1];
                            }
                            if (location.area.includes(' (level')) {
                                location.level = (/\(level (<\d+|\d+\+)/).exec(location.area)[1];
                                location.area = location.area.split(' (level', 2)[0];
                            }
                            if (location.area.includes(' heavenly general'))
                                location.area = location.area.split(' heavenly general', 2)[0];

                            if (area.startsWith('San Bronsa ')) {
                                if (area.includes('Tower of Law Eternal')) {
                                    sanbronsa.tower.push(location);
                                } else if (area.includes('Floating Ruins')) {
                                    sanbronsa.ruins.push(location);
                                }
                            } else palace.push(location);
                        } else if (area && area.includes(' random battle')) {
                            if (area.includes('(rank')) {
                                location.rank = (/\(rank(\d)/).exec(area)[1];
                            }
                            if (area.includes(' (level'))
                                location.level = (/\(level (<\d+|\d+\+)/).exec(area)[1];

                            location.area = area.split(' random battle', 2)[0];
                            location.battle = 500;
                            randoms.push(location);
                        }
                    });
                }
            });
        });

        listDrops();

        async function listDrops() {
            itemList = await fetchJSON(weaponsJson);
            itemList = itemList.concat(await fetchJSON(armorJson));
            itemList = itemList.concat(await fetchJSON(sundriesJson));

            for (const key in campaign) {
                if (campaign[key].length) {
                    fillTable (campaign[key], key);
                }
            }
            if (randoms.length) {
                fillTable (randoms, 'randoms');
            }
            if (phorampa.length) {
                fillTable (phorampa, 'phorampa');
            }
            if (pirates.length) {
                fillTable (pirates, 'pirates');
            }
            for (const key in temples) {
                if (temples[key].length) {
                    fillTable (temples[key], key);
                }
            }
            if (palace.length) {
                fillTable (palace, 'palace');
            }
            for (const key in sanbronsa) {
                if (sanbronsa[key].length) {
                    fillTable (sanbronsa[key], key);
                }
            }
        }

        function fillTable (drops, section) {
            let tableContainer = document.getElementById(section);
            tableContainer.classList.remove('hidden');
            let table = tableContainer.querySelector('table tbody');
            drops = drops.sort((a, b) => a.battle - b.battle || a.area.localeCompare(b.area) || a.hg - b.hg || a.target.localeCompare(b.target));
            drops.forEach( (drop) => {
                let tr = document.createElement('tr');
                if (drop.path === 'l')
                    tr.classList.add('law');
                else if (drop.path === 'n')
                    tr.classList.add('neutral');
                else if (drop.path === 'c')
                    tr.classList.add('chaos');
                if (section === 'phorampa') {
                    let act = document.createElement('td');
                    act.classList.add('act');
                    if (drop.act === '2') act.innerText = 'II';
                    else if (drop.act === '3') act.innerText = 'III';
                    else if (drop.act === '4') act.innerText = 'IV';
                    tr.append(act);
                }
                if (!['randoms', 'palace', 'tower', 'ruins'].includes(section)) {
                    let battle = document.createElement('td');
                    battle.classList.add('battle');
                    if (drop.battle / 100 >= 2 && drop.battle / 100 < 3) {
                        battle.innerText = 'final';
                        if (drop.battle > 200) battle.innerText += drop.battle - 200;
                    } else if (drop.battle / 100 >= 3 && drop.battle / 100 < 4) {
                        battle.innerText = 'fin';
                        if (drop.battle > 300) battle.innerText += drop.battle - 300;
                    } else if (drop.battle / 100 >= 4 && drop.battle / 100 < 5) {
                        battle.innerText = 'opc.';
                    } else if (drop.battle / 100 >= 5 && drop.battle / 100 < 6) {
                        battle.innerText = '';
                    } else {
                        battle.innerText = (section === 'act4c' ? 'ep. ' : '') + drop.battle;
                    }
                    tr.append(battle);
                }
                let area = document.createElement('td');
                area.classList.add('area');
                if (drop.hg)
                    area.innerHTML += '<i class="hg">&nbsp;</i>';
                area.appendChild(document.createTextNode(translateArea(drop.area)));
                let target = document.createElement('td');
                target.classList.add('target');
                let sourceIcon = document.createElement('i');
                sourceIcon.className = drop.source === 'd' ? 'drop' : 'steal';
                sourceIcon.textContent = drop.rank ? drop.rank : '\u00a0';
                target.appendChild(sourceIcon);
                target.appendChild(document.createTextNode(translateTarget(drop.target)));
                if (drop.level) {
                    let level = document.createElement('small');
                    level.textContent = 'Niv. ' + drop.level;
                    target.appendChild(level);
                }
                let loot = document.createElement('td');
                loot.classList.add('loot');
                let item = itemList.find((row) => row.id === drop.id);
                let classImg = document.createElement('img');
                if (item.typ > 160 && item.typ !== 182) {
                    classImg.src = item.hnd === 1 ? itemTypes[item.typ].icon2 : itemTypes[item.typ].icon1;
                    if (item.skillbonamt >= 8) classImg.classList.add('uni');
                } else if (item.typ < 30 || item.typ === 182) {
                    classImg.src = item.cat ? itemTypes[item.typ]['icon' + item.cat] : itemTypes[item.typ]['icon'];
                    if (item.skillbonamt >= 8) classImg.classList.add('uni');
                } else {
                    classImg.src = itemTypes[item.typ]['icon'];
                    if ( item.unique === 1 ) classImg.classList.add('uni');
                }
                loot.append(classImg);
                loot.innerHTML += drop.item;

                tr.append(area, target, loot);
                table.append(tr);
            });
        }
    });

    let lawButtons = document.querySelectorAll('button.law');
    let neutralButtons = document.querySelectorAll('button.neutral');
    let chaosButtons = document.querySelectorAll('button.chaos');
    document.querySelectorAll('button.law, button.neutral, button.chaos').forEach( (element) => {
        element.addEventListener('click', function (event) {
            if (event.target.classList.contains('law')) {
                neutralButtons.forEach( (element) => {element.classList.remove('active');});
                chaosButtons.forEach( (element) => {element.classList.remove('active');});
                lawButtons.forEach( (element) => {element.classList.add('active');});
            } else if (event.target.classList.contains('neutral')) {
                lawButtons.forEach( (element) => {element.classList.remove('active');});
                chaosButtons.forEach( (element) => {element.classList.remove('active');});
                neutralButtons.forEach( (element) => {element.classList.add('active');});
                document.querySelector('#act2 button.chaos').classList.add('active');
            } else if (event.target.classList.contains('chaos')) {
                lawButtons.forEach( (element) => {element.classList.remove('active');});
                neutralButtons.forEach( (element) => {element.classList.remove('active');});
                chaosButtons.forEach( (element) => {element.classList.add('active');});
            }
        });
    });
});