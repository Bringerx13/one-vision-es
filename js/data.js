
const elements = {
    '0': {
        'name': 'Ninguno',
        'icon': 'img/icons/icon-blank.png',
        'icon-crop': 'img/icons/icon-blank.png',
        'res': ''
    },
    '1': {
        'name': 'Aire',
        'icon': 'img/icons/element-air.png',
        'icon-crop': 'img/icons/element-air-crop.png',
        'res': 'resair'
    },
    '2': {
        'name': 'Tierra',
        'icon': 'img/icons/element-earth.png',
        'icon-crop': 'img/icons/element-earth-crop.png',
        'res': 'resea'
    },
    '3': {
        'name': 'Rayo',
        'icon': 'img/icons/element-lightning.png',
        'icon-crop': 'img/icons/element-lightning-crop.png',
        'res': 'reslghtn'
    },
    '4': {
        'name': 'Agua',
        'icon': 'img/icons/element-water.png',
        'icon-crop': 'img/icons/element-water-crop.png',
        'res': 'reswtr'
    },
    '5': {
        'name': 'Fuego',
        'icon': 'img/icons/element-fire.png',
        'icon-crop': 'img/icons/element-fire-crop.png',
        'res': 'resfire'
    },
    '6': {
        'name': 'Hielo',
        'icon': 'img/icons/element-ice.png',
        'icon-crop': 'img/icons/element-ice-crop.png',
        'res': 'resice'
    },
    '7': {
        'name': 'Luz',
        'icon': 'img/icons/element-light.png',
        'icon-crop': 'img/icons/element-light-crop.png',
        'res': 'reslght'
    },
    '8': {
        'name': 'Oscuridad',
        'icon': 'img/icons/element-dark.png',
        'icon-crop': 'img/icons/element-dark-crop.png',
        'res': 'resdark'
    },
    '9': {
        'name': 'Dracónico',
        'icon': 'img/icons/element-dark.png',
        'icon-crop': 'img/icons/element-dark-crop.png',
        'res': ''
    },
    '10': {
        'name': 'Nigromancia',
        'icon': 'img/icons/element-dark.png',
        'icon-crop': 'img/icons/element-dark-crop.png',
        'res': ''
    },
    '12': {
        'name': 'Arte de Guerra',
        'icon': 'img/icons/element-dark.png',
        'icon-crop': 'img/icons/element-dark-crop.png',
        'res': ''
    },
};

const classTypes = {
    'B': {
        'name': 'Humano básico',
        'class': 'basic'
    },
    'A': {
        'name': 'Humano avanzado',
        'class': 'advanced'
    },
    'S': {
        'name': 'Humano especial',
        'class': 'special'
    },
    'D': {
        'name': 'Semihumano',
        'class': 'demi'
    },
    'M': {
        'name': 'Monstruo',
        'class': 'monster'
    },
    'U': {
        'name': 'Único',
        'class': 'special'
    }
};

const races = {
    '0': {
        'name': 'Ninguno',
        'icon': 'img/icons/icon-blank.png',
        'res': ''
    },
    '2': {
        'name': 'Humano',
        'icon': 'img/icons/damage-human.png',
        'res': 'reshum'
    },
    '4': {
        'name': 'Bestia',
        'icon': 'img/icons/damage-beast.png',
        'res': 'resbst'
    },
    '6': {
        'name': 'Reptil',
        'icon': 'img/icons/damage-reptile.png',
        'res': 'resrep'
    },
    '8': {
        'name': 'Dragón',
        'icon': 'img/icons/damage-dragon.png',
        'res': 'resdrg'
    },
    '10': {
        'name': 'Divino',
        'icon': 'img/icons/damage-divine.png',
        'res': 'resdiv'
    },
    '12': {
        'name': 'Umbra',
        'icon': 'img/icons/damage-umbra.png',
        'res': 'resum'
    },
    '14': {
        'name': 'Hada',
        'icon': 'img/icons/damage-faerie.png',
        'res': 'resfae'
    },
    '16': {
        'name': 'Fantasma',
        'icon': 'img/icons/damage-phantom.png',
        'res': 'resph'
    },
    '18': {
        'name': 'Gólem',
        'icon': 'img/icons/damage-golem.png',
        'res': 'resgol'
    },
    '38': {
        'name': 'Desconocido',
        'icon': 'img/icons/icon-unknown.png',
        'res': ''
    }
};

const alignments = {
    '0': 'Desconocido',
    '1': 'Legal',
    '2': 'Neutral',
    '3': 'Caótico'
};

const clans = {
    '0': {
        'name': 'Desconocido'
    },
    '1': {
        'name': 'Walister'
    },
    '2': {
        'name': 'Galgastan'
    },
    '3': {
        'name': 'Bakram'
    },
    '4': {
        'name': 'Xenobia'
    },
    '5': {
        'name': 'Lodis'
    },
    '6': {
        'name': 'Bolmocca'
    },
    '7': {
        'name': 'Balboede'
    }
};

const statBonusGeneric = {
    'human1': {
        'hp': 8,
        'mp': -8,
        'str': 4,
        'vit': 4,
        'dex': 0,
        'agi': 0,
        'avd': 0,
        'int': -4,
        'mnd': -4,
        'res': -2
    },
    'human2': {
        'hp': 0,
        'mp': -8,
        'str': 0,
        'vit': 0,
        'dex': 6,
        'agi': 6,
        'avd': 6,
        'int': -4,
        'mnd': -4,
        'res': -2
    },
    'human3': {
        'hp': -8,
        'mp': 8,
        'str': -2,
        'vit': -2,
        'dex': -2,
        'agi': -4,
        'avd': 0,
        'int': 4,
        'mnd': 4,
        'res': 2
    },
    'monster1': {
        'hp': 0,
        'mp': 0,
        'str': 6,
        'vit': -2,
        'dex': 2,
        'agi': 0,
        'avd': -8,
        'int': 0,
        'mnd': 0,
        'res': -2
    },
    'monster2': {
        'hp': 8,
        'mp': 0,
        'str': 0,
        'vit': 6,
        'dex': -4,
        'agi': -8,
        'avd': -8,
        'int': 0,
        'mnd': 0,
        'res': 2
    },
    'monster3': {
        'hp': -8,
        'mp': 0,
        'str': -2,
        'vit': -2,
        'dex': 6,
        'agi': 4,
        'avd': 4,
        'int': 0,
        'mnd': 0,
        'res': -2
    }
};

const damageTypes = {
    '0': {
        'name': 'Ninguno',
        'icon': 'img/icons/icon-blank.png',
        'res': ''
    },
    '1': {
        'name': 'Contundente',
        'icon': 'img/icons/damage-crush.png',
        'res': 'rescr'
    },
    '2': {
        'name': 'Cortante',
        'icon': 'img/icons/damage-slash.png',
        'res': 'ressl'
    },
    '3': {
        'name': 'Perforante',
        'icon': 'img/icons/damage-pierce.png',
        'res': 'resprc'
    },
    '4': {
        'name': 'Porcentaje',
        'icon': 'img/icons/damage-percentage.png',
        'res': ''
    },
    '5': {
        'name': 'Bruto',
        'icon': 'img/icons/damage-raw.png',
        'res': ''
    },
    '6': {
        'name': 'Vacío',
        'icon': 'img/icons/damage-void.png',
        'res': ''
    }
};

