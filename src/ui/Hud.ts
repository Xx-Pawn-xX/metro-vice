import Phaser from "phaser";
import { WORLD } from "../config";
import { MissionState } from "../systems/MissionManager";

export class Hud {

  private speedText: Phaser.GameObjects.Text;
  private missionText: Phaser.GameObjects.Text;
  private objectiveText: Phaser.GameObjects.Text;
  private cashText: Phaser.GameObjects.Text;

  private mapGraphics: Phaser.GameObjects.Graphics;

  private mapVisible = true;

  private lastObjective = "";

  constructor(private scene: Phaser.Scene) {

    const panel = scene.add.rectangle(
      18, 18, 340, 126,
      0x101820,
      0.88
    )
      .setOrigin(0)
      .setScrollFactor(0)
      .setDepth(100);

    panel.setStrokeStyle(1, 0x52616b, 0.8);

    scene.add.text(
      36,
      31,
      "METRO VICE  /  AFTER HOURS",
      {
        fontFamily: "Arial",
        fontSize: "16px",
        color: "#7ce6c7",
        fontStyle: "bold"
      }
    )
      .setScrollFactor(0)
      .setDepth(101);

    this.speedText = scene.add.text(
      36,
      62,
      "000 KM/H",
      {
        fontFamily: "Arial",
        fontSize: "25px",
        color: "#ffffff",
        fontStyle: "bold"
      }
    )
      .setScrollFactor(0)
      .setDepth(101);

    this.cashText = scene.add.text(
      215,
      68,
      "$ 0",
      {
        fontFamily: "Arial",
        fontSize: "18px",
        color: "#ffd166",
        fontStyle: "bold"
      }
    )
      .setScrollFactor(0)
      .setDepth(101);

    this.missionText = scene.add.text(
      36,
      165,
      "MISSION  /  THE NIGHT SHIFT",
      {
        fontFamily: "Arial",
        fontSize: "14px",
        color: "#ffd166",
        fontStyle: "bold"
      }
    )
      .setScrollFactor(0)
      .setDepth(101);

    this.objectiveText = scene.add.text(
      36,
      188,
      "Press E near the yellow marker to start.",
      {
        fontFamily: "Arial",
        fontSize: "13px",
        color: "#e5edf2",
        wordWrap: {
          width: 330
        }
      }
    )
      .setScrollFactor(0)
      .setDepth(101);

    this.mapGraphics = scene.add.graphics()
      .setScrollFactor(0)
      .setDepth(100);

    scene.add.text(
      18,
      697,
      "WASD drive  •  SHIFT handbrake  •  E interact  •  R reset  •  M map",
      {
        fontFamily: "Arial",
        fontSize: "12px",
        color: "#c5d0d8"
      }
    )
      .setOrigin(0, 1)
      .setScrollFactor(0)
      .setDepth(101);

  }

  update(
    speed: number,
    cash: number,
    mission: MissionState,
    playerX: number,
    playerY: number
  ): void {

    this.speedText.setText(
      `${String(speed).padStart(3, "0")} KM/H`
    );

    this.cashText.setText(`$ ${cash}`);

    this.missionText.setText(
      mission.completed
        ? "MISSION  /  COMPLETE"
        : "MISSION  /  THE NIGHT SHIFT"
    );

    if (mission.objective !== this.lastObjective) {

      this.objectiveText.setText(
        mission.objective
      );

      this.lastObjective = mission.objective;

    }

    this.drawMap(
      playerX,
      playerY,
      mission
    );

  }

  toggleMap(): void {

    this.mapVisible = !this.mapVisible;

    this.mapGraphics.setVisible(
      this.mapVisible
    );

  }

  private drawMap(
    px: number,
    py: number,
    mission: MissionState
  ): void {

    this.mapGraphics.clear();

    if (!this.mapVisible) return;

    const width = 178;
    const height = 145;

    const x = this.scene.scale.width - width - 20;
    const y = 20;

    // Map background
    this.mapGraphics.fillStyle(
      0x101820,
      0.9
    );

    this.mapGraphics.fillRoundedRect(
      x, y, width, height, 8
    );

    this.mapGraphics.lineStyle(
      1, 0x73818b, 0.8
    );

    this.mapGraphics.strokeRoundedRect(
      x, y, width, height, 8
    );

    const sx = (width - 16) / WORLD.width;
    const sy = (height - 16) / WORLD.height;

    // Roads
    this.mapGraphics.fillStyle(
      0x3c4851,
      1
    );

    for (
      let col = 0;
      col <= WORLD.columns;
      col++
    ) {

      this.mapGraphics.fillRect(
        x + 8 + col * (WORLD.block + WORLD.road) * sx,
        y + 8,
        WORLD.road * sx,
        height - 16
      );

    }

    for (
      let row = 0;
      row <= WORLD.rows;
      row++
    ) {

      this.mapGraphics.fillRect(
        x + 8,
        y + 8 + row * (WORLD.block + WORLD.road) * sy,
        width - 16,
        WORLD.road * sy
      );

    }

    // Mission marker
    if (mission.active) {

      this.mapGraphics.fillStyle(
        0xffd166,
        1
      );

      this.mapGraphics.fillCircle(
        x + 8 + this.markerX(mission) * sx,
        y + 8 + this.markerY(mission) * sy,
        4
      );

    }

    // Player marker
    this.mapGraphics.fillStyle(
      0x35c9a0,
      1
    );

    this.mapGraphics.fillCircle(
      x + 8 + px * sx,
      y + 8 + py * sy,
      4
    );

  }

  private markerX(
    _mission: MissionState
  ): number {

    return this.scene.cameras.main.scrollX + 500;

  }

  private markerY(
    _mission: MissionState
  ): number {

    return this.scene.cameras.main.scrollY + 400;

  }

}
