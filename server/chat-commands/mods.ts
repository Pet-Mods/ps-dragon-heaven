/**
 * Pet Mod commands
 * Pokemon Showdown - http://pokemonshowdown.com/
 *
 * These are commands relating to Pet Mods.
 * Keep the list alphabetized, based on
 * the mod that the command is for.
 *
 * @license MIT
 */
import * as CheatCodes from "../../data/mods/gen9cheatcodes/scripts";
import { Utils } from "../../lib";

function codeButton(id: string) {
	return `<button name="send" value="/cheatcodes view ${id}" style="display: inline; padding: 0; border: 0; font: inherit; cursor: pointer; background: transparent; color: currentColor; -webkit-appearance: none;">${CheatCodes.CodeInfo[id].name}</button>`;
}

export const commands: Chat.ChatCommands = {

	// Cheat Codes
	cc: 'cheatcodes',
	cheatcode: 'cheatcodes',
	cheatcodez: 'cheatcodes',
	cheatcodes: {
		''(target, room, user) {
			this.errorReply(`No action was specified.`);
			return this.parse('/help cheatcodes');
		},

		v: 'view',
		view(target, room, user) {
			if (!target) return this.parse('/help cheatcodes view');
			const id = toID(target);
			const code = CheatCodes.CodeInfo[id];
			if (!code) throw new Chat.ErrorMessage(`${target.toUpperCase()} is not a valid cheat code.`);
			if (!this.runBroadcast()) return;

			let buf = `<span class="white"><u>${code.type === 'team' ? 'Team' : 'Set'} code:</u> <b>${code.name}</b></span><br />`;
			buf += `<p>${code.desc}</p>`;
			if (code.banlist) {
				buf += `<details><summary>Code Banlist</summary>The following Pokemon cannot use this code:<br>- ${code.banlist.map(p => Dex.species.get(p).name).join('<br>- ')}</details>`;
			}
			if (code.effectDetails) {
				buf += `<details><summary>Details</summary>${code.effectDetails}</details>`;
			}
			this.sendReplyBox(buf);
		},
		viewhelp: [`/cheatcodes view [code] - Shows you the information about a Cheat Code.`],

		l: 'list',
		list(target, room, user) {
			let searchTerm = toID(target) || 'all';
			if (searchTerm === 'pokemon') searchTerm = 'team';
			if (searchTerm === 'move') searchTerm = 'set';
			if (!['all', 'team', 'set'].includes(searchTerm)) {
				throw new Chat.ErrorMessage(
					`'${target}' is not a valid parameter for '${this.cmdToken}cheatcodes list'.`
				);
			}
			if (!this.runBroadcast()) return;

			const codes: string[] = [];
			if (searchTerm === 'all' || searchTerm === 'set') codes.push(...CheatCodes.get('set').sort());
			if (searchTerm === 'all' || searchTerm === 'team') codes.push(...CheatCodes.get('team').sort());

			this.sendReplyBox(
				`<b>All ${searchTerm === 'all' ? '' : `${searchTerm} `}codes:</b><br>` +
				codes.map(codeButton).join(', ')
			);
		},
		listhelp: [`/cheatcodes list [team/set] - Shows all possible Cheat Codes, including only the team or set, if specified.`],

		s: 'search',
		search(target, room, user) {
			let validFilter = false;
			const [filter, terms] = Utils.splitFirst(target, `,`);
			if (filter && !['set', 'team'].includes(filter)) validFilter = true;
			const keys = [...new Set((validFilter ? terms : target).toLowerCase().replace(/[\s,]+/g, ''))];
			if (!keys.length || !keys.every(k => /^[a-z]$/.test(k))) {
				throw new Chat.ErrorMessage(
					`Please provide one or more letters to search for, e.g. '${this.cmdToken}cheatcodes search s, p'.`
				);
			}
			if (!this.runBroadcast()) return;

			const matches = CheatCodes.get(filter as ('set' | 'team') || 'all')
				.sort()
				.filter(c => keys.every(k => c.includes(k)));

			const label = keys.join(', ').toUpperCase();
			this.sendReplyBox(
				matches.length ?
					`${filter === 'set' ? `Set c` : filter === 'team' ? `Team c` : `C`}` +
					`odes matching <b>${label}</b>:<br>${matches.map(codeButton).join(', ')}` :
					`No codes found matching <b>${label}</b>.`
			);
		},
		searchhelp: [`/cheatcodes search [optional filter], [key1], [key2], ... -` +
			`Shows all Cheat Codes containing all of the given letters, using only set or team codes, if specified.`],
	},
	cheatcodeshelp() {
		this.sendReplyBox(
			`/cheatcodes view [code] - Shows you the information about a Cheat Code.<br/>` +
			`/cheatcodes list [team/set] - Shows all possible Cheat Codes, including only the team or set, if specified.<br/>` +
			`/cheatcodes search [optional filter], [key1], [key2], ... -` +
			`Shows all Cheat Codes containing all of the given letters, using only set or team codes, if specified.<br/>` +
			`!cheatcodes [list/search/view] [term]: Shows everyone that information. Requires: + % * @ ~`
		);
	},
};
