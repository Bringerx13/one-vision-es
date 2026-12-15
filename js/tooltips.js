
const tooltips = {

};

function positionTooltip(element, tooltip) {
    const sidePanel = element.closest('#sidePanel');
    const bounds = sidePanel
        ? sidePanel.getBoundingClientRect()
        : { left: 0, right: window.innerWidth, width: window.innerWidth };
    const anchor = element.getBoundingClientRect();
    const edgePadding = 8;
    const maxTooltipWidth = tooltip.classList.contains('large') ? 280 : 220;
    const availableWidth = Math.max(0, bounds.width - edgePadding * 2);

    tooltip.style.maxWidth = availableWidth < maxTooltipWidth ? availableWidth + 'px' : '';
    tooltip.style.display = 'block';
    tooltip.style.visibility = 'hidden';
    tooltip.classList.remove('align-left', 'align-right');

    const centered = tooltip.getBoundingClientRect();
    const centeredLeft = anchor.left + anchor.width / 2 - centered.width / 2;
    const centeredRight = centeredLeft + centered.width;

    if (centeredRight > bounds.right - edgePadding) {
        tooltip.classList.add('align-right');
    } else if (centeredLeft < bounds.left + edgePadding) {
        tooltip.classList.add('align-left');
    }

    const positioned = tooltip.getBoundingClientRect();
    const anchorCenter = anchor.left + anchor.width / 2;
    const arrowLeft = Math.max(12, Math.min(positioned.width - 12, anchorCenter - positioned.left));
    tooltip.style.setProperty('--tooltip-arrow-left', (arrowLeft - 1.5) + 'px');

    tooltip.style.display = '';
    tooltip.style.visibility = '';
}

