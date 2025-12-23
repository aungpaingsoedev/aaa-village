import Phaser from "phaser";

class PreloadScene extends Phaser.Scene {
  constructor() {
    super("PreloadScene");
  }

  preload() {
    this.load.image("sky", "/assets/images/sky.png");

    // Load tilemap
    this.load.tilemapTiledJSON("map", "/assets/maps/map.json");

    // Load tileset images
    this.load.image("terrain_tiles_v2", "/assets/maps/terrain_tiles_v2.png");
    this.load.image(
      "assets_spritesheet_v2_free",
      "/assets/maps/assets_spritesheet_v2_free.png"
    );

    // Player Idle Spritesheet
    this.load.spritesheet(
      "idle",
      "/assets/characters/idle_spritesheet_character_01.png",
      {
        frameWidth: 32,
        frameHeight: 64,
      }
    );

    // Player Walk Spritesheet
    this.load.spritesheet(
      "player",
      "/assets/characters/walk_spritesheet_character_01.png",
      {
        frameWidth: 32,
        frameHeight: 64,
      }
    );
  }

  create() {
    this.scene.start("PlayScene");
  }
}

export default PreloadScene;