const itemTypes = {
    '32': {
        'name': 'Consumibles',
        'icon': 'img/icons/item-consumable.png'
    },
    '33': {
        'name': 'Tesoros',
        'icon': 'img/icons/item-treasure.png'
    },
    '34': {
        'name': 'Arcanos',
        'icon': 'img/icons/item-arcana.png'
    },
    '35': {
        'name': 'Marcas de clase',
        'icon': 'img/icons/item-classmark.png'
    },
    '36': {
        'name': 'Ingredientes',
        'icon': 'img/icons/item-material.png'
    },
    '37': {
        'name': 'Recetas',
        'icon': 'img/icons/item-recipe.png'
    },
    '161': {
        'name': 'Puños',
        'icon1': 'img/icons/equip-claw.png',
        'icon2': 'img/icons/equip-claw.png'
    },
    '162': {
        'name': 'Dagas',
        'icon1': 'img/icons/equip-dagger.png',
        'icon2': 'img/icons/equip-dagger.png'
    },
    '163': {
        'name': 'Espadas de 1 mano',
        'icon1': 'img/icons/equip-sword1h.png',
        'icon2': 'img/icons/equip-sword1hb.png'
    },
    '164': {
        'name': 'Espadas de 2 manos',
        'icon1': 'img/icons/equip-sword2h.png',
        'icon2': 'img/icons/equip-sword2h.png'
    },
    '165': {
        'name': 'Hachas',
        'icon1': 'img/icons/equip-axe1h.png',
        'icon2': 'img/icons/equip-axe2h.png'
    },
    '167': {
        'name': 'Lanzas',
        'icon1': 'img/icons/equip-spear1h.png',
        'icon2': 'img/icons/equip-spear2h.png'
    },
    '168': {
        'name': 'Martillos',
        'icon1': 'img/icons/equip-hammer1h.png',
        'icon2': 'img/icons/equip-hammer2h.png'
    },
    '170': {
        'name': 'Katanas de 1 mano',
        'icon1': 'img/icons/equip-katana1h.png',
        'icon2': 'img/icons/equip-katana1h.png'
    },
    '171': {
        'name': 'Katanas de 2 manos',
        'icon1': 'img/icons/equip-katana2h.png',
        'icon2': 'img/icons/equip-katana2h.png'
    },
    '172': {
        'name': 'Bastones',
        'icon1': 'img/icons/equip-cudgel1h.png',
        'icon2': 'img/icons/equip-cudgel2h.png'
    },
    '174': {
        'name': 'Látigos',
        'icon1': 'img/icons/equip-whip.png',
        'icon2': 'img/icons/equip-whip.png'
    },
    '175': {
        'name': 'Grimorios',
        'icon1': 'img/icons/equip-spellbook.png',
        'icon2': 'img/icons/equip-spellbook.png'
    },
    '176': {
        'name': 'Instrumentos',
        'icon1': 'img/icons/equip-instrument.png',
        'icon2': 'img/icons/equip-instrument.png'
    },
    '177': {
        'name': 'Armas Cortas',
        'icon1': 'img/icons/equip-sidearm.png',
        'icon2': 'img/icons/equip-throwing.png'
    },
    '178': {
        'name': 'Arcos',
        'icon1': 'img/icons/equip-bow1h.png',
        'icon2': 'img/icons/equip-bow2h.png'
    },
    '179': {
        'name': 'Ballestas',
        'icon1': 'img/icons/equip-crossbow2h.png',
        'icon2': 'img/icons/equip-crossbow1h.png'
    },
    '180': {
        'name': 'Fusiles',
        'icon1': 'img/icons/equip-fusil1h.png',
        'icon2': 'img/icons/equip-fusil2h.png'
    },
    '245': {
        'name': 'Lanzador',
        'icon1': 'img/icons/equip-lobber.png',
        'icon2': 'img/icons/equip-lobber.png'
    },
    '261': {
        'name': 'Cuerpo a cuerpo innato',
        'icon1': 'img/icons/equip-unarmed.png',
        'icon2': 'img/icons/equip-unarmed.png'
    },
    '277': {
        'name': 'A distancia innata',
        'icon1': 'img/icons/equip-throw.png',
        'icon2': 'img/icons/equip-throw.png'
    },
    '290': {
        'name': 'Cuerpo a cuerpo innato',
        'icon1': 'img/icons/equip-unarmed.png',
        'icon2': 'img/icons/equip-unarmed.png'
    },
    '291': {
        'name': 'A distancia innata',
        'icon1': 'img/icons/equip-throw.png',
        'icon2': 'img/icons/equip-throw.png'
    },
    '345': {
        'name': 'Lanzador innato',
        'icon1': 'img/icons/equip-lobber.png',
        'icon2': 'img/icons/equip-lobber.png'
    },
    '182': {
        'name': 'Escudos',
        'iconc': 'img/icons/equip-shieldcloth.png',
        'iconl': 'img/icons/equip-shieldlight.png',
        'iconh': 'img/icons/equip-shieldheavy.png'
    },
    '23': {
        'name': 'Cascos',
        'iconc': 'img/icons/equip-helmcloth.png',
        'iconl': 'img/icons/equip-helmlight.png',
        'iconh': 'img/icons/equip-helmheavy.png',
        'iconm': 'img/icons/equip-helmmage.png',
        'icona': 'img/icons/equip-helmsniper.png'
    },
    '24': {
        'name': 'Armaduras de torso',
        'iconc': 'img/icons/equip-armorcloth.png',
        'iconl': 'img/icons/equip-armorlight.png',
        'iconh': 'img/icons/equip-armorheavy.png',
        'iconm': 'img/icons/equip-armormage.png',
        'icona': 'img/icons/equip-armorlight.png'
    },
    '25': {
        'name': 'Brazales',
        'iconc': 'img/icons/equip-armcloth.png',
        'iconl': 'img/icons/equip-armlight.png',
        'iconh': 'img/icons/equip-armheavy.png',
        'iconm': 'img/icons/equip-armmage.png',
        'icona': 'img/icons/equip-armsniper.png',
        'icond': 'img/icons/equip-armhealer.png'
    },
    '27': {
        'name': 'Grebas',
        'iconc': 'img/icons/equip-legcloth.png',
        'iconl': 'img/icons/equip-leglight.png',
        'iconh': 'img/icons/equip-legheavy.png',
        'iconm': 'img/icons/equip-legmage.png',
        'icona': 'img/icons/equip-legsniper.png',
        'icond': 'img/icons/equip-leghealer.png'
    },
    '29': {
        'name': 'Joyas',
        'icon': 'img/icons/equip-jewelry.png',
        'icona': 'img/icons/equip-jewelry.png'
    }
};

const armorTypes = {
    'c': {
        'name': 'Tela'
    },
    'l': {
        'name': 'Ligera'
    },
    'h': {
        'name': 'Pesada'
    },
    'm': {
        'name': 'Mago'
    },
    'a': {
        'name': 'Francotirador'
    },
    'd': {
        'name': 'Sanador'
    }
};

const attackType = {
    '1': {
        'name': 'Directo'
    },
    '2': {
        'name': 'Línea'
    },
    '11': {
        'name': 'Recto'
    },
    '12': {
        'name': 'Arco'
    },
    '15': {
        'name': 'Línea prioritaria'
    },
    '24': {
        'name': 'Lanzar objeto'
    },
    '25': {
        'name': 'Disparo en línea'
    }
};

const itemSets = [
    {
        'id': 1,
        'name': 'Legión',
        'short': 'LG',
        'active': 0,
        'passive': 190,
        'description': '<b>Efecto:</b><br/><small><i>(equipa al menos 3 piezas del conjunto)</i></small><br/><p>Los enemigos no atacarán directamente al portador, salvo que sea la última unidad que quede en el campo de batalla</p>',
        'color': 'yellow'
    },
    {
        'id': 2,
        'name': 'Ogro',
        'short': 'OG',
        'active': 0,
        'passive': 195,
        'description': '<b>Efecto:</b><br/><small><i>(equipa al menos 3 piezas del conjunto)</i></small><br/><p>El portador obtiene un multiplicador de 1,2x en <b>Ofensiva</b> y <b>Potencia</b>, así como un multiplicador de 1,5x en <b>Dureza</b> y <b>Robustez</b></p>',
        'color': 'black'
    },
    {
        'id': 3,
        'name': 'Maestro de las sombras',
        'short': 'SM',
        'active': 277,
        'passive': 0,
        'description': '<b>Efecto:</b><br/><small><i>(equipa al menos 3 piezas del conjunto)</i></small><br/><p>El portador puede usar la habilidad activa <b>Fechorías</b></p>',
        'color': 'purple'
    },
    {
        'id': 4,
        'name': 'Francotirador',
        'short': 'SP',
        'active': 0,
        'passive': 200,
        'description': '<b>Efecto:</b><br/><small><i>(equipa al menos 3 piezas del conjunto)</i></small><br/><p>El portador obtiene un multiplicador de 1,3x en la <b>ofensiva a distancia</b></p>',
        'color': 'green'
    },
    {
        'id': 5,
        'name': 'Matadragones',
        'short': 'DS',
        'active': 312,
        'passive': 0,
        'description': '<b>Efecto:</b><br/><small><i>(equipa al menos 3 piezas del conjunto)</i></small><br/><p>El portador puede usar la habilidad activa <b>Matadragones</b></p>',
        'color': 'red'
    }
];

const abilityRangeType = {
    '0': {
        'name': '—'
    },
    '1': {
        'name': 'Directo'
    },
    '2': {
        'name': 'Línea'
    },
    '3': {
        'name': 'Indirecto'
    },
    '4': {
        'name': 'Indirecto'
    },
    '5': {
        'name': 'Indirecto'
    },
    '6': {
        'name': 'Usuario'
    },
    '7': {
        'name': 'Especial'
    },
    '10': {
        'name': 'Área del usuario'
    },
    '11': {
        'name': 'Cono'
    },
    '12': {
        'name': 'Indirecto'
    },
    '14': {
        'name': 'Todos los enemigos'
    },
    '16': {
        'name': 'Suelo'
    }
};

const abilityTargeting = {
    '0': '—',
    '1': 'Usuario y enemigos',
    '2': 'Usuario y aliados',
    '3': 'Seres vivos',
    '4': '—',
    '5': 'Aliados y enemigos',
    '6': 'Enemigos',
    '7': 'Aliados',
    '8': 'Seres vivos excepto el usuario',
    '9': 'Unidades flotantes',
    '10': 'No muertos',
    '11': 'No muertos inmovilizados',
    '12': 'Enemigos frente al usuario, con línea de visión despejada y sin escudo equipado',
    '13': 'Humanos',
    '14': 'Bestias',
    '15': 'Reptiles',
    '16': 'Dragones',
    '17': 'Divinos',
    '18': 'Umbra',
    '19': 'Hadas',
    '20': 'Fantasmas',
    '21': 'Gólems',
    '22': 'Incapacitados',
    '23': 'Solo hombres',
    '24': 'Incapacitados e inmovilizados',
    '25': 'Sin obstáculos',
    '26': 'Todos',
    '27': 'Zombis',
    '28': 'Esqueletos y fantasmas'
};

