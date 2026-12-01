import { extractIDs, extractPaths } from './common';
import type { Trainer } from './types';
import { splitRead, applyPalette } from './utils';

async function extractPNGs(trainers: Trainer[]) {
	for (const trainer of trainers) {
		const palPath = trainer.spritePath.replace('png', 'pal');
		const PAL = (await splitRead(palPath)).polished;
		const color1 = PAL[0].match(/\d+/g)!.slice(0, 3).map(Number);
		const color2 = PAL[1].match(/\d+/g)!.slice(0, 3).map(Number);
		applyPalette(trainer.spritePath, `gfx/trainers/${trainer.id}.png`, color1, color2);
		trainer.spritePath = `gfx/trainers/${trainer.id}.png`;
	}
}

const trainers: {
	polished: Trainer[];
	faithful: Trainer[];
} = {
	polished: [],
	faithful: []
};

const NULL_TRAINER: Trainer = {
	id: null,
	index: -1,
	spritePath: ''
};

const files = await Promise.all(
	['constants/ram_constants.asm', 'data/player/graphics.asm', 'gfx/trainers.asm'].map((path) =>
		splitRead(path)
	)
);

for (const PF of ['polished', 'faithful'] as const) {
	trainers[PF] = extractIDs(
		trainers[PF],
		files[0][PF],
		NULL_TRAINER,
		'PLAYERSPRITESETUP_RESET_ACTION_F',
		'NUM_PLAYER_GENDERS'
	);
	trainers[PF] = extractPaths(
		trainers[PF],
		files[1][PF],
		files[2][PF],
		0,
		'PlayerCardPicPointers',
		'PlayerBackpicPointers'
	);
	extractPNGs(trainers[PF]);
}

export default trainers;
