import Phaser from "phaser";

export default (anims: Phaser.Animations.AnimationManager) => {
  // Walk down animation (frames 0 to 7)
  anims.create({
    key: "walk_down",
    frames: anims.generateFrameNumbers("player", { start: 0, end: 7 }),
    frameRate: 5,
    repeat: -1,
  });

  // Walk up animation (frames 8 to 15)
  anims.create({
    key: "walk_up",
    frames: anims.generateFrameNumbers("player", { start: 8, end: 15 }),
    frameRate: 5,
    repeat: -1,
  });

  // Walk left animation (frames 16 to 23)
  anims.create({
    key: "walk_right",
    frames: anims.generateFrameNumbers("player", { start: 16, end: 23 }),
    frameRate: 5,
    repeat: -1,
  });

  // Walk right animation (frames 24 to 31)
  anims.create({
    key: "walk_left",
    frames: anims.generateFrameNumbers("player", { start: 24, end: 31 }),
    frameRate: 5,
    repeat: -1,
  });

  // Idle animations for each direction (use first frame of each walk animation)
  anims.create({
    key: "idle_down",
    frames: anims.generateFrameNumbers("idle", { start: 0, end: 1 }),
    frameRate: 5,
    repeat: -1,
  });

  anims.create({
    key: "idle_up",
    frames: anims.generateFrameNumbers("idle", { start: 2, end: 3 }),
    frameRate: 5,
    repeat: -1,
  });

  anims.create({
    key: "idle_right",
    frames: anims.generateFrameNumbers("idle", { start: 4, end: 5 }),
    frameRate: 5,
    repeat: -1,
  });

  anims.create({
    key: "idle_left",
    frames: anims.generateFrameNumbers("idle", { start: 6, end: 7 }),
    frameRate: 5,
    repeat: -1,
  });
};