const statusEffects = {
    '1': {
        'name': 'Daño a PS'
    },
    '2': {
        'name': 'Restaurar PS'
    },
    '3': {
        'name': 'Incapacitar'
    },
    '4': {
        'name': 'Daño a PM'
    },
    '5': {
        'name': 'Cargar PM'
    },
    '6': {
        'name': 'Restablecer PM a cero'
    },
    '7': {
        'name': '—'
    },
    '8': {
        'name': 'Daño a PT'
    },
    '9': {
        'name': 'Restaurar PT'
    },
    '10': {
        'name': 'Restablecer PT a cero'
    },
    '11': {
        'name': '—'
    },
    '12': {
        'name': 'Retrasar TE'
    },
    '13': {
        'name': 'Adelantar TE a cero'
    },
    '14': {
        'name': 'Reiniciar cuenta atrás de TE'
    },
    '15': {
        'name': '—'
    },
    '16': {
        'name': 'Cambiar orientación'
    },
    '17': {
        'name': 'Exorcizar'
    },
    '18': {
        'name': 'infligir',
        '0': {
            'name': 'Incapacitado',
            'effect': 'Las unidades incapacitadas pierden 1 corazón cuando su temporizador llega a cero.'
        },
        '1': {
            'name': 'Fallecido',
            'effect': 'Las unidades fallecidas han perdido sus 3 corazones y ya no pueden utilizarse.'
        },
        '2': {
            'name': 'Inmovilizado',
            'effect': 'Los no muertos inmovilizados revivirán cuando su contador de muerte llegue a cero.'
        },
        '3': {
            'name': 'Al borde de la muerte',
            'effect': 'La unidad tiene los PS en un nivel crítico.'
        },
        '4': {
            'name': 'Sueño',
            'effect': 'Las unidades dormidas no pueden moverse ni actuar durante su turno.<p><small><i>Recibir daño elimina el sueño.</i></small></p>'
        },
        '5': {
            'name': 'Encanto',
            'effect': 'La unidad actuará como si perteneciera al equipo enemigo.<p><small><i>Recibir daño elimina el encanto.</i></small></p>'
        },
        '6': {
            'name': 'Embrujo',
            'effect': 'La unidad actuará como si perteneciera al equipo enemigo y perderá una pequeña cantidad de lealtad en cada turno.<p><small><i>A diferencia del encanto, el embrujo no desaparece al recibir daño.</i></small></p>'
        },
        '7': {
            'name': 'Despilfarro',
            'effect': 'El jugador no puede controlar la unidad y pierde cierta cantidad de goth en cada turno.'
        },
        '8': {
            'name': 'Paranoia',
            'effect': 'El jugador no puede controlar la unidad; huirá de sus aliados y rechazará la ayuda.<br>Aumenta la evasión de ataques y de hechizos de proyectil en ' + Math.abs(accuracyScaling[1].defender.prnoia) + '%<br>Reduce la evasión mágica en ' + Math.abs(accuracyScaling[21].defender.prnoia) + '%'
        },
        '9': {
            'name': 'Aturdimiento',
            'effect': 'Las acciones que no sean habilidades activas fallan el 50 % de las veces.<br>Reduce la evasión de ataques y de hechizos de proyectil en ' + Math.abs(accuracyScaling[1].defender.stn) + '%<p><small><i>Desactiva Contraataque, Ojo de la mente y Anticipación.</i></small></p>'
        },
        '10': {
            'name': 'Silencio',
            'effect': 'Las unidades silenciadas no pueden lanzar hechizos.<p><small><i>Las habilidades de los conjuntos de comandos Magia, Nigromancia y Arte de Guerra cuentan como hechizos.</i></small></p><p><small><i>Los hechizos de los objetos siguen pudiendo utilizarse.</i></small></p>'
        },
        '11': {
            'name': 'Petrificación',
            'effect': 'Las unidades petrificadas no pueden moverse ni actuar durante su turno.<br>Aumenta la resistencia a ataques y hechizos en ' + Math.abs(damageScaling[1].defender.ptrfy) + '%',
            'sharedEffect': 'Aumenta la resistencia a ataques y hechizos en ' + Math.abs(damageScaling[1].defender.ptrfy) + '%',
            'bonus': 'ptrfy'
        },
        '12': {
            'name': 'Inmovilización',
            'effect': 'La unidad no puede moverse.<br><p><small><i>Aun así, puede ser empujada o desplazada por otros medios.</i></small></p>'
        },
        '13': {
            'name': 'Atado',
            'effect': 'La unidad no puede realizar acciones, salvo habilidades activas.<p><small><i>Sobrescribe Inmovilización.</i></small></p>'
        },
        '14': {
            'name': 'PARO',
            'effect': 'El contador de TE de la unidad se detiene e impide que llegue su turno.<p><small><i>Sobrescribe Inmovilización y Atado.</i></small></p><p><small><i>La unidad aún puede reaccionar con Contraataque, Ojo de la mente y Anticipación.</i></small></p>'
        },
        '15': {
            'name': 'Veneno',
            'effect': 'Inflige una cantidad fija de daño cada 50 unidades de TE.</br><p><small><i>Las unidades envenenadas son inmunes al sueño y recibir daño de veneno elimina el encanto.</i></small></p>'
        },
        '16': {
            'name': 'Veneno',
            'effect': 'Inflige una cantidad fija de daño cada 50 unidades de TE.</br><p><small><i>Las unidades envenenadas son inmunes al sueño y recibir daño de veneno elimina el encanto.</i></small></p>'
        },
        '17': {
            'name': 'Cojera',
            'effect': 'El movimiento se reduce en 1.'
        },
        '18': {
            'name': 'Pesado',
            'effect': 'Reduce a 1 los valores de salto ascendente y descendente y desactiva el vuelo.</br>Reduce la evasión de ataques y de hechizos de proyectil en ' + Math.abs(accuracyScaling[1].defender.ldn) + '%'
        },
        '19': {
            'name': 'Marchitar',
            'effect': 'Reduce los PS máximos en un 20 %.'
        },
        '20': {
            'name': 'Confusión',
            'effect': 'Reduce los PM máximos en un 20 %.'
        },
        '21': {
            'name': 'Maldición',
            'effect': 'Reduce los PS y PM máximos en un 20 % y baja temporalmente la Suerte al valor mínimo.<p><small><i>Desactiva Contraataque, Ojo de la mente y Anticipación.</i></small></p>'
        },
        '22': {
            'name': 'Aterrorizar',
            'effect': 'Reduce la Ofensiva, la Dureza, la Potencia, la Robustez, el ATQ y la DEF en un 15 %.'
        },
        '23': {
            'name': 'Acelerar',
            'effect': 'Acelera el contador de TE de la unidad en un 50 %.'
        },
        '24': {
            'name': 'Ralentizar',
            'effect': 'Ralentiza el contador de TE de la unidad en un 50 %.'
        },
        '25': {
            'name': '—'
        },
        '26': {
            'name': 'Ágil',
            'effect': 'La unidad ignora las diferencias de altura al moverse.'
        },
        '27': {
            'name': 'Caminar sobre el agua',
            'effect': 'La unidad puede caminar y detenerse sobre el agua sin penalización.'
        },
        '28': {
            'name': '—'
        },
        '29': {
            'name': 'Caminar sobre lava',
            'effect': 'La unidad puede caminar y detenerse sobre la lava sin penalización.'
        },
        '30': {
            'name': 'Teletransporte',
            'effect': 'La unidad ignora las diferencias de altura y los obstáculos físicos al moverse.<p><small><i>El Aura de Baluarte aún puede detenerla.</i></small></p>'
        },
        '31': {
            'name': 'Levitación',
            'effect': 'La unidad ignora las trampas, puede caminar sobre el agua sin penalización, tiene un salto base de 2&#8593;/4&#8595; y cuenta como si estuviera a una elevación de +1.'
        },
        '32': {
            'name': 'Volar',
            'effect': 'La unidad ignora las diferencias de altura y todos los obstáculos al moverse.'
        },
        '33': {
            'name': 'Renovación',
            'effect': 'Restaura una cantidad fija de PS cada 50 unidades de TE.'
        },
        '34': {
            'name': 'Aura de dolor',
            'effect': 'Reduce la resistencia al daño en ' + Math.abs(damageScaling[1].defender.pnra) + '% y refleja parte del daño recibido al atacante',
            'sharedEffect': 'Reduce la resistencia al daño en ' + Math.abs(damageScaling[1].defender.pnra) + '%',
            'bonus': 'pnra'
        },
        '35': {
            'name': 'Anular',
            'effect': 'La unidad ignora un efecto que no sea un hechizo, tanto si es beneficioso como perjudicial.<p><small><i>Las habilidades de los conjuntos de comandos Magia, Nigromancia y Arte de Guerra cuentan como hechizos.</i></small></p>'
        },
        '36': {
            'name': 'Repeler',
            'effect': 'La unidad ignora un efecto de hechizo, tanto si es beneficioso como perjudicial.<p><small><i>Las habilidades de los conjuntos de comandos Magia, Nigromancia y Arte de Guerra cuentan como hechizos.</i></small></p>'
        },
        '37': {
            'name': 'Santificar',
            'effect': 'Los no muertos no pueden detenerse en casillas adyacentes a la unidad.'
        },
        '38': {
            'name': 'Ariete',
            'effect': 'La unidad ignora el Aura de Baluarte al moverse.'
        },
        '39': {
            'name': 'Fortalecer',
            'effect': 'Aumenta la bonificación de daño de los ataques en ' + Math.abs(damageScaling[1].attacker.strngthn) + '%',
            'group': 'damage',
            'bonus': 'strngthn'
        },
        '40': {
            'name': 'Debilitar',
            'effect': 'Reduce la bonificación de daño de los ataques en ' + Math.abs(damageScaling[1].attacker.wkn) + '%',
            'group': 'damage',
            'bonus': 'wkn'
        },
        '41': {
            'name': 'Hechicería',
            'effect': 'Aumenta la bonificación de daño de los hechizos en ' + Math.abs(damageScaling[37].attacker.spllcrft) + '%',
            'group': 'damage',
            'bonus': 'spllcrft'
        },
        '42': {
            'name': 'Debilitar mente',
            'effect': 'Reduce la bonificación de daño de los hechizos en ' + Math.abs(damageScaling[37].attacker.fblmnd) + '%',
            'group': 'damage',
            'bonus': 'fblmnd'
        },
        '43': {
            'name': 'Curación',
            'effect': 'Aumenta la cantidad de curación de los hechizos en ' + Math.abs(healingScaling[1].attacker.healcr) + '%<p><small><i>Solo funciona con curaciones que no sean porcentuales ni de cantidad fija.</i></small></p>'
        },
        '44': {
            'name': 'Curación corrupta',
            'effect': 'Reduce la cantidad de curación de los hechizos en ' + Math.abs(healingScaling[1].attacker.spoilh) + '%<p><small><i>Solo funciona con curaciones que no sean porcentuales ni de cantidad fija.</i></small></p>'
        },
        '45': {
            'name': 'Fortificar',
            'effect': 'Aumenta la resistencia a los ataques en ' + Math.abs(damageScaling[1].defender.frtfy) + '%',
            'group': 'defense',
            'bonus': 'frtfy'
        },
        '46': {
            'name': 'Brecha',
            'effect': 'Reduce la resistencia a los ataques en ' + Math.abs(damageScaling[1].defender.brch) + '%',
            'group': 'defense',
            'bonus': 'brch'
        },
        '47': {
            'name': 'Resistente',
            'effect': 'Aumenta la resistencia a los hechizos en ' + Math.abs(damageScaling[37].defender.rslnt) + '%',
            'group': 'defense',
            'bonus': 'rslnt'
        },
        '48': {
            'name': 'Ruptura',
            'effect': 'Reduce la resistencia a los hechizos en ' + Math.abs(damageScaling[37].defender.rptr) + '%',
            'group': 'defense',
            'bonus': 'rptr'
        },
        '49': {
            'name': 'Precisión',
            'effect': 'Aumenta la precisión en ' + Math.abs(accuracyScaling[1].attacker.prcsn) + '%'
        },
        '50': {
            'name': 'Ceguera',
            'effect': 'Reduce la precisión en ' + Math.abs(accuracyScaling[1].attacker.blnd) + '%'
        },
        '51': {
            'name': 'ELIMINADO',
            'effect': 'Aumenta la precisión a distancia en un 50 %.'
        },
        '52': {
            'name': 'ELIMINADO',
            'effect': 'Reduce la precisión a distancia en un 50 %.'
        },
        '53': {
            'name': 'Golpe mágico',
            'effect': 'Aumenta la precisión de los hechizos en ' + Math.abs(accuracyScaling[21].attacker.spllstrk) + '%'
        },
        '54': {
            'name': 'Evasión mágica',
            'effect': 'Reduce la precisión de los hechizos en ' + Math.abs(accuracyScaling[21].attacker.spllslp) + '%'
        },
        '55': {
            'name': 'Esquivar',
            'effect': 'Aumenta la evasión en ' + Math.abs(accuracyScaling[1].defender.ddg) + '%'
        },
        '56': {
            'name': 'Tambalear',
            'effect': 'Reduce la evasión en ' + Math.abs(accuracyScaling[1].defender.stggr) + '%'
        },
        '57': {
            'name': 'Protección',
            'effect': 'Aumenta la evasión de hechizos en ' + Math.abs(accuracyScaling[21].defender.wrd) + '%'
        },
        '58': {
            'name': 'Aturdimiento',
            'effect': 'Reduce la evasión de hechizos en ' + Math.abs(accuracyScaling[21].defender.dzd) + '%'
        },
        '59': {
            'name': 'Imbuido de aire',
            'effect': 'Añade como daño de AIRE adicional un 25 % del daño infligido por el ataque.<p><small><i>Este daño aumenta el rango de Imbuir, pero no se ve afectado por ninguna bonificación.</i></small></p>'
        },
        '60': {
            'name': 'Imbuido de tierra',
            'effect': 'Añade como daño de TIERRA adicional un 25 % del daño infligido por el ataque.<p><small><i>Este daño aumenta el rango de Imbuir, pero no se ve afectado por ninguna bonificación.</i></small></p>'
        },
        '61': {
            'name': 'Imbuido de rayo',
            'effect': 'Añade como daño de RAYO adicional un 25 % del daño infligido por el ataque.<p><small><i>Este daño aumenta el rango de Imbuir, pero no se ve afectado por ninguna bonificación.</i></small></p>'
        },
        '62': {
            'name': 'Imbuido de agua',
            'effect': 'Añade como daño de AGUA adicional un 25 % del daño infligido por el ataque.<p><small><i>Este daño aumenta el rango de Imbuir, pero no se ve afectado por ninguna bonificación.</i></small></p>'
        },
        '63': {
            'name': 'Imbuido de fuego',
            'effect': 'Añade como daño de FUEGO adicional un 25 % del daño infligido por el ataque.<p><small><i>Este daño aumenta el rango de Imbuir, pero no se ve afectado por ninguna bonificación.</i></small></p>'
        },
        '64': {
            'name': 'Imbuido de hielo',
            'effect': 'Añade como daño de HIELO adicional un 25 % del daño infligido por el ataque.<p><small><i>Este daño aumenta el rango de Imbuir, pero no se ve afectado por ninguna bonificación.</i></small></p>'
        },
        '65': {
            'name': 'Imbuido de luz',
            'effect': 'Añade como daño de LUZ adicional un 25 % del daño infligido por el ataque.<p><small><i>Este daño aumenta el rango de Imbuir, pero no se ve afectado por ninguna bonificación.</i></small></p>'
        },
        '66': {
            'name': 'Imbuido de oscuridad',
            'effect': 'Añade como daño de OSCURIDAD adicional un 25 % del daño infligido por el ataque.<p><small><i>Este daño aumenta el rango de Imbuir, pero no se ve afectado por ninguna bonificación.</i></small></p>'
        },
        '67': {
            'name': 'Imbuido de silencio',
            'effect': 'Los ataques infligen Silencio al acertar.'
        },
        '68': {
            'name': 'Imbuido de aturdimiento',
            'effect': 'Los ataques infligen Aturdimiento al acertar.'
        },
        '69': {
            'name': 'Imbuido de veneno',
            'effect': 'Los ataques infligen Veneno al acertar.'
        },
        '70': {
            'name': 'Resistencia al aire',
            'sharedName': 'Resistencia elemental',
            'effect': 'Aumenta la resistencia al AIRE en ' + Math.abs(damageScaling[1].defender.elres) + '%',
            'sharedEffect': 'Aumenta la resistencia elemental en ' + Math.abs(damageScaling[1].defender.elres) + '%',
            'group': 'resistance',
            'bonus': 'elres'
        },
        '71': {
            'name': 'Resistencia a la tierra',
            'effect': 'Aumenta la resistencia a la TIERRA en ' + Math.abs(damageScaling[1].defender.elres) + '%'
        },
        '72': {
            'name': 'Resistencia al rayo',
            'effect': 'Aumenta la resistencia al RAYO en ' + Math.abs(damageScaling[1].defender.elres) + '%'
        },
        '73': {
            'name': 'Resistencia al agua',
            'effect': 'Aumenta la resistencia al AGUA en ' + Math.abs(damageScaling[1].defender.elres) + '%'
        },
        '74': {
            'name': 'Resistencia al fuego',
            'effect': 'Aumenta la resistencia al FUEGO en ' + Math.abs(damageScaling[1].defender.elres) + '%'
        },
        '75': {
            'name': 'Resistencia al hielo',
            'effect': 'Aumenta la resistencia al HIELO en ' + Math.abs(damageScaling[1].defender.elres) + '%'
        },
        '76': {
            'name': 'Resistencia a la luz',
            'effect': 'Aumenta la resistencia a la LUZ en ' + Math.abs(damageScaling[1].defender.elres) + '%'
        },
        '77': {
            'name': 'Resistencia a la oscuridad',
            'effect': 'Aumenta la resistencia a la OSCURIDAD en ' + Math.abs(damageScaling[1].defender.elres) + '%'
        },
        '78': {
            'name': 'Debilidad al aire',
            'sharedName': 'Debilidad elemental',
            'effect': 'Reduce la resistencia al AIRE en ' + Math.abs(damageScaling[1].defender.elave) + '%',
            'sharedEffect': 'Reduce la resistencia elemental en ' + Math.abs(damageScaling[1].defender.elave) + '%',
            'group': 'resistance',
            'bonus': 'elave'
        },
        '79': {
            'name': 'Debilidad a la tierra',
            'effect': 'Reduce la resistencia a la TIERRA en ' + Math.abs(damageScaling[1].defender.elave) + '%'
        },
        '80': {
            'name': 'Debilidad al rayo',
            'effect': 'Reduce la resistencia al RAYO en ' + Math.abs(damageScaling[1].defender.elave) + '%'
        },
        '81': {
            'name': 'Debilidad al agua',
            'effect': 'Reduce la resistencia al AGUA en ' + Math.abs(damageScaling[1].defender.elave) + '%'
        },
        '82': {
            'name': 'Debilidad al fuego',
            'effect': 'Reduce la resistencia al FUEGO en ' + Math.abs(damageScaling[1].defender.elave) + '%'
        },
        '83': {
            'name': 'Debilidad al hielo',
            'effect': 'Reduce la resistencia al HIELO en ' + Math.abs(damageScaling[1].defender.elave) + '%'
        },
        '84': {
            'name': 'Debilidad a la luz',
            'effect': 'Reduce la resistencia a la LUZ en ' + Math.abs(damageScaling[1].defender.elave) + '%'
        },
        '85': {
            'name': 'Debilidad a la oscuridad',
            'effect': 'Reduce la resistencia a la OSCURIDAD en ' + Math.abs(damageScaling[1].defender.elave) + '%'
        }
    },
    '19': {
        'name': 'eliminar'
    },
    '20': {
        'name': 'preparar',
        '1': {
            'name': 'Golpe poderoso',
            'effect': 'El próximo ataque cuerpo a cuerpo será un golpe crítico garantizado con un 100 % de precisión.<p><small><i>También garantiza el efecto del arma al acertar, si lo tiene.</i></small></p>'
        },
        '2': {
            'name': 'Golpe certero',
            'effect': 'El próximo ataque cuerpo a cuerpo acertará con un 100 % de precisión.<p><small><i>También garantiza el efecto del arma al acertar, si lo tiene.</i></small></p>'
        },
        '3': {
            'name': 'Golpe doble',
            'effect': 'El próximo ataque cuerpo a cuerpo golpeará dos veces.<p><small><i>Ambos golpes consumen TE.</i></small></p>'
        },
        '4': {
            'name': 'Disparo tremendo',
            'effect': 'El próximo ataque a distancia será un golpe crítico garantizado con un 100 % de precisión.<p><small><i>También garantiza el efecto del arma al acertar, si lo tiene.</i></small></p><p><small><i>No funciona con fusiles.</i></small></p>'
        },
        '5': {
            'name': 'Disparo certero',
            'effect': 'El próximo ataque a distancia acertará con un 100 % de precisión.<p><small><i>También garantiza el efecto del arma al acertar, si lo tiene.</i></small></p><p><small><i>No funciona con fusiles.</i></small></p>'
        },
        '6': {
            'name': 'Disparo doble',
            'effect': 'El próximo ataque a distancia golpeará dos veces.<p><small><i>Esta habilidad no permite atacar más allá del alcance indicado del arma.</i></small></p><p><small><i>Ambos golpes consumen TE.</i></small></p><p><small><i>No funciona con fusiles ni armas arrojadizas.</i></small></p>'
        },
        '7': {
            'name': 'Conservar TE',
            'effect': 'El próximo hechizo no consumirá TE.'
        },
        '8': {
            'name': 'Prolongar',
            'effect': 'El próximo hechizo tendrá 3 casillas adicionales de alcance.'
        },
        '9': {
            'name': 'Bendición maternal',
            'effect': 'El próximo hechizo divino restaurará el doble de PS.<p><small><i>Si el hechizo no restaura PS, el efecto se desperdicia.</i></small></p><p><small><i>Las curaciones porcentuales no se ven afectadas.</i></small></p>'
        },
        '10': {
            'name': 'Conservar PM',
            'effect': 'El próximo hechizo no consumirá PM.'
        },
        '11': {
            'name': 'Falange antigua',
            'effect': 'El daño recibido se reduce en un 90 % hasta el siguiente turno.<br>Desactiva Contraataque.'
        },
        '12': {
            'name': 'Fuerza guardiana',
            'effect': 'Redirige a los PS del usuario el 50 % del daño recibido por los aliados situados a 2 casillas o menos, hasta el siguiente turno.'
        },
        '13': {
            'name': 'Impacto aterrador',
            'effect': 'El próximo ataque cuerpo a cuerpo acertará con un 100 % de precisión e infligirá Miedo.<p><small><i>También garantiza el efecto del arma al acertar, si lo tiene.</i></small></p>'
        },
        '14': {
            'name': 'Frenesí',
            'effect': 'El próximo ataque cuerpo a cuerpo alcanzará todas las casillas delante y a los lados del usuario.<p><small><i>Todas las unidades alcanzadas contraatacarán si pueden.</i></small></p>'
        },
        '15': {
            'name': 'Adrenalina',
            'effect': 'El próximo ataque cuerpo a cuerpo se ejecutará como si la FUER fuera un 50 % mayor.'
        },
        '16': {
            'name': 'Escudo humano',
            'effect': 'Los aliados situados a 2 casillas o menos absorberán el 50 % del daño recibido por el usuario hasta el siguiente turno.'
        },
        '17': {
            'name': 'Espíritu de la espada',
            'effect': 'El próximo ataque con katana se ejecutará como si el ATQ del arma fuera un 25 % mayor.'
        },
        '18': {
            'name': 'Ojo de la mente',
            'effect': 'El usuario esquivará con seguridad todos los ataques cuerpo a cuerpo básicos hasta el siguiente turno.'
        },
        '19': {
            'name': 'Anticipación',
            'effect': 'El usuario interceptará todos los ataques cuerpo a cuerpo básicos con un ataque propio, siempre que estén dentro de su alcance.'
        },
        '20': {
            'name': 'Matadragones',
            'effect': 'El próximo ataque tendrá un 50 % más de Ofensiva y ATQ contra dragones y acertará con un 100 % de precisión.<p><small><i>También garantiza el efecto del arma al acertar, si lo tiene.</i></small></p>',
            'sharedName': 'Cazador de <Race>',
            'sharedEffect': 'El próximo ataque tendrá un 50 % más de Ofensiva y ATQ contra la raza objetivo.'
        },
        '21': {
            'name': 'Azote de dragones',
            'effect': 'El próximo ataque cuerpo a cuerpo tendrá un 25 % más de Ofensiva y ATQ contra dragones.',
            'sharedName': 'Azote de <Race>',
            'sharedEffect': 'El próximo ataque cuerpo a cuerpo tendrá un 25 % más de Ofensiva y ATQ contra la raza objetivo.'
        },
        '22': {
            'name': 'Potenciar dragones',
            'effect': 'El próximo ataque de un dragón infligirá el doble de daño.',
            'sharedName': 'Potenciar <Race>',
            'sharedEffect': 'El próximo ataque infligirá el doble de daño.'
        },
        '23': {
            'name': 'Repeler dragones',
            'effect': 'El usuario esquivará con seguridad todos los ataques de dragones hasta el siguiente turno.<br>Desactiva Contraataque.'
        },
        '24': {
            'name': 'Concentración',
            'effect': 'El próximo ninjutsu acertará con un 100 % de precisión.'
        },
        '25': {
            'name': 'Postura de acero',
            'effect': 'La Dureza, la Robustez y la DEF aumentan un 50 % hasta el siguiente turno.'
        },
        '26': {
            'name': 'Ataque furtivo',
            'effect': 'El próximo ataque cuerpo a cuerpo tendrá un 30 % más de Ofensiva y ATQ si se ejecuta por detrás.'
        },
        '27': {
            'name': 'Tiro preciso',
            'effect': 'El próximo ataque con fusil será un golpe crítico garantizado con un 100 % de precisión.<p><small><i>También garantiza el efecto del arma al acertar, si lo tiene.</i></small></p>'
        },
        '28': {
            'name': 'Corrección de rumbo',
            'effect': 'El próximo ataque con fusil ignorará los obstáculos y acertará con un 100 % de precisión.<p><small><i>También garantiza el efecto del arma al acertar, si lo tiene.</i></small></p>'
        },
        '29': {
            'name': 'Matabestias',
            'effect': 'El próximo ataque tendrá un 50 % más de Ofensiva y ATQ contra bestias y acertará con un 100 % de precisión.<p><small><i>También garantiza el efecto del arma al acertar, si lo tiene.</i></small></p>'
        },
        '30': {
            'name': 'Azote de bestias',
            'effect': 'El próximo ataque cuerpo a cuerpo tendrá un 25 % más de Ofensiva y ATQ contra bestias.'
        },
        '31': {
            'name': 'Potenciar bestias',
            'effect': 'El próximo ataque de una bestia infligirá el doble de daño.'
        },
        '32': {
            'name': 'Repeler bestias',
            'effect': 'El usuario esquivará con seguridad todos los ataques de bestias hasta el siguiente turno.<br>Desactiva Contraataque.'
        },
        '33': {
            'name': 'Azote de gólems',
            'effect': 'El próximo ataque cuerpo a cuerpo tendrá un 25 % más de Ofensiva y ATQ contra gólems.'
        },
        '34': {
            'name': 'Potenciar gólems',
            'effect': 'El próximo ataque de un gólem infligirá el doble de daño.'
        },
        '35': {
            'name': 'Reflejo',
            'effect': 'El próximo hechizo lanzado contra el usuario se reflejará y regresará al lanzador.'
        },
        '36': {
            'name': 'Azote del mal',
            'effect': 'El próximo ataque cuerpo a cuerpo tendrá un 25 % más de Ofensiva y ATQ contra umbras.'
        },
        '37': {
            'name': 'Provocación',
            'effect': 'Los enemigos tendrán más probabilidades de atacar al usuario hasta el siguiente turno.<p><small><i>En teoría.</i></small></p>'
        },
        '38': {
            'name': 'Velo acuático',
            'effect': 'Hasta el próximo ataque, se considerará que el usuario está sobre el agua.'
        },
        '39': {
            'name': 'Nudo gordiano',
            'effect': 'El daño recibido se reduce en un 90 % hasta el siguiente turno y se añade a las reservas de PT del usuario.<br>Disables Counterhit',
            'sharedEffect': 'El daño recibido se reduce en un 90 % hasta el siguiente turno.'
        },
        '40': {
            'name': "Nature's Touch",
            'effect': 'El próximo hechizo infligirá 1,5 veces más daño.'
        },
        '41': {
            'name': 'Voz resonante',
            'effect': 'La próxima canción tendrá el doble de duración.'
        },
        '42': {
            'name': 'Voz atronadora',
            'effect': 'La próxima canción tendrá 1 casilla adicional de área.'
        },
        '43': {
            'name': 'Carrera',
            'effect': 'El próximo movimiento tendrá 3 casillas adicionales de alcance.'
        },
        '44': {
            'name': 'Instinto',
            'effect': 'La próxima habilidad especial acertará con un 100 % de precisión.<p><small><i>También garantiza el efecto de la habilidad al acertar, si lo tiene.</i></small></p>'
        },
        '45': {
            'name': 'Piel espinosa',
            'effect': 'El daño recibido se reduce en un 80 % hasta el siguiente turno y se refleja al atacante.<br>Desactiva Contraataque.',
            'sharedEffect': 'El daño recibido se reduce en un 80 % hasta el siguiente turno.'
        },
        '46': {
            'name': 'Finta',
            'effect': 'El próximo ataque tendrá la misma precisión que si se ejecutara por detrás.'
        },
        '47': {
            'name': 'Ampliar fuerza',
            'effect': 'El Aura de Baluarte contará como si tuviera un rango más hasta el siguiente turno.<p><small><i>Esta es la única forma de alcanzar el Aura de Baluarte V.</i></small></p>'
        },
        '48': {
            'name': 'Apóstata',
            'effect': 'La unidad ignora todos los efectos de hechizo hasta el siguiente turno, tanto si son beneficiosos como perjudiciales.<p><small><i>Las habilidades de los conjuntos de comandos Magia, Nigromancia y Arte de Guerra cuentan como hechizos.</i></small></p>'
        },
        '49': {
            'name': 'Torre de marfil',
            'effect': 'La unidad ignora todos los efectos que no sean hechizos hasta el siguiente turno, tanto si son beneficiosos como perjudiciales.<p><small><i>Las habilidades de los conjuntos de comandos Magia, Nigromancia y Arte de Guerra cuentan como hechizos.</i></small></p>'
        }
    },
    '21': {
        'name': 'Empeorar el clima'
    },
    '22': {
        'name': 'Mejorar el clima'
    },
    '23': {
        'name': 'Eliminar un beneficio'
    },
    '24': {
        'name': 'Eliminar un perjuicio'
    },
    '25': {
        'name': 'Eliminar todos los perjuicios'
    },
    '26': {
        'name': 'Mirar hacia el usuario'
    },
    '27': {
        'name': 'Empuje'
    },
    '28': {
        'name': 'Meditar'
    },
    '29': {
        'name': 'Reclutar'
    },
    '30': {
        'name': 'Convertir PT en PS'
    },
    '31': {
        'name': 'Convertir PT en PM'
    },
    '32': {
        'name': 'Despilfarro'
    },
    '33': {
        'name': 'Clon de Aura de Muralla'
    },
    '34': {
        'name': 'Clon de Santuario'
    },
    '35': {
        'name': 'Rompe sombras'
    },
    '36': {
        'name': 'Huir del campo de batalla'
    },
    '37': {
        'name': 'Teletransportar a la unidad objetivo'
    },
    '38': {
        'name': 'Desactivar trampa en la casilla'
    },
    '39': {
        'name': 'Desactivar trampa en una casilla aleatoria'
    },
    '40': {
        'name': 'Detectar trampas'
    },
    '41': {
        'name': 'Quitar habilidad preparada'
    },
    '42': {
        'name': 'Orientación aleatoria'
    },
    '43': {
        'name': 'Mostrar puntos'
    },
    '44': {
        'name': 'Robar'
    },
    '45': {
        'name': 'Colocar trampa'
    },
    '46': {
        'name': 'Impedir que los no muertos se levanten'
    },
    '47': {
        'name': 'Impedir la resurrección'
    },
    '48': {
        'name': 'Absorber o compartir PM'
    },
    '49': {
        'name': 'Invocar refuerzos'
    },
    '50': {
        'name': 'Permitir la resurrección'
    },
    '51': {
        'name': 'Eliminar zombificación'
    },
    '52': {
        'name': 'Crear doble'
    },
    '53': {
        'name': 'Convertir en zombi'
    },
    '54': {
        'name': 'Mover unidad incapacitada o inmovilizada'
    },
    '55': {
        'name': 'Convertir en esqueleto o fantasma'
    },
    '56': {
        'name': 'Convertir en liche'
    },
    '57': {
        'name': 'Convertir en caballero ángel'
    },
    '58': {
        'name': 'Convertir en humano'
    },
    '59': {
        'name': 'Intercambiar cuerpos con un enemigo'
    },
    '60': {
        'name': 'Convertir al usuario en arma'
    },
    '61': {
        'name': 'Quitar 1 corazón'
    },
    '62': {
        'name': 'Restaurar 1 corazón'
    },
    '63': {
        'name': 'Convertir PT en PS (repartido)'
    },
    '64': {
        'name': 'Mirada petrificante'
    },
    '65': {
        'name': 'Aumentar atributo permanentemente'
    },
    '66': {
        'name': '—'
    },
    '67': {
        'name': "Consumir Farol de Calabaza"
    },
    '68': {
        'name': "Crear Farol de Calabaza"
    },
    '69': {
        'name': 'Crear barricada'
    },
    '70': {
        'name': 'Revelar afinidad elemental'
    },
    '71': {
        'name': 'Destruir barricada'
    },
    '72': {
        'name': 'Adelantar contador de TE según PT/PM gastados (repartido)'
    },
    '73': {
        'name': 'Aumentar suerte temporalmente'
    },
    '74': {
        'name': 'Mover de nuevo'
    }
};

