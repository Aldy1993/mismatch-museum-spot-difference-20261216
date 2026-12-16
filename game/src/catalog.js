// The museum catalogue: four rooms, each hung as an original beside its copy.
// Coordinates live in one panel's space (560 x 430); both panels share them,
// so a find can be ringed on the left and the right picture at once.

export const PANEL = { w: 560, h: 430, leftX: 46, rightX: 674, top: 148 };
export const VIEW = { w: 1280, h: 720 };

export const ROOMS = [
  {
    id: "observatory",
    title: "Room I · The Desert Observatory",
    motto: "The night staff swears nothing moved.",
    seconds: 150,
    accent: "#f2b134",
    diffs: [
      { x: 472, y: 66, r: 34, label: "the moon changed phase" },
      { x: 146, y: 74, r: 30, label: "the bright guide-star vanished" },
      { x: 300, y: 92, r: 30, label: "the dome flag flipped colour" },
      { x: 356, y: 196, r: 34, label: "the telescope lens went teal" },
      { x: 92, y: 268, r: 32, label: "the cactus lost its flower" },
      { x: 214, y: 330, r: 30, label: "a lit window went dark" },
      { x: 462, y: 300, r: 36, label: "the dish stopped listening" },
    ],
  },
  {
    id: "bakery",
    title: "Room II · The Sunken Bakery",
    motto: "Fresh bread, forty fathoms down.",
    seconds: 170,
    accent: "#ff8fa3",
    diffs: [
      { x: 96, y: 92, r: 34, label: "the porthole fish turned round" },
      { x: 452, y: 92, r: 32, label: "one bubble in the trail popped" },
      { x: 282, y: 118, r: 30, label: "the hanging lamp changed shade" },
      { x: 150, y: 238, r: 32, label: "the cupcake lost its cherry" },
      { x: 330, y: 226, r: 34, label: "the oven dial spun to red" },
      { x: 470, y: 238, r: 32, label: "the menu board lost a line" },
      { x: 226, y: 322, r: 34, label: "the chef's hat lost its stripe" },
      { x: 420, y: 352, r: 32, label: "the anchor charm flipped" },
    ],
  },
  {
    id: "cablecar",
    title: "Room III · The Alpine Cable Station",
    motto: "Last gondola up, first lie down.",
    seconds: 190,
    accent: "#7fd1c0",
    diffs: [
      { x: 84, y: 70, r: 30, label: "the summit cross lost a bar" },
      { x: 470, y: 62, r: 32, label: "the sun picked up a ring" },
      { x: 196, y: 150, r: 34, label: "the red gondola turned blue" },
      { x: 398, y: 132, r: 32, label: "a passenger waved, then didn't" },
      { x: 292, y: 216, r: 30, label: "the station clock lost a hand" },
      { x: 110, y: 300, r: 32, label: "the pine lost its snow cap" },
      { x: 486, y: 292, r: 32, label: "the signpost arrow reversed" },
      { x: 238, y: 356, r: 32, label: "the sled changed runner colour" },
      { x: 372, y: 366, r: 30, label: "one ski pole went missing" },
    ],
  },
  {
    id: "moonmarket",
    title: "Room IV · The Moon Market",
    motto: "Everything half price, gravity included.",
    seconds: 215,
    accent: "#c9a7ff",
    diffs: [
      { x: 78, y: 64, r: 30, label: "Earth gained a cloud band" },
      { x: 486, y: 70, r: 30, label: "the comet lost its tail" },
      { x: 193, y: 172, r: 32, label: "the striped awning swapped colours" },
      { x: 356, y: 178, r: 30, label: "a paper lantern went out" },
      { x: 96, y: 252, r: 32, label: "the rocket sign lost a fin" },
      { x: 262, y: 214, r: 32, label: "the price board changed its number" },
      { x: 452, y: 252, r: 34, label: "the crater cat opened its eyes" },
      { x: 176, y: 364, r: 32, label: "a moon melon lost its stripes" },
      { x: 330, y: 348, r: 32, label: "the astronaut's patch flipped" },
      { x: 478, y: 340, r: 32, label: "the flag planted itself backwards" },
      { x: 282, y: 60, r: 28, label: "one star in the crown dimmed" },
    ],
  },
];

export const TOTAL_DIFFS = ROOMS.reduce((sum, room) => sum + room.diffs.length, 0);
