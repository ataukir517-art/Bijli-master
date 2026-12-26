// Level 101 se 125: asli site ke naye kaam
LEVELS.push(
  // Level 101
  {
    "title": "Level 101: Door Bell — Bell Push button se Bell bajao (Phase push se hokar jaye).",
    "h": 420,
    "parts": [
      {
        "type": "db",
        "x": 8,
        "y": 144,
        "w": 80,
        "h": 132,
        "label": "DB"
      },
      {
        "type": "button",
        "x": 152,
        "y": 158,
        "w": 112,
        "h": 104,
        "label": "BELL PUSH"
      },
      {
        "type": "device",
        "x": 326,
        "y": 144,
        "w": 86,
        "h": 132,
        "label": "BELL",
        "icon": "🔔"
      }
    ],
    "terminals": [
      {
        "id": "L",
        "x": 88,
        "y": 198,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "N",
        "x": 88,
        "y": 246,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "P1",
        "x": 152,
        "y": 222,
        "label": "1",
        "colorHint": "#ef4444"
      },
      {
        "id": "P2",
        "x": 264,
        "y": 222,
        "label": "2",
        "colorHint": "#ef4444"
      },
      {
        "id": "BL",
        "x": 326,
        "y": 198,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "BN",
        "x": 326,
        "y": 246,
        "label": "N",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "L",
        "b": "P1",
        "color": "red"
      },
      {
        "a": "P2",
        "b": "BL",
        "color": "red"
      },
      {
        "a": "N",
        "b": "BN",
        "color": "black"
      }
    ],
    "forbidden": [
      [
        "L",
        "N"
      ]
    ],
    "winMsg": "🔔 Ting-Tong! Bell bilkul sahi baj rahi hai."
  },
  // Level 102
  {
    "title": "Level 102: Hotel Key Card — Card dalte hi Contactor ON ho, tabhi Room Light aur Socket chale.",
    "h": 420,
    "parts": [
      {
        "type": "db",
        "x": 8,
        "y": 121,
        "w": 80,
        "h": 178,
        "label": "ROOM DB"
      },
      {
        "type": "switch",
        "x": 152,
        "y": 39,
        "w": 112,
        "h": 104,
        "label": "KEY CARD"
      },
      {
        "type": "contactor",
        "x": 152,
        "y": 203,
        "w": 112,
        "h": 178,
        "label": "ROOM KM"
      },
      {
        "type": "bulb",
        "x": 326,
        "y": 25,
        "w": 86,
        "h": 132,
        "label": "ROOM LIGHT"
      },
      {
        "type": "socket",
        "x": 326,
        "y": 217,
        "w": 86,
        "h": 178,
        "label": "SOCKET"
      }
    ],
    "terminals": [
      {
        "id": "L",
        "x": 88,
        "y": 175,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "N",
        "x": 88,
        "y": 222,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "E",
        "x": 88,
        "y": 269,
        "label": "E",
        "colorHint": "#22c55e"
      },
      {
        "id": "K1",
        "x": 152,
        "y": 103,
        "label": "IN",
        "colorHint": "#ef4444"
      },
      {
        "id": "K2",
        "x": 264,
        "y": 103,
        "label": "OUT",
        "colorHint": "#ef4444"
      },
      {
        "id": "A1",
        "x": 152,
        "y": 257,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "A2",
        "x": 152,
        "y": 304,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "T1",
        "x": 152,
        "y": 351,
        "label": "1",
        "colorHint": "#ef4444"
      },
      {
        "id": "T2",
        "x": 264,
        "y": 304,
        "label": "2",
        "colorHint": "#ef4444"
      },
      {
        "id": "LL",
        "x": 326,
        "y": 79,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "LN",
        "x": 326,
        "y": 127,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "SL",
        "x": 326,
        "y": 271,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "SN",
        "x": 326,
        "y": 318,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "SE",
        "x": 326,
        "y": 365,
        "label": "E",
        "colorHint": "#22c55e"
      }
    ],
    "required": [
      {
        "a": "L",
        "b": "K1",
        "color": "red"
      },
      {
        "a": "K2",
        "b": "A1",
        "color": "red"
      },
      {
        "a": "N",
        "b": "A2",
        "color": "black"
      },
      {
        "a": "L",
        "b": "T1",
        "color": "red"
      },
      {
        "a": "T2",
        "b": "LL",
        "color": "red"
      },
      {
        "a": "T2",
        "b": "SL",
        "color": "red"
      },
      {
        "a": "N",
        "b": "LN",
        "color": "black"
      },
      {
        "a": "N",
        "b": "SN",
        "color": "black"
      },
      {
        "a": "E",
        "b": "SE",
        "color": "green"
      }
    ],
    "forbidden": [
      [
        "L",
        "N"
      ],
      [
        "L",
        "E"
      ],
      [
        "N",
        "E"
      ]
    ],
    "winMsg": "🏨 Hotel wiring pass! Card nikalte hi room band."
  },
  // Level 103
  {
    "title": "Level 103: RCCB Protection — MCB se Phase RCCB me do, Neutral bhi RCCB se hokar hi Socket tak jaye.",
    "h": 420,
    "parts": [
      {
        "type": "db",
        "x": 8,
        "y": 121,
        "w": 80,
        "h": 178,
        "label": "DB"
      },
      {
        "type": "switch",
        "x": 152,
        "y": 144,
        "w": 112,
        "h": 132,
        "label": "RCCB 30mA"
      },
      {
        "type": "socket",
        "x": 326,
        "y": 121,
        "w": 86,
        "h": 178,
        "label": "SOCKET"
      }
    ],
    "terminals": [
      {
        "id": "L",
        "x": 88,
        "y": 175,
        "label": "MCB",
        "colorHint": "#ef4444"
      },
      {
        "id": "N",
        "x": 88,
        "y": 222,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "E",
        "x": 88,
        "y": 269,
        "label": "E",
        "colorHint": "#22c55e"
      },
      {
        "id": "RL",
        "x": 152,
        "y": 198,
        "label": "L-IN",
        "colorHint": "#ef4444"
      },
      {
        "id": "RN",
        "x": 152,
        "y": 246,
        "label": "N-IN",
        "colorHint": "#9ca3af"
      },
      {
        "id": "OL",
        "x": 264,
        "y": 198,
        "label": "L-OUT",
        "colorHint": "#ef4444"
      },
      {
        "id": "ON",
        "x": 264,
        "y": 246,
        "label": "N-OUT",
        "colorHint": "#9ca3af"
      },
      {
        "id": "SL",
        "x": 326,
        "y": 175,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "SN",
        "x": 326,
        "y": 222,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "SE",
        "x": 326,
        "y": 269,
        "label": "E",
        "colorHint": "#22c55e"
      }
    ],
    "required": [
      {
        "a": "L",
        "b": "RL",
        "color": "red"
      },
      {
        "a": "N",
        "b": "RN",
        "color": "black"
      },
      {
        "a": "OL",
        "b": "SL",
        "color": "red"
      },
      {
        "a": "ON",
        "b": "SN",
        "color": "black"
      },
      {
        "a": "E",
        "b": "SE",
        "color": "green"
      }
    ],
    "forbidden": [
      [
        "L",
        "N"
      ],
      [
        "L",
        "E"
      ],
      [
        "N",
        "E"
      ]
    ],
    "winMsg": "🛡️ Shock protection chalu! RCCB ka Neutral kabhi bypass mat karna."
  },
  // Level 104
  {
    "title": "Level 104: Split Neutral — Light ka Neutral Main Bar se, Socket ka Neutral sirf RCCB ke N-OUT se.",
    "h": 420,
    "parts": [
      {
        "type": "db",
        "x": 8,
        "y": 98,
        "w": 80,
        "h": 224,
        "label": "DB"
      },
      {
        "type": "switch",
        "x": 152,
        "y": 62,
        "w": 112,
        "h": 104,
        "label": "LIGHT SW"
      },
      {
        "type": "switch",
        "x": 152,
        "y": 226,
        "w": 112,
        "h": 132,
        "label": "RCCB"
      },
      {
        "type": "bulb",
        "x": 326,
        "y": 25,
        "w": 86,
        "h": 132,
        "label": "LIGHT"
      },
      {
        "type": "socket",
        "x": 326,
        "y": 217,
        "w": 86,
        "h": 178,
        "label": "SOCKET"
      }
    ],
    "terminals": [
      {
        "id": "L1",
        "x": 88,
        "y": 152,
        "label": "L1",
        "colorHint": "#ef4444"
      },
      {
        "id": "L2",
        "x": 88,
        "y": 198,
        "label": "L2",
        "colorHint": "#ef4444"
      },
      {
        "id": "N",
        "x": 88,
        "y": 246,
        "label": "N-BAR",
        "colorHint": "#9ca3af"
      },
      {
        "id": "E",
        "x": 88,
        "y": 292,
        "label": "E",
        "colorHint": "#22c55e"
      },
      {
        "id": "S1",
        "x": 152,
        "y": 126,
        "label": "IN",
        "colorHint": "#ef4444"
      },
      {
        "id": "S2",
        "x": 264,
        "y": 126,
        "label": "OUT",
        "colorHint": "#ef4444"
      },
      {
        "id": "RL",
        "x": 152,
        "y": 280,
        "label": "L-IN",
        "colorHint": "#ef4444"
      },
      {
        "id": "RN",
        "x": 152,
        "y": 328,
        "label": "N-IN",
        "colorHint": "#9ca3af"
      },
      {
        "id": "OL",
        "x": 264,
        "y": 280,
        "label": "L-OUT",
        "colorHint": "#ef4444"
      },
      {
        "id": "ON",
        "x": 264,
        "y": 328,
        "label": "N-OUT",
        "colorHint": "#9ca3af"
      },
      {
        "id": "BL",
        "x": 326,
        "y": 79,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "BN",
        "x": 326,
        "y": 127,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "SL",
        "x": 326,
        "y": 271,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "SN",
        "x": 326,
        "y": 318,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "SE",
        "x": 326,
        "y": 365,
        "label": "E",
        "colorHint": "#22c55e"
      }
    ],
    "required": [
      {
        "a": "L1",
        "b": "S1",
        "color": "red"
      },
      {
        "a": "S2",
        "b": "BL",
        "color": "red"
      },
      {
        "a": "N",
        "b": "BN",
        "color": "black"
      },
      {
        "a": "L2",
        "b": "RL",
        "color": "red"
      },
      {
        "a": "N",
        "b": "RN",
        "color": "black"
      },
      {
        "a": "OL",
        "b": "SL",
        "color": "red"
      },
      {
        "a": "ON",
        "b": "SN",
        "color": "black"
      },
      {
        "a": "E",
        "b": "SE",
        "color": "green"
      }
    ],
    "forbidden": [
      [
        "L1",
        "N"
      ],
      [
        "L1",
        "E"
      ],
      [
        "L2",
        "N"
      ],
      [
        "L2",
        "E"
      ],
      [
        "N",
        "E"
      ]
    ],
    "winMsg": "🎯 Neutral mix nahi hua, RCCB faltu trip nahi karega!"
  },
  // Level 105
  {
    "title": "Level 105: Ring Circuit — MCB se Socket 1, Socket 2 aur wapas MCB (L, N, E teeno ka ring).",
    "h": 420,
    "parts": [
      {
        "type": "db",
        "x": 8,
        "y": 52,
        "w": 80,
        "h": 316,
        "label": "DB 32A"
      },
      {
        "type": "socket",
        "x": 326,
        "y": 16,
        "w": 86,
        "h": 178,
        "label": "SOCKET 1"
      },
      {
        "type": "socket",
        "x": 326,
        "y": 226,
        "w": 86,
        "h": 178,
        "label": "SOCKET 2"
      }
    ],
    "terminals": [
      {
        "id": "La",
        "x": 88,
        "y": 105,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "Lb",
        "x": 88,
        "y": 152,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "Na",
        "x": 88,
        "y": 199,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "Nb",
        "x": 88,
        "y": 245,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "Ea",
        "x": 88,
        "y": 292,
        "label": "E",
        "colorHint": "#22c55e"
      },
      {
        "id": "Eb",
        "x": 88,
        "y": 339,
        "label": "E",
        "colorHint": "#22c55e"
      },
      {
        "id": "L1",
        "x": 326,
        "y": 70,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "N1",
        "x": 326,
        "y": 117,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "E1",
        "x": 326,
        "y": 164,
        "label": "E",
        "colorHint": "#22c55e"
      },
      {
        "id": "L2",
        "x": 326,
        "y": 280,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "N2",
        "x": 326,
        "y": 327,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "E2",
        "x": 326,
        "y": 374,
        "label": "E",
        "colorHint": "#22c55e"
      }
    ],
    "required": [
      {
        "a": "La",
        "b": "L1",
        "color": "red"
      },
      {
        "a": "L1",
        "b": "L2",
        "color": "red"
      },
      {
        "a": "L2",
        "b": "Lb",
        "color": "red"
      },
      {
        "a": "Na",
        "b": "N1",
        "color": "black"
      },
      {
        "a": "N1",
        "b": "N2",
        "color": "black"
      },
      {
        "a": "N2",
        "b": "Nb",
        "color": "black"
      },
      {
        "a": "Ea",
        "b": "E1",
        "color": "green"
      },
      {
        "a": "E1",
        "b": "E2",
        "color": "green"
      },
      {
        "a": "E2",
        "b": "Eb",
        "color": "green"
      }
    ],
    "forbidden": [
      [
        "La",
        "Na"
      ],
      [
        "La",
        "Nb"
      ],
      [
        "La",
        "Ea"
      ],
      [
        "La",
        "Eb"
      ],
      [
        "Lb",
        "Na"
      ],
      [
        "Lb",
        "Nb"
      ],
      [
        "Lb",
        "Ea"
      ],
      [
        "Lb",
        "Eb"
      ],
      [
        "Na",
        "Ea"
      ],
      [
        "Na",
        "Eb"
      ],
      [
        "Nb",
        "Ea"
      ],
      [
        "Nb",
        "Eb"
      ]
    ],
    "winMsg": "🔁 Ring complete! Load dono taraf se bant gaya."
  },
  // Level 106
  {
    "title": "Level 106: Master Switch — Ek Master se poore ghar ki light band, baaki switch apni light chalayen.",
    "h": 420,
    "parts": [
      {
        "type": "db",
        "x": 8,
        "y": 144,
        "w": 80,
        "h": 132,
        "label": "DB"
      },
      {
        "type": "switch",
        "x": 152,
        "y": 16,
        "w": 112,
        "h": 104,
        "label": "MASTER"
      },
      {
        "type": "switch",
        "x": 152,
        "y": 158,
        "w": 112,
        "h": 104,
        "label": "SW-1"
      },
      {
        "type": "switch",
        "x": 152,
        "y": 300,
        "w": 112,
        "h": 104,
        "label": "SW-2"
      },
      {
        "type": "bulb",
        "x": 326,
        "y": 48,
        "w": 86,
        "h": 132,
        "label": "HALL"
      },
      {
        "type": "bulb",
        "x": 326,
        "y": 240,
        "w": 86,
        "h": 132,
        "label": "BEDROOM"
      }
    ],
    "terminals": [
      {
        "id": "L",
        "x": 88,
        "y": 198,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "N",
        "x": 88,
        "y": 246,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "M1",
        "x": 152,
        "y": 80,
        "label": "IN",
        "colorHint": "#ef4444"
      },
      {
        "id": "M2",
        "x": 264,
        "y": 80,
        "label": "OUT",
        "colorHint": "#ef4444"
      },
      {
        "id": "A1",
        "x": 152,
        "y": 222,
        "label": "IN",
        "colorHint": "#ef4444"
      },
      {
        "id": "A2",
        "x": 264,
        "y": 222,
        "label": "OUT",
        "colorHint": "#ef4444"
      },
      {
        "id": "B1",
        "x": 152,
        "y": 364,
        "label": "IN",
        "colorHint": "#ef4444"
      },
      {
        "id": "B2",
        "x": 264,
        "y": 364,
        "label": "OUT",
        "colorHint": "#ef4444"
      },
      {
        "id": "HL",
        "x": 326,
        "y": 102,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "HN",
        "x": 326,
        "y": 150,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "RL",
        "x": 326,
        "y": 294,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "RN",
        "x": 326,
        "y": 342,
        "label": "N",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "L",
        "b": "M1",
        "color": "red"
      },
      {
        "a": "M2",
        "b": "A1",
        "color": "red"
      },
      {
        "a": "A1",
        "b": "B1",
        "color": "red"
      },
      {
        "a": "A2",
        "b": "HL",
        "color": "red"
      },
      {
        "a": "B2",
        "b": "RL",
        "color": "red"
      },
      {
        "a": "N",
        "b": "HN",
        "color": "black"
      },
      {
        "a": "HN",
        "b": "RN",
        "color": "black"
      }
    ],
    "forbidden": [
      [
        "L",
        "N"
      ]
    ],
    "winMsg": "🏠 Ghar se niklo, ek button, sab band!"
  },
  // Level 107
  {
    "title": "Level 107: Staircase Timer — 2 floor ke Push button parallel me, Timer se light apne aap band ho.",
    "h": 446,
    "parts": [
      {
        "type": "db",
        "x": 8,
        "y": 157,
        "w": 80,
        "h": 132,
        "label": "DB"
      },
      {
        "type": "button",
        "x": 152,
        "y": 16,
        "w": 112,
        "h": 104,
        "label": "PUSH GF"
      },
      {
        "type": "button",
        "x": 152,
        "y": 134,
        "w": 112,
        "h": 104,
        "label": "PUSH 1F"
      },
      {
        "type": "timer",
        "x": 152,
        "y": 252,
        "w": 112,
        "h": 178,
        "label": "STAIR TMR"
      },
      {
        "type": "bulb",
        "x": 326,
        "y": 157,
        "w": 86,
        "h": 132,
        "label": "STAIR LIGHT"
      }
    ],
    "terminals": [
      {
        "id": "L",
        "x": 88,
        "y": 211,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "N",
        "x": 88,
        "y": 259,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "P1",
        "x": 152,
        "y": 80,
        "label": "1",
        "colorHint": "#ef4444"
      },
      {
        "id": "P2",
        "x": 264,
        "y": 80,
        "label": "2",
        "colorHint": "#facc15"
      },
      {
        "id": "Q1",
        "x": 152,
        "y": 198,
        "label": "1",
        "colorHint": "#ef4444"
      },
      {
        "id": "Q2",
        "x": 264,
        "y": 198,
        "label": "2",
        "colorHint": "#facc15"
      },
      {
        "id": "TL",
        "x": 152,
        "y": 306,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "TS",
        "x": 152,
        "y": 353,
        "label": "S",
        "colorHint": "#facc15"
      },
      {
        "id": "TN",
        "x": 152,
        "y": 400,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "TO",
        "x": 264,
        "y": 353,
        "label": "OUT",
        "colorHint": "#ef4444"
      },
      {
        "id": "BL",
        "x": 326,
        "y": 211,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "BN",
        "x": 326,
        "y": 259,
        "label": "N",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "L",
        "b": "TL",
        "color": "red"
      },
      {
        "a": "TL",
        "b": "P1",
        "color": "red"
      },
      {
        "a": "P1",
        "b": "Q1",
        "color": "red"
      },
      {
        "a": "P2",
        "b": "TS",
        "color": "yellow"
      },
      {
        "a": "Q2",
        "b": "TS",
        "color": "yellow"
      },
      {
        "a": "TO",
        "b": "BL",
        "color": "red"
      },
      {
        "a": "N",
        "b": "TN",
        "color": "black"
      },
      {
        "a": "N",
        "b": "BN",
        "color": "black"
      }
    ],
    "forbidden": [
      [
        "L",
        "N"
      ]
    ],
    "winMsg": "⏱️ Bijli bachat! Light khud band ho jayegi."
  },
  // Level 108
  {
    "title": "Level 108: Motion Sensor + Bypass Switch — Sensor se auto, ya Switch se hamesha ON.",
    "h": 420,
    "parts": [
      {
        "type": "db",
        "x": 8,
        "y": 144,
        "w": 80,
        "h": 132,
        "label": "DB"
      },
      {
        "type": "timer",
        "x": 152,
        "y": 62,
        "w": 112,
        "h": 132,
        "label": "PIR SENSOR"
      },
      {
        "type": "switch",
        "x": 152,
        "y": 254,
        "w": 112,
        "h": 104,
        "label": "BYPASS SW"
      },
      {
        "type": "bulb",
        "x": 326,
        "y": 144,
        "w": 86,
        "h": 132,
        "label": "GATE LIGHT"
      }
    ],
    "terminals": [
      {
        "id": "L",
        "x": 88,
        "y": 198,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "N",
        "x": 88,
        "y": 246,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "PL",
        "x": 152,
        "y": 116,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "PN",
        "x": 152,
        "y": 164,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "PO",
        "x": 264,
        "y": 140,
        "label": "OUT",
        "colorHint": "#ef4444"
      },
      {
        "id": "S1",
        "x": 152,
        "y": 318,
        "label": "IN",
        "colorHint": "#ef4444"
      },
      {
        "id": "S2",
        "x": 264,
        "y": 318,
        "label": "OUT",
        "colorHint": "#ef4444"
      },
      {
        "id": "BL",
        "x": 326,
        "y": 198,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "BN",
        "x": 326,
        "y": 246,
        "label": "N",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "L",
        "b": "PL",
        "color": "red"
      },
      {
        "a": "L",
        "b": "S1",
        "color": "red"
      },
      {
        "a": "PO",
        "b": "BL",
        "color": "red"
      },
      {
        "a": "S2",
        "b": "BL",
        "color": "red"
      },
      {
        "a": "N",
        "b": "PN",
        "color": "black"
      },
      {
        "a": "N",
        "b": "BN",
        "color": "black"
      }
    ],
    "forbidden": [
      [
        "L",
        "N"
      ]
    ],
    "winMsg": "🚶 Auto bhi, Manual bhi. Dono kaam karte hain!"
  },
  // Level 109
  {
    "title": "Level 109: Ceiling Fan Capacitor — Regulator se Running (M), Capacitor M aur Starting (S) ke beech, Neutral Common (C).",
    "h": 420,
    "parts": [
      {
        "type": "db",
        "x": 8,
        "y": 144,
        "w": 80,
        "h": 132,
        "label": "DB"
      },
      {
        "type": "switch",
        "x": 152,
        "y": 76,
        "w": 112,
        "h": 104,
        "label": "REGULATOR"
      },
      {
        "type": "device",
        "x": 152,
        "y": 240,
        "w": 112,
        "h": 104,
        "label": "CAP 2.5µF",
        "icon": "🔋"
      },
      {
        "type": "bulb",
        "x": 326,
        "y": 121,
        "w": 86,
        "h": 178,
        "label": "FAN MOTOR"
      }
    ],
    "terminals": [
      {
        "id": "L",
        "x": 88,
        "y": 198,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "N",
        "x": 88,
        "y": 246,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "R1",
        "x": 152,
        "y": 140,
        "label": "IN",
        "colorHint": "#ef4444"
      },
      {
        "id": "R2",
        "x": 264,
        "y": 140,
        "label": "OUT",
        "colorHint": "#ef4444"
      },
      {
        "id": "C1",
        "x": 152,
        "y": 304,
        "label": "1",
        "colorHint": "#ef4444"
      },
      {
        "id": "C2",
        "x": 264,
        "y": 304,
        "label": "2",
        "colorHint": "#facc15"
      },
      {
        "id": "M",
        "x": 326,
        "y": 175,
        "label": "M-RUN",
        "colorHint": "#ef4444"
      },
      {
        "id": "S",
        "x": 326,
        "y": 222,
        "label": "S-START",
        "colorHint": "#facc15"
      },
      {
        "id": "C",
        "x": 326,
        "y": 269,
        "label": "COM",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "L",
        "b": "R1",
        "color": "red"
      },
      {
        "a": "R2",
        "b": "M",
        "color": "red"
      },
      {
        "a": "M",
        "b": "C1",
        "color": "red"
      },
      {
        "a": "C2",
        "b": "S",
        "color": "yellow"
      },
      {
        "a": "N",
        "b": "C",
        "color": "black"
      }
    ],
    "forbidden": [
      [
        "L",
        "N"
      ]
    ],
    "winMsg": "🌀 Pankha full speed me! Capacitor connection ekdum sahi."
  },
  // Level 110
  {
    "title": "Level 110: Tube Light (Choke + Starter) — Phase → Choke → Filament A → Starter → Filament B → Neutral.",
    "h": 420,
    "parts": [
      {
        "type": "db",
        "x": 8,
        "y": 144,
        "w": 80,
        "h": 132,
        "label": "DB"
      },
      {
        "type": "switch",
        "x": 152,
        "y": 16,
        "w": 112,
        "h": 104,
        "label": "SWITCH"
      },
      {
        "type": "device",
        "x": 152,
        "y": 158,
        "w": 112,
        "h": 104,
        "label": "CHOKE",
        "icon": "🧲"
      },
      {
        "type": "device",
        "x": 152,
        "y": 300,
        "w": 112,
        "h": 104,
        "label": "STARTER",
        "icon": "✨"
      },
      {
        "type": "device",
        "x": 326,
        "y": 48,
        "w": 86,
        "h": 132,
        "label": "FILAMENT A",
        "icon": "💡"
      },
      {
        "type": "device",
        "x": 326,
        "y": 240,
        "w": 86,
        "h": 132,
        "label": "FILAMENT B",
        "icon": "💡"
      }
    ],
    "terminals": [
      {
        "id": "L",
        "x": 88,
        "y": 198,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "N",
        "x": 88,
        "y": 246,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "S1",
        "x": 152,
        "y": 80,
        "label": "IN",
        "colorHint": "#ef4444"
      },
      {
        "id": "S2",
        "x": 264,
        "y": 80,
        "label": "OUT",
        "colorHint": "#ef4444"
      },
      {
        "id": "H1",
        "x": 152,
        "y": 222,
        "label": "1",
        "colorHint": "#ef4444"
      },
      {
        "id": "H2",
        "x": 264,
        "y": 222,
        "label": "2",
        "colorHint": "#ef4444"
      },
      {
        "id": "T1",
        "x": 152,
        "y": 364,
        "label": "1",
        "colorHint": "#facc15"
      },
      {
        "id": "T2",
        "x": 264,
        "y": 364,
        "label": "2",
        "colorHint": "#facc15"
      },
      {
        "id": "A1",
        "x": 326,
        "y": 102,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "A2",
        "x": 326,
        "y": 150,
        "label": "A2",
        "colorHint": "#facc15"
      },
      {
        "id": "B1",
        "x": 326,
        "y": 294,
        "label": "B1",
        "colorHint": "#9ca3af"
      },
      {
        "id": "B2",
        "x": 326,
        "y": 342,
        "label": "B2",
        "colorHint": "#facc15"
      }
    ],
    "required": [
      {
        "a": "L",
        "b": "S1",
        "color": "red"
      },
      {
        "a": "S2",
        "b": "H1",
        "color": "red"
      },
      {
        "a": "H2",
        "b": "A1",
        "color": "red"
      },
      {
        "a": "A2",
        "b": "T1",
        "color": "yellow"
      },
      {
        "a": "T2",
        "b": "B2",
        "color": "yellow"
      },
      {
        "a": "B1",
        "b": "N",
        "color": "black"
      }
    ],
    "forbidden": [
      [
        "L",
        "N"
      ]
    ],
    "winMsg": "💡 Purane electrician ka asli test pass! Tube jal gayi."
  },
  // Level 111
  {
    "title": "Level 111: Geyser Internal — DP Switch → Thermostat → Thermal Cut-out → Heating Element (Earth zaroori).",
    "h": 420,
    "parts": [
      {
        "type": "db",
        "x": 8,
        "y": 121,
        "w": 80,
        "h": 178,
        "label": "DB 16A"
      },
      {
        "type": "switch",
        "x": 152,
        "y": 16,
        "w": 112,
        "h": 132,
        "label": "DP SW"
      },
      {
        "type": "device",
        "x": 152,
        "y": 172,
        "w": 112,
        "h": 104,
        "label": "THERMOSTAT",
        "icon": "🌡️"
      },
      {
        "type": "device",
        "x": 152,
        "y": 300,
        "w": 112,
        "h": 104,
        "label": "CUT-OUT",
        "icon": "✂️"
      },
      {
        "type": "device",
        "x": 326,
        "y": 121,
        "w": 86,
        "h": 178,
        "label": "HEATER",
        "icon": "♨️"
      }
    ],
    "terminals": [
      {
        "id": "L",
        "x": 88,
        "y": 175,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "N",
        "x": 88,
        "y": 222,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "E",
        "x": 88,
        "y": 269,
        "label": "E",
        "colorHint": "#22c55e"
      },
      {
        "id": "D1",
        "x": 152,
        "y": 70,
        "label": "L-IN",
        "colorHint": "#ef4444"
      },
      {
        "id": "D3",
        "x": 152,
        "y": 118,
        "label": "N-IN",
        "colorHint": "#9ca3af"
      },
      {
        "id": "D2",
        "x": 264,
        "y": 70,
        "label": "L-OUT",
        "colorHint": "#ef4444"
      },
      {
        "id": "D4",
        "x": 264,
        "y": 118,
        "label": "N-OUT",
        "colorHint": "#9ca3af"
      },
      {
        "id": "T1",
        "x": 152,
        "y": 236,
        "label": "1",
        "colorHint": "#ef4444"
      },
      {
        "id": "T2",
        "x": 264,
        "y": 236,
        "label": "2",
        "colorHint": "#ef4444"
      },
      {
        "id": "C1",
        "x": 152,
        "y": 364,
        "label": "1",
        "colorHint": "#ef4444"
      },
      {
        "id": "C2",
        "x": 264,
        "y": 364,
        "label": "2",
        "colorHint": "#ef4444"
      },
      {
        "id": "H1",
        "x": 326,
        "y": 175,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "H2",
        "x": 326,
        "y": 222,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "HE",
        "x": 326,
        "y": 269,
        "label": "BODY",
        "colorHint": "#22c55e"
      }
    ],
    "required": [
      {
        "a": "L",
        "b": "D1",
        "color": "red"
      },
      {
        "a": "N",
        "b": "D3",
        "color": "black"
      },
      {
        "a": "D2",
        "b": "T1",
        "color": "red"
      },
      {
        "a": "T2",
        "b": "C1",
        "color": "red"
      },
      {
        "a": "C2",
        "b": "H1",
        "color": "red"
      },
      {
        "a": "D4",
        "b": "H2",
        "color": "black"
      },
      {
        "a": "E",
        "b": "HE",
        "color": "green"
      }
    ],
    "forbidden": [
      [
        "L",
        "N"
      ],
      [
        "L",
        "E"
      ],
      [
        "N",
        "E"
      ]
    ],
    "winMsg": "♨️ Geyser safe! Thermostat fail ho to Cut-out bachayega."
  },
  // Level 112
  {
    "title": "Level 112: Single Phase Energy Meter — Supply 1 (L) & 3 (N) me, Load 2 (L) & 4 (N) se Main DP ko.",
    "h": 420,
    "parts": [
      {
        "type": "db",
        "x": 8,
        "y": 144,
        "w": 80,
        "h": 132,
        "label": "SERVICE"
      },
      {
        "type": "meter",
        "x": 152,
        "y": 144,
        "w": 112,
        "h": 132,
        "label": "kWh"
      },
      {
        "type": "switch",
        "x": 326,
        "y": 144,
        "w": 86,
        "h": 132,
        "label": "MAIN DP"
      }
    ],
    "terminals": [
      {
        "id": "L",
        "x": 88,
        "y": 198,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "N",
        "x": 88,
        "y": 246,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "M1",
        "x": 152,
        "y": 198,
        "label": "1-Lin",
        "colorHint": "#ef4444"
      },
      {
        "id": "M3",
        "x": 152,
        "y": 246,
        "label": "3-Nin",
        "colorHint": "#9ca3af"
      },
      {
        "id": "M2",
        "x": 264,
        "y": 198,
        "label": "2-Lout",
        "colorHint": "#ef4444"
      },
      {
        "id": "M4",
        "x": 264,
        "y": 246,
        "label": "4-Nout",
        "colorHint": "#9ca3af"
      },
      {
        "id": "DL",
        "x": 326,
        "y": 198,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "DN",
        "x": 326,
        "y": 246,
        "label": "N",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "L",
        "b": "M1",
        "color": "red"
      },
      {
        "a": "N",
        "b": "M3",
        "color": "black"
      },
      {
        "a": "M2",
        "b": "DL",
        "color": "red"
      },
      {
        "a": "M4",
        "b": "DN",
        "color": "black"
      }
    ],
    "forbidden": [
      [
        "L",
        "N"
      ]
    ],
    "winMsg": "📟 Meter sahi chal raha hai, ulta nahi ghoomega!"
  },
  // Level 113
  {
    "title": "Level 113: 3-Phase 4-Wire Meter — R-Y-B-N IN se meter me, OUT se MCCB tak bina phase badle.",
    "h": 420,
    "parts": [
      {
        "type": "db",
        "x": 8,
        "y": 98,
        "w": 80,
        "h": 224,
        "label": "SERVICE"
      },
      {
        "type": "meter",
        "x": 152,
        "y": 98,
        "w": 112,
        "h": 224,
        "label": "kWh 3PH"
      },
      {
        "type": "switch",
        "x": 326,
        "y": 98,
        "w": 86,
        "h": 224,
        "label": "MCCB 4P"
      }
    ],
    "terminals": [
      {
        "id": "R",
        "x": 88,
        "y": 152,
        "label": "R",
        "colorHint": "#ef4444"
      },
      {
        "id": "Y",
        "x": 88,
        "y": 198,
        "label": "Y",
        "colorHint": "#facc15"
      },
      {
        "id": "B",
        "x": 88,
        "y": 246,
        "label": "B",
        "colorHint": "#3b82f6"
      },
      {
        "id": "N",
        "x": 88,
        "y": 292,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "IR",
        "x": 152,
        "y": 152,
        "label": "R-IN",
        "colorHint": "#ef4444"
      },
      {
        "id": "IY",
        "x": 152,
        "y": 198,
        "label": "Y-IN",
        "colorHint": "#facc15"
      },
      {
        "id": "IB",
        "x": 152,
        "y": 246,
        "label": "B-IN",
        "colorHint": "#3b82f6"
      },
      {
        "id": "IN",
        "x": 152,
        "y": 292,
        "label": "N-IN",
        "colorHint": "#9ca3af"
      },
      {
        "id": "OR",
        "x": 264,
        "y": 152,
        "label": "R-OUT",
        "colorHint": "#ef4444"
      },
      {
        "id": "OY",
        "x": 264,
        "y": 198,
        "label": "Y-OUT",
        "colorHint": "#facc15"
      },
      {
        "id": "OB",
        "x": 264,
        "y": 246,
        "label": "B-OUT",
        "colorHint": "#3b82f6"
      },
      {
        "id": "ON",
        "x": 264,
        "y": 292,
        "label": "N-OUT",
        "colorHint": "#9ca3af"
      },
      {
        "id": "CR",
        "x": 326,
        "y": 152,
        "label": "R",
        "colorHint": "#ef4444"
      },
      {
        "id": "CY",
        "x": 326,
        "y": 198,
        "label": "Y",
        "colorHint": "#facc15"
      },
      {
        "id": "CB",
        "x": 326,
        "y": 246,
        "label": "B",
        "colorHint": "#3b82f6"
      },
      {
        "id": "CN",
        "x": 326,
        "y": 292,
        "label": "N",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "R",
        "b": "IR",
        "color": "red"
      },
      {
        "a": "Y",
        "b": "IY",
        "color": "yellow"
      },
      {
        "a": "B",
        "b": "IB",
        "color": "blue"
      },
      {
        "a": "N",
        "b": "IN",
        "color": "black"
      },
      {
        "a": "OR",
        "b": "CR",
        "color": "red"
      },
      {
        "a": "OY",
        "b": "CY",
        "color": "yellow"
      },
      {
        "a": "OB",
        "b": "CB",
        "color": "blue"
      },
      {
        "a": "ON",
        "b": "CN",
        "color": "black"
      }
    ],
    "forbidden": [
      [
        "R",
        "Y"
      ],
      [
        "R",
        "B"
      ],
      [
        "R",
        "N"
      ],
      [
        "Y",
        "B"
      ],
      [
        "Y",
        "N"
      ],
      [
        "B",
        "N"
      ]
    ],
    "winMsg": "📟 Phase sequence ekdum sahi!"
  },
  // Level 114
  {
    "title": "Level 114: Voltmeter Selector — Teeno phase Selector me do, Selector OUT se ek hi Voltmeter chalao.",
    "h": 420,
    "parts": [
      {
        "type": "db",
        "x": 8,
        "y": 98,
        "w": 80,
        "h": 224,
        "label": "BUSBAR"
      },
      {
        "type": "switch",
        "x": 152,
        "y": 121,
        "w": 112,
        "h": 178,
        "label": "SELECTOR VSS"
      },
      {
        "type": "meter",
        "x": 326,
        "y": 144,
        "w": 86,
        "h": 132,
        "label": "VOLT"
      }
    ],
    "terminals": [
      {
        "id": "R",
        "x": 88,
        "y": 152,
        "label": "R",
        "colorHint": "#ef4444"
      },
      {
        "id": "Y",
        "x": 88,
        "y": 198,
        "label": "Y",
        "colorHint": "#facc15"
      },
      {
        "id": "B",
        "x": 88,
        "y": 246,
        "label": "B",
        "colorHint": "#3b82f6"
      },
      {
        "id": "N",
        "x": 88,
        "y": 292,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "SR",
        "x": 152,
        "y": 175,
        "label": "R",
        "colorHint": "#ef4444"
      },
      {
        "id": "SY",
        "x": 152,
        "y": 222,
        "label": "Y",
        "colorHint": "#facc15"
      },
      {
        "id": "SB",
        "x": 152,
        "y": 269,
        "label": "B",
        "colorHint": "#3b82f6"
      },
      {
        "id": "SO",
        "x": 264,
        "y": 222,
        "label": "OUT",
        "colorHint": "#ef4444"
      },
      {
        "id": "V1",
        "x": 326,
        "y": 198,
        "label": "V1",
        "colorHint": "#ef4444"
      },
      {
        "id": "V2",
        "x": 326,
        "y": 246,
        "label": "V2",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "R",
        "b": "SR",
        "color": "red"
      },
      {
        "a": "Y",
        "b": "SY",
        "color": "yellow"
      },
      {
        "a": "B",
        "b": "SB",
        "color": "blue"
      },
      {
        "a": "SO",
        "b": "V1",
        "color": "red"
      },
      {
        "a": "N",
        "b": "V2",
        "color": "black"
      }
    ],
    "forbidden": [
      [
        "R",
        "Y"
      ],
      [
        "R",
        "B"
      ],
      [
        "R",
        "N"
      ],
      [
        "Y",
        "B"
      ],
      [
        "Y",
        "N"
      ],
      [
        "B",
        "N"
      ]
    ],
    "winMsg": "🔄 Ek meter se teeno phase ka voltage!"
  },
  // Level 115
  {
    "title": "Level 115: CT Metering — Har CT ka S1 apne Ammeter me, sab S2 common karke Earth karo.",
    "h": 456,
    "parts": [
      {
        "type": "db",
        "x": 8,
        "y": 176,
        "w": 80,
        "h": 104,
        "label": "EARTH"
      },
      {
        "type": "device",
        "x": 152,
        "y": 16,
        "w": 112,
        "h": 104,
        "label": "CT-R",
        "icon": "⭕"
      },
      {
        "type": "device",
        "x": 152,
        "y": 176,
        "w": 112,
        "h": 104,
        "label": "CT-Y",
        "icon": "⭕"
      },
      {
        "type": "device",
        "x": 152,
        "y": 336,
        "w": 112,
        "h": 104,
        "label": "CT-B",
        "icon": "⭕"
      },
      {
        "type": "meter",
        "x": 326,
        "y": 16,
        "w": 86,
        "h": 132,
        "label": "AMP R"
      },
      {
        "type": "meter",
        "x": 326,
        "y": 162,
        "w": 86,
        "h": 132,
        "label": "AMP Y"
      },
      {
        "type": "meter",
        "x": 326,
        "y": 308,
        "w": 86,
        "h": 132,
        "label": "AMP B"
      }
    ],
    "terminals": [
      {
        "id": "PE",
        "x": 88,
        "y": 240,
        "label": "PE",
        "colorHint": "#22c55e"
      },
      {
        "id": "G1",
        "x": 152,
        "y": 80,
        "label": "S2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "P1",
        "x": 264,
        "y": 80,
        "label": "S1",
        "colorHint": "#ef4444"
      },
      {
        "id": "G2",
        "x": 152,
        "y": 240,
        "label": "S2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "P2",
        "x": 264,
        "y": 240,
        "label": "S1",
        "colorHint": "#facc15"
      },
      {
        "id": "G3",
        "x": 152,
        "y": 400,
        "label": "S2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "P3",
        "x": 264,
        "y": 400,
        "label": "S1",
        "colorHint": "#3b82f6"
      },
      {
        "id": "A1",
        "x": 326,
        "y": 70,
        "label": "+",
        "colorHint": "#ef4444"
      },
      {
        "id": "A2",
        "x": 326,
        "y": 118,
        "label": "-",
        "colorHint": "#9ca3af"
      },
      {
        "id": "B1",
        "x": 326,
        "y": 216,
        "label": "+",
        "colorHint": "#facc15"
      },
      {
        "id": "B2",
        "x": 326,
        "y": 264,
        "label": "-",
        "colorHint": "#9ca3af"
      },
      {
        "id": "C1",
        "x": 326,
        "y": 362,
        "label": "+",
        "colorHint": "#3b82f6"
      },
      {
        "id": "C2",
        "x": 326,
        "y": 410,
        "label": "-",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "P1",
        "b": "A1",
        "color": "red"
      },
      {
        "a": "P2",
        "b": "B1",
        "color": "yellow"
      },
      {
        "a": "P3",
        "b": "C1",
        "color": "blue"
      },
      {
        "a": "A2",
        "b": "B2",
        "color": "black"
      },
      {
        "a": "B2",
        "b": "C2",
        "color": "black"
      },
      {
        "a": "C2",
        "b": "G3",
        "color": "black"
      },
      {
        "a": "G3",
        "b": "G2",
        "color": "black"
      },
      {
        "a": "G2",
        "b": "G1",
        "color": "black"
      },
      {
        "a": "G1",
        "b": "PE",
        "color": "green"
      }
    ],
    "forbidden": [],
    "winMsg": "⚠️ Pro level! CT ka secondary kabhi khula mat chhodna."
  },
  // Level 116
  {
    "title": "Level 116: MCCB Shunt Trip — Emergency button (NO) dabate hi Shunt coil (C1-C2) MCCB giraye.",
    "h": 420,
    "parts": [
      {
        "type": "db",
        "x": 8,
        "y": 144,
        "w": 80,
        "h": 132,
        "label": "CONTROL MCB"
      },
      {
        "type": "button",
        "x": 152,
        "y": 62,
        "w": 112,
        "h": 104,
        "label": "EMERGENCY NO"
      },
      {
        "type": "device",
        "x": 152,
        "y": 226,
        "w": 112,
        "h": 132,
        "label": "SHUNT COIL",
        "icon": "🧲"
      },
      {
        "type": "lamp",
        "x": 326,
        "y": 144,
        "w": 86,
        "h": 132,
        "label": "TRIP LAMP"
      }
    ],
    "terminals": [
      {
        "id": "L",
        "x": 88,
        "y": 198,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "N",
        "x": 88,
        "y": 246,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "E3",
        "x": 152,
        "y": 126,
        "label": "3",
        "colorHint": "#ef4444"
      },
      {
        "id": "E4",
        "x": 264,
        "y": 126,
        "label": "4",
        "colorHint": "#ef4444"
      },
      {
        "id": "C1",
        "x": 152,
        "y": 280,
        "label": "C1",
        "colorHint": "#ef4444"
      },
      {
        "id": "C2",
        "x": 152,
        "y": 328,
        "label": "C2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "LL",
        "x": 326,
        "y": 198,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "LN",
        "x": 326,
        "y": 246,
        "label": "N",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "L",
        "b": "E3",
        "color": "red"
      },
      {
        "a": "E4",
        "b": "C1",
        "color": "red"
      },
      {
        "a": "E4",
        "b": "LL",
        "color": "red"
      },
      {
        "a": "N",
        "b": "C2",
        "color": "black"
      },
      {
        "a": "N",
        "b": "LN",
        "color": "black"
      }
    ],
    "forbidden": [
      [
        "L",
        "N"
      ]
    ],
    "winMsg": "🚨 Emergency trip kaam kar raha hai!"
  },
  // Level 117
  {
    "title": "Level 117: Panel Cooling — Thermostat se Panel Fan aur Door Limit switch se Panel Light.",
    "h": 420,
    "parts": [
      {
        "type": "db",
        "x": 8,
        "y": 144,
        "w": 80,
        "h": 132,
        "label": "PANEL MCB"
      },
      {
        "type": "device",
        "x": 152,
        "y": 76,
        "w": 112,
        "h": 104,
        "label": "THERMOSTAT",
        "icon": "🌡️"
      },
      {
        "type": "button",
        "x": 152,
        "y": 240,
        "w": 112,
        "h": 104,
        "label": "DOOR LIMIT"
      },
      {
        "type": "bulb",
        "x": 326,
        "y": 48,
        "w": 86,
        "h": 132,
        "label": "PANEL FAN"
      },
      {
        "type": "bulb",
        "x": 326,
        "y": 240,
        "w": 86,
        "h": 132,
        "label": "PANEL LIGHT"
      }
    ],
    "terminals": [
      {
        "id": "L",
        "x": 88,
        "y": 198,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "N",
        "x": 88,
        "y": 246,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "T1",
        "x": 152,
        "y": 140,
        "label": "1",
        "colorHint": "#ef4444"
      },
      {
        "id": "T2",
        "x": 264,
        "y": 140,
        "label": "2",
        "colorHint": "#ef4444"
      },
      {
        "id": "D1",
        "x": 152,
        "y": 304,
        "label": "1",
        "colorHint": "#ef4444"
      },
      {
        "id": "D2",
        "x": 264,
        "y": 304,
        "label": "2",
        "colorHint": "#ef4444"
      },
      {
        "id": "FL",
        "x": 326,
        "y": 102,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "FN",
        "x": 326,
        "y": 150,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "BL",
        "x": 326,
        "y": 294,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "BN",
        "x": 326,
        "y": 342,
        "label": "N",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "L",
        "b": "T1",
        "color": "red"
      },
      {
        "a": "L",
        "b": "D1",
        "color": "red"
      },
      {
        "a": "T2",
        "b": "FL",
        "color": "red"
      },
      {
        "a": "D2",
        "b": "BL",
        "color": "red"
      },
      {
        "a": "N",
        "b": "FN",
        "color": "black"
      },
      {
        "a": "N",
        "b": "BN",
        "color": "black"
      }
    ],
    "forbidden": [
      [
        "L",
        "N"
      ]
    ],
    "winMsg": "❄️ Panel thanda bhi, roshan bhi!"
  },
  // Level 118
  {
    "title": "Level 118: Jog + Run — START se Holding ke saath chale, JOG (NC+NO) dabane par Holding kat jaye, STOP se band.",
    "h": 518,
    "parts": [
      {
        "type": "db",
        "x": 8,
        "y": 193,
        "w": 80,
        "h": 132,
        "label": "CTRL MCB"
      },
      {
        "type": "button",
        "x": 152,
        "y": 16,
        "w": 112,
        "h": 104,
        "label": "STOP NC"
      },
      {
        "type": "button",
        "x": 152,
        "y": 134,
        "w": 112,
        "h": 104,
        "label": "START NO"
      },
      {
        "type": "button",
        "x": 152,
        "y": 252,
        "w": 112,
        "h": 132,
        "label": "JOG NC+NO"
      },
      {
        "type": "contactor",
        "x": 152,
        "y": 398,
        "w": 112,
        "h": 104,
        "label": "KM1 AUX"
      },
      {
        "type": "contactor",
        "x": 326,
        "y": 193,
        "w": 86,
        "h": 132,
        "label": "KM1 COIL"
      }
    ],
    "terminals": [
      {
        "id": "L",
        "x": 88,
        "y": 247,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "N",
        "x": 88,
        "y": 295,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "P1",
        "x": 152,
        "y": 80,
        "label": "1",
        "colorHint": "#ef4444"
      },
      {
        "id": "P2",
        "x": 264,
        "y": 80,
        "label": "2",
        "colorHint": "#ef4444"
      },
      {
        "id": "G1",
        "x": 152,
        "y": 198,
        "label": "3",
        "colorHint": "#ef4444"
      },
      {
        "id": "G2",
        "x": 264,
        "y": 198,
        "label": "4",
        "colorHint": "#ef4444"
      },
      {
        "id": "H1",
        "x": 152,
        "y": 306,
        "label": "NC1",
        "colorHint": "#ef4444"
      },
      {
        "id": "J1",
        "x": 152,
        "y": 354,
        "label": "NO3",
        "colorHint": "#ef4444"
      },
      {
        "id": "H2",
        "x": 264,
        "y": 306,
        "label": "NC2",
        "colorHint": "#facc15"
      },
      {
        "id": "J2",
        "x": 264,
        "y": 354,
        "label": "NO4",
        "colorHint": "#ef4444"
      },
      {
        "id": "K3",
        "x": 152,
        "y": 462,
        "label": "13",
        "colorHint": "#facc15"
      },
      {
        "id": "K4",
        "x": 264,
        "y": 462,
        "label": "14",
        "colorHint": "#ef4444"
      },
      {
        "id": "A1",
        "x": 326,
        "y": 247,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "A2",
        "x": 326,
        "y": 295,
        "label": "A2",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "L",
        "b": "P1",
        "color": "red"
      },
      {
        "a": "P2",
        "b": "G1",
        "color": "red"
      },
      {
        "a": "P2",
        "b": "J1",
        "color": "red"
      },
      {
        "a": "P2",
        "b": "H1",
        "color": "red"
      },
      {
        "a": "H2",
        "b": "K3",
        "color": "yellow"
      },
      {
        "a": "K4",
        "b": "A1",
        "color": "red"
      },
      {
        "a": "G2",
        "b": "A1",
        "color": "red"
      },
      {
        "a": "J2",
        "b": "A1",
        "color": "red"
      },
      {
        "a": "N",
        "b": "A2",
        "color": "black"
      }
    ],
    "forbidden": [
      [
        "L",
        "N"
      ]
    ],
    "winMsg": "👆 Inching aur Running dono control me!"
  },
  // Level 119
  {
    "title": "Level 119: Trip Alarm — OLR NO (97-98) se Lamp aur Hooter bajao, ACK (NC) sirf Hooter band kare.",
    "h": 420,
    "parts": [
      {
        "type": "db",
        "x": 8,
        "y": 144,
        "w": 80,
        "h": 132,
        "label": "CTRL MCB"
      },
      {
        "type": "olr",
        "x": 152,
        "y": 76,
        "w": 112,
        "h": 104,
        "label": "OLR NO"
      },
      {
        "type": "button",
        "x": 152,
        "y": 240,
        "w": 112,
        "h": 104,
        "label": "ACK NC"
      },
      {
        "type": "lamp",
        "x": 326,
        "y": 48,
        "w": 86,
        "h": 132,
        "label": "TRIP LAMP"
      },
      {
        "type": "device",
        "x": 326,
        "y": 240,
        "w": 86,
        "h": 132,
        "label": "HOOTER",
        "icon": "📢"
      }
    ],
    "terminals": [
      {
        "id": "L",
        "x": 88,
        "y": 198,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "N",
        "x": 88,
        "y": 246,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "O7",
        "x": 152,
        "y": 140,
        "label": "97",
        "colorHint": "#ef4444"
      },
      {
        "id": "O8",
        "x": 264,
        "y": 140,
        "label": "98",
        "colorHint": "#ef4444"
      },
      {
        "id": "K1",
        "x": 152,
        "y": 304,
        "label": "1",
        "colorHint": "#ef4444"
      },
      {
        "id": "K2",
        "x": 264,
        "y": 304,
        "label": "2",
        "colorHint": "#facc15"
      },
      {
        "id": "LL",
        "x": 326,
        "y": 102,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "LN",
        "x": 326,
        "y": 150,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "HL",
        "x": 326,
        "y": 294,
        "label": "L",
        "colorHint": "#facc15"
      },
      {
        "id": "HN",
        "x": 326,
        "y": 342,
        "label": "N",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "L",
        "b": "O7",
        "color": "red"
      },
      {
        "a": "O8",
        "b": "LL",
        "color": "red"
      },
      {
        "a": "O8",
        "b": "K1",
        "color": "red"
      },
      {
        "a": "K2",
        "b": "HL",
        "color": "yellow"
      },
      {
        "a": "N",
        "b": "LN",
        "color": "black"
      },
      {
        "a": "N",
        "b": "HN",
        "color": "black"
      }
    ],
    "forbidden": [
      [
        "L",
        "N"
      ]
    ],
    "winMsg": "📢 Operator khush! Hooter chup, lamp yaad dilata rahega."
  },
  // Level 120
  {
    "title": "Level 120: Lube Pump Pehle — Dono motor Holding ke saath; Main tabhi chale jab Lube KM ka NO (23-24) band ho.",
    "h": 608,
    "parts": [
      {
        "type": "db",
        "x": 8,
        "y": 238,
        "w": 80,
        "h": 132,
        "label": "CTRL MCB"
      },
      {
        "type": "button",
        "x": 152,
        "y": 16,
        "w": 112,
        "h": 104,
        "label": "STOP NC"
      },
      {
        "type": "button",
        "x": 152,
        "y": 134,
        "w": 112,
        "h": 104,
        "label": "LUBE START"
      },
      {
        "type": "contactor",
        "x": 152,
        "y": 252,
        "w": 112,
        "h": 104,
        "label": "LUBE HOLD"
      },
      {
        "type": "button",
        "x": 152,
        "y": 370,
        "w": 112,
        "h": 104,
        "label": "MAIN START"
      },
      {
        "type": "contactor",
        "x": 152,
        "y": 488,
        "w": 112,
        "h": 104,
        "label": "MAIN HOLD"
      },
      {
        "type": "contactor",
        "x": 326,
        "y": 60,
        "w": 86,
        "h": 104,
        "label": "LUBE NO"
      },
      {
        "type": "contactor",
        "x": 326,
        "y": 224,
        "w": 86,
        "h": 132,
        "label": "LUBE COIL"
      },
      {
        "type": "contactor",
        "x": 326,
        "y": 416,
        "w": 86,
        "h": 132,
        "label": "MAIN COIL"
      }
    ],
    "terminals": [
      {
        "id": "L",
        "x": 88,
        "y": 292,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "N",
        "x": 88,
        "y": 340,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "S1",
        "x": 152,
        "y": 80,
        "label": "1",
        "colorHint": "#ef4444"
      },
      {
        "id": "S2",
        "x": 264,
        "y": 80,
        "label": "2",
        "colorHint": "#ef4444"
      },
      {
        "id": "P1",
        "x": 152,
        "y": 198,
        "label": "3",
        "colorHint": "#ef4444"
      },
      {
        "id": "P2",
        "x": 264,
        "y": 198,
        "label": "4",
        "colorHint": "#ef4444"
      },
      {
        "id": "H3",
        "x": 152,
        "y": 316,
        "label": "13",
        "colorHint": "#ef4444"
      },
      {
        "id": "H4",
        "x": 264,
        "y": 316,
        "label": "14",
        "colorHint": "#ef4444"
      },
      {
        "id": "M3",
        "x": 152,
        "y": 434,
        "label": "3",
        "colorHint": "#facc15"
      },
      {
        "id": "M4",
        "x": 264,
        "y": 434,
        "label": "4",
        "colorHint": "#ef4444"
      },
      {
        "id": "K3",
        "x": 152,
        "y": 552,
        "label": "13",
        "colorHint": "#facc15"
      },
      {
        "id": "K4",
        "x": 264,
        "y": 552,
        "label": "14",
        "colorHint": "#ef4444"
      },
      {
        "id": "U3",
        "x": 326,
        "y": 124,
        "label": "23",
        "colorHint": "#ef4444"
      },
      {
        "id": "U4",
        "x": 412,
        "y": 124,
        "label": "24",
        "colorHint": "#facc15"
      },
      {
        "id": "LA",
        "x": 326,
        "y": 278,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "LB",
        "x": 326,
        "y": 326,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "MA",
        "x": 326,
        "y": 470,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "MB",
        "x": 326,
        "y": 518,
        "label": "A2",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "L",
        "b": "S1",
        "color": "red"
      },
      {
        "a": "S2",
        "b": "P1",
        "color": "red"
      },
      {
        "a": "S2",
        "b": "H3",
        "color": "red"
      },
      {
        "a": "P2",
        "b": "LA",
        "color": "red"
      },
      {
        "a": "H4",
        "b": "LA",
        "color": "red"
      },
      {
        "a": "S2",
        "b": "U3",
        "color": "red"
      },
      {
        "a": "U4",
        "b": "M3",
        "color": "yellow"
      },
      {
        "a": "U4",
        "b": "K3",
        "color": "yellow"
      },
      {
        "a": "M4",
        "b": "MA",
        "color": "red"
      },
      {
        "a": "K4",
        "b": "MA",
        "color": "red"
      },
      {
        "a": "N",
        "b": "LB",
        "color": "black"
      },
      {
        "a": "N",
        "b": "MB",
        "color": "black"
      }
    ],
    "forbidden": [
      [
        "L",
        "N"
      ]
    ],
    "winMsg": "🛢️ Bearing safe! Pehle oil, phir motor."
  },
  // Level 121
  {
    "title": "Level 121: Hoist Up/Down — Button → apni Limit (NC) → doosre contactor ka NC → Coil.",
    "h": 546,
    "parts": [
      {
        "type": "db",
        "x": 8,
        "y": 207,
        "w": 80,
        "h": 132,
        "label": "CTRL MCB"
      },
      {
        "type": "button",
        "x": 152,
        "y": 16,
        "w": 112,
        "h": 104,
        "label": "UP NO"
      },
      {
        "type": "button",
        "x": 152,
        "y": 153,
        "w": 112,
        "h": 104,
        "label": "UP LIMIT NC"
      },
      {
        "type": "button",
        "x": 152,
        "y": 289,
        "w": 112,
        "h": 104,
        "label": "DOWN NO"
      },
      {
        "type": "button",
        "x": 152,
        "y": 426,
        "w": 112,
        "h": 104,
        "label": "DN LIMIT NC"
      },
      {
        "type": "contactor",
        "x": 326,
        "y": 16,
        "w": 86,
        "h": 104,
        "label": "DOWN KM NC"
      },
      {
        "type": "contactor",
        "x": 326,
        "y": 134,
        "w": 86,
        "h": 132,
        "label": "UP KM"
      },
      {
        "type": "contactor",
        "x": 326,
        "y": 280,
        "w": 86,
        "h": 104,
        "label": "UP KM NC"
      },
      {
        "type": "contactor",
        "x": 326,
        "y": 398,
        "w": 86,
        "h": 132,
        "label": "DOWN KM"
      }
    ],
    "terminals": [
      {
        "id": "L",
        "x": 88,
        "y": 261,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "N",
        "x": 88,
        "y": 309,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "U1",
        "x": 152,
        "y": 80,
        "label": "3",
        "colorHint": "#ef4444"
      },
      {
        "id": "U2",
        "x": 264,
        "y": 80,
        "label": "4",
        "colorHint": "#ef4444"
      },
      {
        "id": "UL",
        "x": 152,
        "y": 217,
        "label": "1",
        "colorHint": "#ef4444"
      },
      {
        "id": "UM",
        "x": 264,
        "y": 217,
        "label": "2",
        "colorHint": "#ef4444"
      },
      {
        "id": "D1",
        "x": 152,
        "y": 353,
        "label": "3",
        "colorHint": "#ef4444"
      },
      {
        "id": "D2",
        "x": 264,
        "y": 353,
        "label": "4",
        "colorHint": "#facc15"
      },
      {
        "id": "DL",
        "x": 152,
        "y": 490,
        "label": "1",
        "colorHint": "#facc15"
      },
      {
        "id": "DM",
        "x": 264,
        "y": 490,
        "label": "2",
        "colorHint": "#facc15"
      },
      {
        "id": "X1",
        "x": 326,
        "y": 80,
        "label": "21",
        "colorHint": "#ef4444"
      },
      {
        "id": "X2",
        "x": 412,
        "y": 80,
        "label": "22",
        "colorHint": "#ef4444"
      },
      {
        "id": "A",
        "x": 326,
        "y": 188,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "AN",
        "x": 326,
        "y": 236,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "Z1",
        "x": 326,
        "y": 344,
        "label": "21",
        "colorHint": "#facc15"
      },
      {
        "id": "Z2",
        "x": 412,
        "y": 344,
        "label": "22",
        "colorHint": "#facc15"
      },
      {
        "id": "B",
        "x": 326,
        "y": 452,
        "label": "A1",
        "colorHint": "#facc15"
      },
      {
        "id": "BN",
        "x": 326,
        "y": 500,
        "label": "A2",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "L",
        "b": "U1",
        "color": "red"
      },
      {
        "a": "L",
        "b": "D1",
        "color": "red"
      },
      {
        "a": "U2",
        "b": "UL",
        "color": "red"
      },
      {
        "a": "UM",
        "b": "X1",
        "color": "red"
      },
      {
        "a": "X2",
        "b": "A",
        "color": "red"
      },
      {
        "a": "D2",
        "b": "DL",
        "color": "yellow"
      },
      {
        "a": "DM",
        "b": "Z1",
        "color": "yellow"
      },
      {
        "a": "Z2",
        "b": "B",
        "color": "yellow"
      },
      {
        "a": "N",
        "b": "AN",
        "color": "black"
      },
      {
        "a": "AN",
        "b": "BN",
        "color": "black"
      }
    ],
    "forbidden": [
      [
        "L",
        "N"
      ]
    ],
    "winMsg": "🏗️ Hoist master! Limit aur interlock dono safe."
  },
  // Level 122
  {
    "title": "Level 122: Forward/Reverse Full — STOP → START (Holding parallel) → doosre ka NC → Coil.",
    "h": 608,
    "parts": [
      {
        "type": "db",
        "x": 8,
        "y": 238,
        "w": 80,
        "h": 132,
        "label": "CTRL MCB"
      },
      {
        "type": "button",
        "x": 152,
        "y": 16,
        "w": 112,
        "h": 104,
        "label": "STOP NC"
      },
      {
        "type": "button",
        "x": 152,
        "y": 134,
        "w": 112,
        "h": 104,
        "label": "FWD NO"
      },
      {
        "type": "contactor",
        "x": 152,
        "y": 252,
        "w": 112,
        "h": 104,
        "label": "FWD HOLD"
      },
      {
        "type": "button",
        "x": 152,
        "y": 370,
        "w": 112,
        "h": 104,
        "label": "REV NO"
      },
      {
        "type": "contactor",
        "x": 152,
        "y": 488,
        "w": 112,
        "h": 104,
        "label": "REV HOLD"
      },
      {
        "type": "contactor",
        "x": 326,
        "y": 16,
        "w": 86,
        "h": 132,
        "label": "REV NC"
      },
      {
        "type": "contactor",
        "x": 326,
        "y": 164,
        "w": 86,
        "h": 132,
        "label": "FWD COIL"
      },
      {
        "type": "contactor",
        "x": 326,
        "y": 312,
        "w": 86,
        "h": 132,
        "label": "FWD NC"
      },
      {
        "type": "contactor",
        "x": 326,
        "y": 460,
        "w": 86,
        "h": 132,
        "label": "REV COIL"
      }
    ],
    "terminals": [
      {
        "id": "L",
        "x": 88,
        "y": 292,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "N",
        "x": 88,
        "y": 340,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "S1",
        "x": 152,
        "y": 80,
        "label": "1",
        "colorHint": "#ef4444"
      },
      {
        "id": "S2",
        "x": 264,
        "y": 80,
        "label": "2",
        "colorHint": "#ef4444"
      },
      {
        "id": "F3",
        "x": 152,
        "y": 198,
        "label": "3",
        "colorHint": "#ef4444"
      },
      {
        "id": "F4",
        "x": 264,
        "y": 198,
        "label": "4",
        "colorHint": "#ef4444"
      },
      {
        "id": "H3",
        "x": 152,
        "y": 316,
        "label": "13",
        "colorHint": "#ef4444"
      },
      {
        "id": "H4",
        "x": 264,
        "y": 316,
        "label": "14",
        "colorHint": "#ef4444"
      },
      {
        "id": "R3",
        "x": 152,
        "y": 434,
        "label": "3",
        "colorHint": "#ef4444"
      },
      {
        "id": "R4",
        "x": 264,
        "y": 434,
        "label": "4",
        "colorHint": "#ef4444"
      },
      {
        "id": "J3",
        "x": 152,
        "y": 552,
        "label": "13",
        "colorHint": "#ef4444"
      },
      {
        "id": "J4",
        "x": 264,
        "y": 552,
        "label": "14",
        "colorHint": "#ef4444"
      },
      {
        "id": "X1",
        "x": 326,
        "y": 70,
        "label": "21",
        "colorHint": "#ef4444"
      },
      {
        "id": "X2",
        "x": 326,
        "y": 118,
        "label": "22",
        "colorHint": "#ef4444"
      },
      {
        "id": "A",
        "x": 326,
        "y": 218,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "AN",
        "x": 326,
        "y": 266,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "Z1",
        "x": 326,
        "y": 366,
        "label": "21",
        "colorHint": "#ef4444"
      },
      {
        "id": "Z2",
        "x": 326,
        "y": 414,
        "label": "22",
        "colorHint": "#ef4444"
      },
      {
        "id": "B",
        "x": 326,
        "y": 514,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "BN",
        "x": 326,
        "y": 562,
        "label": "A2",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "L",
        "b": "S1",
        "color": "red"
      },
      {
        "a": "S2",
        "b": "F3",
        "color": "red"
      },
      {
        "a": "S2",
        "b": "H3",
        "color": "red"
      },
      {
        "a": "S2",
        "b": "R3",
        "color": "red"
      },
      {
        "a": "S2",
        "b": "J3",
        "color": "red"
      },
      {
        "a": "F4",
        "b": "X1",
        "color": "red"
      },
      {
        "a": "H4",
        "b": "X1",
        "color": "red"
      },
      {
        "a": "X2",
        "b": "A",
        "color": "red"
      },
      {
        "a": "R4",
        "b": "Z1",
        "color": "red"
      },
      {
        "a": "J4",
        "b": "Z1",
        "color": "red"
      },
      {
        "a": "Z2",
        "b": "B",
        "color": "red"
      },
      {
        "a": "N",
        "b": "AN",
        "color": "black"
      },
      {
        "a": "AN",
        "b": "BN",
        "color": "black"
      }
    ],
    "forbidden": [
      [
        "L",
        "N"
      ]
    ],
    "winMsg": "👑 Asli Panel Wireman! Yeh interview wala circuit hai."
  },
  // Level 123
  {
    "title": "Level 123: Fire Jockey + Main Pump — Har Pressure Switch apne pump ka coil chalaye.",
    "h": 456,
    "parts": [
      {
        "type": "db",
        "x": 8,
        "y": 162,
        "w": 80,
        "h": 132,
        "label": "CTRL MCB"
      },
      {
        "type": "device",
        "x": 152,
        "y": 94,
        "w": 112,
        "h": 104,
        "label": "PS-JOCKEY",
        "icon": "🧭"
      },
      {
        "type": "device",
        "x": 152,
        "y": 258,
        "w": 112,
        "h": 104,
        "label": "PS-MAIN",
        "icon": "🧭"
      },
      {
        "type": "contactor",
        "x": 326,
        "y": 16,
        "w": 86,
        "h": 132,
        "label": "JOCKEY KM"
      },
      {
        "type": "contactor",
        "x": 326,
        "y": 162,
        "w": 86,
        "h": 132,
        "label": "FIRE KM"
      },
      {
        "type": "lamp",
        "x": 326,
        "y": 308,
        "w": 86,
        "h": 132,
        "label": "FIRE RUN (R)"
      }
    ],
    "terminals": [
      {
        "id": "L",
        "x": 88,
        "y": 216,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "N",
        "x": 88,
        "y": 264,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "J1",
        "x": 152,
        "y": 158,
        "label": "1",
        "colorHint": "#ef4444"
      },
      {
        "id": "J2",
        "x": 264,
        "y": 158,
        "label": "2",
        "colorHint": "#facc15"
      },
      {
        "id": "M1",
        "x": 152,
        "y": 322,
        "label": "1",
        "colorHint": "#ef4444"
      },
      {
        "id": "M2",
        "x": 264,
        "y": 322,
        "label": "2",
        "colorHint": "#ef4444"
      },
      {
        "id": "JA",
        "x": 326,
        "y": 70,
        "label": "A1",
        "colorHint": "#facc15"
      },
      {
        "id": "JN",
        "x": 326,
        "y": 118,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "FA",
        "x": 326,
        "y": 216,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "FN",
        "x": 326,
        "y": 264,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "LL",
        "x": 326,
        "y": 362,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "LN",
        "x": 326,
        "y": 410,
        "label": "N",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "L",
        "b": "J1",
        "color": "red"
      },
      {
        "a": "L",
        "b": "M1",
        "color": "red"
      },
      {
        "a": "J2",
        "b": "JA",
        "color": "yellow"
      },
      {
        "a": "M2",
        "b": "FA",
        "color": "red"
      },
      {
        "a": "FA",
        "b": "LL",
        "color": "red"
      },
      {
        "a": "N",
        "b": "JN",
        "color": "black"
      },
      {
        "a": "N",
        "b": "FN",
        "color": "black"
      },
      {
        "a": "N",
        "b": "LN",
        "color": "black"
      }
    ],
    "forbidden": [
      [
        "L",
        "N"
      ]
    ],
    "winMsg": "🔥 Fire system ready! Pressure girte hi pump chalu."
  },
  // Level 124
  {
    "title": "Level 124: Smart Water Pump — Overhead Float aur Sump Dry-run Float series me, phir OLR NC, phir Coil.",
    "h": 420,
    "parts": [
      {
        "type": "db",
        "x": 8,
        "y": 144,
        "w": 80,
        "h": 132,
        "label": "CTRL MCB"
      },
      {
        "type": "device",
        "x": 152,
        "y": 16,
        "w": 112,
        "h": 104,
        "label": "TANK FLOAT",
        "icon": "🌊"
      },
      {
        "type": "device",
        "x": 152,
        "y": 158,
        "w": 112,
        "h": 104,
        "label": "SUMP FLOAT",
        "icon": "💧"
      },
      {
        "type": "olr",
        "x": 152,
        "y": 300,
        "w": 112,
        "h": 104,
        "label": "OLR NC"
      },
      {
        "type": "contactor",
        "x": 326,
        "y": 48,
        "w": 86,
        "h": 132,
        "label": "PUMP KM"
      },
      {
        "type": "lamp",
        "x": 326,
        "y": 240,
        "w": 86,
        "h": 132,
        "label": "PUMP RUN (G)"
      }
    ],
    "terminals": [
      {
        "id": "L",
        "x": 88,
        "y": 198,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "N",
        "x": 88,
        "y": 246,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "T1",
        "x": 152,
        "y": 80,
        "label": "COM",
        "colorHint": "#ef4444"
      },
      {
        "id": "T2",
        "x": 264,
        "y": 80,
        "label": "NC",
        "colorHint": "#ef4444"
      },
      {
        "id": "S1",
        "x": 152,
        "y": 222,
        "label": "COM",
        "colorHint": "#ef4444"
      },
      {
        "id": "S2",
        "x": 264,
        "y": 222,
        "label": "NO",
        "colorHint": "#ef4444"
      },
      {
        "id": "O5",
        "x": 152,
        "y": 364,
        "label": "95",
        "colorHint": "#ef4444"
      },
      {
        "id": "O6",
        "x": 264,
        "y": 364,
        "label": "96",
        "colorHint": "#ef4444"
      },
      {
        "id": "A1",
        "x": 326,
        "y": 102,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "A2",
        "x": 326,
        "y": 150,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "LL",
        "x": 326,
        "y": 294,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "LN",
        "x": 326,
        "y": 342,
        "label": "N",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "L",
        "b": "T1",
        "color": "red"
      },
      {
        "a": "T2",
        "b": "S1",
        "color": "red"
      },
      {
        "a": "S2",
        "b": "O5",
        "color": "red"
      },
      {
        "a": "O6",
        "b": "A1",
        "color": "red"
      },
      {
        "a": "A1",
        "b": "LL",
        "color": "red"
      },
      {
        "a": "N",
        "b": "A2",
        "color": "black"
      },
      {
        "a": "N",
        "b": "LN",
        "color": "black"
      }
    ],
    "forbidden": [
      [
        "L",
        "N"
      ]
    ],
    "winMsg": "💧 Tank bhi safe, motor bhi safe!"
  },
  // Level 125
  {
    "title": "Level 125: (MEGA FINALE): Ghar ka poora DB — Meter → Main DP → RCCB → 3 MCB → Light, Socket, AC!",
    "h": 648,
    "parts": [
      {
        "type": "db",
        "x": 8,
        "y": 235,
        "w": 80,
        "h": 178,
        "label": "SERVICE"
      },
      {
        "type": "meter",
        "x": 152,
        "y": 16,
        "w": 112,
        "h": 132,
        "label": "kWh"
      },
      {
        "type": "switch",
        "x": 152,
        "y": 162,
        "w": 112,
        "h": 132,
        "label": "MAIN DP"
      },
      {
        "type": "switch",
        "x": 152,
        "y": 308,
        "w": 112,
        "h": 132,
        "label": "RCCB"
      },
      {
        "type": "db",
        "x": 152,
        "y": 454,
        "w": 112,
        "h": 178,
        "label": "MCB x3"
      },
      {
        "type": "bulb",
        "x": 326,
        "y": 20,
        "w": 86,
        "h": 132,
        "label": "LIGHT"
      },
      {
        "type": "socket",
        "x": 326,
        "y": 212,
        "w": 86,
        "h": 178,
        "label": "SOCKET"
      },
      {
        "type": "socket",
        "x": 326,
        "y": 450,
        "w": 86,
        "h": 178,
        "label": "AC 20A"
      }
    ],
    "terminals": [
      {
        "id": "L",
        "x": 88,
        "y": 289,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "N",
        "x": 88,
        "y": 336,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "E",
        "x": 88,
        "y": 383,
        "label": "E",
        "colorHint": "#22c55e"
      },
      {
        "id": "M1",
        "x": 152,
        "y": 70,
        "label": "1",
        "colorHint": "#ef4444"
      },
      {
        "id": "M3",
        "x": 152,
        "y": 118,
        "label": "3",
        "colorHint": "#9ca3af"
      },
      {
        "id": "M2",
        "x": 264,
        "y": 70,
        "label": "2",
        "colorHint": "#ef4444"
      },
      {
        "id": "M4",
        "x": 264,
        "y": 118,
        "label": "4",
        "colorHint": "#9ca3af"
      },
      {
        "id": "D1",
        "x": 152,
        "y": 216,
        "label": "L-IN",
        "colorHint": "#ef4444"
      },
      {
        "id": "D3",
        "x": 152,
        "y": 264,
        "label": "N-IN",
        "colorHint": "#9ca3af"
      },
      {
        "id": "D2",
        "x": 264,
        "y": 216,
        "label": "L-OUT",
        "colorHint": "#ef4444"
      },
      {
        "id": "D4",
        "x": 264,
        "y": 264,
        "label": "N-OUT",
        "colorHint": "#9ca3af"
      },
      {
        "id": "R1",
        "x": 152,
        "y": 362,
        "label": "L-IN",
        "colorHint": "#ef4444"
      },
      {
        "id": "R3",
        "x": 152,
        "y": 410,
        "label": "N-IN",
        "colorHint": "#9ca3af"
      },
      {
        "id": "R2",
        "x": 264,
        "y": 362,
        "label": "L-OUT",
        "colorHint": "#ef4444"
      },
      {
        "id": "R4",
        "x": 264,
        "y": 410,
        "label": "N-OUT",
        "colorHint": "#9ca3af"
      },
      {
        "id": "Q1",
        "x": 152,
        "y": 508,
        "label": "IN1",
        "colorHint": "#ef4444"
      },
      {
        "id": "Q3",
        "x": 152,
        "y": 555,
        "label": "IN2",
        "colorHint": "#ef4444"
      },
      {
        "id": "Q5",
        "x": 152,
        "y": 602,
        "label": "IN3",
        "colorHint": "#ef4444"
      },
      {
        "id": "Q2",
        "x": 264,
        "y": 508,
        "label": "OUT1",
        "colorHint": "#ef4444"
      },
      {
        "id": "Q4",
        "x": 264,
        "y": 555,
        "label": "OUT2",
        "colorHint": "#ef4444"
      },
      {
        "id": "Q6",
        "x": 264,
        "y": 602,
        "label": "OUT3",
        "colorHint": "#ef4444"
      },
      {
        "id": "BL",
        "x": 326,
        "y": 74,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "BN",
        "x": 326,
        "y": 122,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "SL",
        "x": 326,
        "y": 266,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "SN",
        "x": 326,
        "y": 313,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "SE",
        "x": 326,
        "y": 360,
        "label": "E",
        "colorHint": "#22c55e"
      },
      {
        "id": "AL",
        "x": 326,
        "y": 504,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "AN",
        "x": 326,
        "y": 551,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "AE",
        "x": 326,
        "y": 598,
        "label": "E",
        "colorHint": "#22c55e"
      }
    ],
    "required": [
      {
        "a": "L",
        "b": "M1",
        "color": "red"
      },
      {
        "a": "N",
        "b": "M3",
        "color": "black"
      },
      {
        "a": "M2",
        "b": "D1",
        "color": "red"
      },
      {
        "a": "M4",
        "b": "D3",
        "color": "black"
      },
      {
        "a": "D2",
        "b": "R1",
        "color": "red"
      },
      {
        "a": "D4",
        "b": "R3",
        "color": "black"
      },
      {
        "a": "R2",
        "b": "Q1",
        "color": "red"
      },
      {
        "a": "Q1",
        "b": "Q3",
        "color": "red"
      },
      {
        "a": "Q3",
        "b": "Q5",
        "color": "red"
      },
      {
        "a": "Q2",
        "b": "BL",
        "color": "red"
      },
      {
        "a": "Q4",
        "b": "SL",
        "color": "red"
      },
      {
        "a": "Q6",
        "b": "AL",
        "color": "red"
      },
      {
        "a": "R4",
        "b": "BN",
        "color": "black"
      },
      {
        "a": "R4",
        "b": "SN",
        "color": "black"
      },
      {
        "a": "R4",
        "b": "AN",
        "color": "black"
      },
      {
        "a": "E",
        "b": "SE",
        "color": "green"
      },
      {
        "a": "E",
        "b": "AE",
        "color": "green"
      }
    ],
    "forbidden": [
      [
        "L",
        "N"
      ],
      [
        "L",
        "E"
      ],
      [
        "N",
        "E"
      ]
    ],
    "winMsg": "🏆👑 125 LEVEL POORE! Aap sach me BIJLI MASTER ho!"
  }
);