const abilityType = {
    '0': {
        'name': 'Efecto de objeto',
        'icon': 'img/icons/ability-item.png'
    },
    '1': {
        'name': 'Magia de aire',
        'icon': 'img/icons/element-air.png'
    },
    '2': {
        'name': 'Magia de tierra',
        'icon': 'img/icons/element-earth.png'
    },
    '3': {
        'name': 'Magia de rayo',
        'icon': 'img/icons/element-lightning.png'
    },
    '4': {
        'name': 'Magia de agua',
        'icon': 'img/icons/element-water.png'
    },
    '5': {
        'name': 'Magia de fuego',
        'icon': 'img/icons/element-fire.png'
    },
    '6': {
        'name': 'Magia de hielo',
        'icon': 'img/icons/element-ice.png'
    },
    '7': {
        'name': 'Magia divina',
        'icon': 'img/icons/element-light.png'
    },
    '8': {
        'name': 'Magia oscura',
        'icon': 'img/icons/element-dark.png'
    },
    '9': {
        'name': 'Magia dracónica',
        'icon': 'img/icons/ability-draconic.png'
    },
    '9s': {
        'name': 'Magia dracónica',
        'icon': 'img/icons/ability-draconic.png'
    },
    '10': {
        'name': 'Nigromancia',
        'icon': 'img/icons/ability-necromancy.png'
    },
    '11': {
        'name': '—'
    },
    '12': {
        'name': 'Arte de Guerra',
        'icon': 'img/icons/ability-artofwar.png'
    },
    '12n': {
        'name': 'Arte de Guerra - Ninjutsu',
        'icon': 'img/icons/ability-ninjutsu.png'
    },
    '12d': {
        'name': 'Arte de Guerra - Danzas',
        'icon': 'img/icons/ability-wardance.png'
    },
    '12s': {
        'name': 'Arte de Guerra - Canciones',
        'icon': 'img/icons/ability-song.png'
    },
    '12b': {
        'name': 'Arte de Guerra - Granadas',
        'icon': 'img/icons/ability-bomb.png'
    },
    '12g': {
        'name': 'Arte de Guerra - Geomancia',
        'icon': 'img/icons/ability-geomancy.png'
    },
    '13': {
        'name': '—'
    },
    '14': {
        'name': '—'
    },
    '15': {
        'name': '—'
    },
    '16': {
        'name': 'Efecto de objeto',
        'icon': 'img/icons/ability-item.png'
    },
    '17': {
        'name': 'Trampa',
        'icon': 'img/icons/ability-trap.png'
    },
    '18': {
        'name': 'Habilidad especial',
        'icon': 'img/icons/ability-special.png'
    },
    '19': {
        'name': 'Habilidad de acción',
        'icon': 'img/icons/ability-action.png'
    },
    '20': {
        'name': 'Efecto de evento'
    },
    '21': {
        'name': '—'
    },
    '22': {
        'name': 'Arte Suprema de puño',
        'icon': 'img/icons/equip-claw.png'
    },
    '23': {
        'name': 'Arte Suprema de daga',
        'icon': 'img/icons/equip-dagger.png'
    },
    '24': {
        'name': 'Arte Suprema de espada de 1 mano',
        'icon': 'img/icons/equip-sword1h.png'
    },
    '25': {
        'name': 'Arte Suprema de espada de 2 manos',
        'icon': 'img/icons/equip-sword2h.png'
    },
    '26': {
        'name': 'Arte Suprema de hacha',
        'icon': 'img/icons/equip-axe1h.png'
    },
    '27': {
        'name': 'Arte Suprema'
    },
    '28': {
        'name': 'Arte Suprema de lanza',
        'icon': 'img/icons/equip-spear2h.png'
    },
    '29': {
        'name': 'Arte Suprema de martillo',
        'icon': 'img/icons/equip-hammer2h.png'
    },
    '30': {
        'name': 'Arte Suprema'
    },
    '31': {
        'name': 'Arte Suprema de katana de 1 mano',
        'icon': 'img/icons/equip-katana1h.png'
    },
    '32': {
        'name': 'Arte Suprema de katana de 2 manos',
        'icon': 'img/icons/equip-katana2h.png'
    },
    '33': {
        'name': 'Arte Suprema de maza',
        'icon': 'img/icons/equip-cudgel2h.png'
    },
    '34': {
        'name': 'Arte Suprema'
    },
    '35': {
        'name': 'Arte Suprema de látigo',
        'icon': 'img/icons/equip-whip.png'
    },
    '36': {
        'name': 'Arte Suprema de grimorio',
        'icon': 'img/icons/equip-spellbook.png'
    },
    '37': {
        'name': 'Arte Suprema de instrumento',
        'icon': 'img/icons/equip-instrument.png'
    },
    '38': {
        'name': 'Arte Suprema'
    },
    '39': {
        'name': 'Arte Suprema'
    },
    '40': {
        'name': 'Arte Suprema de Armas Cortas',
        'icon': 'img/icons/equip-sidearm.png'
    },
    '41': {
        'name': 'Arte Suprema de arco',
        'icon': 'img/icons/equip-bow2h.png'
    },
    '42': {
        'name': 'Arte Suprema de ballesta',
        'icon': 'img/icons/equip-crossbow2h.png'
    },
    '43': {
        'name': 'Arte Suprema de fusil',
        'icon': 'img/icons/equip-fusil2h.png'
    }
};

