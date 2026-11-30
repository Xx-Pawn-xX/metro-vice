import Phaser from "phaser";

export interface MissionState {
  title: string;
  description: string;
  objective: string;
  reward: number;
  active: boolean;
  completed: boolean;
}

export class MissionManager {

  readonly marker: Phaser.GameObjects.Arc;

  private ring: Phaser.GameObjects.Arc;

  private stage = 0;

  private readonly checkpoints:
    Phaser.Math.Vector2[];

  private readonly state: MissionState = {
    title: "THE NIGHT SHIFT",
    description: "A late-night delivery run.",
    objective: "Reach the glowing pickup point.",
    reward: 250,
    active: false,
    completed: false
  };

  constructor(
    private scene: Phaser.Scene,
    startX: number,
    startY: number
  ) {

    this.checkpoints = [

      new Phaser.Math.Vector2(startX, startY),

      new Phaser.Math.Vector2(
        46 + 3 * 262,
        46 + 2 * 262
      ),

      new Phaser.Math.Vector2(
        46 + 8 * 262,
        46 + 6 * 262
      ),

      new Phaser.Math.Vector2(
        46 + 10 * 262,
        46 + 1 * 262
      )

    ];

    this.marker = scene.add.circle(
      startX,
      startY,
      20,
      0xffd166,
      0.22
    )
      .setStrokeStyle(3, 0xffd166)
      .setDepth(5);

    this.ring = scene.add.circle(
      startX,
      startY,
      34,
      0xffd166,
      0
    )
      .setStrokeStyle(2, 0xffd166, 0.8)
      .setDepth(5);

  }

  start(): void {

    if (this.state.completed) return;

    this.state.active = true;

    this.stage = 1;

    this.setCheckpoint();

    this.state.objective =
      "Pick up the package at the next marker.";

  }

  update(player: Phaser.GameObjects.Container): void {

    if (
      !this.state.active ||
      this.state.completed
    ) {
      return;
    }

    const distance = Phaser.Math.Distance.Between(
      player.x,
      player.y,
      this.marker.x,
      this.marker.y
    );

    this.ring.setScale(
      1 + Math.sin(this.scene.time.now / 240) * 0.08
    );

    if (distance < 38) {

      this.stage++;

      if (this.stage >= this.checkpoints.length) {

        this.state.active = false;
        this.state.completed = true;

        this.state.objective =
          `Delivery complete! You earned $${this.state.reward}.`;

        this.marker.setVisible(false);
        this.ring.setVisible(false);

        return;
      }

      this.setCheckpoint();

      this.state.objective =
        this.stage === 2
          ? "Package secured. Deliver it across the city."
          : "Almost there. Head to the final drop-off.";

    }

  }

  getState(): MissionState {
    return { ...this.state };
  }

  private setCheckpoint(): void {

    const point = this.checkpoints[this.stage];

    this.marker.setPosition(point.x, point.y);

    this.ring.setPosition(point.x, point.y);

  }

}
