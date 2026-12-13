
function listObtains (itemId) {
    let obtainElement = document.createElement('div');
    let obtain = obtains.find((row) => row['id'] === itemId);
    if (!obtain || !obtain.obtained) return '';

    let obtainWays = obtain.obtained.split(' | ').map((way) => way.trim()).filter(Boolean);
    let lists = {};
    obtainWays.forEach((way) => {
        let category = 'get';
        if (/^Se puede comprar/i.test(way)) category = 'buy';
        else if (/^Se fabrica/i.test(way)) category = 'craft';
        else if (/^Se obtiene al derrotar/i.test(way)) category = 'drop';
        else if (/^Se (?:puede robar|roba)/i.test(way)) category = 'steal';
        else if (/subastas/i.test(way)) category = 'auction';

        if (!lists[category]) {
            lists[category] = document.createElement('ul');
            lists[category].classList.add(category);
            obtainElement.appendChild(lists[category]);
        }
        let entry = document.createElement('li');
        entry.textContent = way;
        lists[category].appendChild(entry);
    });
    return obtainElement.innerHTML;
}

function unmaskBits (integer) {

    let unmaskedBits = [0,0,0,0,0,0,0,0];
    if (integer >= 128) {
        unmaskedBits[7] = 1;
        integer = integer - 128;
    }
    if (integer >= 64) {
        unmaskedBits[6] = 1;
        integer = integer - 64;
    }
    if (integer >= 32) {
        unmaskedBits[5] = 1;
        integer = integer - 32;
    }
    if (integer >= 16) {
        unmaskedBits[4] = 1;
        integer = integer - 16;
    }
    if (integer >= 8) {
        unmaskedBits[3] = 1;
        integer = integer - 8;
    }
    if (integer >= 4) {
        unmaskedBits[2] = 1;
        integer = integer - 4;
    }
    if (integer >= 2) {
        unmaskedBits[1] = 1;
        integer = integer - 2;
    }
    if (integer >= 1) {
        unmaskedBits[0] = 1;
    }
    return unmaskedBits;
}

function getOpposingElement (element) {
    switch (element) {
        case 1:
            return 2;
        case 2:
            return 1;
        case 3:
            return 4;
        case 4:
            return 3;
        case 5:
            return 6;
        case 6:
            return 5;
        case 7:
            return 8;
        case 8:
            return 7;
    }
}

