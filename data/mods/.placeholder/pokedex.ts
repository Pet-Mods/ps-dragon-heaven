/*
 *	export const Pokedex: import('../../../sim/dex-species').ModdedSpeciesDataTable = {
 *		example : {
 *			num: -1,														// Can be positive or negative, but don't use multiple IDs if they are not the same baseSpecies
 *																			// and don't overlap with mons that exist in your Dex.
 *			name: "",
 *			types: ["", ""],
 *			genderRatio: { M: 0.875, F: 0.125 }, 							// Optional
 *			baseStats: { hp: 1, atk: 1, def: 1, spa: 1, spd: 1, spe: 1 },
 *			abilities: { 0: "", 1: "", H: "" }, 							// Only 0 needs to be included (can be No Ability)
 *			heightm: 0, 													// Optional
 *			weightkg: 0, 													// Only required if your mod uses weight based moves (Grass Knot, Low Kick, Heat Crash, Heavy Slam)
 *			color: "",														// Optional
 *			evos: [""], 													// Optional. For Eviolite, add an entry or `nfe: true,`
 *			eggGroups: ["Undiscovered"], 									// This has to be set to something
 *			otherFormes: [""],												// Use if the species has more than one forme.
 *			formeOrder: ["", ""],											// baseSpecies, then formes in alphabetical order
 *		},
 *	};
 */