const skillType = {
    '1': {
        'name': 'Apoyo',
        'icon': 'img/icons/skill-support.png'
    },
    '1w': {
        'name': 'Habilidad de arma'
    },
    '1ma': {
        'name': 'Maestría'
    },
    '1mr': {
        'name': 'Maestría'
    },
    '1md': {
        'name': 'Maestría'
    },
    '1mo': {
        'name': 'Maestría'
    },
    '1ar': {
        'name': 'Apoyo'
    },
    '1as': {
        'name': 'Apoyo'
    },
    '2': {
        'name': 'Acción',
        'icon': 'img/icons/skill-action.png'
    },
    '2ie': {
        'name': 'Acción'
    },
    '3': {
        'name': 'Comando',
        'icon': 'img/icons/skill-command.png'
    },
    '4': {
        'name': 'Especial',
        'icon': 'img/icons/skill-special.png'
    }
};

const skillGroup = {
    '1': {
        'name': 'Maestría defensiva',
        'symbol': 'DM'
    },
    '3': {
        'name': 'Aura',
        'symbol': 'A'
    },
    '4': {
        'name': 'Contraataque',
        'symbol': 'CH'
    },
    '5': {
        'name': 'Golpe contundente',
        'symbol': 'B'
    },
    '6': {
        'name': 'Núcleo de gólem',
        'symbol': 'GC'
    },
    '18': {
        'name': 'Claridad',
        'symbol': 'CL'
    },
    '19': {
        'name': 'Eficacia',
        'symbol': 'EF'
    },
    '21': {
        'name': 'Salto',
        'symbol': 'J'
    },
    '22': {
        'name': 'Vadeo',
        'symbol': 'WD'
    },
    '24': {
        'name': 'Alquimia de campo',
        'symbol': 'FA'
    },
    '25': {
        'name': 'PT máximo',
        'symbol': 'TP'
    },
    '27': {
        'name': 'Estratega',
        'symbol': 'T'
    },
    '31': {
        'name': 'Imbuir espejo',
        'symbol': 'MI'
    },
    '32': {
        'name': 'Maestría del espejo',
        'symbol': 'MM'
    },
    '33': {
        'name': 'Espejo',
        'symbol': 'M'
    },
    '34': {
        'name': 'Protección',
        'symbol': 'W'
    },
    '35': {
        'name': 'Resonancia del espejo',
        'symbol': 'MR'
    }
};

