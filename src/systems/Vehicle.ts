import Phaser from "phaser";
import { VEHICLE } from "../config";

const WORLD_LIMIT_X = 12 * (170 + 92) + 92;
const WORLD_LIMIT_Y = 10 * (170 + 92) + 92;

export class Vehicle {

  readonly sprite: Phaser.GameObjects.Container;

  private body: Phaser.GameObjects.Rectangle;

  private speed = 0;

  private readonly keys:
    Record<string, Phaser.Input.Keyboard.Key>;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number
  ) {

    this.body = scene.add.rectangle(
      0,
      0,
      28,
      48,
      0x35c9a0
    ).setStrokeStyle(2, 0xd8fff4);

    const windshield = scene.add.rectangle(
      0, -9, 20, 13, 0x173b43
    );

    const rearWindow = scene.add.rectangle(
      0, 13, 18, 8, 0x173b43
    );

    const lights = scene.add.rectangle(
      0, -22, 18, 3, 0xfff0b0
    );

    this.sprite = scene.add.container(
      x,
      y,
      [
        this.body,
        windshield,
        rearWindow,
        lights
      ]
    );

    this.sprite.setDepth(10);

    this.keys = scene.input.keyboard!.addKeys(
      "W,A,S,D,UP,DOWN,LEFT,RIGHT,SHIFT"
    ) as Record<string, Phaser.Input.Keyboard.Key>;

  }

  update(deltaMs: number): void {

    const dt = Math.min(deltaMs / 1000, 0.04);

    const forward =
      this.down("W") || this.down("UP");

    const reverse =
      this.down("S") || this.down("DOWN");

    const left =
      this.down("A") || this.down("LEFT");

    const right =
      this.down("D") || this.down("RIGHT");

    const handbrake = this.down("SHIFT");

    // Acceleration
    if (forward) {
      this.speed += VEHICLE.acceleration * dt;
    }

    if (reverse) {
      this.speed -= VEHICLE.reverseAcceleration * dt;
    }

    // Speed limits
    this.speed = Phaser.Math.Clamp(
      this.speed,
      -VEHICLE.reverseMaxSpeed,
      VEHICLE.maxSpeed
    );

    // Drag
    this.speed *= Math.pow(
      handbrake ? 0.965 : VEHICLE.drag,
      dt * 60
    );

    if (Math.abs(this.speed) < 2) {
      this.speed = 0;
    }

    // Steering
    const steering =
      (left ? -1 : 0) +
      (right ? 1 : 0);

    const speedFactor = Phaser.Math.Clamp(
      Math.abs(this.speed) / 100,
      0,
      1
    );

    const direction = this.speed >= 0 ? 1 : -1;

    const turnBoost = handbrake
      ? VEHICLE.handbrakeTurnBoost
      : 1;

    this.sprite.rotation +=
      steering *
      VEHICLE.turnRate *
      speedFactor *
      turnBoost *
      direction *
      dt;

    // Movement
    this.sprite.x +=
      Math.sin(this.sprite.rotation) *
      this.speed *
      dt;

    this.sprite.y -=
      Math.cos(this.sprite.rotation) *
      this.speed *
      dt;

    // World boundaries
    this.sprite.x = Phaser.Math.Clamp(
      this.sprite.x,
      25,
      WORLD_LIMIT_X - 25
    );

    this.sprite.y = Phaser.Math.Clamp(
      this.sprite.y,
      25,
      WORLD_LIMIT_Y - 25
    );

  }

  getSpeed(): number {
    return Math.round(Math.abs(this.speed) * 0.42);
  }

  stop(): void {
    this.speed = 0;
  }

  private down(key: string): boolean {
    return this.keys[key]?.isDown ?? false;
  }

}
