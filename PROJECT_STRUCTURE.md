# Phaser Game Project Structure

## Recommended Folder Structure

```
aaa-village/
├── public/                          # Static assets (served as-is)
│   ├── assets/                      # Game assets
│   │   ├── images/                  # Image files (sprites, backgrounds, UI)
│   │   │   ├── characters/
│   │   │   ├── tiles/
│   │   │   ├── ui/
│   │   │   └── backgrounds/
│   │   ├── audio/                   # Sound files
│   │   │   ├── music/
│   │   │   └── sfx/
│   │   ├── fonts/                   # Custom fonts
│   │   ├── spritesheets/            # Sprite sheets and atlases
│   │   └── maps/                    # Tilemap files (JSON, Tiled maps)
│   └── favicon.ico
│
├── src/                             # Source code
│   ├── main.ts                      # Entry point
│   ├── config/                      # Configuration files
│   │   ├── gameConfig.ts            # Phaser game configuration
│   │   └── constants.ts             # Game constants
│   │
│   ├── scenes/                      # Phaser scenes
│   │   ├── BootScene.ts             # Initial loading scene
│   │   ├── PreloadScene.ts          # Asset loading scene
│   │   ├── MainMenuScene.ts         # Main menu
│   │   ├── GameScene.ts             # Main game scene
│   │   ├── PauseScene.ts            # Pause overlay
│   │   └── GameOverScene.ts         # Game over screen
│   │
│   ├── entities/                    # Game entities/objects
│   │   ├── Player.ts
│   │   ├── Enemy.ts
│   │   ├── NPC.ts
│   │   └── Collectible.ts
│   │
│   ├── components/                  # Reusable components
│   │   ├── HealthBar.ts
│   │   ├── Inventory.ts
│   │   └── DialogBox.ts
│   │
│   ├── managers/                     # Game managers
│   │   ├── InputManager.ts          # Input handling
│   │   ├── AudioManager.ts          # Audio control
│   │   ├── SceneManager.ts          # Scene transitions
│   │   ├── SaveManager.ts           # Save/load system
│   │   └── UIManager.ts             # UI management
│   │
│   ├── utils/                       # Utility functions
│   │   ├── helpers.ts
│   │   ├── math.ts
│   │   └── validators.ts
│   │
│   ├── types/                       # TypeScript type definitions
│   │   ├── game.types.ts
│   │   └── phaser.types.ts
│   │
│   └── data/                        # Game data (JSON, configs)
│       ├── levels/
│       ├── items.json
│       └── dialog.json
│
├── index.html                       # HTML entry point
├── package.json                     # Dependencies
├── tsconfig.json                    # TypeScript config
├── vite.config.ts                   # Vite configuration
└── README.md                        # Project documentation
```

## Folder Descriptions

### `/public/assets/`
- **images/**: All image assets organized by category
- **audio/**: Music and sound effects
- **fonts/**: Custom web fonts
- **spritesheets/**: Sprite sheets and texture atlases
- **maps/**: Tilemap data files

### `/src/scenes/`
- Phaser scenes that represent different game states
- Each scene extends `Phaser.Scene`
- Common scenes: Boot, Preload, MainMenu, Game, Pause, GameOver

### `/src/entities/`
- Game objects that extend Phaser GameObjects
- Examples: Player, enemies, NPCs, collectibles
- Contains game logic specific to each entity

### `/src/components/`
- Reusable UI or game components
- Can be attached to game objects or scenes
- Examples: health bars, inventory systems, dialog boxes

### `/src/managers/`
- Singleton or service classes that manage game systems
- Centralized control for audio, input, scenes, saves, UI

### `/src/utils/`
- Pure utility functions
- Helper functions, math utilities, validators
- No game-specific logic, just reusable code

### `/src/types/`
- TypeScript type definitions and interfaces
- Custom types for game objects, events, data structures

### `/src/data/`
- JSON files and data configurations
- Level data, item definitions, dialog trees
- Separates data from code for easier editing

## Alternative Structure (Component-Based)

For larger projects, you might prefer:

```
src/
├── core/                           # Core game systems
│   ├── Game.ts                     # Main game class
│   └── ...
├── game/                           # Game-specific code
│   ├── entities/
│   ├── systems/                    # ECS systems (if using ECS)
│   └── ...
└── shared/                         # Shared utilities
    ├── utils/
    └── types/
```

## Best Practices

1. **Keep assets organized** by type and purpose
2. **Separate concerns** - scenes handle flow, entities handle behavior
3. **Use managers** for cross-cutting concerns (audio, input, etc.)
4. **Type everything** - leverage TypeScript for better code quality
5. **Keep data separate** - use JSON for game data that might change
6. **Modularize** - break large scenes into smaller, focused components

