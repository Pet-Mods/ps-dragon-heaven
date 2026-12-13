export const Formats: import('../../../sim/dex-formats').FormatList = [
	{
		section: "Woo Mod",
	},
	{
		name: "[Gen 9] Woomod",
		desc: `woo mod`,
		threads: [
			`&bullet; <a href="https://docs.google.com/spreadsheets/d/1YJXE8wUNJijWSfNKIUqgObN5uEVgTliewTluGe0w4Y4/edit?usp=sharing">Spreadsheet for the mod</a>`,
		],
		mod: 'woomod',
		ruleset: ['Standard NatDex', 'Terastal Clause', 'Data Preview', 'Mega Data Mod', 'Z-Move Clause'],
		banlist: ['Eviolite', 'Light Ball', 'Baton Pass', 'Ditto'],
		onValidateTeam(team, format) {
			let allowedTiers = ['woo'];
			for (const set of team) {
				let template = this.dex.species.get(set.species);
				if (!allowedTiers.includes(template.tier)) {
					return [set.species + ' is not legal in woomod.'];
				}
			}
		},
	},
	{
		name: "[Gen 9] woomod Random battle",
		desc: `woo mod but random`,
		threads: [
			`&bullet; <a href="https://docs.google.com/spreadsheets/d/1YJXE8wUNJijWSfNKIUqgObN5uEVgTliewTluGe0w4Y4/edit?usp=sharing">Spreadsheet for the mod</a>`,
		],
		mod: 'woomod',
		team: "random",
		ruleset: ['Standard NatDex', 'Terastal Clause', 'Data Preview', 'Mega Data Mod'],
	},
];
