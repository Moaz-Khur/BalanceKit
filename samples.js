globalThis.samples = {
  "harbor": {
    "version": 1,
    "title": "Tideglass Harbor",
    "seed": 42,
    "players": 1000,
    "start": "pier",
    "currencies": [
      {
        "name": "Shells",
        "initial": 0,
        "rate": 3
      },
      {
        "name": "Glass",
        "initial": 0,
        "rate": 0.08
      }
    ],
    "profiles": [
      {
        "name": "Explorer",
        "weight": 55,
        "activity": 0.85,
        "variation": 0.08,
        "skill": 0.94,
        "patience": 290
      },
      {
        "name": "Runner",
        "weight": 45,
        "activity": 1.2,
        "variation": 0.08,
        "skill": 1.1,
        "patience": 360
      }
    ],
    "nodes": [
      {
        "id": "pier",
        "type": "upgrade",
        "currency": "Shells",
        "cost": 120,
        "multiplier": 1.6,
        "next": "tide"
      },
      {
        "id": "tide",
        "type": "offline",
        "duration": 120,
        "cap": 60,
        "efficiency": 0.5,
        "next": "reef"
      },
      {
        "id": "reef",
        "type": "combat",
        "health": 40,
        "power": 12,
        "enemyHealth": 92,
        "enemyPower": 6,
        "critical": 0.23,
        "interval": 2,
        "reward": 140,
        "currency": "Shells",
        "next": "cache",
        "fail": "ferry"
      },
      {
        "id": "cache",
        "type": "loot",
        "pulls": 5,
        "pity": 5,
        "items": [
          {
            "name": "Amber",
            "weight": 75,
            "value": 12,
            "currency": "Shells"
          },
          {
            "name": "Pearl",
            "weight": 22,
            "value": 2,
            "currency": "Glass"
          },
          {
            "name": "Opal",
            "weight": 3,
            "value": 5,
            "currency": "Glass"
          }
        ],
        "next": "ferry"
      },
      {
        "id": "ferry",
        "type": "upgrade",
        "currency": "Shells",
        "cost": 1150,
        "multiplier": 1.4,
        "next": "beacon"
      },
      {
        "id": "beacon",
        "type": "prestige",
        "currency": "Glass",
        "cost": 16,
        "multiplier": 2,
        "next": "voyage"
      },
      {
        "id": "voyage",
        "type": "upgrade",
        "currency": "Shells",
        "cost": 300,
        "multiplier": 1.5
      }
    ],
    "checks": [
      {
        "metric": "completion",
        "min": 0.95
      },
      {
        "node": "reef",
        "metric": "success",
        "min": 0.5
      },
      {
        "node": "ferry",
        "metric": "p90",
        "max": 150
      },
      {
        "metric": "p90",
        "max": 470
      }
    ]
  },
  "mill": {
    "version": 1,
    "title": "River Mill",
    "players": 1000,
    "seed": 82,
    "start": "wheel",
    "currencies": [
      {
        "name": "Timber",
        "rate": 2,
        "initial": 0
      },
      {
        "name": "Grain",
        "rate": 1,
        "initial": 0
      }
    ],
    "profiles": [
      {
        "name": "Evening",
        "weight": 3,
        "activity": 0.8,
        "skill": 1,
        "patience": 180
      },
      {
        "name": "Daily",
        "weight": 2,
        "activity": 1.25,
        "skill": 1,
        "patience": 120
      }
    ],
    "nodes": [
      {
        "id": "wheel",
        "type": "upgrade",
        "currency": "Timber",
        "cost": 120,
        "multiplier": 2,
        "next": "break"
      },
      {
        "id": "break",
        "type": "offline",
        "duration": 600,
        "cap": 120,
        "efficiency": 0.5,
        "next": "silo"
      },
      {
        "id": "silo",
        "type": "upgrade",
        "currency": "Grain",
        "cost": 180,
        "multiplier": 1.5,
        "next": "rebuild"
      },
      {
        "id": "rebuild",
        "type": "prestige",
        "currency": "Timber",
        "cost": 600,
        "multiplier": 2,
        "next": "wheel2"
      },
      {
        "id": "wheel2",
        "type": "upgrade",
        "currency": "Timber",
        "cost": 120,
        "multiplier": 2
      }
    ],
    "checks": [
      {
        "metric": "completion",
        "min": 0.99
      },
      {
        "node": "wheel",
        "metric": "p90",
        "max": 80
      },
      {
        "node": "silo",
        "metric": "p90",
        "max": 100
      },
      {
        "node": "wheel2",
        "metric": "p90",
        "max": 40
      },
      {
        "metric": "p90",
        "max": 850
      }
    ]
  },
  "builds": [
    {
      "name": "Sprinter",
      "health": 32,
      "power": 12,
      "critical": 0.4,
      "interval": 1.25
    },
    {
      "name": "Guardian",
      "health": 52,
      "power": 11,
      "critical": 0.12,
      "interval": 2.5
    },
    {
      "name": "Navigator",
      "health": 40,
      "power": 13,
      "critical": 0.17,
      "interval": 2
    }
  ],
  "summit": {
    "version": 1,
    "title": "Summit Trail",
    "players": 1000,
    "seed": 109,
    "start": "training",
    "currencies": [
      {
        "name": "Tickets",
        "initial": 5,
        "rate": 0.25
      },
      {
        "name": "XP",
        "initial": 0,
        "rate": 1
      }
    ],
    "profiles": [
      {
        "name": "Hiker",
        "weight": 6,
        "activity": 0.8,
        "skill": 1,
        "patience": 180,
        "preference": 0.15
      },
      {
        "name": "Climber",
        "weight": 4,
        "activity": 1.4,
        "skill": 1.2,
        "patience": 90,
        "preference": 0.9
      }
    ],
    "nodes": [
      {
        "id": "training",
        "type": "progression",
        "currency": "XP",
        "levels": 3,
        "base": 16,
        "growth": 1.5,
        "multiplier": 1.2,
        "next": "fork"
      },
      {
        "id": "fork",
        "type": "choice",
        "currency": "Tickets",
        "cost": 15,
        "appeal": 1,
        "next": "ridge",
        "fail": "trail"
      },
      {
        "id": "ridge",
        "type": "combat",
        "health": 30,
        "power": 10,
        "enemyHealth": 64,
        "enemyPower": 6,
        "critical": 0.3,
        "interval": 3,
        "reward": 65,
        "currency": "XP",
        "next": "summit"
      },
      {
        "id": "trail",
        "type": "offline",
        "duration": 145,
        "cap": 60,
        "efficiency": 1,
        "next": "summit"
      },
      {
        "id": "summit",
        "type": "upgrade",
        "currency": "XP",
        "cost": 350,
        "multiplier": 2
      }
    ],
    "checks": [
      {
        "metric": "completion",
        "min": 0.9
      },
      {
        "metric": "reach",
        "node": "ridge",
        "min": 0.25
      },
      {
        "metric": "p90",
        "node": "training",
        "max": 90
      }
    ]
  },
  "foundry": {
    "version": 1,
    "title": "Foundry",
    "seed": 42,
    "players": 500,
    "start": "yard",
    "currencies": [
      {
        "name": "Gold",
        "rate": 2,
        "initial": 0
      }
    ],
    "profiles": [
      {
        "name": "cheapest",
        "policy": "cheapest",
        "weight": 1,
        "activity": 1,
        "variation": 0.08,
        "skill": 1,
        "patience": 180
      },
      {
        "name": "payback",
        "policy": "payback",
        "weight": 1,
        "activity": 1,
        "variation": 0.08,
        "skill": 1,
        "patience": 180
      },
      {
        "name": "save",
        "policy": "save",
        "weight": 1,
        "activity": 1,
        "variation": 0.08,
        "skill": 1,
        "patience": 180
      },
      {
        "name": "greedy",
        "policy": "greedy",
        "weight": 1,
        "activity": 1,
        "variation": 0.08,
        "skill": 1,
        "patience": 180
      }
    ],
    "nodes": [
      {
        "id": "yard",
        "type": "market",
        "duration": 120,
        "limit": 30,
        "currency": "Gold",
        "buildings": [
          {
            "name": "Miner",
            "cost": 10,
            "income": 1,
            "growth": 1.2,
            "cap": 20
          },
          {
            "name": "Factory",
            "cost": 100,
            "income": 12,
            "growth": 1.5,
            "cap": 10
          }
        ],
        "next": "station"
      },
      {
        "id": "station",
        "type": "upgrade",
        "cost": 3000,
        "currency": "Gold",
        "multiplier": 2
      }
    ],
    "checks": [
      {
        "metric": "completion",
        "min": 0.95
      },
      {
        "node": "station",
        "metric": "p90",
        "max": 60
      }
    ]
  }
}