function getEffectText (ability, effectSet) {
    let effectProperties = {};
    let effect1 = 'eff' + effectSet + '1';
    let effect2 = 'eff' + effectSet + '2';
    let scaling = 'eff' + effectSet + 'scale';
    let formula = 'eff' + effectSet + 'form';
    let power = 'eff' + effectSet + 'pow';
    let self = 'eff' + effectSet + 'self';
    let target = 'eff' + effectSet + 'trg';
    let hit1 = 'eff' + effectSet + 'hitch1';
    let hit2 = 'eff' + effectSet + 'hitch2';
    let accuracy = 'eff' + effectSet + 'acc';
    let damage = 'eff' + effectSet + 'dmgt';
    let element = 'eff' + effectSet + 'ele';

    let effectText = '';
    if (ability[effect1] === 1) {
        if ( ability[scaling] > 0 ) {
            effectText += `<span data-tooltip="scalingdmg-` +
                (ability.typ < 22 || ability.typ > 43 ? 'nwa-' : '') +
                ability[scaling] +
                `" data-position="bottom" data-size="large">` +
                damageScaling[ability[scaling]].name +
                `</span>`;
            if ( ability.typ >= 22 && ability.typ <= 43 && ability[scaling] <= 17 ) effectText += ' + habilidad de arma';
        } else {
            effectText += 'Daño ';
        }
        if ( ability[formula] === 0 && ability.eff1form === 16 )
            effectText += 'según la diferencia entre PS máximos y actuales si supera el 50 %, o según los PS actuales si no';
        else if (ability[formula] === 0)
            effectText += 'por la cantidad del efecto principal';
        else if (ability[formula] === 1)
            effectText += 'por la cantidad del efecto anterior';
        else if (ability[formula] === 9)
            effectText += 'por ' + ability[power] + '% de los PS máximos';
        else if (ability[formula] === 10)
            effectText += 'por ' + ability[power] + '% de los PS actuales';
        else if (ability[formula] === 16)
            effectText += 'por la diferencia entre los PS máximos y actuales';
        else if (ability[power] > 0)
            effectText += ' +' + ability[power];
    } else if (ability[effect1] === 2) {
        if (ability[scaling] === 1)
            effectText += `<span data-tooltip="scalingheal-` +
                ability[scaling] +
                `" data-position="bottom" data-size="large">` +
                healingScaling[ability[scaling]].name + (ability[power] > 0 ? ' +' + ability[power] : '') +
                `</span>`;
        else {
            effectText += 'Restaurar ';
            if ( ability[formula] === 9 || ability[formula] === 14 )
                effectText += 'por ' + ability[power] + '% del máximo';
            else if (ability[formula] === 10)
                effectText += 'por ' + ability[power] + '% del valor actual';
            else if (ability[formula] === 0)
                effectText += 'por la cantidad del efecto principal';
            else if (ability[formula] === 1)
                effectText += 'por la cantidad del efecto anterior';
            else
                effectText += ability[power];
        }
    } else if (ability[effect1] === 4) {
        if ( ability[scaling] > 0 ) {
            effectText += `<span data-tooltip="scalingdmg-` +
                (ability.typ < 22 || ability.typ > 43 ? 'nwa-' : '') +
                ability[scaling] +
                `" data-position="bottom" data-size="large">` +
                damageScaling[ability[scaling]].name +
                `</span>`;
            if ( ability.typ >= 22 && ability.typ <= 43 && ability.scaling <= 17 ) effectText += ' + habilidad de arma';
        } else {
            effectText += 'Daño';
        }
        effectText += ' a PM ';
        if (ability[formula] === 5)
            effectText += 'por ' + ability[power] + ' - ' + ability[power] * 1.5;
        else if ( ability[formula] === 17 || ability[formula] === 18 )
            effectText += 'por ' + ability[power] + '% del valor actual';
        else if (ability[formula] === 16)
            effectText += 'por el 100 % del máximo';
        else if (ability[power] > 0)
            effectText += 'por ' + ability[power];
    } else if (ability[effect1] === 5) {
        effectText += 'Cargar PM ';
        if (ability[formula] === 21 )
            effectText += 'por ' + ability[power] + '% del máximo';
        else if (ability[formula] === 0)
            effectText += 'por la cantidad del efecto principal';
        else if (ability[formula] === 1)
            effectText += 'por la cantidad del efecto anterior';
        else
            effectText += ability[power];
    } else if (ability[effect1] === 8) {
        if ( ability[scaling] > 0 ) {
            effectText += `<span data-tooltip="scalingdmg-` +
                (ability.typ < 22 || ability.typ > 43 ? 'nwa-' : '') +
                ability[scaling] +
                `" data-position="bottom" data-size="large">` +
                damageScaling[ability[scaling]].name +
                `</span>`;
            if ( ability.typ >= 22 && ability.typ <= 43 && ability.scaling <= 17 ) effectText += ' + habilidad de arma';
        } else {
            effectText += 'Daño';
        }
        effectText += ' a PT ';
        if (ability[formula] === 23)
            effectText += 'por ' + ability[power] + '% del valor actual';
        else if (ability[formula] === 16)
            effectText += 'por el 100 % del máximo';
        else if (ability[formula] === 5)
            effectText += ability[power] + ' - ' + ability[power] * 1.5;
        else
            effectText += ability[power];
    } else if (ability[effect1] === 9) {
        effectText += 'Cargar PT ';
        if (ability[formula] === 9)
            effectText += 'por ' + ability[power] + '% de los PS máximos';
        if (ability[formula] === 10)
            effectText += 'por ' + ability[power] + '% de los PS actuales';
        if (ability[formula] === 23)
            effectText += 'por ' + ability[power] + '% de los PT actuales';
        else if (ability[formula] === 0)
            effectText += 'por la cantidad del efecto principal';
        else if (ability[formula] === 1)
            effectText += 'por la cantidad del efecto anterior';
        else
            effectText += ability[power];
    } else if (ability[effect1] === 12) {
        effectText += 'Aumentar TE en ';
        if (ability[formula] === 5)
            effectText += ability[power] + ' - ' + ability[power] * 1.5;
        else effectText += ability[power];
    } else if (ability[effect1] === 18) {
        let duration = '';
        if (ability[formula] === 6)
            duration = ' durante ' + ability[power] + ' turnos';
        else if (ability[formula] === 8)
            duration = ' durante ' + ability[power] * 10 + ' TE';
        effectText += '<span data-tooltip="status-18-' + ability[effect2] + '">'
            + statusEffects[18][ability[effect2]].name + '</span>' + duration;
    } else if (ability[effect1] === 19) {
        effectText += 'Eliminar ' +  '<span data-tooltip="status-18-' + ability[effect2] + '">'
            + statusEffects[18][ability[effect2]].name + '</span>';
    } else if (ability[effect1] === 20) {
        effectText += 'Preparar ' +  '<span data-tooltip="status-20-' + ability[effect2] + '">'
            + statusEffects[20][ability[effect2]].name + '</span>';
    } else if (ability[effect1] === 65) {
        effectText += 'Aumentar ' + baseStats[ability[effect2]].name + ' permanentemente en ' + ability[power] / 10 + ' puntos';
    } else {
        effectText += statusEffects[ability[effect1]].name;
    }

    let restrictText = '';
    if ( ability[self] || ability[target] ) {
        if (ability[self])
            restrictText = 'Usuario';
        else if (ability[target] === 22 && ability[effect1] === 35)
            restrictText = 'Clones';
        else
            restrictText = abilityTargeting[ability[target]];
    } else
        restrictText = '—';

    let accuracyText = '';
    if ([2,3].includes(ability[hit1]) || ability[hit1] === 5 && ability[hit2] > 0) {
        accuracyText = ability[hit2] + '%';
    } else if (ability[hit1] === 4) {
        accuracyText = '100%';
    } else if ([7,8].includes(ability[hit1])) {
        accuracyText = ability[hit2] + '% + 10%/rango de habilidad';
    } else if (ability[accuracy] > 0) {
        accuracyText = `<span data-tooltip="scalingacc-` +
            (ability.typ < 22 || ability.typ > 43 ? 'nwa-' : '') +
            ability[accuracy] +
            `" data-position="bottom" data-size="large">` +
            accuracyScaling[ability[accuracy]].name +
            `</span>`;
    } else {
        accuracyText = '—';
    }
    if ([1,3,4].includes(ability[hit1])) {
        accuracyText += ' si impacta el efecto principal';
    } else if (ability[hit1] === 5) {
        accuracyText += ' si impacta el efecto anterior';
    }

    let damageProps = [];
    if ([1,4,8].includes(ability[effect1])) {
        if ([10, 16, 17, 18, 23].includes(ability[formula])) {
            let damageProp = {};
            damageProp['name'] = damageTypes[4].name;
            damageProp['icon'] = damageTypes[4].icon;
            damageProps.push(damageProp);
        } else {
            let damageProp = {};
            if ( ability[scaling] === 20 || ability[formula] === 5 ) {
                damageProp['name'] = damageTypes[5].name;
                damageProp['icon'] = damageTypes[5].icon;
            } else if ( [0,1].includes(ability[formula]) ) {
                damageProp['name'] = damageTypes[4].name;
                damageProp['icon'] = damageTypes[4].icon;
            } else if ( !ability[damage] && !ability[element] && ability[formula] !== 4 ) {
                damageProp['name'] = damageTypes[6].name;
                damageProp['icon'] = damageTypes[6].icon;
            } else if (ability[damage]) {
                damageProp['name'] = damageTypes[ability[damage]].name;
                damageProp['icon'] = damageTypes[ability[damage]].icon;
            }
            if (damageProp.name) {
                damageProps.push(damageProp);
                damageProp = {};
            }
            if (ability[element]) {
                damageProp['name'] = elements[ability[element]].name;
                damageProp['icon'] = elements[ability[element]].icon;
                damageProps.push(damageProp);
            }
        }
    }

    effectProperties['effect'] = effectText;
    effectProperties['restrict'] = restrictText;
    effectProperties['accuracy'] = accuracyText;
    effectProperties['damage'] = damageProps;
    return effectProperties;
}

function getDerivedStat(stats, index) {

    let total = 0;
    let formulaBase = null;
    let derivedStat = derivedStatList[index];

    if (derivedStat.formula === 'damage') {
        formulaBase = damageScaling;
    } else if (derivedStat.formula === 'accuracy') {
        formulaBase = accuracyScaling;
    }
    for (const [key, value] of Object.entries(stats)) {
        if (formulaBase[derivedStat.formulaId][derivedStat.side][key])
            total += value * formulaBase[derivedStat.formulaId][derivedStat.side][key];
    }
    return Math.round(total);
}