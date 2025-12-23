import Phaser from "phaser";
import initAnimations from "./player-animation";

class Player extends Phaser.Physics.Arcade.Sprite {
  public playerSpeed: number = 200;
  private lastDirection: string = "down"; // Track last movement direction for idle animation

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "player");

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.init();
    this.initEvents();
    initAnimations((this.scene as any).anims);
  }

  init() {
    this.playerSpeed = 200;
    this.setCollideWorldBounds(true);
  }

  initEvents() {
    this.scene.events.on(Phaser.Scenes.Events.UPDATE, this.update, this);
  }

  update(time: number, delta: number) {
    super.preUpdate(time, delta);
    const { left, right, up, down } =
      this.scene.input.keyboard!.createCursorKeys();

    let velX = 0;
    let velY = 0;
    let animKey = `idle_${this.lastDirection}`;

    // Calculate velocity based on input (allows diagonal movement)
    if (left?.isDown) velX = -this.playerSpeed;
    if (right?.isDown) velX = this.playerSpeed;
    if (up?.isDown) velY = -this.playerSpeed;
    if (down?.isDown) velY = this.playerSpeed;

    // Determine animation based on primary direction (vertical takes priority)
    if (velY < 0) {
      // Moving up
      animKey = "walk_up";
      this.lastDirection = "up";
    } else if (velY > 0) {
      // Moving down
      animKey = "walk_down";
      this.lastDirection = "down";
    } else if (velX < 0) {
      // Moving left
      animKey = "walk_left";
      this.lastDirection = "left";
    } else if (velX > 0) {
      // Moving right
      animKey = "walk_right";
      this.lastDirection = "right";
    } else {
      // Not moving - use idle animation for last direction
      animKey = `idle_${this.lastDirection}`;
    }

    // Apply velocity
    this.setVelocityX(velX);
    this.setVelocityY(velY);

    // Play animation
    this.anims.play(animKey, true);
  }
}

export default Player;
