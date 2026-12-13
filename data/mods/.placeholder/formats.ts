/*
 *	export const Formats: import('../../../sim/dex-formats').FormatList = [
 *		{
 *			section: "My Cool Mod",
 *		},
 *		{
 *			name: "[Gen ] ", 					  // use the # of the gen, and title it.
 *			desc: ``, 							  // Describe the premise of your mod
 *			threads: [ 							  // This shows up when using /tier on the format and is normally used for resource links
 *				`&bullet; <a href=" "> </a>`,     // Fill with URL and displayed name respectively. You can add multiple threads.
 *			],
 *			mod: '', 							  // Fill this with the name of the mod folder
 *			ruleset: [ 'Standard', 'Data Preview' ],  // Use names (not ids) from data/rulesets.ts and your mod's rulesets.ts files. Additionally, by putting in the name of another format, you can inherit all rules and bans of that format.
 *			banlist: [ '' ],				      // Use names (not ids) to ban pokemon, moves, etc. here. Can use 'All Pokemon' or similar to blanket ban.
 *												  // For a Pokemon with multiple formes, putting just the name bans them all. Use '<poke>-base' to ban only the base forme.
 *			unbanlist: [], 						  // Specific unbans if using 'All Pokemon', etc., or if unbanning from an inherited ruleset.
 *			gameType: '', 						  // Only include this line to choose the type of battle (valid values are 'doubles', 'triples', 'freeforall', and 'multi')
 *			team: '', 					 		  // Only include this line if the format has a Random Battle engine, which has extra steps (not documented)
 *		},
 *	];
 */
