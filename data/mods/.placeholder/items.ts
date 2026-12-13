/*
 *	export const Items: import('../../../sim/dex-items').ModdedItemDataTable = {
 *
 *		example: {
 *			name: "",
 *			fling: {						// Fling effects. Optional.
 *				basePower: 0,  				// BP when used with Fling
 *				status: 'par', 				// Status effect on target when flung
 *			},
 *			ignoreKlutz: true, 				// if Klutz Pokemon can use the item
 *											// Effect
 *			num: -1, 						// You don't have to specify this. If you do, make sure not to overlap with
 *											// any other Abilities that exist in your Dex.
 *		},
 *
 * 		// Mega Stone example
 *		example: {
 *			name: "",
 *			megaStone: { "": "" },			// "baseSpecies" : "forme"
 *			itemUser: [""],					//  baseSpecies
 *			onTakeItem(item, source) {
 *				return !item.megaStone?.[source.baseSpecies.baseSpecies];
 *			},
 *			num: -1, 						// You don't have to specify this. If you do, make sure not to overlap with
 *											// any other Abilities that exist in your Dex.
 *		},
 */
