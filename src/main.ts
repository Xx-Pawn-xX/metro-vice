import Phaser from "phaser";
import { CityScene } from "./scenes/CityScene";

const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: "game",
  backgroundColor: "#111820",

  width: 1280,
  height: 720,

  scale: {
    mode: Phaser.Scale.RESIZE,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },

  physics: {
    default: "arcade",
    arcade: {
      debug: false
    }
  },

  scene: [CityScene]
});

window.addEventListener("beforeunload", () => {
  game.destroy(true);
});