function activateTooltips () {
    let tooltipButtons = document.querySelectorAll('[data-tooltip]');
    tooltipButtons.forEach( (element) => {
        let tooltipContent = '';
        let tooltipData = element.getAttribute('data-tooltip');
        if (element.querySelector('.tooltip')) element.querySelector('.tooltip').remove();

        if (tooltipData.startsWith('obtain-')) {
            tooltipContent = listObtains(parseInt(tooltipData.match(/\d+/g)[0]));
        } else if (tooltipData.startsWith('itemset-')) {
            tooltipContent = itemSets.find((row) => row['id'] === parseInt(tooltipData.match(/\d+/g)[0])).description ;
            let setPieces = JSON.parse(element.getAttribute('data-setpieces'));
            let setList = document.createElement('ul');
            setPieces.forEach((item) => {
                let piece = document.createElement('li');
                piece.innerHTML = '<img src="' + item.icon + '">';
                piece.innerHTML += '<span>' + item.name + '</span>';
                setList.appendChild(piece);
            });
            tooltipContent += setList.outerHTML;
        } else if (tooltipData.startsWith('status-')) {
            let matches = tooltipData.match(/(\d+)/g);
            if (matches.length === 2) {
                tooltipContent = statusEffects[matches[0]][matches[1]].effect;
            } else {
                tooltipContent = statusEffects[matches[0]].effect;
            }
        } else if (tooltipData.startsWith('scalingdmg-')) {
            let matches = tooltipData.match(/(\d+)/g);
            let formula = damageScaling[matches[0]];
            if (Object.values(formula.attacker).some(val => val !== 0) || Object.values(formula.defender).some(val => val !== 0)) {
                tooltipContent =
                    (formula.attacker.str !== 0 ? `<b>` + formula.attacker.str + `</b> × Fuerza<br>` : ``) +
                    (formula.attacker.vit !== 0 ? `<b>` + formula.attacker.vit + `</b> × Vitalidad<br>` : ``) +
                    (formula.attacker.dex !== 0 ? `<b>` + formula.attacker.dex + `</b> × Destreza<br>` : ``) +
                    (formula.attacker.int !== 0 ? `<b>` + formula.attacker.int + `</b> × Inteligencia<br>` : ``) +
                    (formula.attacker.mnd !== 0 ? `<b>` + formula.attacker.mnd + `</b> × Mente<br>` : ``) +
                    (formula.attacker.res !== 0 ? `<b>` + formula.attacker.res + `</b> × Resistencia<br>` : ``) +
                    ((formula.attacker.wpatk !== 0 && (formula.attacker.wpatk === formula.attacker.aratk && formula.attacker.wpatk === formula.attacker.jwatk)) ?
                        `<b>` + formula.attacker.wpatk + `</b> × ATQ de equipo<br>` :
                        (formula.attacker.wpatk !== 0 ? `<b>` + formula.attacker.wpatk + `</b> × ATQ de arma<br>` : ``) +
                        (formula.attacker.shatk !== 0 ? `<b>` + formula.attacker.shatk + `</b> × ATQ de escudo<br>` : ``) +
                        (formula.attacker.aratk !== 0 ? `<b>` + formula.attacker.aratk + `</b> × ATQ de armadura<br>` : ``) +
                        (formula.attacker.jwatk !== 0 ? `<b>` + formula.attacker.jwatk + `</b> × ATQ de joyería<br>` : ``)) +
                    (formula.attacker.clsatk !== 0 ? `<b>` + formula.attacker.clsatk + `</b> × ATQ de clase<br>` : ``) +
                    ((formula.attacker.wpdef !== 0 && (formula.attacker.wpdef === formula.attacker.ardef && formula.attacker.wpdef === formula.attacker.jwdef)) ?
                        `<b>` + formula.attacker.wpdef + `</b> × DEF de equipo<br>` :
                        (formula.attacker.wpdef !== 0 ? `<b>` + formula.attacker.wpdef + `</b> × DEF de arma<br>` : ``) +
                        (formula.attacker.shdef !== 0 ? `<b>` + formula.attacker.shdef + `</b> × DEF de escudo<br>` : ``) +
                        (formula.attacker.ardef !== 0 ? `<b>` + formula.attacker.ardef + `</b> × DEF de armadura<br>` : ``) +
                        (formula.attacker.jwdef !== 0 ? `<b>` + formula.attacker.jwdef + `</b> × DEF de joyería<br>` : ``)) +
                    (formula.attacker.clsdef !== 0 ? `<b>` + formula.attacker.clsdef + `</b> × DEF de clase<br>` : ``) +
                    ((formula.attacker.wskl !== 0 && !tooltipData.includes('-nwa-')) ? `<b>` + formula.attacker.wskl + `</b> × Rango de habilidad de arma<br>` : ``) +
                    (formula.attacker.aug !== 0 ? `<b>` + formula.attacker.aug + `</b> × Rango de habilidad de mejora<br>` : ``) +
                    (formula.attacker.rac !== 0 ? `<b>` + formula.attacker.rac + `</b> × Rango de habilidad racial<br>` : ``) +
                    `<div class="text-center"><b>VS</b></div>` +
                    (formula.defender.str !== 0 ? `<b>` + formula.defender.str + `</b> × Fuerza<br>` : ``) +
                    (formula.defender.vit !== 0 ? `<b>` + formula.defender.vit + `</b> × Vitalidad<br>` : ``) +
                    (formula.defender.dex !== 0 ? `<b>` + formula.defender.dex + `</b> × Destreza<br>` : ``) +
                    (formula.defender.int !== 0 ? `<b>` + formula.defender.int + `</b> × Inteligencia<br>` : ``) +
                    (formula.defender.mnd !== 0 ? `<b>` + formula.defender.mnd + `</b> × Mente<br>` : ``) +
                    (formula.defender.res !== 0 ? `<b>` + formula.defender.res + `</b> × Resistencia<br>` : ``) +
                    ((formula.defender.wpatk !== 0 && (formula.defender.wpatk === formula.defender.aratk && formula.defender.wpatk === formula.defender.jwatk)) ?
                        `<b>` + formula.attacker.wpatk + `</b> × ATQ de equipo<br>` :
                        (formula.defender.wpatk !== 0 ? `<b>` + formula.defender.wpatk + `</b> × ATQ de arma<br>` : ``) +
                        (formula.defender.shatk !== 0 ? `<b>` + formula.defender.shatk + `</b> × ATQ de escudo<br>` : ``) +
                        (formula.defender.aratk !== 0 ? `<b>` + formula.defender.aratk + `</b> × ATQ de armadura<br>` : ``) +
                        (formula.defender.jwatk !== 0 ? `<b>` + formula.defender.jwatk + `</b> × ATQ de joyería<br>` : ``)) +
                    (formula.defender.clsatk !== 0 ? `<b>` + formula.defender.clsatk + `</b> × ATQ de clase<br>` : ``) +
                    ((formula.defender.wpdef !== 0 && (formula.defender.wpdef === formula.defender.ardef && formula.defender.wpdef === formula.defender.jwdef)) ?
                        `<b>` + formula.defender.wpdef + `</b> × DEF de equipo<br>` :
                        (formula.defender.wpdef !== 0 ? `<b>` + formula.defender.wpdef + `</b> × DEF de arma<br>` : ``) +
                        (formula.defender.shdef !== 0 ? `<b>` + formula.defender.shdef + `</b> × DEF de escudo<br>` : ``) +
                        (formula.defender.ardef !== 0 ? `<b>` + formula.defender.ardef + `</b> × DEF de armadura<br>` : ``) +
                        (formula.defender.jwdef !== 0 ? `<b>` + formula.defender.jwdef + `</b> × DEF de joyería<br>` : ``)) +
                    (formula.defender.clsdef !== 0 ? `<b>` + formula.defender.clsdef + `</b> × DEF de clase<br>` : ``) +
                    ((formula.defender.wskl !== 0 && !tooltipData.includes('-nwa-')) ? `<b>` + formula.defender.wskl + `</b> × Rango de habilidad de arma<br>` : ``) +
                    (formula.defender.aug !== 0 ? `<b>` + formula.defender.aug + `</b> × Rango de habilidad de mejora<br>` : ``) +
                    (formula.defender.rac !== 0 ? `<b>` + formula.defender.rac + `</b> × Rango de habilidad racial<br>` : ``)
                ;
            }
        } else if (tooltipData.startsWith('scalingheal-')) {
            let matches = tooltipData.match(/(\d+)/g);
            let formula = healingScaling[matches[0]];
            if (Object.values(formula.attacker).some(val => val !== 0) || Object.values(formula.defender).some(val => val !== 0)) {
                console.log(formula);
                tooltipContent =
                    (formula.attacker.vit !== 0 ? `<b>` + formula.attacker.vit + `</b> × Vitalidad<br>` : ``) +
                    (formula.attacker.mnd !== 0 ? `<b>` + formula.attacker.mnd + `</b> × Mente<br>` : ``) +
                    (formula.attacker.res !== 0 ? `<b>` + formula.attacker.res + `</b> × Resistencia<br>` : ``) +
                    (formula.attacker.aug !== 0 ? `<b>` + formula.attacker.aug + `</b> × Rango de habilidad de mejora<br>` : ``) +
                    (formula.attacker.rac !== 0 ? `<b>` + formula.attacker.rac + `</b> × Rango de habilidad racial<br>` : ``)
                ;
            }
        } else if (tooltipData.startsWith('scalingacc-')) {
            let matches = tooltipData.match(/(\d+)/g);
            let formula = accuracyScaling[matches[0]];
            if (Object.values(formula.defender).some(val => val !== 0) || Object.keys(formula.attacker).some(key => ['frnt','side','back'].includes(key) && formula.attacker[key] !== 0)) {
                if (!Object.values(formula.defender).some(val => val !== 0)) {
                    tooltipContent += '<b>100</b> % de probabilidad';
                } else {
                    tooltipContent +=
                        (formula.attacker.dex !== 0 ? `<b>` + formula.attacker.dex + `</b> × Destreza<br>` : ``) +
                        (formula.attacker.agi !== 0 ? `<b>` + formula.attacker.agi + `</b> × Agilidad<br>` : ``) +
                        (formula.attacker.int !== 0 ? `<b>` + formula.attacker.int + `</b> × Inteligencia<br>` : ``) +
                        (formula.attacker.mnd !== 0 ? `<b>` + formula.attacker.mnd + `</b> × Mente<br>` : ``) +
                        (formula.attacker.avd !== 0 ? `<b>` + formula.attacker.avd + `</b> × Evasión<br>` : ``) +
                        ((formula.attacker.wskl !== 0 && !tooltipData.includes('-nwa-')) ? `<b>` + formula.attacker.wskl + `</b> × Rango de habilidad de arma<br>` : ``) +
                        `<div class="text-center"><b>VS</b></div>` +
                        (formula.defender.dex !== 0 ? `<b>` + formula.defender.dex + `</b> × Destreza<br>` : ``) +
                        (formula.defender.agi !== 0 ? `<b>` + formula.defender.agi + `</b> × Agilidad<br>` : ``) +
                        (formula.defender.int !== 0 ? `<b>` + formula.defender.int + `</b> × Inteligencia<br>` : ``) +
                        (formula.defender.mnd !== 0 ? `<b>` + formula.defender.mnd + `</b> × Mente<br>` : ``) +
                        (formula.defender.avd !== 0 ? `<b>` + formula.defender.avd + `</b> × Evasión<br>` : ``) +
                        ((formula.defender.wskl !== 0 && !tooltipData.includes('-nwa-')) ? `<b>` + formula.defender.wskl + `</b> × Rango de habilidad de arma<br>` : ``)
                    ;
                }
                if (Object.keys(formula.attacker).some(key => ['frnt','side','back'].includes(key) && formula.attacker[key] !== 0)) {
                    tooltipContent +=
                        `<p><b>Limitado</b></p>` +
                        `<span class="acc-facing">Frontal:</span> ` +
                        (formula.attacker.frnt !== 0 ? (formula.attacker.frnt > 0 ? `<small class="blue">mín.</small> <b>` + formula.attacker.frnt + `</b> %` : `<small class="red">máx.</small> <b>` + (100 + formula.attacker.frnt) + `</b> %`) : '-') + `<br>` +
                        `<span class="acc-facing">Lateral:</span> ` +
                        (formula.attacker.side !== 0 ? (formula.attacker.side > 0 ? `<small class="blue">mín.</small> <b>` + formula.attacker.side + `</b> %` : `<small class="red">máx.</small> <b>` + (100 + formula.attacker.side) + `</b> %`) : '-') + `<br>` +
                        `<span class="acc-facing">Trasera:</span> ` +
                        (formula.attacker.back !== 0 ? (formula.attacker.back > 0 ? `<small class="blue">mín.</small> <b>` + formula.attacker.back + `</b> %` : `<small class="red">máx.</small> <b>` + (100 + formula.attacker.back) + `</b> %`) : '-') + `<br>`
                    ;
                }
            }
        } else {
            tooltipContent = tooltips[tooltipData];
        }

        if (tooltipContent.length) {
            element.classList.remove('disabled');
            let tooltip = document.createElement('div');
            tooltip.classList.add('tooltip');
            if (element.getAttribute('data-position') === 'bottom')
                tooltip.classList.add('bottom');
            if (element.getAttribute('data-size') === 'large')
                tooltip.classList.add('large');
            tooltip.innerHTML = tooltipContent;
            element.appendChild(tooltip);

            if (!element.classList.contains('active')) {
                element.classList.add('active');
                element.addEventListener('click', function (event) {
                    event.stopPropagation();
                    let tooltip = element.querySelector('.tooltip');
                    if (!element.classList.contains('disabled') && !document.querySelector('[data-tooltip].open .tooltip')) {
                        positionTooltip(element, tooltip);

                        element.classList.add('open');

                        fadeIn(tooltip);
                    }
                });
            }
        } else {
            element.classList.add('disabled');
        }
    });
}

document.addEventListener('click', function () {
    let openTooltip = document.querySelector('[data-tooltip].open .tooltip');
    if(openTooltip) {
        openTooltip.parentNode.classList.remove('open');
        fadeOut(openTooltip);
    }
});