const skillPassives = {
    'var-w': {
        'text': 'Añade <b>' + damageScaling[1].attacker.wskl + ' de Ofensiva</b> y <b>' + accuracyScaling[1].attacker.wskl +'% de probabilidad de impacto</b> por <b>rango</b> a los ataques y técnicas finales de <b>[insert1]</b>'
    },
    '1': {
        'insert1': 'Puño'
    },
    '2': {
        'insert1': 'Daga'
    },
    '3': {
        'insert1': 'Espada de 1 mano'
    },
    '4': {
        'insert1': 'Espada de 2 manos'
    },
    '5': {
        'insert1': 'Hacha'
    },
    '7': {
        'insert1': 'Lanza'
    },
    '8': {
        'insert1': 'Martillo'
    },
    '10': {
        'insert1': 'Katana de 1 mano'
    },
    '11': {
        'insert1': 'Katana de 2 manos'
    },
    '12': {
        'insert1': 'Maza'
    },
    '14': {
        'insert1': 'Látigo'
    },
    '15': {
        'insert1': 'Grimorio'
    },
    '16': {
        'insert1': 'Instrumento'
    },
    '17': {
        'insert1': 'Arma secundaria'
    },
    '18': {
        'insert1': 'Arco'
    },
    '19': {
        'insert1': 'Ballesta'
    },
    '20': {
        'insert1': 'Fusil'
    },
    'var-mr': {
        'text': 'Adds <b>' + damageScaling[1].attacker.rac + ' de Ofensiva</b> por <b>rango</b> a los impactos contra las unidades de <b>[insert1]</b>'
    },
    '22': {
        'insert1': 'Humano'
    },
    '23': {
        'insert1': 'Bestia'
    },
    '24': {
        'insert1': 'Reptil'
    },
    '25': {
        'insert1': 'Dragón'
    },
    '26': {
        'insert1': 'Divino'
    },
    '27': {
        'insert1': 'Umbra'
    },
    '28': {
        'insert1': 'Hada'
    },
    '29': {
        'insert1': 'Fantasma'
    },
    '30': {
        'insert1': 'Gólem'
    },
    'var-ma': {
        'text': 'Adds <b>' + damageScaling[1].attacker.aug + ' de Ofensiva/Potencia</b> por <b>rango</b> a los impactos del elemento <b>[insert1]</b> | Añade <b>' + damageScaling[1].defender.aug + ' de Dureza/Robustez</b> por <b>rango</b> contra los impactos recibidos del elemento <b>[insert2]</b>'
    },
    '31': {
        'insert1': 'Aire',
        'insert2': 'Aire'
    },
    '32': {
        'insert1': 'Tierra',
        'insert2': 'Tierra'
    },
    '33': {
        'insert1': 'Rayo',
        'insert2': 'Rayo'
    },
    '34': {
        'insert1': 'Agua',
        'insert2': 'Agua'
    },
    '35': {
        'insert1': 'Fuego',
        'insert2': 'Fuego'
    },
    '36': {
        'insert1': 'Hielo',
        'insert2': 'Hielo'
    },
    '37': {
        'insert1': 'Luz',
        'insert2': 'Oscuridad'
    },
    '38': {
        'insert1': 'Oscuridad',
        'insert2': 'Luz'
    },
    '39': {
        'text': 'Añade una probabilidad adicional del <b>5%</b>(?) por <b>rango</b> de realizar una <b>Parada</b> contra un ataque básico <b>cuerpo a cuerpo</b> si la evasión falla.'
    },
    '40': {
        'text': 'Añade una probabilidad adicional del <b>5%</b>(?) por <b>rango</b> de realizar una <b>Parada</b> contra un ataque básico <b>a distancia</b> si la evasión falla.'
    },
    '41': {
        'text': 'Reduce la probabilidad de <b>Parada</b> del objetivo en un <b>4%</b>(?) por <b>rango</b>.'
    },
    'var-ie': {
        'text': 'Si también está equipado <b>Potenciar [insert1]</b>, esta habilidad reduce un <b>4%</b> por <b>rango de Potenciar</b> el <b>daño final</b> de los impactos recibidos del elemento <b>[insert2]</b>.'
    },
    '71': {
        'insert1': 'Aire',
        'insert2': 'Aire'
    },
    '72': {
        'insert1': 'Tierra',
        'insert2': 'Tierra'
    },
    '73': {
        'insert1': 'Rayo',
        'insert2': 'Rayo'
    },
    '74': {
        'insert1': 'Agua',
        'insert2': 'Agua'
    },
    '75': {
        'insert1': 'Fuego',
        'insert2': 'Fuego'
    },
    '76': {
        'insert1': 'Hielo',
        'insert2': 'Hielo'
    },
    '77': {
        'insert1': 'Luz',
        'insert2': 'Oscuridad'
    },
    '78': {
        'insert1': 'Oscuridad',
        'insert2': 'Luz'
    },
    'var-ar': {
        'text': 'Detiene el movimiento de las unidades <b>enemigas</b> en un área de [insert1].'
    },
    '80': {
        'insert1': '<b>1</b> casilla al frente, a los lados y por detrás'
    },
    '81': {
        'insert1': '<b>1</b> casilla al frente o por detrás y <b>2</b> a los lados'
    },
    '82': {
        'insert1': '<b>1</b> casilla al frente, en diagonal delantera o por detrás y <b>3</b> a los lados'
    },
    '83': {
        'insert1': '<b>2</b> casillas al frente o por detrás, <b>1</b> en diagonal delantera y <b>3</b> a los lados'
    },
    '84': {
        'insert1': '<b>3</b> casillas al frente o por detrás, <b>2</b> en diagonal delantera y <b>4</b> a los lados'
    },
    'group-4': {
        'text': 'Contraataca un ataque básico <b>cuerpo a cuerpo</b> si el atacante está dentro del alcance e inflige el <b>[insert1]%</b> del daño normal.'
    },
    '87': {
        'insert1': '50'
    },
    '88': {
        'insert1': '75'
    },
    '89': {
        'insert1': '100'
    },
    'group-5': {
        'text': 'Otorga un <b>[insert1]%</b> de probabilidad de empujar al objetivo con un ataque básico.'
    },
    '92': {
        'insert1': '50'
    },
    '93': {
        'insert1': '75'
    },
    '94': {
        'insert1': '100'
    },
    '96': {
        'text': 'Aumenta un <b>25%</b> la <b>bonificación de daño de ataque</b>.'
    },
    '102': {
        'text': 'Aumenta un <b>50%</b> la <b>resistencia al daño de ataque</b>.'
    },
    '111': {
        'text': 'Aumenta un <b>25%</b> la <b>resistencia al daño de hechizos</b>.'
    },
    '112': {
        'text': 'Aumenta un <b>50%</b> la <b>resistencia al daño de hechizos</b>.'
    },
    '117': {
        'text': 'Aumenta un <b>50%</b> la <b>probabilidad de impacto de los ataques cuerpo a cuerpo</b>.'
    },
    '141': {
        'text': 'Aumenta un <b>25%</b> la <b>evasión frente a hechizos de estado</b>.'
    },
    'group-18': {
        'text': 'Aumenta un <b>[insert1]%</b> la regeneración natural de <b class="pink">PM</b>.'
    },
    '156': {
        'insert1': '25'
    },
    '157': {
        'insert1': '50'
    },
    '158': {
        'insert1': '75'
    },
    '159': {
        'insert1': '100'
    },
    'group-19': {
        'text': 'Reduce un <b>[insert1]%</b> el consumo de <b class="pink">PM</b>.'
    },
    '162': {
        'insert1': '10'
    },
    '163': {
        'insert1': '15'
    },
    '164': {
        'insert1': '20'
    },
    'group-34': {
        'text': 'Otorga inmunidad a [insert1].'
    },
    '166': {
        'insert1': '<b>Petrificación</b>'
    },
    '167': {
        'insert1': '<b>Aturdimiento</b>'
    },
    '168': {
        'insert1': '<b>Sueño</b>'
    },
    '169': {
        'insert1': '<b>Encanto</b> y <b>Embrujo</b>'
    },
    '170': {
        'insert1': '<b>Despilfarro</b> y <b>Paranoia</b>'
    },
    '172': {
        'insert1': '<b>Silencio</b>'
    },
    '173': {
        'insert1': '<b>Ralentizar</b>'
    },
    '174': {
        'insert1': '<b>Inmovilización</b>, <b>Atado</b> y <b>PARO</b>'
    },
    '175': {
        'insert1': '<b>Pesado</b>'
    },
    '176': {
        'insert1': '<b>Aterrorizar</b>'
    },
    '177': {
        'insert1': '<b>Veneno</b>'
    },
    '178': {
        'insert1': '<b>Marchitar</b> y <b>Maldición</b>'
    },
    '179': {
        'insert1': '<b>La mayoría de los estados alterados</b>'
    },
    '181': {
        'text': 'Aumenta en <b>1</b> el <b>alcance de movimiento</b>.'
    },
    'group-21': {
        'text': 'Aumenta en <b>[insert1]</b> el <b>alcance de salto</b> ascendente y descendente.'
    },
    '183': {
        'insert1': '1'
    },
    '184': {
        'insert1': '2'
    },
    'group-22': {
        'text': 'Permite moverse por casillas de <b>Agua</b> con un coste de movimiento de <b>[insert1]</b>.'
    },
    '185': {
        'insert1': '2'
    },
    '186': {
        'insert1': '1'
    },
    'var-as': {
        'text': 'Impide que las unidades <b>no muertas</b> entren en el área de [insert1].'
    },
    '188': {
        'insert1': '<b>1</b> tile to the front, side and rear'
    },
    '189': {
        'insert1': '<b>2</b> casillas al frente, a los lados o por detrás y <b>1</b> en diagonal'
    },
    '190': {
        'text': 'Los enemigos ignorarán a esta unidad mientras no sea la última que quede en pie.'
    },
    '191': {
        'text': 'Otorga inmunidad al <b>Empuje</b>.'
    },
    '192': {
        'text': 'Permite usar el comando <b>Ataque doble</b> al equipar dos armas <b>cuerpo a cuerpo</b>.'
    },
    '193': {
        'text': 'Muestra la <b>trayectoria</b> de los <b>ataques a distancia</b>.'
    },
    '194': {
        'text': 'Otorga inmunidad al <b>Aura de Baluarte</b> | Reduce en <b class="red">1</b> el <b>alcance de movimiento</b>.'
    },
    '195': {
        'text': 'Aumenta considerablemente la <b>Ofensiva</b>, la <b>Potencia</b>, la <b>Dureza</b> y la <b>Robustez</b> de la unidad.'
    },
    '196': {
        'text': 'Permite utilizar objetos consumibles avanzados.'
    },
    '197': {
        'text': 'Permite utilizar todos los objetos consumibles.'
    },
    '200': {
        'text': 'Aumenta considerablemente el <b>ataque a distancia</b> de la unidad.'
    },
    'group-25': {
        'text': 'Aumenta en <b>[insert1]</b> los <b class="orange">PT</b> <b>máximos</b> de la unidad.'
    },
    '202': {
        'insert1': '50'
    },
    '204': {
        'insert1': '100'
    },
    '207': {
        'text': 'Mejora la calidad de los <b>tesoros enterrados</b> que se encuentran.'
    },
    'group-27': {
        'text': 'Aumenta un <b>[insert1]%</b> la regeneración natural de <b class="orange">PT</b>.'
    },
    '209': {
        'insert1': '10'
    },
    '210': {
        'insert1': '40'
    },
    '213': {
        'text': 'Devuelve al atacante el <b>20%</b> del <b>daño de ataque</b> recibido.'
    },
    '216': {
        'text': 'Devuelve al lanzador el <b>20%</b> del <b>daño de hechizo</b> recibido.'
    },
    '219': {
        'text': 'Absorbe el <b>40%</b> del coste de <b class="pink">PM</b> de los <b>hechizos dañinos</b> recibidos.'
    }
};

