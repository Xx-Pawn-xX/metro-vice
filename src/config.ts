export const WORLD = {
  columns: 12,
  rows: 10,
  block: 170,
  road: 92,

  get width() {
    return this.columns * (this.block + this.road)
      + this.road;
  },

  get height() {
    return this.rows * (this.block + this.road)
      + this.road;
  }
};

export const VEHICLE = {
  acceleration: 520,
  reverseAcceleration: 330,
  maxSpeed: 390,
  reverseMaxSpeed: 150,
  drag: 0.985,
  turnRate: 2.8,
  handbrakeTurnBoost: 1.55
};

export const COLORS = {
  road: 0x303a43,
  roadLine: 0x66727a,
  grass: 0x263e38,

  buildingA: 0x59616a,
  buildingB: 0x74675b,
  buildingC: 0x465b68,

  player: 0x35c9a0,

  traffic: [
    0xf2b84b,
    0x6da9e8,
    0xd97979,
    0xd8dce2
  ]
};
