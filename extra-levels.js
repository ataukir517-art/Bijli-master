LEVELS.push(
  // Level 16
  {
    title: "Level 16: Changeover / Dual Supply (Main Red + Gen/Inv Yellow + Neutral + Earth).",
    parts: [
      { type: 'db', x: 16, y: 80, w: 80, h: 265, label: 'MAIN / GEN' },
      { type: 'switch', x: 140, y: 110, w: 82, h: 150, label: 'CHANGEOVER' },
      { type: 'socket', x: 280, y: 120, w: 115, h: 195, label: 'LOAD PANEL' }
    ],
    terminals: [
      { id: 'R', x: 96, y: 120, label: 'MAIN', colorHint: '#ef4444' },
      { id: 'Y', x: 96, y: 185, label: 'GEN', colorHint: '#facc15' },
      { id: 'N', x: 96, y: 250, label: 'N', colorHint: '#9ca3af' },
      { id: 'E', x: 96, y: 315, label: 'E', colorHint: '#22c55e' },
      { id: 'C1', x: 140, y: 145, label: 'M-IN', colorHint: '#ef4444' },
      { id: 'C2', x: 140, y: 215, label: 'G-IN', colorHint: '#facc15' },
      { id: 'COUT', x: 222, y: 180, label: 'OUT', colorHint: '#ef4444' },
      { id: 'SL', x: 280, y: 155, label: 'L', colorHint: '#ef4444' },
      { id: 'SN', x: 280, y: 225, label: 'N', colorHint: '#9ca3af' },
      { id: 'SE', x: 280, y: 290, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'R', b: 'C1', color: 'red' },
      { a: 'Y', b: 'C2', color: 'yellow' },
      { a: 'COUT', b: 'SL', color: 'red' },
      { a: 'N', b: 'SN', color: 'black' },
      { a: 'E', b: 'SE', color: 'green' }
    ],
    forbidden: [['R', 'Y'], ['R', 'N'], ['Y', 'N'], ['C1', 'C2'], ['R', 'E']],
    winMsg: "✅ Zabardast! Changeover Switch ki Dual Supply wiring ekdum sahi hai!"
  },
  // Level 17
  {
    title: "Level 17: Kitchen Heavy Load (Fridge Safe Socket + Exhaust Fan Switch).",
    parts: [
      { type: 'db', x: 16, y: 80, w: 74, h: 265, label: 'KITCHEN DB' },
      { type: 'switch', x: 135, y: 40, w: 78, h: 85, label: 'EX-SW' },
      { type: 'bulb', x: 295, y: 30, w: 92, h: 115, label: 'EXHAUST' },
      { type: 'socket', x: 280, y: 205, w: 115, h: 180, label: 'FRIDGE' }
    ],
    terminals: [
      { id: 'L', x: 90, y: 125, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 90, y: 215, label: 'N', colorHint: '#9ca3af' },
      { id: 'E', x: 90, y: 305, label: 'E', colorHint: '#22c55e' },
      { id: 'S1', x: 135, y: 82, label: 'IN', colorHint: '#ef4444' },
      { id: 'S2', x: 213, y: 82, label: 'OUT', colorHint: '#ef4444' },
      { id: 'EL', x: 295, y: 70, label: 'L', colorHint: '#ef4444' },
      { id: 'EN', x: 295, y: 120, label: 'N', colorHint: '#9ca3af' },
      { id: 'FL', x: 280, y: 240, label: 'L', colorHint: '#ef4444' },
      { id: 'FN', x: 280, y: 295, label: 'N', colorHint: '#9ca3af' },
      { id: 'FE', x: 280, y: 350, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'L', b: 'S1', color: 'red' },
      { a: 'S2', b: 'EL', color: 'red' },
      { a: 'L', b: 'FL', color: 'red' },
      { a: 'N', b: 'FN', color: 'black' },
      { a: 'FN', b: 'EN', color: 'black' },
      { a: 'E', b: 'FE', color: 'green' }
    ],
    forbidden: [['L', 'N'], ['L', 'E'], ['EL', 'EN'], ['FL', 'FN'], ['S1', 'N']],
    winMsg: "✅ Badhiya! Kitchen ke Fridge aur Exhaust Fan dono surakshit chalu hain."
  },
  // Level 18
  {
    title: "Level 18: Corridor 2-Bulb Loop (Ek Switch se dono Bulb Parallel chalao).",
    parts: [
      { type: 'db', x: 16, y: 110, w: 72, h: 200, label: 'DB' },
      { type: 'switch', x: 128, y: 40, w: 76, h: 85, label: 'SW' },
      { type: 'bulb', x: 265, y: 30, w: 92, h: 110, label: 'LIGHT 1' },
      { type: 'bulb', x: 265, y: 240, w: 92, h: 110, label: 'LIGHT 2' }
    ],
    terminals: [
      { id: 'L', x: 88, y: 160, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 88, y: 255, label: 'N', colorHint: '#9ca3af' },
      { id: 'S1', x: 128, y: 82, label: 'IN', colorHint: '#ef4444' },
      { id: 'S2', x: 204, y: 82, label: 'OUT', colorHint: '#ef4444' },
      { id: 'L1', x: 265, y: 70, label: 'L', colorHint: '#ef4444' },
      { id: 'N1', x: 265, y: 115, label: 'N', colorHint: '#9ca3af' },
      { id: 'L2', x: 265, y: 280, label: 'L', colorHint: '#ef4444' },
      { id: 'N2', x: 265, y: 325, label: 'N', colorHint: '#9ca3af' }
    ],
    required: [
      { a: 'L', b: 'S1', color: 'red' },
      { a: 'S2', b: 'L1', color: 'red' },
      { a: 'L1', b: 'L2', color: 'red' },
      { a: 'N', b: 'N1', color: 'black' },
      { a: 'N1', b: 'N2', color: 'black' }
    ],
    forbidden: [['L', 'N'], ['L1', 'N1'], ['L2', 'N2'], ['S1', 'N'], ['S2', 'N']],
    winMsg: "✅ Kamaal! Ek hi switch se dono corridor lights parallel mein ON ho gayi!"
  },
  // Level 19
  {
    title: "Level 19: Inverter Fan (Yellow) + Regular AC Socket (Red) alag-alag supply par.",
    parts: [
      { type: 'db', x: 16, y: 75, w: 80, h: 275, label: 'MAIN / INV' },
      { type: 'switch', x: 135, y: 40, w: 78, h: 85, label: 'FAN SW' },
      { type: 'bulb', x: 290, y: 30, w: 96, h: 115, label: 'FAN (INV)' },
      { type: 'socket', x: 280, y: 210, w: 115, h: 175, label: 'AC SOCKET' }
    ],
    terminals: [
      { id: 'L', x: 96, y: 115, label: 'L (R)', colorHint: '#ef4444' },
      { id: 'INV', x: 96, y: 180, label: 'INV (Y)', colorHint: '#facc15' },
      { id: 'N', x: 96, y: 245, label: 'N', colorHint: '#9ca3af' },
      { id: 'E', x: 96, y: 310, label: 'E', colorHint: '#22c55e' },
      { id: 'S1', x: 135, y: 82, label: 'IN', colorHint: '#facc15' },
      { id: 'S2', x: 213, y: 82, label: 'OUT', colorHint: '#facc15' },
      { id: 'FL', x: 290, y: 70, label: 'INV', colorHint: '#facc15' },
      { id: 'FN', x: 290, y: 120, label: 'N', colorHint: '#9ca3af' },
      { id: 'AL', x: 280, y: 245, label: 'L', colorHint: '#ef4444' },
      { id: 'AN', x: 280, y: 295, label: 'N', colorHint: '#9ca3af' },
      { id: 'AE', x: 280, y: 350, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'INV', b: 'S1', color: 'yellow' },
      { a: 'S2', b: 'FL', color: 'yellow' },
      { a: 'L', b: 'AL', color: 'red' },
      { a: 'N', b: 'AN', color: 'black' },
      { a: 'AN', b: 'FN', color: 'black' },
      { a: 'E', b: 'AE', color: 'green' }
    ],
    forbidden: [['L', 'INV'], ['L', 'N'], ['INV', 'N'], ['L', 'S1'], ['INV', 'AL']],
    winMsg: "✅ Perfect! AC main power par aur Fan Inverter backup par set ho gaya."
  },
  // Level 20
  {
    title: "Level 20: Master Office Board (Main Light + Inv Light + Safe PC Socket).",
    parts: [
      { type: 'db', x: 14, y: 70, w: 76, h: 280, label: 'OFFICE DB' },
      { type: 'bulb', x: 165, y: 30, w: 88, h: 105, label: 'LIGHT 1' },
      { type: 'bulb', x: 300, y: 30, w: 88, h: 105, label: 'INV LIGHT' },
      { type: 'socket', x: 275, y: 215, w: 118, h: 170, label: 'PC SOCKET' }
    ],
    terminals: [
      { id: 'L', x: 90, y: 115, label: 'L (R)', colorHint: '#ef4444' },
      { id: 'INV', x: 90, y: 180, label: 'INV (Y)', colorHint: '#facc15' },
      { id: 'N', x: 90, y: 245, label: 'N', colorHint: '#9ca3af' },
      { id: 'E', x: 90, y: 310, label: 'E', colorHint: '#22c55e' },
      { id: 'L1', x: 165, y: 70, label: 'L', colorHint: '#ef4444' },
      { id: 'N1', x: 165, y: 115, label: 'N', colorHint: '#9ca3af' },
      { id: 'L2', x: 300, y: 70, label: 'INV', colorHint: '#facc15' },
      { id: 'N2', x: 300, y: 115, label: 'N', colorHint: '#9ca3af' },
      { id: 'SL', x: 275, y: 250, label: 'L', colorHint: '#ef4444' },
      { id: 'SN', x: 275, y: 300, label: 'N', colorHint: '#9ca3af' },
      { id: 'SE', x: 275, y: 350, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'L', b: 'L1', color: 'red' },
      { a: 'L', b: 'SL', color: 'red' },
      { a: 'INV', b: 'L2', color: 'yellow' },
      { a: 'N', b: 'N1', color: 'black' },
      { a: 'N1', b: 'N2', color: 'black' },
      { a: 'N', b: 'SN', color: 'black' },
      { a: 'E', b: 'SE', color: 'green' }
    ],
    forbidden: [['L', 'INV'], ['L', 'N'], ['INV', 'N'], ['L', 'L2'], ['INV', 'L1']],
    winMsg: "✅ Shandaar! Level 20 complete — ab aap office board bhi asani se dress kar sakte ho!"
  },
  // Level 21
  {
    title: "Level 21: Washing Machine Point (DP Switch + Safe 3-Pin Socket).",
    parts: [
      { type: 'db', x: 16, y: 90, w: 76, h: 240, label: 'DB 16A' },
      { type: 'switch', x: 138, y: 115, w: 84, h: 145, label: 'DP SW' },
      { type: 'socket', x: 280, y: 105, w: 115, h: 205, label: 'WASHER' }
    ],
    terminals: [
      { id: 'L', x: 92, y: 140, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 92, y: 210, label: 'N', colorHint: '#9ca3af' },
      { id: 'E', x: 92, y: 280, label: 'E', colorHint: '#22c55e' },
      { id: 'D1', x: 138, y: 150, label: 'L-IN', colorHint: '#ef4444' },
      { id: 'D2', x: 222, y: 150, label: 'L-OUT', colorHint: '#ef4444' },
      { id: 'N1', x: 138, y: 215, label: 'N-IN', colorHint: '#9ca3af' },
      { id: 'N2', x: 222, y: 215, label: 'N-OUT', colorHint: '#9ca3af' },
      { id: 'SL', x: 280, y: 145, label: 'L', colorHint: '#ef4444' },
      { id: 'SN', x: 280, y: 210, label: 'N', colorHint: '#9ca3af' },
      { id: 'SE', x: 280, y: 275, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'L', b: 'D1', color: 'red' },
      { a: 'D2', b: 'SL', color: 'red' },
      { a: 'N', b: 'N1', color: 'black' },
      { a: 'N2', b: 'SN', color: 'black' },
      { a: 'E', b: 'SE', color: 'green' }
    ],
    forbidden: [['L', 'N'], ['D1', 'N1'], ['D2', 'N2'], ['L', 'E'], ['D1', 'E']],
    winMsg: "✅ Safe! Wet area mein DP Switch aur Earthing ke saath Washing Machine ready!"
  },
  // Level 22
  {
    title: "Level 22: Balcony + Gate Light (2 Switch se 2 alag Outdoor Lights).",
    parts: [
      { type: 'db', x: 16, y: 105, w: 72, h: 210, label: 'DB' },
      { type: 'switch', x: 132, y: 35, w: 78, h: 85, label: 'SW-BLC' },
      { type: 'switch', x: 132, y: 265, w: 78, h: 85, label: 'SW-GATE' },
      { type: 'bulb', x: 295, y: 30, w: 92, h: 115, label: 'BALCONY' },
      { type: 'bulb', x: 295, y: 250, w: 92, h: 115, label: 'GATE' }
    ],
    terminals: [
      { id: 'L', x: 88, y: 160, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 88, y: 255, label: 'N', colorHint: '#9ca3af' },
      { id: 'A1', x: 132, y: 78, label: 'IN', colorHint: '#ef4444' },
      { id: 'A2', x: 210, y: 78, label: 'OUT', colorHint: '#ef4444' },
      { id: 'B1', x: 132, y: 308, label: 'IN', colorHint: '#ef4444' },
      { id: 'B2', x: 210, y: 308, label: 'OUT', colorHint: '#ef4444' },
      { id: 'L1', x: 295, y: 70, label: 'L', colorHint: '#ef4444' },
      { id: 'N1', x: 295, y: 120, label: 'N', colorHint: '#9ca3af' },
      { id: 'L2', x: 295, y: 290, label: 'L', colorHint: '#ef4444' },
      { id: 'N2', x: 295, y: 340, label: 'N', colorHint: '#9ca3af' }
    ],
    required: [
      { a: 'L', b: 'A1', color: 'red' },
      { a: 'A1', b: 'B1', color: 'red' },
      { a: 'A2', b: 'L1', color: 'red' },
      { a: 'B2', b: 'L2', color: 'red' },
      { a: 'N', b: 'N1', color: 'black' },
      { a: 'N1', b: 'N2', color: 'black' }
    ],
    forbidden: [['L', 'N'], ['L1', 'N1'], ['L2', 'N2'], ['A1', 'N'], ['B1', 'N']],
    winMsg: "✅ Zabardast! Balcony aur Gate ki dono light alag-alag switch se chalu hongi."
  },
  // Level 23
  {
    title: "Level 23: Emergency Light Line (Sirf Yellow Inverter wire se 2 Bulbs jodo).",
    parts: [
      { type: 'db', x: 16, y: 105, w: 76, h: 210, label: 'INV DB' },
      { type: 'switch', x: 132, y: 50, w: 78, h: 85, label: 'INV SW' },
      { type: 'bulb', x: 280, y: 35, w: 94, h: 110, label: 'HALL EM' },
      { type: 'bulb', x: 280, y: 245, w: 94, h: 110, label: 'STAIR EM' }
    ],
    terminals: [
      { id: 'INV', x: 92, y: 155, label: 'INV (Y)', colorHint: '#facc15' },
      { id: 'N', x: 92, y: 255, label: 'N', colorHint: '#9ca3af' },
      { id: 'S1', x: 132, y: 92, label: 'IN', colorHint: '#facc15' },
      { id: 'S2', x: 210, y: 92, label: 'OUT', colorHint: '#facc15' },
      { id: 'L1', x: 280, y: 75, label: 'INV', colorHint: '#facc15' },
      { id: 'N1', x: 280, y: 120, label: 'N', colorHint: '#9ca3af' },
      { id: 'L2', x: 280, y: 285, label: 'INV', colorHint: '#facc15' },
      { id: 'N2', x: 280, y: 330, label: 'N', colorHint: '#9ca3af' }
    ],
    required: [
      { a: 'INV', b: 'S1', color: 'yellow' },
      { a: 'S2', b: 'L1', color: 'yellow' },
      { a: 'L1', b: 'L2', color: 'yellow' },
      { a: 'N', b: 'N1', color: 'black' },
      { a: 'N1', b: 'N2', color: 'black' }
    ],
    forbidden: [['INV', 'N'], ['L1', 'N1'], ['L2', 'N2'], ['S1', 'N']],
    winMsg: "✅ Shabaash! Power cut mein bhi Hall aur Stairs ki light on rahegi!"
  },
  // Level 24
  {
    title: "Level 24: TV Unit + Setup Box (Safe Double Socket looping).",
    parts: [
      { type: 'db', x: 14, y: 95, w: 72, h: 230, label: 'DB' },
      { type: 'socket', x: 145, y: 110, w: 102, h: 195, label: 'TV SOCK' },
      { type: 'socket', x: 295, y: 110, w: 102, h: 195, label: 'BOX SOCK' }
    ],
    terminals: [
      { id: 'L', x: 86, y: 145, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 86, y: 210, label: 'N', colorHint: '#9ca3af' },
      { id: 'E', x: 86, y: 275, label: 'E', colorHint: '#22c55e' },
      { id: 'L1', x: 145, y: 145, label: 'L', colorHint: '#ef4444' },
      { id: 'N1', x: 145, y: 210, label: 'N', colorHint: '#9ca3af' },
      { id: 'E1', x: 145, y: 275, label: 'E', colorHint: '#22c55e' },
      { id: 'L2', x: 295, y: 145, label: 'L', colorHint: '#ef4444' },
      { id: 'N2', x: 295, y: 210, label: 'N', colorHint: '#9ca3af' },
      { id: 'E2', x: 295, y: 275, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'L', b: 'L1', color: 'red' },
      { a: 'L1', b: 'L2', color: 'red' },
      { a: 'N', b: 'N1', color: 'black' },
      { a: 'N1', b: 'N2', color: 'black' },
      { a: 'E', b: 'E1', color: 'green' },
      { a: 'E1', b: 'E2', color: 'green' }
    ],
    forbidden: [['L', 'N'], ['L', 'E'], ['L1', 'N1'], ['L2', 'N2'], ['L1', 'E1']],
    winMsg: "✅ Perfect! Double socket mein Phase, Neutral aur Earth ki clean looping!"
  },
  // Level 25
  {
    title: "Level 25: Bedside Switch + Fan Regulator (Bedroom Comfort Wiring).",
    parts: [
      { type: 'db', x: 14, y: 100, w: 72, h: 220, label: 'DB' },
      { type: 'switch', x: 132, y: 40, w: 80, h: 85, label: 'REGULTR' },
      { type: 'switch', x: 132, y: 265, w: 80, h: 85, label: 'NIGHT SW' },
      { type: 'bulb', x: 295, y: 30, w: 94, h: 115, label: 'FAN' },
      { type: 'bulb', x: 295, y: 250, w: 94, h: 115, label: 'LAMP' }
    ],
    terminals: [
      { id: 'L', x: 86, y: 155, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 86, y: 255, label: 'N', colorHint: '#9ca3af' },
      { id: 'R1', x: 132, y: 82, label: 'IN', colorHint: '#ef4444' },
      { id: 'R2', x: 212, y: 82, label: 'OUT', colorHint: '#ef4444' },
      { id: 'S1', x: 132, y: 308, label: 'IN', colorHint: '#ef4444' },
      { id: 'S2', x: 212, y: 308, label: 'OUT', colorHint: '#ef4444' },
      { id: 'FL', x: 295, y: 70, label: 'L', colorHint: '#ef4444' },
      { id: 'FN', x: 295, y: 120, label: 'N', colorHint: '#9ca3af' },
      { id: 'LL', x: 295, y: 290, label: 'L', colorHint: '#ef4444' },
      { id: 'LN', x: 295, y: 340, label: 'N', colorHint: '#9ca3af' }
    ],
    required: [
      { a: 'L', b: 'R1', color: 'red' },
      { a: 'R1', b: 'S1', color: 'red' },
      { a: 'R2', b: 'FL', color: 'red' },
      { a: 'S2', b: 'LL', color: 'red' },
      { a: 'N', b: 'FN', color: 'black' },
      { a: 'FN', b: 'LN', color: 'black' }
    ],
    forbidden: [['L', 'N'], ['FL', 'FN'], ['LL', 'LN'], ['R1', 'N'], ['S1', 'N']],
    winMsg: "✅ Shandaar! Level 25 poora hua—Fan aur Bed Lamp dono ekdum mast chal rahe hain."
  },
  // Level 26
  {
    title: "Level 26: Workshop Power + Light (MCB se Safe Socket + Bulb).",
    parts: [
      { type: 'db', x: 16, y: 85, w: 76, h: 250, label: 'WORK DB' },
      { type: 'bulb', x: 285, y: 30, w: 94, h: 115, label: 'WORK LAMP' },
      { type: 'socket', x: 275, y: 205, w: 115, h: 180, label: 'DRILL PT' }
    ],
    terminals: [
      { id: 'L', x: 92, y: 130, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 92, y: 210, label: 'N', colorHint: '#9ca3af' },
      { id: 'E', x: 92, y: 290, label: 'E', colorHint: '#22c55e' },
      { id: 'BL', x: 285, y: 70, label: 'L', colorHint: '#ef4444' },
      { id: 'BN', x: 285, y: 120, label: 'N', colorHint: '#9ca3af' },
      { id: 'SL', x: 275, y: 240, label: 'L', colorHint: '#ef4444' },
      { id: 'SN', x: 275, y: 295, label: 'N', colorHint: '#9ca3af' },
      { id: 'SE', x: 275, y: 350, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'L', b: 'BL', color: 'red' },
      { a: 'L', b: 'SL', color: 'red' },
      { a: 'N', b: 'BN', color: 'black' },
      { a: 'N', b: 'SN', color: 'black' },
      { a: 'E', b: 'SE', color: 'green' }
    ],
    forbidden: [['L', 'N'], ['L', 'E'], ['BL', 'BN'], ['SL', 'SN']],
    winMsg: "✅ Badhiya! Workshop drill machine aur light dono safe aur ON hain."
  },
  // Level 27
  {
    title: "Level 27: Dual-Zone Inverter (Red = Main Socket, Yellow = Hall & Room Bulb).",
    parts: [
      { type: 'db', x: 14, y: 70, w: 78, h: 280, label: 'MAIN / INV' },
      { type: 'bulb', x: 165, y: 30, w: 88, h: 105, label: 'HALL (INV)' },
      { type: 'bulb', x: 300, y: 30, w: 88, h: 105, label: 'ROOM (INV)' },
      { type: 'socket', x: 275, y: 215, w: 118, h: 170, label: 'MAIN SOCK' }
    ],
    terminals: [
      { id: 'L', x: 92, y: 115, label: 'L (R)', colorHint: '#ef4444' },
      { id: 'INV', x: 92, y: 180, label: 'INV (Y)', colorHint: '#facc15' },
      { id: 'N', x: 92, y: 245, label: 'N', colorHint: '#9ca3af' },
      { id: 'E', x: 92, y: 310, label: 'E', colorHint: '#22c55e' },
      { id: 'L1', x: 165, y: 70, label: 'INV', colorHint: '#facc15' },
      { id: 'N1', x: 165, y: 115, label: 'N', colorHint: '#9ca3af' },
      { id: 'L2', x: 300, y: 70, label: 'INV', colorHint: '#facc15' },
      { id: 'N2', x: 300, y: 115, label: 'N', colorHint: '#9ca3af' },
      { id: 'SL', x: 275, y: 250, label: 'L', colorHint: '#ef4444' },
      { id: 'SN', x: 275, y: 300, label: 'N', colorHint: '#9ca3af' },
      { id: 'SE', x: 275, y: 350, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'INV', b: 'L1', color: 'yellow' },
      { a: 'L1', b: 'L2', color: 'yellow' },
      { a: 'L', b: 'SL', color: 'red' },
      { a: 'N', b: 'N1', color: 'black' },
      { a: 'N1', b: 'N2', color: 'black' },
      { a: 'N', b: 'SN', color: 'black' },
      { a: 'E', b: 'SE', color: 'green' }
    ],
    forbidden: [['L', 'INV'], ['L', 'N'], ['INV', 'N'], ['L', 'L1'], ['INV', 'SL']],
    winMsg: "✅ Zabardast! Dono zone Inverter (Yellow) se bilkul sahi link hue!"
  },
  // Level 28
  {
    title: "Level 28: Double 2-Way Switch Control (Staircase + Landing Light).",
    parts: [
      { type: 'db', x: 14, y: 120, w: 72, h: 190, label: 'DB' },
      { type: 'switch', x: 118, y: 40, w: 75, h: 95, label: 'SW-A' },
      { type: 'switch', x: 225, y: 40, w: 75, h: 95, label: 'SW-B' },
      { type: 'bulb', x: 318, y: 185, w: 84, h: 130, label: 'STAIR LT' }
    ],
    terminals: [
      { id: 'L', x: 86, y: 165, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 86, y: 265, label: 'N', colorHint: '#9ca3af' },
      { id: 'A1', x: 155, y: 135, label: 'C1', colorHint: '#ef4444' },
      { id: 'A2', x: 193, y: 70, label: 'L1', colorHint: '#facc15' },
      { id: 'A3', x: 193, y: 110, label: 'L2', colorHint: '#facc15' },
      { id: 'B1', x: 225, y: 70, label: 'L1', colorHint: '#facc15' },
      { id: 'B2', x: 225, y: 110, label: 'L2', colorHint: '#facc15' },
      { id: 'B3', x: 262, y: 135, label: 'C2', colorHint: '#ef4444' },
      { id: 'BL', x: 318, y: 215, label: 'L', colorHint: '#ef4444' },
      { id: 'BN', x: 318, y: 280, label: 'N', colorHint: '#9ca3af' }
    ],
    required: [
      { a: 'L', b: 'A1', color: 'red' },
      { a: 'A2', b: 'B1', color: 'yellow' },
      { a: 'A3', b: 'B2', color: 'yellow' },
      { a: 'B3', b: 'BL', color: 'red' },
      { a: 'N', b: 'BN', color: 'black' }
    ],
    forbidden: [['L', 'N'], ['BL', 'BN'], ['A2', 'N'], ['B1', 'N'], ['A2', 'A3']],
    winMsg: "✅ Shandaar! Ab staircase 2-way switch mein aapse koi galti nahi hoti!"
  },
  // Level 29
  {
    title: "Level 29: Water Pump Panel (DP Switch + Motor Supply with Earthing).",
    parts: [
      { type: 'db', x: 16, y: 80, w: 80, h: 260, label: 'PUMP DB' },
      { type: 'switch', x: 140, y: 110, w: 82, h: 150, label: 'DP SW' },
      { type: 'socket', x: 280, y: 105, w: 115, h: 205, label: 'WATER PUMP' }
    ],
    terminals: [
      { id: 'L', x: 96, y: 130, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 96, y: 205, label: 'N', colorHint: '#9ca3af' },
      { id: 'E', x: 96, y: 280, label: 'E', colorHint: '#22c55e' },
      { id: 'D1', x: 140, y: 145, label: 'L-IN', colorHint: '#ef4444' },
      { id: 'D2', x: 222, y: 145, label: 'L-OUT', colorHint: '#ef4444' },
      { id: 'N1', x: 140, y: 215, label: 'N-IN', colorHint: '#9ca3af' },
      { id: 'N2', x: 222, y: 215, label: 'N-OUT', colorHint: '#9ca3af' },
      { id: 'PL', x: 280, y: 145, label: 'L', colorHint: '#ef4444' },
      { id: 'PN', x: 280, y: 210, label: 'N', colorHint: '#9ca3af' },
      { id: 'PE', x: 280, y: 275, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'L', b: 'D1', color: 'red' },
      { a: 'D2', b: 'PL', color: 'red' },
      { a: 'N', b: 'N1', color: 'black' },
      { a: 'N2', b: 'PN', color: 'black' },
      { a: 'E', b: 'PE', color: 'green' }
    ],
    forbidden: [['L', 'N'], ['D1', 'N1'], ['D2', 'N2'], ['L', 'E'], ['PL', 'PN']],
    winMsg: "✅ Perfect! Water Pump safe Earthing aur DP cut-off ke saath ready!"
  },
  // Level 30
  {
    title: "Level 30: Shop Shutter Board (Main Light + Inverter Signboard + Counter Socket).",
    parts: [
      { type: 'db', x: 14, y: 70, w: 76, h: 280, label: 'SHOP DB' },
      { type: 'bulb', x: 165, y: 30, w: 88, h: 105, label: 'SHOP LT' },
      { type: 'bulb', x: 300, y: 30, w: 88, h: 105, label: 'SIGN (INV)' },
      { type: 'socket', x: 275, y: 215, w: 118, h: 170, label: 'COUNTER' }
    ],
    terminals: [
      { id: 'L', x: 90, y: 115, label: 'L (R)', colorHint: '#ef4444' },
      { id: 'INV', x: 90, y: 180, label: 'INV (Y)', colorHint: '#facc15' },
      { id: 'N', x: 90, y: 245, label: 'N', colorHint: '#9ca3af' },
      { id: 'E', x: 90, y: 310, label: 'E', colorHint: '#22c55e' },
      { id: 'L1', x: 165, y: 70, label: 'L', colorHint: '#ef4444' },
      { id: 'N1', x: 165, y: 115, label: 'N', colorHint: '#9ca3af' },
      { id: 'L2', x: 300, y: 70, label: 'INV', colorHint: '#facc15' },
      { id: 'N2', x: 300, y: 115, label: 'N', colorHint: '#9ca3af' },
      { id: 'SL', x: 275, y: 250, label: 'L', colorHint: '#ef4444' },
      { id: 'SN', x: 275, y: 300, label: 'N', colorHint: '#9ca3af' },
      { id: 'SE', x: 275, y: 350, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'L', b: 'L1', color: 'red' },
      { a: 'L', b: 'SL', color: 'red' },
      { a: 'INV', b: 'L2', color: 'yellow' },
      { a: 'N', b: 'N1', color: 'black' },
      { a: 'N1', b: 'N2', color: 'black' },
      { a: 'N', b: 'SN', color: 'black' },
      { a: 'E', b: 'SE', color: 'green' }
    ],
    forbidden: [['L', 'INV'], ['L', 'N'], ['INV', 'N'], ['L', 'L2'], ['INV', 'L1']],
    winMsg: "✅ Shabaash! Level 30 clear — Shop ka Signboard aur Counter ekdum mast!"
  },
  // Level 31
  {
    title: "Level 31: AC Outdoor Isolator (R-Y Heavy Supply + Neutral + Earth).",
    parts: [
      { type: 'db', x: 16, y: 80, w: 84, h: 265, label: 'AC DB' },
      { type: 'socket', x: 275, y: 95, w: 120, h: 240, label: 'ISOLATOR' }
    ],
    terminals: [
      { id: 'R', x: 100, y: 120, label: 'R (Red)', colorHint: '#ef4444' },
      { id: 'Y', x: 100, y: 185, label: 'Y (Yel)', colorHint: '#facc15' },
      { id: 'N', x: 100, y: 250, label: 'N', colorHint: '#9ca3af' },
      { id: 'E', x: 100, y: 315, label: 'E', colorHint: '#22c55e' },
      { id: 'IR', x: 275, y: 120, label: 'R', colorHint: '#ef4444' },
      { id: 'IY', x: 275, y: 185, label: 'Y', colorHint: '#facc15' },
      { id: 'IN', x: 275, y: 250, label: 'N', colorHint: '#9ca3af' },
      { id: 'IE', x: 275, y: 315, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'R', b: 'IR', color: 'red' },
      { a: 'Y', b: 'IY', color: 'yellow' },
      { a: 'N', b: 'IN', color: 'black' },
      { a: 'E', b: 'IE', color: 'green' }
    ],
    forbidden: [['R', 'Y'], ['R', 'N'], ['Y', 'N'], ['R', 'E'], ['Y', 'E']],
    winMsg: "✅ Perfect! Outdoor AC Isolator ki R-Y-N-E wiring ekdum clean hai."
  },
  // Level 32
  {
    title: "Level 32: Master Bedroom Split (Inverter Fan + Main Light + Safe Charger Socket).",
    parts: [
      { type: 'db', x: 14, y: 75, w: 76, h: 275, label: 'ROOM DB' },
      { type: 'switch', x: 135, y: 30, w: 78, h: 80, label: 'SW-L' },
      { type: 'bulb', x: 300, y: 25, w: 88, h: 100, label: 'LIGHT' },
      { type: 'bulb', x: 295, y: 150, w: 96, h: 105, label: 'FAN (INV)' },
      { type: 'socket', x: 280, y: 275, w: 114, h: 125, label: 'CHARGER' }
    ],
    terminals: [
      { id: 'L', x: 90, y: 120, label: 'L (R)', colorHint: '#ef4444' },
      { id: 'INV', x: 90, y: 185, label: 'INV (Y)', colorHint: '#facc15' },
      { id: 'N', x: 90, y: 250, label: 'N', colorHint: '#9ca3af' },
      { id: 'E', x: 90, y: 315, label: 'E', colorHint: '#22c55e' },
      { id: 'S1', x: 135, y: 70, label: 'IN', colorHint: '#ef4444' },
      { id: 'S2', x: 213, y: 70, label: 'OUT', colorHint: '#ef4444' },
      { id: 'LL', x: 300, y: 60, label: 'L', colorHint: '#ef4444' },
      { id: 'LN', x: 300, y: 100, label: 'N', colorHint: '#9ca3af' },
      { id: 'FL', x: 295, y: 180, label: 'INV', colorHint: '#facc15' },
      { id: 'FN', x: 295, y: 225, label: 'N', colorHint: '#9ca3af' },
      { id: 'SL', x: 280, y: 305, label: 'L', colorHint: '#ef4444' },
      { id: 'SN', x: 280, y: 340, label: 'N', colorHint: '#9ca3af' },
      { id: 'SE', x: 280, y: 375, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'L', b: 'S1', color: 'red' },
      { a: 'S2', b: 'LL', color: 'red' },
      { a: 'L', b: 'SL', color: 'red' },
      { a: 'INV', b: 'FL', color: 'yellow' },
      { a: 'N', b: 'SN', color: 'black' },
      { a: 'SN', b: 'FN', color: 'black' },
      { a: 'FN', b: 'LN', color: 'black' },
      { a: 'E', b: 'SE', color: 'green' }
    ],
    forbidden: [['L', 'INV'], ['L', 'N'], ['INV', 'N'], ['L', 'FL'], ['INV', 'SL']],
    winMsg: "✅ Shandaar! Room ka Fan, Light aur Charger Socket sab perfect!"
  },
  // Level 33
  {
    title: "Level 33: Terrace Solar Light + Main Socket (Yellow = Solar, Red = Main).",
    parts: [
      { type: 'db', x: 14, y: 75, w: 78, h: 275, label: 'ROOF DB' },
      { type: 'bulb', x: 285, y: 30, w: 94, h: 115, label: 'SOLAR LT' },
      { type: 'socket', x: 275, y: 205, w: 116, h: 180, label: 'TERRACE PT' }
    ],
    terminals: [
      { id: 'L', x: 92, y: 120, label: 'L (R)', colorHint: '#ef4444' },
      { id: 'Y', x: 92, y: 185, label: 'SOL (Y)', colorHint: '#facc15' },
      { id: 'N', x: 92, y: 250, label: 'N', colorHint: '#9ca3af' },
      { id: 'E', x: 92, y: 315, label: 'E', colorHint: '#22c55e' },
      { id: 'BL', x: 285, y: 70, label: 'SOL', colorHint: '#facc15' },
      { id: 'BN', x: 285, y: 120, label: 'N', colorHint: '#9ca3af' },
      { id: 'SL', x: 275, y: 240, label: 'L', colorHint: '#ef4444' },
      { id: 'SN', x: 275, y: 295, label: 'N', colorHint: '#9ca3af' },
      { id: 'SE', x: 275, y: 350, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'Y', b: 'BL', color: 'yellow' },
      { a: 'L', b: 'SL', color: 'red' },
      { a: 'N', b: 'SN', color: 'black' },
      { a: 'SN', b: 'BN', color: 'black' },
      { a: 'E', b: 'SE', color: 'green' }
    ],
    forbidden: [['L', 'Y'], ['L', 'N'], ['Y', 'N'], ['L', 'BL'], ['Y', 'SL']],
    winMsg: "✅ Kamaal! Solar light aur Main socket dono ekdum surakshit alag hain."
  },
  // Level 34
  {
    title: "Level 34: Garage Dual Load (Heavy Socket DP + Tube Light Switch).",
    parts: [
      { type: 'db', x: 14, y: 80, w: 72, h: 255, label: 'GARAGE DB' },
      { type: 'switch', x: 132, y: 35, w: 78, h: 85, label: 'SW-TUBE' },
      { type: 'bulb', x: 295, y: 28, w: 92, h: 110, label: 'TUBE' },
      { type: 'switch', x: 132, y: 215, w: 84, h: 130, label: 'DP SW' },
      { type: 'socket', x: 280, y: 205, w: 112, h: 175, label: 'EV / PUMP' }
    ],
    terminals: [
      { id: 'L', x: 86, y: 130, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 86, y: 215, label: 'N', colorHint: '#9ca3af' },
      { id: 'E', x: 86, y: 295, label: 'E', colorHint: '#22c55e' },
      { id: 'S1', x: 132, y: 78, label: 'IN', colorHint: '#ef4444' },
      { id: 'S2', x: 210, y: 78, label: 'OUT', colorHint: '#ef4444' },
      { id: 'TL', x: 295, y: 65, label: 'L', colorHint: '#ef4444' },
      { id: 'TN', x: 295, y: 110, label: 'N', colorHint: '#9ca3af' },
      { id: 'D1', x: 132, y: 250, label: 'L-IN', colorHint: '#ef4444' },
      { id: 'D2', x: 216, y: 250, label: 'L-OUT', colorHint: '#ef4444' },
      { id: 'N1', x: 132, y: 310, label: 'N-IN', colorHint: '#9ca3af' },
      { id: 'N2', x: 216, y: 310, label: 'N-OUT', colorHint: '#9ca3af' },
      { id: 'GL', x: 280, y: 245, label: 'L', colorHint: '#ef4444' },
      { id: 'GN', x: 280, y: 295, label: 'N', colorHint: '#9ca3af' },
      { id: 'GE', x: 280, y: 345, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'L', b: 'S1', color: 'red' },
      { a: 'S2', b: 'TL', color: 'red' },
      { a: 'L', b: 'D1', color: 'red' },
      { a: 'D2', b: 'GL', color: 'red' },
      { a: 'N', b: 'TN', color: 'black' },
      { a: 'N', b: 'N1', color: 'black' },
      { a: 'N2', b: 'GN', color: 'black' },
      { a: 'E', b: 'GE', color: 'green' }
    ],
    forbidden: [['L', 'N'], ['D1', 'N1'], ['D2', 'N2'], ['L', 'E'], ['TL', 'TN']],
    winMsg: "✅ Ustad! Garage EV point aur Tube Light dono perfect!"
  },
  // Level 35
  {
    title: "Level 35: GRAND FINALE — Full Villa Sub-DB (Main + Inverter + Neutral + Earth).",
    parts: [
      { type: 'db', x: 14, y: 65, w: 78, h: 290, label: 'MAIN DB' },
      { type: 'switch', x: 135, y: 30, w: 78, h: 80, label: 'MAIN SW' },
      { type: 'bulb', x: 300, y: 25, w: 90, h: 100, label: 'HALL LT' },
      { type: 'bulb', x: 295, y: 150, w: 96, h: 105, label: 'EM LT (Y)' },
      { type: 'socket', x: 280, y: 275, w: 114, h: 125, label: 'POWER PT' }
    ],
    terminals: [
      { id: 'L', x: 92, y: 115, label: 'L (R)', colorHint: '#ef4444' },
      { id: 'INV', x: 92, y: 185, label: 'INV (Y)', colorHint: '#facc15' },
      { id: 'N', x: 92, y: 255, label: 'N', colorHint: '#9ca3af' },
      { id: 'E', x: 92, y: 325, label: 'E', colorHint: '#22c55e' },
      { id: 'S1', x: 135, y: 70, label: 'IN', colorHint: '#ef4444' },
      { id: 'S2', x: 213, y: 70, label: 'OUT', colorHint: '#ef4444' },
      { id: 'HL', x: 300, y: 60, label: 'L', colorHint: '#ef4444' },
      { id: 'HN', x: 300, y: 100, label: 'N', colorHint: '#9ca3af' },
      { id: 'EL', x: 295, y: 180, label: 'INV', colorHint: '#facc15' },
      { id: 'EN', x: 295, y: 225, label: 'N', colorHint: '#9ca3af' },
      { id: 'SL', x: 280, y: 305, label: 'L', colorHint: '#ef4444' },
      { id: 'SN', x: 280, y: 340, label: 'N', colorHint: '#9ca3af' },
      { id: 'SE', x: 280, y: 375, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'L', b: 'S1', color: 'red' },
      { a: 'S2', b: 'HL', color: 'red' },
      { a: 'L', b: 'SL', color: 'red' },
      { a: 'INV', b: 'EL', color: 'yellow' },
      { a: 'N', b: 'SN', color: 'black' },
      { a: 'SN', b: 'EN', color: 'black' },
      { a: 'EN', b: 'HN', color: 'black' },
      { a: 'E', b: 'SE', color: 'green' }
    ],
    forbidden: [['L', 'INV'], ['L', 'N'], ['INV', 'N'], ['L', 'EL'], ['INV', 'SL']],
    winMsg: "🏆 MUBARAK HO! Aapne poore 35 Levels jeet liye—ab aap asli Bijli Master ho!"
  },

    // Level 36: Kitchen Heavy Load (Cooker + Chimney + Earthing)
  {
    title: "Level 36: Kitchen Heavy Load — DP Switch se Cooker + Normal Switch se Chimney (Earthing zaroori).",
    parts: [
      { type: 'db', x: 16, y: 90, w: 76, h: 245, label: 'DB 32A' },
      { type: 'switch', x: 135, y: 45, w: 78, h: 90, label: 'CHIM SW' },
      { type: 'switch', x: 135, y: 205, w: 82, h: 125, label: 'DP SW' },
      { type: 'socket', x: 280, y: 35, w: 112, h: 135, label: 'CHIMNEY' },
      { type: 'socket', x: 280, y: 205, w: 112, h: 175, label: 'COOKER' }
    ],
    terminals: [
      { id: 'L', x: 92, y: 135, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 92, y: 215, label: 'N', colorHint: '#9ca3af' },
      { id: 'E', x: 92, y: 295, label: 'E', colorHint: '#22c55e' },
      { id: 'CS1', x: 135, y: 90, label: 'IN', colorHint: '#ef4444' },
      { id: 'CS2', x: 213, y: 90, label: 'OUT', colorHint: '#ef4444' },
      { id: 'DL1', x: 135, y: 235, label: 'L-IN', colorHint: '#ef4444' },
      { id: 'DL2', x: 217, y: 235, label: 'L-OUT', colorHint: '#ef4444' },
      { id: 'DN1', x: 135, y: 295, label: 'N-IN', colorHint: '#9ca3af' },
      { id: 'DN2', x: 217, y: 295, label: 'N-OUT', colorHint: '#9ca3af' },
      { id: 'CL', x: 280, y: 75, label: 'L', colorHint: '#ef4444' },
      { id: 'CN', x: 280, y: 130, label: 'N', colorHint: '#9ca3af' },
      { id: 'KL', x: 280, y: 240, label: 'L', colorHint: '#ef4444' },
      { id: 'KN', x: 280, y: 295, label: 'N', colorHint: '#9ca3af' },
      { id: 'KE', x: 280, y: 350, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'L', b: 'CS1', color: 'red' },
      { a: 'CS2', b: 'CL', color: 'red' },
      { a: 'L', b: 'DL1', color: 'red' },
      { a: 'DL2', b: 'KL', color: 'red' },
      { a: 'N', b: 'CN', color: 'black' },
      { a: 'N', b: 'DN1', color: 'black' },
      { a: 'DN2', b: 'KN', color: 'black' },
      { a: 'E', b: 'KE', color: 'green' }
    ],
    forbidden: [['L', 'N'], ['L', 'E'], ['DL1', 'DN1'], ['KL', 'KN'], ['CL', 'CN']],
    winMsg: "✅ Kitchen Master! Cooker aur Chimney dono bilkul safe aur alag switch se ready!"
  },

  // Level 37: Bedroom AC + Stabilizer
  {
    title: "Level 37: Split AC Wiring — DB → DP Switch → Stabilizer → AC (Earth zaroori).",
    parts: [
      { type: 'db', x: 16, y: 100, w: 72, h: 220, label: 'DB 25A' },
      { type: 'switch', x: 118, y: 120, w: 78, h: 135, label: 'DP SW' },
      { type: 'switch', x: 222, y: 120, w: 76, h: 135, label: 'STAB' },
      { type: 'socket', x: 320, y: 105, w: 86, h: 205, label: 'SPLIT AC' }
    ],
    terminals: [
      { id: 'L', x: 88, y: 145, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 88, y: 215, label: 'N', colorHint: '#9ca3af' },
      { id: 'E', x: 88, y: 285, label: 'E', colorHint: '#22c55e' },
      { id: 'D1', x: 118, y: 155, label: 'L-I', colorHint: '#ef4444' },
      { id: 'D2', x: 196, y: 155, label: 'L-O', colorHint: '#ef4444' },
      { id: 'DN1', x: 118, y: 215, label: 'N-I', colorHint: '#9ca3af' },
      { id: 'DN2', x: 196, y: 215, label: 'N-O', colorHint: '#9ca3af' },
      { id: 'ST1', x: 222, y: 155, label: 'IN', colorHint: '#ef4444' },
      { id: 'ST2', x: 298, y: 155, label: 'OUT', colorHint: '#facc15' },
      { id: 'AL', x: 320, y: 155, label: 'L', colorHint: '#facc15' },
      { id: 'AN', x: 320, y: 215, label: 'N', colorHint: '#9ca3af' },
      { id: 'AE', x: 320, y: 285, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'L', b: 'D1', color: 'red' },
      { a: 'D2', b: 'ST1', color: 'red' },
      { a: 'ST2', b: 'AL', color: 'yellow' },
      { a: 'N', b: 'DN1', color: 'black' },
      { a: 'DN2', b: 'AN', color: 'black' },
      { a: 'E', b: 'AE', color: 'green' }
    ],
    forbidden: [['L', 'N'], ['L', 'E'], ['D1', 'DN1'], ['AL', 'AN']],
    winMsg: "✅ Shabaash! Stabilizer se AC ka output bilkul protected aur ON hai!"
  },

  // Level 38: Room Inverter + Main Changeover
  {
    title: "Level 38: Inverter + Main — Bulb ko Yellow (INV) se aur AC Socket ko Red (Main) se jodo.",
    parts: [
      { type: 'db', x: 16, y: 75, w: 78, h: 270, label: 'MAIN/INV' },
      { type: 'switch', x: 140, y: 40, w: 78, h: 85, label: 'SW (INV)' },
      { type: 'bulb', x: 285, y: 25, w: 98, h: 120, label: 'LED BULB' },
      { type: 'switch', x: 140, y: 170, w: 78, h: 85, label: 'REGULATOR' },
      { type: 'bulb', x: 285, y: 160, w: 98, h: 115, label: 'FAN (INV)' },
      { type: 'socket', x: 285, y: 290, w: 110, h: 105, label: 'AC SOCKET' }
    ],
    terminals: [
      { id: 'L', x: 94, y: 120, label: 'L', colorHint: '#ef4444' },
      { id: 'INV', x: 94, y: 180, label: 'INV', colorHint: '#facc15' },
      { id: 'N', x: 94, y: 245, label: 'N', colorHint: '#9ca3af' },
      { id: 'E', x: 94, y: 310, label: 'E', colorHint: '#22c55e' },
      { id: 'S1', x: 140, y: 80, label: 'IN', colorHint: '#facc15' },
      { id: 'S2', x: 218, y: 80, label: 'OUT', colorHint: '#facc15' },
      { id: 'BL', x: 285, y: 70, label: 'INV', colorHint: '#facc15' },
      { id: 'BN', x: 285, y: 120, label: 'N', colorHint: '#9ca3af' },
      { id: 'R1', x: 140, y: 210, label: 'IN', colorHint: '#facc15' },
      { id: 'R2', x: 218, y: 210, label: 'OUT', colorHint: '#facc15' },
      { id: 'FL', x: 285, y: 205, label: 'INV', colorHint: '#facc15' },
      { id: 'FN', x: 285, y: 250, label: 'N', colorHint: '#9ca3af' },
      { id: 'SL', x: 285, y: 315, label: 'L', colorHint: '#ef4444' },
      { id: 'SN', x: 285, y: 345, label: 'N', colorHint: '#9ca3af' },
      { id: 'SE', x: 285, y: 375, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'INV', b: 'S1', color: 'yellow' },
      { a: 'S2', b: 'BL', color: 'yellow' },
      { a: 'INV', b: 'R1', color: 'yellow' },
      { a: 'R2', b: 'FL', color: 'yellow' },
      { a: 'L', b: 'SL', color: 'red' },
      { a: 'N', b: 'BN', color: 'black' },
      { a: 'N', b: 'FN', color: 'black' },
      { a: 'N', b: 'SN', color: 'black' },
      { a: 'E', b: 'SE', color: 'green' }
    ],
    forbidden: [['L', 'INV'], ['L', 'N'], ['BL', 'BN'], ['SL', 'SN']],
    winMsg: "✅ Ustad! Light aur Fan Inverter par aur AC Main Phase par bilkul perfect!"
  },

  // Level 39: Full Bathroom (Geyser + Exhaust + Mirror Light)
  {
    title: "Level 39: Full Bathroom — Geyser (DP SW), Exhaust (SW) aur Mirror Light (SW) ki wiring.",
    parts: [
      { type: 'db', x: 14, y: 75, w: 72, h: 270, label: 'DB' },
      { type: 'switch', x: 125, y: 35, w: 72, h: 75, label: 'MIR SW' },
      { type: 'bulb', x: 290, y: 25, w: 98, h: 105, label: 'MIRROR' },
      { type: 'switch', x: 125, y: 140, w: 72, h: 75, label: 'EXH SW' },
      { type: 'socket', x: 290, y: 145, w: 102, h: 100, label: 'EXHAUST' },
      { type: 'switch', x: 125, y: 250, w: 78, h: 120, label: 'DP SW' },
      { type: 'socket', x: 285, y: 265, w: 110, h: 120, label: 'GEYSER' }
    ],
    terminals: [
      { id: 'L', x: 86, y: 125, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 86, y: 215, label: 'N', colorHint: '#9ca3af' },
      { id: 'E', x: 86, y: 305, label: 'E', colorHint: '#22c55e' },
      { id: 'M1', x: 125, y: 72, label: 'I', colorHint: '#ef4444' },
      { id: 'M2', x: 197, y: 72, label: 'O', colorHint: '#ef4444' },
      { id: 'ML', x: 290, y: 65, label: 'L', colorHint: '#ef4444' },
      { id: 'MN', x: 290, y: 110, label: 'N', colorHint: '#9ca3af' },
      { id: 'E1', x: 125, y: 178, label: 'I', colorHint: '#ef4444' },
      { id: 'E2', x: 197, y: 178, label: 'O', colorHint: '#ef4444' },
      { id: 'EL', x: 290, y: 175, label: 'L', colorHint: '#ef4444' },
      { id: 'EN', x: 290, y: 215, label: 'N', colorHint: '#9ca3af' },
      { id: 'DL1', x: 125, y: 280, label: 'L-I', colorHint: '#ef4444' },
      { id: 'DL2', x: 203, y: 280, label: 'L-O', colorHint: '#ef4444' },
      { id: 'DN1', x: 125, y: 335, label: 'N-I', colorHint: '#9ca3af' },
      { id: 'DN2', x: 203, y: 335, label: 'N-O', colorHint: '#9ca3af' },
      { id: 'GL', x: 285, y: 290, label: 'L', colorHint: '#ef4444' },
      { id: 'GN', x: 285, y: 330, label: 'N', colorHint: '#9ca3af' },
      { id: 'GE', x: 285, y: 365, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'L', b: 'M1', color: 'red' },
      { a: 'M2', b: 'ML', color: 'red' },
      { a: 'L', b: 'E1', color: 'red' },
      { a: 'E2', b: 'EL', color: 'red' },
      { a: 'L', b: 'DL1', color: 'red' },
      { a: 'DL2', b: 'GL', color: 'red' },
      { a: 'N', b: 'MN', color: 'black' },
      { a: 'N', b: 'EN', color: 'black' },
      { a: 'N', b: 'DN1', color: 'black' },
      { a: 'DN2', b: 'GN', color: 'black' },
      { a: 'E', b: 'GE', color: 'green' }
    ],
    forbidden: [['L', 'N'], ['L', 'E'], ['DL1', 'DN1'], ['GL', 'GN']],
    winMsg: "✅ Real Site Champion! Poora Bathroom Earthing ke saath safe hai!"
  },

  // Level 40: Washing Machine + Dryer Dual Point
  {
    title: "Level 40: Laundry Area — Washing Machine aur Dryer dono ko alag Switch aur Earth do.",
    parts: [
      { type: 'db', x: 16, y: 90, w: 74, h: 240, label: 'DB 20A' },
      { type: 'switch', x: 135, y: 65, w: 78, h: 90, label: 'WM SW' },
      { type: 'switch', x: 135, y: 215, w: 78, h: 90, label: 'DRY SW' },
      { type: 'socket', x: 280, y: 40, w: 112, h: 150, label: 'WASHING' },
      { type: 'socket', x: 280, y: 215, w: 112, h: 150, label: 'DRYER' }
    ],
    terminals: [
      { id: 'L', x: 90, y: 135, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 90, y: 210, label: 'N', colorHint: '#9ca3af' },
      { id: 'E', x: 90, y: 285, label: 'E', colorHint: '#22c55e' },
      { id: 'W1', x: 135, y: 110, label: 'IN', colorHint: '#ef4444' },
      { id: 'W2', x: 213, y: 110, label: 'OUT', colorHint: '#ef4444' },
      { id: 'D1', x: 135, y: 260, label: 'IN', colorHint: '#ef4444' },
      { id: 'D2', x: 213, y: 260, label: 'OUT', colorHint: '#ef4444' },
      { id: 'WL', x: 280, y: 75, label: 'L', colorHint: '#ef4444' },
      { id: 'WN', x: 280, y: 115, label: 'N', colorHint: '#9ca3af' },
      { id: 'WE', x: 280, y: 155, label: 'E', colorHint: '#22c55e' },
      { id: 'DL', x: 280, y: 250, label: 'L', colorHint: '#ef4444' },
      { id: 'DN', x: 280, y: 290, label: 'N', colorHint: '#9ca3af' },
      { id: 'DE', x: 280, y: 330, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'L', b: 'W1', color: 'red' },
      { a: 'W2', b: 'WL', color: 'red' },
      { a: 'L', b: 'D1', color: 'red' },
      { a: 'D2', b: 'DL', color: 'red' },
      { a: 'N', b: 'WN', color: 'black' },
      { a: 'N', b: 'DN', color: 'black' },
      { a: 'E', b: 'WE', color: 'green' },
      { a: 'E', b: 'DE', color: 'green' }
    ],
    forbidden: [['L', 'N'], ['L', 'E'], ['WL', 'WN'], ['DL', 'DN']],
    winMsg: "✅ Shabaash! Laundry Area ke dono heavy points bilkul safe hain!"
  }