const npcClasses = {
    '71': {
        'name': 'Comandante caballero (PNJ)'
    },
    '72': {
        'name': 'Templario mortal'
    },
    '73': {
        'name': 'Obispo oscuro'
    },
    '76': {
        'name': 'Señor oscuro (Dorgalua)'
    },
    '77': {
        'name': 'Señor oscuro (Ogro)'
    },
    '78': {
        'name': 'Resucitado (Rodrick)'
    }
};

const storyPoints = {
    '1': 'al inicio del capítulo 1',
    '2': 'a mediados del capítulo 1',
    '3': 'al final del capítulo 1',
    '4': 'al inicio del capítulo 2',
    '5': 'a mediados del capítulo 2',
    '6': 'al final del capítulo 2',
    '7': 'al inicio del capítulo 3',
    '8': 'a mediados del capítulo 3',
    '9': 'al final del capítulo 3',
    '10': 'al inicio del capítulo 4',
    '11': 'en el capítulo 4, después de Hagia Banhamuba',
    '12': 'en el capítulo 4, después de Barnicia',
    '13': 'en el capítulo 4, después de Heim',
    '14': 'después de CODA - Episodio 1',
    '15': 'después de CODA - Episodio final',
    '201': 'al obtener la clase (es necesario reclutar a Deneb)',
    '202': 'al obtener la clase (es necesario reclutar a Deneb)',
    '203': 'al obtener la clase (es necesario reclutar a Deneb)',
    '204': 'al obtener la clase (es necesario reclutar a Deneb)',
    '205': 'al obtener la clase (es necesario reclutar a Deneb)'
};

