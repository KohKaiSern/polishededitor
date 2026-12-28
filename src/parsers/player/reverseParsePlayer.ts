import addresses from '$data/addresses.json';
import trainers from '$data/trainers.json';
import type { Player } from '$parsers/types';
import { writeString, insert } from '$parsers/utils';

function reverseParsePlayer(file: Uint8Array, player: Player): Uint8Array {
  file = insert(file, addresses.wPlayerID, 2, player.id);
  file = writeString(file, addresses.wPlayerName, 7, player.name, false);
  file = writeString(file, addresses.wRivalName, 7, player.rivalName, false);
  file = insert(file, addresses.wMoney, 3, player.money);
  const model = trainers.polished.find(g => g.id === player.gender)!.index;
  file[addresses.wPlayerGender] = model;
  file[addresses.wPlayerPalIndex] = model;
  file[addresses.wPlayerObjectPalette] = model + 1;
  return file;
}

export default reverseParsePlayer;
