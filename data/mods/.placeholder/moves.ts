/* 
 *	export const Moves: import('../../../sim/dex-moves').ModdedMoveDataTable = {
 *		placeholder: {
 *			name: "",
 *			type: "",
 *			category: "",
 *			basePower: 0,
 *			accuracy: 100,
 *			pp: 10,
 *			shortDesc: "",
 *			priority: 0,
 *			flags: { protect: 1, mirror: 1, metronome: 1 },
 *			onPrepareHit(target, pokemon, move) { 			// You can exclude this if you don't want move animations.
 *				this.attrLastMove('[still]');
 *				this.add('-anim', pokemon, "", target);		// Use the name of a move in the quotes to copy its animation.
 *															// The client has enough time to render about 4 move animations.
 *			},
 *			target: "normal", 								// See dex-moves#5 for a full list of target options.
 *															// I'd suggest reading past it for move flags and secondary effects.
 *		},
 *	};
 */
