import Phaser from "phaser";
import { COLORS, WORLD } from "../config";

export interface BuildingRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export class CityBuilder {

  static build(scene: Phaser.Scene): BuildingRect[] {

    const graphics = scene.add.graphics();

    const buildings: BuildingRect[] = [];

    const { block, road, columns, rows } = WORLD;

    const stride = block + road;

    // Ground
    graphics.fillStyle(COLORS.grass, 1);

    graphics.fillRect(
      0,
      0,
      WORLD.width,
      WORLD.height
    );

    // Roads
    graphics.fillStyle(COLORS.road, 1);

    for (let col = 0; col <= columns; col++) {

      graphics.fillRect(
        col * stride,
        0,
        road,
        WORLD.height
      );

    }

    for (let row = 0; row <= rows; row++) {

      graphics.fillRect(
        0,
        row * stride,
        WORLD.width,
        road
      );

    }

    // Road markings
    graphics.lineStyle(2, COLORS.roadLine, 0.48);

    for (let col = 0; col <= columns; col++) {

      const x = col * stride + road / 2;

      for (let y = 8; y < WORLD.height; y += 42) {

        graphics.lineBetween(
          x,
          y,
          x,
          y + 20
        );

      }
    }

    for (let row = 0; row <= rows; row++) {

      const y = row * stride + road / 2;

      for (let x = 8; x < WORLD.width; x += 42) {

        graphics.lineBetween(
          x,
          y,
          x + 20,
          y
        );

      }
    }

    // Buildings
    const buildingColors = [
      COLORS.buildingA,
      COLORS.buildingB,
      COLORS.buildingC
    ];

    for (let row = 0; row < rows; row++) {

      for (let col = 0; col < columns; col++) {

        const x = col * stride + road + 13;
        const y = row * stride + road + 13;

        // Parks
        if ((row * 7 + col * 11) % 13 === 0) {

          graphics.fillStyle(0x315b48, 1);

          graphics.fillRoundedRect(
            x,
            y,
            block - 26,
            block - 26,
            12
          );

          graphics.fillStyle(0x4c805c, 1);

          for (let i = 0; i < 7; i++) {

            graphics.fillCircle(
              x + 24 + (i % 3) * 45,
              y + 28 + Math.floor(i / 3) * 48,
              9
            );

          }

          continue;
        }

        const inset = 8 + ((row + col) % 3) * 4;

        const rect = {
          x: x + inset,
          y: y + inset,
          width: block - inset * 2 - 12,
          height: block - inset * 2 - 12
        };

        buildings.push(rect);

        const color =
          buildingColors[(row * 3 + col) % buildingColors.length];

        // Building shadow
        graphics.fillStyle(0x172129, 0.45);

        graphics.fillRoundedRect(
          rect.x + 7,
          rect.y + 9,
          rect.width,
          rect.height,
          7
        );

        // Main building
        graphics.fillStyle(color, 1);

        graphics.fillRoundedRect(
          rect.x,
          rect.y,
          rect.width,
          rect.height,
          7
        );

        // Rooftop highlights
        graphics.fillStyle(0xffffff, 0.09);

        graphics.fillRect(
          rect.x + 10,
          rect.y + 10,
          rect.width - 20,
          5
        );

        graphics.fillStyle(0x202a32, 0.35);

        graphics.fillRect(
          rect.x + rect.width * 0.25,
          rect.y + rect.height * 0.3,
          rect.width * 0.5,
          15
        );

      }
    }

    // City border
    graphics.lineStyle(8, 0x111820, 0.8);

    graphics.strokeRect(
      4,
      4,
      WORLD.width - 8,
      WORLD.height - 8
    );

    return buildings;
  }
}
