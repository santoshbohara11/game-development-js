const game = {
  title: "Legends of Aether",
  genre: "Action RPG",
  version: "1.4.2",
  player: {
    username: "DragonSlayer",
    level: 27,
    health: 180,
    mana: 90,
    stats: {
      strength: 42,
      agility: 33,
      intelligence: 25,
    },
    inventory: {
      gold: 1250,
      items: [
        {
          id: "w001",
          name: "Flame Sword",
          type: "weapon",
          damage: 45,
          attributes: {
            fire: 12,
            ice: 0,
          },
        },
        {
          id: "a001",
          name: "Guardian Shield",
          type: "armor",
          defense: 30,
          attributes: {
            reflect: 5,
          },
        },
      ],
    },
    quests: [
      {
        id: "q010",
        name: "Rescue the Lost Prince",
        completed: false,
        rewards: {
          gold: 300,
          xp: 1200,
        },
      },
      {
        id: "q011",
        name: "Slay the Forest Dragon",
        completed: false,
        rewards: {
          gold: 800,
          xp: 3000,
          itemReward: "Dragon Scale Shield",
        },
      },
    ],
  },
  world: {
    map: "Eldoria",
    regions: [
      {
        name: "Crystal Valley",
        enemies: ["Slime", "Golem", "Crystal Wolf"],
      },
      {
        name: "Shadow Forest",
        enemies: ["Dark Elf", "Forest Dragon", "Shadow Beast"],
      },
    ],
  },
  settings: {
    difficulty: "hard",
    graphics: {
      resolution: "1920x1080",
      quality: "high",
    },
    audio: {
      music: 70,
      effects: 80,
      voice: 65,
    },
  },
};

// game.settings.audio.voice=85;

// console.log(game.settings.audio.voice)


console.log(game.player.quests[1].name)
// console.log(`$[game.player.quests[1].gold]`)

