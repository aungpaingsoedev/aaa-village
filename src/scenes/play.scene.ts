import Phaser from "phaser";
import Player from "../entities/player";

class PlayScene extends Phaser.Scene {
  player!: Player;
  map!: Phaser.Tilemaps.Tilemap;
  environmentLayer!: Phaser.Tilemaps.TilemapLayer;

  constructor() {
    super("PlayScene");
  }

  create() {
    this.add.image(0, 0, "sky").setOrigin(0, 0);

    // Create tilemap
    this.map = this.make.tilemap({ key: "map" });

    if (!this.map) {
      console.error("Failed to load map!");
      return;
    }

    // Get tilesets from the loaded map
    const tilesets = this.map.tilesets;
    console.log(
      "Loaded tilesets:",
      tilesets.map((t) => t.name)
    );

    // Add tileset images - try matching by name
    let terrainTileset = this.map.addTilesetImage(
      "terrain_tiles_v2",
      "terrain_tiles_v2",
      32,
      32
    );
    if (!terrainTileset && tilesets[0]) {
      terrainTileset = this.map.addTilesetImage(
        tilesets[0].name,
        "terrain_tiles_v2",
        32,
        32
      );
    }

    let assetsTileset = this.map.addTilesetImage(
      "assets_spritesheet_v2_free",
      "assets_spritesheet_v2_free",
      32,
      32
    );
    if (!assetsTileset && tilesets[1]) {
      assetsTileset = this.map.addTilesetImage(
        tilesets[1].name,
        "assets_spritesheet_v2_free",
        32,
        32
      );
    }

    // Create base layer
    const baseLayer = this.map.createLayer("base", [terrainTileset!], 0, 0);
    if (baseLayer) {
      baseLayer.setDepth(0);
    }

    // Create environment layer
    this.environmentLayer = this.map.createLayer(
      "enviroment",
      [assetsTileset!],
      0,
      0
    ) as Phaser.Tilemaps.TilemapLayer;

    if (this.environmentLayer) {
      this.environmentLayer.setDepth(1);
      // Set collision for all non-zero tiles in the environment layer
      this.environmentLayer.setCollisionByProperty({ collides: true });
      // Or set collision for all tiles (non-zero tiles)
      this.environmentLayer.setCollisionBetween(1, 1000);
    }

    // Set physics world bounds to match map size
    const mapWidth = this.map.widthInPixels;
    const mapHeight = this.map.heightInPixels;
    this.physics.world.setBounds(0, 0, mapWidth, mapHeight);

    // Create player using Player entity
    this.player = new Player(this, 100, 100);
    this.player.setScale(1.5); // Reduced from 2 for better view
    
    // Reduce collision body size to create space between player and environment
    const body = this.player.body as Phaser.Physics.Arcade.Body;
    if (body) {
      const padding = 6; // Space in pixels
      body.setSize(body.width - padding, body.height - padding);
    }

    // Add collision between player and environment layer
    if (this.environmentLayer) {
      this.physics.add.collider(this.player, this.environmentLayer);
    }

    // Set camera bounds to match map size and follow player
    this.cameras.main.setBounds(0, 0, mapWidth, mapHeight);
    this.cameras.main.setZoom(0.8); // Zoom out to see more of the map
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1); // Smooth camera follow with deadzone
  }
}

export default PlayScene;
