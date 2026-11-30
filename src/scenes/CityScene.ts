import Phaser from "phaser";
import { WORLD } from "../config";

import {
  CityBuilder,
  BuildingRect
} from "../systems/CityBuilder";

import {
  MissionManager
} from "../systems/MissionManager";

import {
  Vehicle
} from "../systems/Vehicle";

import {
  Hud
} from "../ui/Hud";

export class CityScene extends Phaser.Scene {

  private player!: Vehicle;

  private mission!: MissionManager;

  private hud!: Hud;

  private buildings: BuildingRect[] = [];

  private traffic: Phaser.GameObjects.Rectangle[] = [];

  private cash = 0;

  private lastSafe = new Phaser.Math.Vector2(138, 138);

  private interactKey!: Phaser.Input.Keyboard.Key;

  private resetKey!: Phaser.Input.Keyboard.Key;

  private mapKey!: Phaser.Input.Keyboard.Key;

  constructor() {

    super("CityScene");

  }

  create(): void {

    // Generate city
    this.buildings = CityBuilder.build(this);

    this.physics.world.setBounds(
      0,
      0,
      WORLD.width,
      WORLD.height
    );

    // Player spawn
    const startX = 46 + 92 / 2;
    const startY = 46 + 92 / 2;

    this.player = new Vehicle(
      this,
      startX,
      startY
    );

    this.lastSafe.set(
      startX,
      startY
    );

    // Missions
    this.mission = new MissionManager(
      this,
      startX + 38,
      startY
    );

    // HUD
    this.hud = new Hud(this);

    // Traffic
    this.createTraffic();

    // Camera
    this.cameras.main.setBounds(
      0,
      0,
      WORLD.width,
      WORLD.height
    );

    this.cameras.main.startFollow(
      this.player.sprite,
      true,
      0.08,
      0.08
    );

    this.cameras.main.setZoom(1.05);

    // Keyboard
    this.interactKey = this.input.keyboard!.addKey(
      Phaser.Input.Keyboard.KeyCodes.E
    );

    this.resetKey = this.input.keyboard!.addKey(
      Phaser.Input.Keyboard.KeyCodes.R
    );

    this.mapKey = this.input.keyboard!.addKey(
      Phaser.Input.Keyboard.KeyCodes.M
    );

  }

  update(
    _time: number,
    delta: number
  ): void {

    // Vehicle movement
    this.player.update(delta);

    // Collision with buildings
    this.keepVehicleOutOfBuildings();

    // Traffic
    this.updateTraffic(delta);

    // Missions
    this.mission.update(
      this.player.sprite
    );

    // Interact
    if (
      Phaser.Input.Keyboard.JustDown(
        this.interactKey
      )
    ) {

      const state = this.mission.getState();

      if (
        !state.active &&
        !state.completed &&
        Phaser.Math.Distance.Between(
          this.player.sprite.x,
          this.player.sprite.y,
          this.mission.marker.x,
          this.mission.marker.y
        ) < 100
      ) {

        this.mission.start();

      }

    }

    // Reset
    if (
      Phaser.Input.Keyboard.JustDown(
        this.resetKey
      )
    ) {

      this.player.sprite.setPosition(
        this.lastSafe.x,
        this.lastSafe.y
      );

      this.player.stop();

    }

    // Minimap
    if (
      Phaser.Input.Keyboard.JustDown(
        this.mapKey
      )
    ) {

      this.hud.toggleMap();

    }

    // Mission reward
    const state = this.mission.getState();

    if (
      state.completed &&
      this.cash === 0
    ) {

      this.cash = state.reward;

    }

    // Update HUD
    this.hud.update(
      this.player.getSpeed(),
      this.cash,
      state,
      this.player.sprite.x,
      this.player.sprite.y
    );

  }

  private keepVehicleOutOfBuildings(): void {

    const player = this.player.sprite;

    const hit = this.buildings.find((b) =>

      player.x > b.x - 16 &&
      player.x < b.x + b.width + 16 &&
      player.y > b.y - 20 &&
      player.y < b.y + b.height + 20

    );

    if (hit) {

      player.x = this.lastSafe.x;

      player.y = this.lastSafe.y;

      this.player.stop();

    } else {

      this.lastSafe.set(
        player.x,
        player.y
      );

    }

  }

  private createTraffic(): void {

    const colors = [
      0xf2b84b,
      0x6da9e8,
      0xd97979,
      0xd8dce2
    ];

    for (let i = 0; i < 18; i++) {

      const horizontal = i % 2 === 0;

      const lane =
        46 + Math.floor(i / 2) * 262;

      const car = this.add.rectangle(

        horizontal
          ? Phaser.Math.Between(100, WORLD.width - 100)
          : lane,

        horizontal
          ? lane
          : Phaser.Math.Between(100, WORLD.height - 100),

        horizontal ? 34 : 18,

        horizontal ? 18 : 34,

        colors[i % colors.length]

      )
        .setDepth(6)
        .setStrokeStyle(1, 0x18232b);

      car.setData(
        "horizontal",
        horizontal
      );

      car.setData(
        "direction",
        i % 4 < 2 ? 1 : -1
      );

      car.setData(
        "lane",
        lane
      );

      car.setData(
        "speed",
        65 + (i % 5) * 13
      );

      this.traffic.push(car);

    }

  }

  private updateTraffic(delta: number): void {

    const dt = Math.min(
      delta / 1000,
      0.04
    );

    for (const car of this.traffic) {

      const horizontal =
        car.getData("horizontal") as boolean;

      const direction =
        car.getData("direction") as number;

      const speed =
        car.getData("speed") as number;

      if (horizontal) {

        car.x += direction * speed * dt;

        if (car.x > WORLD.width + 40) {
          car.x = -40;
        }

        if (car.x < -40) {
          car.x = WORLD.width + 40;
        }

      } else {

        car.y += direction * speed * dt;

        if (car.y > WORLD.height + 40) {
          car.y = -40;
        }

        if (car.y < -40) {
          car.y = WORLD.height + 40;
        }

      }

    }

  }

}
