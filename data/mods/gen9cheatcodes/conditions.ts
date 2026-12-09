import { activateCode, disableCode, CheatCodes } from "./scripts";
import { Utils } from '../../../lib';

export const Conditions: import("../../../sim/dex-conditions").ModdedConditionDataTable = {
	// team codes. KEEP THIS ALPHABETIZED
	aaaaaa: {
		name: "AAAAAA",
		onModifyMove(move, pokemon, target) {
			activateCode(this, 'aaaaaa', pokemon.side.name);
			if (move.flags['sound']) move.willCrit = true;
		},
	},
	ablaze: {
		name: 'ABLAZE',
		onModifyAtkPriority: 5,
		onModifyAtk(atk, source, target, move) {
			const boostTypes = source.getTypes();
			if (boostTypes.includes(move.type) && source.hp <= source.maxhp / 3) {
				activateCode(this, 'ablaze', source.side.name);
				return this.chainModify(1.5);
			}
		},
		onModifySpAPriority: 5,
		onModifySpA(atk, source, target, move) {
			const boostTypes = source.getTypes();
			if (boostTypes.includes(move.type) && source.hp <= source.maxhp / 3) {
				activateCode(this, 'ablaze', source.side.name);
				return this.chainModify(1.5);
			}
		},
	},
	absent: {
		name: "ABSENT",
		onTryBoost(boost, target, source, effect) {
			if (source && target === source) return;
			let activated = false;
			let i: BoostID;
			for (i in boost) {
				if (boost[i]! < 0) {
					delete boost[i];
					activated = true;
				}
			}
			if (activated) {
				activateCode(this, 'absent', target.side.name);
				this.add("-fail", target, "unboost", "[from] ability: Clear Body", `[of] ${target}`, '[silent]');
			};
		},
	},
	apples: {
		name: "APPLES",
	},
	arctic: { // TODO: Effect not coded yet
		name: "ARCTIC",
	},
	aurora: {
		name: "AURORA",
		onResidual(target, source, effect) {
			let count;
			if (!count || count > 4) count = 0;
			const weathers: { [k: number]: string } = {
				1: 'snowscape',
				2: 'raindance',
				3: 'sunnyday',
				4: 'sandstorm',
			};
			count++;
			activateCode(this, 'aurora', target.side.name, null, `Setting to ${weathers[count]}`);
			this.field.setWeather(weathers[count], target, CheatCodes);
		},
	},
	bees: {
		name: "BEES",
		onResidual(pokemon) {
			const move = this.dex.moves.get(this.sample(['Attack Order', 'Heal Order']));
			activateCode(this, 'bees', pokemon.side.name, null, `using ${move}`);
			this.actions.useMove(move, pokemon);
		},
	},
	block: {
		name: "BLOCK",
		onFoeTryMove(source, target, move) {
			if (target.isAlly(source) || !move.selfSwitch) return;
			activateCode(this, 'block', target.side.name);
			this.add('cant', target, 'code: BLOCK', move, `[of] ${target}`);
			return false;
		},
	},
	bootie: {
		name: "BOOTIE",
		// hardcoded in each hazard
	},
	bounty: {
		name: "BOUNTY",
		onSourceAfterFaint(length, target, source, effect) {
			if (effect?.effectType === 'Move') {
				const bestStat = source.getBestStat(true, true);
				this.boost({ [bestStat]: length }, source);
			}
		},
	},
	bugsy: {
		name: "BUGSY",
	},
	chaos: {
		name: "CHAOS",
		onResidual(pokemon) {
			const move = this.dex.moves.get('Metronome');
			activateCode(this, 'chaos', pokemon.side.name, null, `using ${move}`);
			this.actions.useMove(move, pokemon);
		},
	},
	chroma: { // TODO: Effect not coded yet
		name: "CHROMA",
	},
	climax: {
		name: "CLIMAX",
		onStart(pokemon) {
			if (pokemon.side.pokemonLeft > 1) return;
			this.boost({ atk: 1, spa: 1, spe: 1 });
			activateCode(this, 'climax', pokemon.side.name, null, `boosting ${pokemon.name}`);
			disableCode(this, 'team', pokemon.side);
		}
	},
  cobras: { // TODO: Effect not coded yet
		name: "COBRAS",
  },
	coffee: {
		name: "COFFEE",
		onSourceTryAddVolatile(status, target, source, sourceEffect) {
			if (status.id !== 'mustrecharge') return;
			activateCode(this, 'coffee', source.side.name);
			return false;
		},
		onModifyDamage(dmg, source, target, move) {
			if (
				(move.volatileStatus && move.volatileStatus === 'mustrecharge') ||
				(move.self?.volatileStatus && move.self.volatileStatus === 'mustrecharge')
			) {
				return this.chainModify(0.8);
			}
		},
		onTryBoost(boost, target, source, effect) {
			if (boost.spe && boost.spe < 0) {
				activateCode(this, 'coffee', target.side.name);
				delete boost.spe;
			}
		},
	},
	coven: { // TODO: Effect not coded yet
		name: "COVEN",
	},
	cowboy: {
		name: "COWBOY",
		onBasePowerPriority: 23,
		onBasePower(basePower, attacker, defender, move) {
			if (move.flags['bullet']) {
				this.debug('COWBOY boost');
				return this.chainModify(1.3);
			}
		},
	},
	crash: {
		name: "CRASH",
		onStart(pokemon) {
			const foe = pokemon.foes()[0];
			foe.m.innates.push('slowstart');
			// hack to instantly activate
			foe.addVolatile('slowstart');
			this.add('-start', foe, 'ability: Slow Start');

			activateCode(this, 'crash', pokemon.side.name, null, `effect applied to ${foe}`);
			disableCode(this, 'team', pokemon.side);
		},
	},
	drake: {
		name: "DRAKE",
		onModifyMovePriority: -5,
		onModifyMove(move) {
			if (!move.ignoreImmunity) move.ignoreImmunity = {};
			if (move.ignoreImmunity !== true) {
				move.ignoreImmunity['Dragon'] = true;
			}
		},
	},
	enby: {
		name: "ENBY",
		onModifyDamage(dmg, source, target, move) {
			if (source.gender === 'N') return this.chainModify(1.5);
		},
	},
	espeon: {
		name: "ESPEON",
	},
	exequy: {
		name: "EXEQUY",
	},
	fluffy: {
		name: "FLUFFY",
	},
	forest: {
		name: "FOREST",
		onHit(target, source, move) {
			if (move.type === 'Grass' && !target.hasType('Grass') && target.addType('Grass')) {
				activateCode(this, 'forest', source.side.name, null, `added Grass type to ${target.name}`);
				this.add('-start', target, 'typeadd', 'Grass', '[from] move: Forest\'s Curse');
			}
		},
	},
	four: {
		name: "FOUR",
	},
	gitgud: {
		name: "GITGUD",
		onSourceAfterFaint(length, target, source, effect) {
			if (effect?.effectType !== 'Move') return;
			// copy of getBestStat but rotated for worst
			let statName: StatIDExceptHP = 'atk';
			let worstStat = 8192;
			const stats: StatIDExceptHP[] = ['atk', 'def', 'spa', 'spd', 'spe'];
			for (const i of stats) {
				if (source.getStat(i, false, true) < worstStat) {
					statName = i;
					worstStat = source.getStat(i, false, true);
				}
			}
			activateCode(this, 'gitgud', source.side.name, null, `boosting ${statName}`);
			this.heal(source.maxhp / 8, source, source, `cheats` as unknown as Effect);
			this.boost({ [statName]: 1 }, source);
		},
	},
	god: { // TODO: Effect not coded yet
		name: "GOD",
	},
	gofish: {
		name: "GOFISH",
		onModifyAtk(relayVar, source, target, move) {
			if (source.m.codeEffects['gofish']) return this.chainModify(source.m.codeEffects['gofish']);
		},
		onModifyDef(relayVar, source, target, move) {
			if (source.m.codeEffects['gofish']) return this.chainModify(source.m.codeEffects['gofish']);
		},
		onModifySpA(relayVar, source, target, move) {
			if (source.m.codeEffects['gofish']) return this.chainModify(source.m.codeEffects['gofish']);
		},
		onModifySpD(relayVar, source, target, move) {
			if (source.m.codeEffects['gofish']) return this.chainModify(source.m.codeEffects['gofish']);
		},
	},
	groovy: { // TODO: Effect not coded yet
		name: "GROOVY",
	},
	i: {
		name: "I",
		onStart(pokemon) {
			this.boost({ atk: 1, def: 1, spa: 1, spd: 1, spe: 1 });
		},
	},
	inject: { // TODO: Effect not coded yet
		name: "INJECT",
	},
	iron: {
		name: "IRON",
		onStart(pokemon) {
			this.add('-activate', pokemon, 'code: IRON');
			this.effectState.bestStat = pokemon.getBestStat(false, true);
			this.add('-start', pokemon, pokemon.hasAbility('quarkdrive') ? 'IRON' : 'Quark Drive' + this.effectState.bestStat);
		},
		onModifyAtkPriority: 5,
		onModifyAtk(atk, pokemon) {
			if (this.effectState.bestStat !== 'atk' || pokemon.ignoringAbility()) return;
			this.debug('code: IRON atk boost');
			return this.chainModify([5325, 4096]);
		},
		onModifyDefPriority: 6,
		onModifyDef(def, pokemon) {
			if (this.effectState.bestStat !== 'def' || pokemon.ignoringAbility()) return;
			this.debug('code: IRON def boost');
			return this.chainModify([5325, 4096]);
		},
		onModifySpAPriority: 5,
		onModifySpA(spa, pokemon) {
			if (this.effectState.bestStat !== 'spa' || pokemon.ignoringAbility()) return;
			this.debug('code: IRON spa boost');
			return this.chainModify([5325, 4096]);
		},
		onModifySpDPriority: 6,
		onModifySpD(spd, pokemon) {
			if (this.effectState.bestStat !== 'spd' || pokemon.ignoringAbility()) return;
			this.debug('code: IRON spd boost');
			return this.chainModify([5325, 4096]);
		},
		onModifySpe(spe, pokemon) {
			if (this.effectState.bestStat !== 'spe' || pokemon.ignoringAbility()) return;
			this.debug('code: IRON spe boost');
			return this.chainModify(1.5);
		},
		onSwitchOut(pokemon) {
			this.add('-end', pokemon, 'IRON');
		},
		onFaint(pokemon) {
			this.add('-end', pokemon, 'IRON', `[silent]`);
		},
		onModifyMove(move, pokemon, target) {
			if (!(pokemon.getStat('def', true, true) > pokemon.getStat('atk', true, true)) ||
				!pokemon.hasType('Steel') || move.category !== 'Physical') return;
			activateCode(this, 'iron', pokemon.side.name, null, `overriding stat to Def`);
			move.overrideOffensiveStat = 'def';
		},
		onDamage(damage, target, source, effect) {
			if (effect.effectType !== 'Move' && target.hasType('Steel')) {
				activateCode(this, 'iron', target.side.name, null, `suppressing indirect damage`);
				return false;
			}
		},
	},
	latios: {
		name: "LATIOS",
		onModifyAtkPriority: 5,
		onModifyAtk(atk, attacker, defender, move) {
			if (move.type === 'Dragon' || move.type === 'Psychic') {
				this.debug('LATIOS boost');
				return this.chainModify(1.2);
			}
		},
		onModifySpAPriority: 5,
		onModifySpA(atk, attacker, defender, move) {
			if (move.type === 'Dragon' || move.type === 'Psychic') {
				this.debug('LATIOS boost');
				return this.chainModify(1.2);
			}
		},
		onStart(pokemon) {
			pokemon.m.innates.push('levitate');
			pokemon.addVolatile('ability: Levitate');
			disableCode(this, 'team', pokemon.side);
		},
	},
	lmfao: {
		name: "LMFAO",
		onModifyMove(move, pokemon, target) {
			if (!move.terrain && !move.weather) return;
			activateCode(this, 'lmfao', pokemon.side.name);
			move.selfSwitch = true;
		},
	},
	lowest: {
		name: "LOWEST",
		onStart(pokemon) {
			let statName: StatIDExceptHP = 'atk';
			let worstStat = 8192;
			const stats: StatIDExceptHP[] = ['atk', 'def', 'spa', 'spd', 'spe'];
			for (const i of stats) {
				if (source.getStat(i, false, true) < worstStat) {
					statName = i;
					worstStat = source.getStat(i, false, true);
				}
			},
			activateCode(this, 'lowest', source.side.name, null, `boosting ${statName}`);
			this.boost({ [statName]: 1 }, source);
		},
	},
	martyr: { // TODO: Effect not coded yet
		name: "MARTYR",
	},
	misty: { // TODO: Effect not coded yet
		name: "MISTY",
	},
	muscle: { // TODO: Effect not coded yet
		name: "MUSCLE",
	},
	neuter: {
		name: "NEUTER",
	},
	noclip: {
		name: "NOCLIP",
		onModifyMove(move) {
			move.infiltrates = true;
		},
		// terrain effect implemented in each terrain
		// hazard immunity effect hardcoded in each hazard
	},
	papers: {
		name: "PAPERS",
		// hardcoded in Stealth Rock
	}, 
	petmod: {
		name: "PETMOD",
	},
	pride: {
		name: "PRIDE",
		onModifyDamage(dmg, source, target, move) {
			if (!source.m.prideBoost) return;
			activateCode(this, 'pride', source.side.name, null, `boost: ${source.m.prideBoost}`);
			return this.chainModify(source.m.prideBoost);
		},
	},
	quetta: {
		name: "QUETTA",
		// implemented in the scripts
	},
	quip: {
		name: "QUIP",
		onStart(pokemon) {
			this.actions.useMove('taunt', pokemon);
		},
	},
	return: {
		name: "RETURN",
		onStart(pokemon) {
			if (pokemon.side.pokemonLeft > 3) return;
			activateCode(this, 'return', pokemon.side.name);
			this.actions.useMove('revivalblessing', pokemon);
			disableCode(this, 'team', pokemon.side);
		},
	},
	rubber: {
		name: "RUBBER",
		onTryHit(target, source, move) {
			if (move.type === 'Electric') return false;
		},
		onStart(pokemon) {
			pokemon.addVolatile('magiccoat');
		},
		onResidual(pokemon) {
			pokemon.removeVolatile('magiccoat');
		},
	},
	scamp: { // TODO: Effect not coded yet
		name: "SCAMP",
	},
	screen: {
		name: "SCREEN",
		onStart(pokemon) {
			let cond;
			const stat = pokemon.getBestStat(true);
			if (stat === "def")	cond = "Reflect";
			if (stat === "spd") cond = 'Light Screen';
			if (cond) {
				activateCode(this, 'screen', pokemon.side.name);
				pokemon.side.removeSideCondition('reflect');
				pokemon.side.removeSideCondition('lightscreen');
				// debug is hack to prevent Light Clay from being passed
				pokemon.side.addSideCondition(cond, "debug", CheatCodes);
			};
		},
	},
	shift: { // TODO: Effect not coded yet
		name: "SHIFT",
	},
	shower: {
		name: "SHOWER",
	},
	silent: {
		name: "SILENT",
	},
	sleuth: {
		name: "SLEUTH",
		onStart(pokemon) {
			pokemon.addVolatile('foresight', pokemon, CheatCodes);
		},
	},
	spooky: {
		name: "SPOOKY",
		onSourceModifyDamage(relayVar, source, target, move) {
			if (move.type === 'Dark' || move.type === 'Ghost') {
				activateCode(this, 'spooky', target.side.name);
				return this.chainModify(0.75);
			}
		},
	},
	stone: { // TODO: Effect not coded yet
		name: "STONE",
	},
	suivez: { // TODO: Effect not coded yet
		name: "SUIVEZ",
	},
	sunny: {
		name: "SUNNY",
		onStart(pokemon) {
			pokemon.m.innates.push('drought');
			pokemon.addVolatile('ability: Drought');
			disableCode(this, 'team', pokemon.side);
		},
	},
	survey: {
		name: "SURVEY",
		onStart(pokemon) {
			const name = Utils.escapeHTML(pokemon.species.name);
			const item = pokemon.set.item ? this.dex.items.get(pokemon.set.item).name : `No Item${pokemon.m.codes['team'] === 'quetta' ? ' (Removed by QUETTA)' : ''}`;
			const moves = pokemon.set.moves
				.map(m => `- ${this.dex.moves.get(m).name}`)
				.join('<br />');

			this.add('html', `<div class="infobox"><details><summary>Set for ${name}:</summary>Item: ${item}<br />Moves:<br />${moves}</details></div>`);
		},
	},
	tackle: {
		name: "TACKLE",
		onAnySwitchIn(pokemon) {
			if (!pokemon.hp || pokemon.fainted) return;
			activateCode(this, 'tackle', pokemon.side.name);
			this.actions.useMove('Tackle', pokemon);
		},
	},
	tracks: {
		name: "TRACKS",
		onAnyAccuracy(accuracy, target, source, move) {
			return true;
		},
	},
	ubers: { // TODO: Effect not coded yet
		name: "UBERS",
	},
	victor: {
		name: "VICTOR",
		onStart(pokemon) {
			pokemon.moveSlots.push({
				id: 'vcreate' as ID,
				move: 'V-Create',
				pp: 1,
				maxpp: 1,
				target: 'normal',
				disabled: false,
				used: false,
				virtual: true,
			});
		},
		onAfterMove(source, target, move) {
			if (move.id !== 'vcreate') return;
			for (const p of source.side.pokemon) {
				p.m.codeEffects['victor'] = true;
			}
			source.moveSlots.slice(0, source.moveSlots.length - 1);
		},
		onSourceModifyAccuracy(accuracy) {
			if (typeof accuracy === 'number') return accuracy * 1.1;
		},
	},
	voodoo: { // TODO: Effect not coded yet
		name: "VOODOO",
	},
	walker: {
		name: "WALKER",
	},
	wizard: {
		name: "WIZARD",
	},
	zekrom: {
		name: "ZEKROM",
		onStart(pokemon) {
			pokemon.formeChange('Zekrom', CheatCodes, true);
			pokemon.baseTypes = pokemon.types = ['Dragon', 'Electric'];
			disableCode(this, 'team', pokemon.side);
		}
	},
	yoink: {
		name: "YOINK",
		onAfterHit(target, source, move) {
			if (!target || target === source || target.isAlly(source)) return;
			if (source.item || source.volatiles['gem']) return;
			const yourItem = target.takeItem(source);
			if (!yourItem) return;
			if (!this.singleEvent('TakeItem', yourItem, target.itemState, source, target, move, yourItem) ||
				!source.setItem(yourItem)) {
				target.item = yourItem.id;
				return;
			}
			activateCode(this, 'yoink', source.side.name, null, `stole ${yourItem.name} from ${target.name}`);
			this.add('-enditem', target, yourItem, '[silent]', '[from] code: YOINK', `[of] ${source}`);
			this.add('-item', source, yourItem, '[from] code: YOINK', `[of] ${target}`);
		},
	},
	zigzag: {
		name: "ZIGZAG",
		onBeforeMove(source, target, move) {
			if (source.newlySwitched || !source.lastMoveUsed) return;
			if (move.id === source.lastMoveUsed.id) {
				if (source.m.codeEffects['zigzag'] === 'false') return;
				source.m.codeEffects['zigzag'] = false;
				this.debug(`${source.side.name}'s ZIGZAG deactivated`);
			} else {
				if (source.m.codeEffects['zigzag'] === 'true') return;
				source.m.codeEffects['zigzag'] = true;
				this.debug(`${source.side.name}'s ZIGZAG activated`);
			}
		},
		onSwitchOut(pokemon) {
			pokemon.m.codeEffects['zigzag'] = false;
		},
		onModifyDamage(dmg, source, target, move) {
			if (!source.m.codeEffects['zigzag']) return;
			activateCode(this, 'zigzag', source.side.name, source);
			return this.chainModify(1.2);
		},
		onSourceModifyDamage(dmg, source, target, move) {
			if (!source.m.codeEffects['zigzag']) return;
			activateCode(this, 'zigzag', source.side.name, source);
			return this.chainModify(0.75);
		},
	},
	

	// set codes. KEEP THIS ALPHABETIZED
	alt: {
		name: "ALT",
		effectType: 'Condition',
		onStart(pokemon) {
			this.field.addPseudoWeather('Trick Room', pokemon, CheatCodes);
		},
		onResidual(pokemon) {
			if (pokemon.newlySwitched) return;
			this.field.addPseudoWeather('Trick Room', pokemon, CheatCodes);
		},
		onSwitchOut(pokemon) {
			this.field.removePseudoWeather('Trick Room');
		},
		onFaint(target, source, effect) {
			this.field.removePseudoWeather('Trick Room');
		},
	},
	baby: { // TODO: Effect not coded yet
		name: "BABY",
	},
	beat: { // TODO: Effect not coded yet
		name: "BEAT",
	},
	buns: { // TODO: Effect not coded yet
		name: "BUNS",
	},
	burp: { // TODO: Effect not coded yet
		name: "BURP",
	},
	burn: {
		name: "BURN",
		effectType: 'Condition',
		onAfterMoveSecondarySelf(source, target, move) {
			if (!move.flags['contact'] || target === source ||
				target.isProtected() || !target.hurtThisTurn) return;
			if (target.trySetStatus('brn', source, CheatCodes)) {
				activateCode(this, 'burn', source.side.name, source);
			};
		},
	},
	chip: {
		name: "CHIP",
		onAfterMoveSecondarySelf(source, target, move) {
			if (!target.hp || move.category === 'Status' || target.isAlly(source)) return;
			activateCode(this, 'chip', source.side.name, source);
			this.damage(target.maxhp / 16, target, source, this.effect);
		},
	},
	claw: {
		name: "CLAW",
		onBasePowerPriority: 21,
		onBasePower(basePower, attacker, defender, move) {
			if (move.flags['contact']) {
				return this.chainModify(1.3);
			}
		},
	},
	coal: { // TODO: Effect not coded yet
		name: "COAL",
	},
	debt: {
		name: "DEBT",
	},
	dmax: { // TODO: Effect not coded yet
		name: "DMAX",
	},
	eels: {
		name: "EELS",
	},
	eggs: {
		name: "EGGS",
	},
	evil: { // TODO: Effect not coded yet
		name: "EVIL",
	},
	fam: { // TODO: Effect not coded yet
		name: "FAM",
	},
	fast: {
		name: "FAST",
		onStart(pokemon) {
			this.boost({ spe: 1 }, pokemon, pokemon, CheatCodes, false, true);
			disableCode(this, 'set', null, pokemon);
		},
	},
	fat: {
		name: "FAT",
		onModifyWeightPriority: 1,
		onModifyWeight(weighthg) {
			return weighthg * 4;
		},
		onModifyTypePriority: -1,
		onModifyType(move, pokemon) {
			if (move.id === 'heavyslam') move.type = pokemon.getTypes()[0];
		},
	},
	fest: {
		name: "FEST",
		},
	fire: {
		name: "FIRE",
		onModifyMove(move, pokemon, target) {
			if (move.id === pokemon.getMoveSlot(0)?.id) {
				move.type = 'Fire';
			};
		},
		onBasePower(bp, source, target, move) {
			if (move.id === source.getMoveSlot(0)?.id) {
				activateCode(this, 'star', source.side.name, source, `new BP: ${bp * 1.2}`);
				return bp * 1.2;
			};
		},
	},
	fish: {
		name: "FISH",
	},
	fist: {
		name: "FIST",
		onModifyMove(move, pokemon, target) {
			if (move.flags['punch']) {
				delete move.flags['contact'];
			}
		},
		onBasePower(basePower, attacker, defender, move) {
			if (move.flags['punch']) {
				activateCode(this, 'fist', attacker.side.name, attacker, `boosting ${move.name}`);
				return this.chainModify(1.3);
			}
		},
	},
	gatr: {
		name: "GATR",
	},
	gene: {
		name: "GENE",
		onStart(pokemon) {
			if (pokemon.item) return;
			activateCode(this, 'gene', pokemon.side.name, pokemon);
			this.boost({ 'atk': 2 }, pokemon, pokemon, CheatCodes, false, true);
			pokemon.addVolatile('confusion', null, CheatCodes);
		},
	},
	go: {
		name: "GO",
		onModifyPriority(priority, source, target, move) {
			if (move.category === 'Status') return;
			activateCode(this, 'go', source.side.name, source);
			return priority + 2;
		},
		onAfterMoveSecondarySelf(source, target, move) {
			this.add('-message', 'Coins were scattered everywhere!');
		},
	},
	gold: {
		name: "GOLD",
	},
	hail: {
		name: "HAIL",
		onSwitchIn(pokemon) {
			if (!pokemon.hp || pokemon.fainted) return;
			activateCode(this, 'hail', pokemon.side.name, pokemon);
			this.actions.useMove('Hail', pokemon);
		},
	},
	haze: {
		name: "HAZE",
		onStart(pokemon) {
			this.actions.useMove('haze', pokemon);
		},
	},
	heal: {
		name: "HEAL",
		onStart(pokemon) {
			this.actions.useMove('healbell', pokemon);
		},
	},
	juke: { // TODO: Effect not coded yet
		name: "JUKE",
	},
	king: { // TODO: Effect not coded yet
		name: "KING",
	},
	larp: { // TODO: Effect not coded yet
		name: "LARP",
	},
	lazy: {
		name: "LAZY",
		onFoeTrapPokemon(pokemon) {
			if (pokemon.volatiles['yawn']) pokemon.tryTrap(true);
		},
	},
	less: { // TODO: Effect not coded yet
		name: "LESS",
	},
	lets: {
		name: "LETS",
	},
	life: {
		name: "LIFE",
		onAfterMoveSecondarySelf(pokemon, target, move) {
			if (!pokemon.hp) return;
			const heal = Math.trunc(pokemon.maxhp / 8);
			activateCode(this, 'life', pokemon.side.name, pokemon, `healing ${heal}`);
			this.heal(heal, pokemon, pokemon, this.effect);
		},
	},
	luck: {
		name: "LUCK",
		onModifyCritRatio(critRatio, source, target, move) {
			return critRatio + 2;
		},
		onModifyMovePriority: 5,
		onModifyMove(move, pokemon, target) {
			if (move.secondary?.chance) {
				return move.secondary.chance = move.secondary.chance * 2;
			};
			if (move.secondaries) {
				for (const s of move.secondaries) {
					if (s.chance) s.chance = s.chance * 2;
				}
			};
		},
	},
	mega: {
		name: "MEGA",
		onStart(pokemon) {
			if (!pokemon.species.otherFormes) return;
			const megas = pokemon.species.otherFormes
				.map(f => Dex.species.get(f))
				.filter(m => m.forme.startsWith('Mega'));
			const preferMegaX = pokemon.getNature().plus === 'atk';
			const mega =
				(preferMegaX && megas.find(s => s.forme === 'Mega-X')) ||
				megas.find(s => s.forme === 'Mega-Y') ||
				megas.find(s => s.forme === 'Mega');
			if (mega) {
				activateCode(this, 'mega', pokemon.side.name, pokemon, `transforming to ${mega.name}`);
				pokemon.formeChange(mega.id, this.effect, true);
				if (pokemon.baseTypes !== pokemon.m.moddedTypes) {
					this.add('-start', pokemon, 'typechange', pokemon.getTypes(true, true).join('/'),
						'[silent]', '[from] format: Cheat Codes');
				}
			};
		},
	},
	moms: {
		name: "MOMS",
	},
	monk: {
		name: "MONK",
	},
	nuke: {
		name: "NUKE",
		onBeforeFaint(pokemon, effect) {
			activateCode(this, 'nuke', pokemon.side.name, pokemon);
			this.boost({ atk: -12 }, pokemon, pokemon, CheatCodes);
			this.actions.useMove('explosion', pokemon);
		},
	},
	okay: {
		name: "OKAY",
		onImmunity(type, pokemon) {
			return false;
		},
		onSourceImmunity(type, pokemon) {
			return false;
		},
		onEffectiveness(effectiveness, target, type, move) {
			return 0;
		},
		onSourceEffectiveness(effectiveness, target, type, move) {
			return 0;
		},
	},
	paid: {
		name: "PAID",
	},
	pawn: { // TODO: Effect not coded yet
		name: "PAWN",
	},
	pika: {
		name: "PIKA",
	},
	pulp: { // TODO: Effect not coded yet
		name: "PULP",
	},
	qa: { // TODO: Effect not coded yet
		name: "QA",
	},
	rest: {
		name: "REST",
	},
	rise: {
		name: "RISE",
		onSourceAfterFaint(length, target, source, effect) {
			if (effect?.effectType === 'Move') {
				const bestStat = source.getBestStat(true, true);
				this.boost({ [bestStat]: length }, source);
			}
		},
	},
	rock: {
		name: "ROCK",
		onImmunity(type) {
			if (type === 'sandstorm') return false;
		},
		onModifySpD(spd, pokemon) {
			if (this.field.isWeather('sandstorm')) {
				activateCode(this, 'rock', pokemon.side.name, pokemon);
				return this.chainModify(1.5);
			}
		},
	},
	sick: { // TODO: Effect not coded yet
		name: "SICK",
	},
	sips: {
		name: "SIPS",
		onTryHit(target, source, move) {
			if (target !== source && move.type === 'Water') {
				activateCode(this, 'sips', target.side.name, target);
				this.add('-immune', target, '[from] code: SIPS');
				return null;
			}
		},
	},
	ski: {
		name: "SKI",
		onAfterMoveSecondarySelf(source, target, move) {
			if (!move || move.category === 'Status' || !target ||
				target === source || target.isAlly(source)) return;
			if (this.field.setWeather('snowscape', source, CheatCodes)) {
				activateCode(this, 'ski', source.side.name, source);
			}
		},
	},
	spin: {
  		name: "SPIN",
	},
	stab: {
		name: 'STAB',
		onModifyDamage(dmg, source, target, move) {
			if (move.forceSTAB || source.hasType(move.type)) {
				activateCode(this, 'stab', source.side.name, source);
				return this.chainModify(1.1);
			}
		},
	},
	star: {
		name: "STAR",
		onModifyMove(move, pokemon, target) {
			if (move.id === pokemon.getMoveSlot(0)?.id) {
				move.type = 'Fairy';
			};
		},
		onBasePower(bp, source, target, move) {
			if (move.id === source.getMoveSlot(0)?.id) {
				activateCode(this, 'star', source.side.name, source, `new BP: ${bp * 1.2}`);
				return bp * 1.2;
			};
		},
	},
	swap: { // TODO: Effect not coded yet
		name: "SWAP",
	},
	tear: {
		name: "TEAR",
		onStart(pokemon) {
			let activated = false;
			for (const target of pokemon.adjacentFoes()) {
				if (!activated) {
					activated = true;
				}
				const stat = this.sample(['atk', 'def', 'spa', 'spd', 'spe', 'accuracy', 'evasion']);
				this.boost({ [stat]: -1 }, target, pokemon, CheatCodes);
			}
		},
	},
	tier: {
		name: "TIER",
		onModifyDamage(dmg, source, target, move) {
			const tier = source.species.natDexTier;
			const boost: { [k: number]: string[] } = {
				1.1: ['OU', 'Uber', 'AG'],
				1.2: ['UU', 'UUBL'],
				1.3: ['RU', 'RUBL'],
				1.7: ['NFE'],
				1.9: ['LC'],
			};
			const key = Object.entries(boost).find(([, tiers]) => tiers.includes(tier));
			// fallback should never trigger, but i dont feel like crashing the battle when it does
			const multiplier = key ? Number(key[0]) : 1;
			this.debug(`TIER: ${source.name}'s damage multipler from ${tier}: ${multiplier}`);
			return this.chainModify(multiplier);
		},
	},
	trap: {
		name: "TRAP",
		onAfterMoveSecondarySelf(source, target, move) {
			if (!target || target === source || target.fainted) return;
			if (target.addVolatile('trapped', source, move, 'trapper')) {
				activateCode(this, 'trap', source.side.name, source);
			}
		},
	},
	trek: {
		name: "TREK",
	},
	true: {
		name: "TRUE",
		onModifyMove(move, pokemon, target) {
			const normalPrimary = pokemon.getTypes(false, true)[0];
			if (move.type === 'Normal' && normalPrimary !== 'Normal') {
				move.type = normalPrimary;
			}
		},
	},
	tune: {
		name: "TUNE",
		onSourceDamagingHit(damage, target, source, move) {
			activateCode(this, 'tune', target.side.name, target);
			for (const pokemon of this.getAllActive()) {
				pokemon.addVolatile('perishsong', target, CheatCodes);
				this.add('-start', pokemon, 'perish3', '[silent]');
			}
		},
	},
	vine: {
		name: "VINE",
		onModifyMovePriority: -1,
		onModifyMove(move, pokemon, target) { // Not sure if this is the correct way
			if (move.id !== 'vinewhip') return;
			move.basePower = 90;
			if (pokemon.getStat('spa') > pokemon.getStat('atk')) {
				move.category = 'Special';
				activateCode(this, 'vine', pokemon.side, pokemon, `making move category special`);
			}
			if (pokemon.getStat('spa', false, true) > pokemon.getStat('atk', false, true)) move.category = 'Special';
		},
	},
	volt: {
		name: "VOLT",
		onBasePower(basePower, attacker, defender, move) {
			if (move.type === 'Electric') {
				activateCode(this, 'volt', attacker.side.name, attacker);
				return this.chainModify(1.1);
			}
		},
	},
	warp: {
		name: "WARP",
		onModifyMove(move) {
			move.ignoreImmunity = true;
		},
		onFoeEffectiveness(typeMod, target, type, move) {
			// The effectiveness of Freeze Dry on Water isn't reverted
			if (move?.id === 'freezedry' && type === 'Water') return;
			if (move && !this.dex.getImmunity(move, type)) return 1;
			// Ignore normal effectiveness, prevents bug with Tera Shell
			if (typeMod) return -typeMod;
		},
	},
	waxy: {
		name: "WAXY",
		onResidual(target, source, effect) {
			this.actions.useMove('Wish', target);
		},
	},
	what: {
		name: "WHAT",
		onSourceTryAddVolatile(status, target, source, sourceEffect) {
			if (status.id === 'mustrecharge') return false;
		},
		onModifyMove(move, pokemon, target) {
			const spa = pokemon.getStat('spa', false, true);
			const atk = pokemon.getStat('atk', false, true);
			if (atk > spa && move.category === 'Special') {
				activateCode(this, 'what', pokemon.side.name, null, "Atk used in place of SpA");
				move.category = 'Physical';
			} else if (spa > atk && move.category === 'Physical') {
				activateCode(this, 'what', pokemon.side.name, null, "SpA used in place of Atk");
				move.category = 'Special';
			}
		}
	},
	wimp: { // TODO: Effect not coded yet
		name: "WIMP",
	},
	wind: {
		name: "WIND",
		onResidual(pokemon) {
			if (!pokemon.newlySwitched) return;
			if (pokemon.side.addSideCondition('Tailwind', pokemon, CheatCodes)) {
				activateCode(this, 'wind', pokemon.side.name, pokemon);
			}
		},
	},
	// oh god
	x: {
		name: "X",
		onStart(pokemon) {
			// this already ran
			if (pokemon.baseMoveSlots.length > 1) return;

			const MOVE_REPLACE: { [k: string]: string[] } = {
				bug: ['firstimpression', 'bugbuzz', 'stickyweb'],
				dark: ['knockoff', 'darkpulse', 'taunt'],
				dragon: ['dragonclaw', 'dragonpulse', 'dragontail'],
				electric: ['thunderpunch', 'thunderbolt', 'thunderwave'],
				fairy: ['playrough', 'moonblast', 'charm'],
				fighting: ['brickbreak', 'aurasphere', 'detect'],
				fire: ['firepunch', 'flamethrower', 'willowisp'],
				flying: ['acrobatics', 'airslash', 'tailwind'],
				ghost: ['shadowclaw', 'shadowball', 'curse'],
				grass: ['leafblade', 'energyball', 'synthesis'],
				ground: ['earthquake', 'earthpower', 'shoreup'],
				ice: ['icepunch', 'icebeam', 'icywind'],
				poison: ['poisonjab', 'sludgebomb', 'toxic'],
				psychic: ['zenheadbutt', 'psychic', 'wish'],
				rock: ['rockslide', 'powergem', 'stealthrock'],
				steel: ['ironhead', 'flashcannon', 'irondefense'],
				water: ['waterfall', 'surf', 'aquaring'],
			};

			if (!pokemon.foes().length) return;
			const foe = this.sample(pokemon.foes());

			const weaknesses = Object.keys(MOVE_REPLACE).filter(type => {
				const typeName = this.dex.types.get(type).name;
				return this.dex.getImmunity(typeName, foe) && this.dex.getEffectiveness(typeName, foe) > 0;
			});
			if (!weaknesses.length) return;
			const TYPE = this.sample(weaknesses);

			for (const moveid of MOVE_REPLACE[TYPE]) {
				const move = this.dex.moves.get(moveid);
				pokemon.moveSlots.push(
					{
						move: move.name,
						id: move.id,
						pp: move.noPPBoosts ? move.pp : move.pp * 8 / 5,
						maxpp: move.noPPBoosts ? move.pp : move.pp * 8 / 5,
						target: move.target,
						disabled: false,
						disabledSource: '',
						used: false,
					}
				);
				pokemon.baseMoveSlots.push(
					{
						move: move.name,
						id: move.id,
						pp: move.noPPBoosts ? move.pp : move.pp * 8 / 5,
						maxpp: move.noPPBoosts ? move.pp : move.pp * 8 / 5,
						target: move.target,
						disabled: false,
						disabledSource: '',
						used: false,
					}
				);
			};
			this.debug(`${pokemon.name}'s X: Added moves from the ${TYPE} type
				(${MOVE_REPLACE[TYPE]
					.map(m => this.dex.moves.get(m).name)
					.join(', ')
				})`);
		},
	},
};
