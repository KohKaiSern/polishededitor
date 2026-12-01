import abilities from './abilities';
import addresses from './addresses';
import apricorns from './apricorns';
import boxThemes from './boxThemes';
import charmap from './charmap';
import expCandy from './expCandy';
import items from './items';
import keyItems from './keyItems';
import keyboard from './keyboard';
import locations from './locations';
import moves from './moves';
import natures from './natures';
import pokemon from './pokemon';
import tmhms from './tmhms';
import trainers from './trainers';
import { writeJSON } from './utils';
import versions from './versions';
import wings from './wings';

for (const [name, obj] of Object.entries({
	addresses,
	abilities,
	apricorns,
	boxThemes,
	charmap,
	expCandy,
	items,
	keyItems,
	keyboard,
	locations,
	moves,
	natures,
	pokemon,
	tmhms,
	trainers,
	versions,
	wings
})) {
	writeJSON(name, obj);
}