const baseStats = {
    '0': {
        'name': 'PS'
    },
    '1': {
        'name': 'PM'
    },
    '2': {
        'name': 'Fuerza'
    },
    '3': {
        'name': 'Vitalidad'
    },
    '4': {
        'name': 'Destreza'
    },
    '5': {
        'name': 'Agilidad'
    },
    '6': {
        'name': 'Evasión'
    },
    '7': {
        'name': 'Inteligencia'
    },
    '8': {
        'name': 'Mente'
    },
    '9': {
        'name': 'Resistencia'
    },
    '10': {
        'name': 'Suerte'
    }
};

const movementType = {
    '1': '2/3',
    '2': '3/4',
    '3': '1/2',
    '4': 'Teletransporte',
    '5': 'Volar',
    '6': 'Flotar'
};

const movementPerk = {
    '7': 'Vadear',
    '8': 'Nadar',
    '10': 'Lava'
};

const derivedStatList = {
    1: {
        formula: 'damage',
        formulaId: 1,
        side: 'attacker'
    },
    2: {
        formula: 'damage',
        formulaId: 7,
        side: 'attacker'
    },
    3: {
        formula: 'damage',
        formulaId: 13,
        side: 'attacker'
    },
    4: {
        formula: 'damage',
        formulaId: 19,
        side: 'attacker'
    },
    5: {
        formula: 'damage',
        formulaId: 1,
        side: 'defender'
    },
    6: {
        formula: 'accuracy',
        formulaId: 1,
        side: 'attacker'
    },
    7: {
        formula: 'accuracy',
        formulaId: 1,
        side: 'defender'
    },
    8: {
        formula: 'damage',
        formulaId: 37,
        side: 'attacker'
    },
    9: {
        formula: 'damage',
        formulaId: 37,
        side: 'defender'
    },
    10: {
        formula: 'accuracy',
        formulaId: 21,
        side: 'attacker'
    },
    11: {
        formula: 'accuracy',
        formulaId: 21,
        side: 'defender'
    },
    12: {
        formula: 'accuracy',
        formulaId: 23,
        side: 'attacker'
    },
    13: {
        formula: 'accuracy',
        formulaId: 23,
        side: 'defender'
    },
    14: {
        formula: 'accuracy',
        formulaId: 25,
        side: 'defender'
    },
    15: {
        formula: 'accuracy',
        formulaId: 29,
        side: 'defender'
    },
    16: {
        formula: 'accuracy',
        formulaId: 27,
        side: 'attacker'
    },
    17: {
        formula: 'accuracy',
        formulaId: 27,
        side: 'defender'
    }
}