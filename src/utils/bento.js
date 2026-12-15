const BAND_ROWS = 2;
const BAND_CYCLE = [5, 3, 4];

const BANDS = {
  1: [{ column: 1, row: 1, width: 4, height: 2 }],
  2: [
    { column: 1, row: 1, width: 2, height: 2 },
    { column: 3, row: 1, width: 2, height: 2 },
  ],
  3: [
    { column: 1, row: 1, width: 2, height: 2 },
    { column: 3, row: 1, width: 1, height: 2 },
    { column: 4, row: 1, width: 1, height: 2 },
  ],
  4: [
    { column: 1, row: 1, width: 2, height: 2 },
    { column: 3, row: 1, width: 2, height: 1 },
    { column: 3, row: 2, width: 1, height: 1 },
    { column: 4, row: 2, width: 1, height: 1 },
  ],
  5: [
    { column: 1, row: 1, width: 1, height: 2 },
    { column: 2, row: 1, width: 2, height: 1 },
    { column: 2, row: 2, width: 1, height: 1 },
    { column: 3, row: 2, width: 1, height: 1 },
    { column: 4, row: 1, width: 1, height: 2 },
  ],
};

function getBandSizes(total) {
  const sizes = [];
  let remaining = total;
  let cycleIndex = 0;

  while (remaining > 0) {
    let size = BAND_CYCLE[cycleIndex % BAND_CYCLE.length];
    cycleIndex += 1;
    if (remaining <= size) {
      size = remaining;
    } else if (remaining - size === 1) {
      size -= 1;
    }
    sizes.push(size);
    remaining -= size;
  }

  return sizes;
}

export function getBentoPlacements(total) {
  const placements = [];

  getBandSizes(total).forEach((size, bandIndex) => {
    const rowOffset = bandIndex * BAND_ROWS;
    BANDS[size].forEach((tile) => {
      placements.push({
        gridColumn: `${tile.column} / span ${tile.width}`,
        gridRow: `${rowOffset + tile.row} / span ${tile.height}`,
      });
    });
  });

  return placements;
}
