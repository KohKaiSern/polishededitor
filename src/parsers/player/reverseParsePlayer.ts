import addresses from '$data/addresses.json';
import trainers from '$data/trainers.json';
import type { Player } from '$parsers/types';
import { writeString, insert } from '$parsers/utils';

function reverseParsePlayer(file: Uint8Array, player: Player): Uint8Array {
	const model = trainers.polished.find((trainer) => trainer.id === player.gender);
	if (!model) throw new Error(`Unknown player model: ${player.gender}`);

	file = insert(file, addresses.wPlayerID, 2, player.id);
	file = writeString(file, addresses.wPlayerName, 7, player.name, false);
	file = writeString(file, addresses.wRivalName, 7, player.rivalName, false);
	file = insert(file, addresses.wMoney, 3, player.money);
	file[addresses.wPlayerGender] = model.index;

	// Continue reuses the saved objects. Match SpawnPlayer's zero-based palette
	// index and the map object's override, where zero means no override.
	file[addresses.wPlayerPalIndex] = model.index;
	file[addresses.wPlayerObjectPalette] = model.index + 1;
	return file;
}

export default reverseParsePlayer;
