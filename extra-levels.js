LEVELS.push(
  // Level 16
  {
    title: "Level 16: DP Changeover (Main aur Gen/Inv ka Phase + Neutral dono badlo, Earth seedha).",
    parts: [
      { type: 'db', x: 16, y: 80, w: 80, h: 270, label: 'MAIN / GEN' },
      { type: 'switch', x: 140, y: 70, w: 82, h: 250, label: 'DP CHANGEOVER' },
      { type: 'socket', x: 280, y: 120, w: 115, h: 195, label: 'LOAD PANEL' }
    ],
    terminals: [
      { id: 'R', x: 96, y: 120, label: 'MAIN', colorHint: '#ef4444' },
      { id: 'Y', x: 96, y: 170, label: 'GEN', colorHint: '#facc15' },
      { id: 'N', x: 96, y: 220, label: 'N-M', colorHint: '#9ca3af' },
      { id: 'NG', x: 96, y: 270, label: 'N-G', colorHint: '#9ca3af' },
      { id: 'E', x: 96, y: 320, label: 'E', colorHint: '#22c55e' },
      { id: 'C1', x: 140, y: 110, label: 'M-L', colorHint: '#ef4444' },
      { id: 'N1', x: 140, y: 160, label: 'M-N', colorHint: '#9ca3af' },
      { id: 'C2', x: 140, y: 225, label: 'G-L', colorHint: '#facc15' },
      { id: 'N2', x: 140, y: 275, label: 'G-N', colorHint: '#9ca3af' },
      { id: 'COUT', x: 222, y: 150, label: 'OUT-L', colorHint: '#ef4444' },
      { id: 'NOUT', x: 222, y: 235, label: 'OUT-N', colorHint: '#9ca3af' },
      { id: 'SL', x: 280, y: 155, label: 'L', colorHint: '#ef4444' },
      { id: 'SN', x: 280, y: 225, label: 'N', colorHint: '#9ca3af' },
      { id: 'SE', x: 280, y: 290, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'R', b: 'C1', color: 'red' },
      { a: 'N', b: 'N1', color: 'black' },
      { a: 'Y', b: 'C2', color: 'yellow' },
      { a: 'NG', b: 'N2', color: 'black' },
      { a: 'COUT', b: 'SL', color: 'red' },
      { a: 'NOUT', b: 'SN', color: 'black' },
      { a: 'E', b: 'SE', color: 'green' }
    ],
    forbidden: [['R', 'Y'], ['R', 'N'], ['Y', 'N'], ['C1', 'C2'], ['R', 'E'], ['N', 'NG'], ['N1', 'N2']],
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
      { id: 'INV', x: 96, y: 164, label: 'INV (Y)', colorHint: '#facc15' },
      { id: 'N', x: 96, y: 212, label: 'N', colorHint: '#9ca3af' },
      { id: 'NI', x: 96, y: 261, label: 'N-INV', colorHint: '#9ca3af' },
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
      { a: 'NI', b: 'FN', color: 'black' },
      { a: 'E', b: 'AE', color: 'green' }
    ],
    forbidden: [['N', 'NI'], ['L', 'INV'], ['L', 'N'], ['INV', 'N'], ['L', 'S1'], ['INV', 'AL']],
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
      { id: 'INV', x: 90, y: 164, label: 'INV (Y)', colorHint: '#facc15' },
      { id: 'N', x: 90, y: 212, label: 'N', colorHint: '#9ca3af' },
      { id: 'NI', x: 90, y: 261, label: 'N-INV', colorHint: '#9ca3af' },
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
      { a: 'N', b: 'SN', color: 'black' },
      { a: 'NI', b: 'N2', color: 'black' },
      { a: 'E', b: 'SE', color: 'green' }
    ],
    forbidden: [['N', 'NI'], ['L', 'INV'], ['L', 'N'], ['INV', 'N'], ['L', 'L2'], ['INV', 'L1']],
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
      { id: 'INV', x: 92, y: 164, label: 'INV (Y)', colorHint: '#facc15' },
      { id: 'N', x: 92, y: 212, label: 'N', colorHint: '#9ca3af' },
      { id: 'NI', x: 92, y: 261, label: 'N-INV', colorHint: '#9ca3af' },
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
      { a: 'NI', b: 'N1', color: 'black' },
      { a: 'N1', b: 'N2', color: 'black' },
      { a: 'N', b: 'SN', color: 'black' },
      { a: 'E', b: 'SE', color: 'green' }
    ],
    forbidden: [['N', 'NI'], ['L', 'INV'], ['L', 'N'], ['INV', 'N'], ['L', 'L1'], ['INV', 'SL']],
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
      { id: 'INV', x: 90, y: 164, label: 'INV (Y)', colorHint: '#facc15' },
      { id: 'N', x: 90, y: 212, label: 'N', colorHint: '#9ca3af' },
      { id: 'NI', x: 90, y: 261, label: 'N-INV', colorHint: '#9ca3af' },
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
      { a: 'N', b: 'SN', color: 'black' },
      { a: 'NI', b: 'N2', color: 'black' },
      { a: 'E', b: 'SE', color: 'green' }
    ],
    forbidden: [['N', 'NI'], ['L', 'INV'], ['L', 'N'], ['INV', 'N'], ['L', 'L2'], ['INV', 'L1']],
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
      { id: 'INV', x: 90, y: 169, label: 'INV (Y)', colorHint: '#facc15' },
      { id: 'N', x: 90, y: 218, label: 'N', colorHint: '#9ca3af' },
      { id: 'NI', x: 90, y: 266, label: 'N-INV', colorHint: '#9ca3af' },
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
      { a: 'SN', b: 'LN', color: 'black' },
      { a: 'NI', b: 'FN', color: 'black' },
      { a: 'E', b: 'SE', color: 'green' }
    ],
    forbidden: [['N', 'NI'], ['L', 'INV'], ['L', 'N'], ['INV', 'N'], ['L', 'FL'], ['INV', 'SL']],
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
      { id: 'INV', x: 92, y: 168, label: 'INV (Y)', colorHint: '#facc15' },
      { id: 'N', x: 92, y: 220, label: 'N', colorHint: '#9ca3af' },
      { id: 'NI', x: 92, y: 272, label: 'N-INV', colorHint: '#9ca3af' },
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
      { a: 'SN', b: 'HN', color: 'black' },
      { a: 'NI', b: 'EN', color: 'black' },
      { a: 'E', b: 'SE', color: 'green' }
    ],
    forbidden: [['N', 'NI'], ['L', 'INV'], ['L', 'N'], ['INV', 'N'], ['L', 'EL'], ['INV', 'SL']],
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
      { id: 'ST2', x: 298, y: 155, label: 'OUT', colorHint: '#ef4444' },
      { id: 'AL', x: 320, y: 155, label: 'L', colorHint: '#ef4444' },
      { id: 'AN', x: 320, y: 215, label: 'N', colorHint: '#9ca3af' },
      { id: 'AE', x: 320, y: 285, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'L', b: 'D1', color: 'red' },
      { a: 'D2', b: 'ST1', color: 'red' },
      { a: 'ST2', b: 'AL', color: 'red' },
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
      { id: 'INV', x: 94, y: 168, label: 'INV', colorHint: '#facc15' },
      { id: 'N', x: 94, y: 215, label: 'N', colorHint: '#9ca3af' },
      { id: 'NI', x: 94, y: 262, label: 'N-INV', colorHint: '#9ca3af' },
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
      { a: 'NI', b: 'BN', color: 'black' },
      { a: 'NI', b: 'FN', color: 'black' },
      { a: 'N', b: 'SN', color: 'black' },
      { a: 'E', b: 'SE', color: 'green' }
    ],
    forbidden: [['N', 'NI'], ['L', 'INV'], ['L', 'N'], ['BL', 'BN'], ['SL', 'SN']],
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
  },


{
  title: "Level 41: Master 1BHK — Light+Fan (MCB 1), AC+Exhaust (MCB 2), Geyser (Alag MCB 3)!",
  parts: [
    { type: 'db',     x: 15,  y: 55,  w: 65, h: 320, label: 'MAIN DB' },
    
    // Switches & Controls (Middle Column)
    { type: 'switch', x: 115, y: 15,  w: 65, h: 65,  label: 'LT SW' },
    { type: 'switch', x: 115, y: 95,  w: 65, h: 65,  label: 'REG' },
    { type: 'switch', x: 115, y: 175, w: 65, h: 65,  label: 'AC DP' },
    { type: 'switch', x: 115, y: 255, w: 65, h: 65,  label: 'EXH SW' },
    { type: 'switch', x: 115, y: 335, w: 65, h: 65,  label: 'GY SW' },

    // Loads (Right Side)
    { type: 'bulb',   x: 235, y: 15,  w: 80, h: 75,  label: 'LIGHT' },
    { type: 'bulb',   x: 235, y: 95,  w: 80, h: 75,  label: 'FAN' },
    { type: 'socket', x: 325, y: 160, w: 85, h: 105, label: 'AC' },
    { type: 'bulb',   x: 235, y: 255, w: 80, h: 75,  label: 'EXHAUST' },
    { type: 'socket', x: 325, y: 305, w: 85, h: 105, label: 'GEYSER' }
  ],
  terminals: [
    // MAIN DB (3 Alag Phase MCB, 1 Common Neutral Link, 1 Earth Link)
    { id: 'DB_L1', x: 80, y: 95,  label: 'L1', colorHint: '#ef4444' },
    { id: 'DB_L2', x: 80, y: 155, label: 'L2', colorHint: '#ef4444' },
    { id: 'DB_L3', x: 80, y: 215, label: 'L3', colorHint: '#ef4444' },
    { id: 'DB_N',  x: 80, y: 280, label: 'N',  colorHint: '#9ca3af' },
    { id: 'DB_E',  x: 80, y: 340, label: 'E',  colorHint: '#22c55e' },

    // LT SW (Light Switch)
    { id: 'LS_IN',  x: 115, y: 48, label: 'IN',  colorHint: '#ef4444' },
    { id: 'LS_OUT', x: 180, y: 48, label: 'OUT', colorHint: '#ef4444' },

    // REG (Fan Regulator)
    { id: 'R_IN',  x: 115, y: 128, label: 'IN',  colorHint: '#ef4444' },
    { id: 'R_OUT', x: 180, y: 128, label: 'OUT', colorHint: '#ef4444' },

    // AC DP Switch
    { id: 'DP_IN',  x: 115, y: 208, label: 'IN',  colorHint: '#ef4444' },
    { id: 'DP_OUT', x: 180, y: 208, label: 'OUT', colorHint: '#ef4444' },

    // EXH SW (Exhaust Switch)
    { id: 'ES_IN',  x: 115, y: 288, label: 'IN',  colorHint: '#ef4444' },
    { id: 'ES_OUT', x: 180, y: 288, label: 'OUT', colorHint: '#ef4444' },

    // GY SW (Geyser Switch - Alag Circuit)
    { id: 'GS_IN',  x: 115, y: 368, label: 'IN',  colorHint: '#ef4444' },
    { id: 'GS_OUT', x: 180, y: 368, label: 'OUT', colorHint: '#ef4444' },

    // LIGHT
    { id: 'LT_L', x: 235, y: 34, label: 'L', colorHint: '#ef4444' },
    { id: 'LT_N', x: 235, y: 62, label: 'N', colorHint: '#9ca3af' },

    // FAN
    { id: 'FN_L', x: 235, y: 114, label: 'L', colorHint: '#ef4444' },
    { id: 'FN_N', x: 235, y: 142, label: 'N', colorHint: '#9ca3af' },

    // AC SOCKET
    { id: 'AC_L', x: 325, y: 182, label: 'L', colorHint: '#ef4444' },
    { id: 'AC_N', x: 325, y: 212, label: 'N', colorHint: '#9ca3af' },
    { id: 'AC_E', x: 325, y: 242, label: 'E', colorHint: '#22c55e' },

    // EXHAUST
    { id: 'EX_L', x: 235, y: 274, label: 'L', colorHint: '#ef4444' },
    { id: 'EX_N', x: 235, y: 302, label: 'N', colorHint: '#9ca3af' },

    // GEYSER SOCKET
    { id: 'GY_L', x: 325, y: 328, label: 'L', colorHint: '#ef4444' },
    { id: 'GY_N', x: 325, y: 360, label: 'N', colorHint: '#9ca3af' },
    { id: 'GY_E', x: 325, y: 392, label: 'E', colorHint: '#22c55e' }
  ],
  required: [
    // --- CIRCUIT 1: Light + Fan (MCB L1 se loop) ---
    { a: 'DB_L1',  b: 'LS_IN',  color: 'red' },
    { a: 'LS_IN',  b: 'R_IN',   color: 'red' },
    { a: 'LS_OUT', b: 'LT_L',   color: 'red' },
    { a: 'R_OUT',  b: 'FN_L',   color: 'red' },

    // --- CIRCUIT 2: AC + Exhaust (MCB L2 se loop) ---
    { a: 'DB_L2',  b: 'DP_IN',  color: 'red' },
    { a: 'DP_IN',  b: 'ES_IN',  color: 'red' },
    { a: 'DP_OUT', b: 'AC_L',   color: 'red' },
    { a: 'ES_OUT', b: 'EX_L',   color: 'red' },

    // --- CIRCUIT 3: Geyser (Alag MCB L3 se) ---
    { a: 'DB_L3',  b: 'GS_IN',  color: 'red' },
    { a: 'GS_OUT', b: 'GY_L',   color: 'red' },

    // --- NEUTRAL (Black - DB_N se teeno groups mein loop) ---
    { a: 'DB_N', b: 'LT_N', color: 'black' },
    { a: 'LT_N', b: 'FN_N', color: 'black' },
    { a: 'DB_N', b: 'AC_N', color: 'black' },
    { a: 'AC_N', b: 'EX_N', color: 'black' },
    { a: 'DB_N', b: 'GY_N', color: 'black' },

    // --- EARTH (Green - Sockets ke liye) ---
    { a: 'DB_E', b: 'AC_E', color: 'green' },
    { a: 'AC_E', b: 'GY_E', color: 'green' }
  ],
  forbidden: [
    ['DB_L1', 'DB_N'], ['DB_L2', 'DB_N'], ['DB_L3', 'DB_N'],
    ['DB_L1', 'DB_E'], ['DB_L2', 'DB_E'], ['DB_L3', 'DB_E'],
    ['DB_N', 'DB_E']
  ],
  winMsg: "✅ Shabaash! Light+Fan (L1), AC+Exhaust (L2) aur Geyser (L3) teeno alag circuits bilkul sahi jude hain!"
},



  // Level 42: Staircase 3-Way (2-Way + Intermediate Switch)
  {
    title: "Level 42: 3-Floor Staircase — 2-Way SW1 + Intermediate + 2-Way SW2 se 1 Light control karo.",
    parts: [
      { type: 'db', x: 14, y: 120, w: 66, h: 185, label: 'DB' },
      { type: 'switch', x: 105, y: 40, w: 68, h: 88, label: 'SW-1' },
      { type: 'switch', x: 205, y: 40, w: 72, h: 88, label: 'INTER' },
      { type: 'switch', x: 310, y: 40, w: 68, h: 88, label: 'SW-2' },
      { type: 'bulb', x: 280, y: 210, w: 96, h: 125, label: 'STAIR LT' }
    ],
    terminals: [
      { id: 'L', x: 80, y: 165, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 80, y: 265, label: 'N', colorHint: '#9ca3af' },
      { id: 'A1', x: 105, y: 85, label: 'C', colorHint: '#ef4444' },
      { id: 'A2', x: 173, y: 65, label: 'L1', colorHint: '#facc15' },
      { id: 'A3', x: 173, y: 105, label: 'L2', colorHint: '#facc15' },
      { id: 'I1', x: 205, y: 65, label: 'I1', colorHint: '#facc15' },
      { id: 'I2', x: 205, y: 105, label: 'I2', colorHint: '#facc15' },
      { id: 'I3', x: 277, y: 65, label: 'O1', colorHint: '#facc15' },
      { id: 'I4', x: 277, y: 105, label: 'O2', colorHint: '#facc15' },
      { id: 'B1', x: 310, y: 65, label: 'L1', colorHint: '#facc15' },
      { id: 'B2', x: 310, y: 105, label: 'L2', colorHint: '#facc15' },
      { id: 'B3', x: 344, y: 128, label: 'C', colorHint: '#ef4444' },
      { id: 'BL', x: 280, y: 245, label: 'L', colorHint: '#ef4444' },
      { id: 'BN', x: 280, y: 300, label: 'N', colorHint: '#9ca3af' }
    ],
    required: [
      { a: 'L', b: 'A1', color: 'red' },
      { a: 'A2', b: 'I1', color: 'yellow' }, { a: 'A3', b: 'I2', color: 'yellow' },
      { a: 'I3', b: 'B1', color: 'yellow' }, { a: 'I4', b: 'B2', color: 'yellow' },
      { a: 'B3', b: 'BL', color: 'red' }, { a: 'N', b: 'BN', color: 'black' }
    ],
    forbidden: [['L', 'N'], ['BL', 'BN'], ['A2', 'N']],
    winMsg: "✅ Ustad! Ab 3 alag floor se ek hi staircase light ON/OFF hogi!"
  },

  // Level 43: Kitchen Trio (Fridge + Microwave + RO Purifier)
  {
    title: "Level 43: Kitchen Trio — Fridge, Microwave aur RO Purifier (teeno ko Earth zaroori).",
    parts: [
      { type: 'db', x: 14, y: 80, w: 70, h: 260, label: 'DB 20A' },
      { type: 'switch', x: 122, y: 35, w: 70, h: 75, label: 'FRDG SW' },
      { type: 'switch', x: 122, y: 145, w: 70, h: 75, label: 'MICRO SW' },
      { type: 'switch', x: 122, y: 255, w: 70, h: 75, label: 'RO SW' },
      { type: 'socket', x: 280, y: 20, w: 112, h: 112, label: 'FRIDGE' },
      { type: 'socket', x: 280, y: 148, w: 112, h: 112, label: 'MICROWAVE' },
      { type: 'socket', x: 280, y: 276, w: 112, h: 112, label: 'RO WATER' }
    ],
    terminals: [
      { id: 'L', x: 84, y: 130, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 84, y: 210, label: 'N', colorHint: '#9ca3af' },
      { id: 'E', x: 84, y: 290, label: 'E', colorHint: '#22c55e' },
      { id: 'F1', x: 122, y: 72, label: 'I', colorHint: '#ef4444' }, { id: 'F2', x: 192, y: 72, label: 'O', colorHint: '#ef4444' },
      { id: 'M1', x: 122, y: 182, label: 'I', colorHint: '#ef4444' }, { id: 'M2', x: 192, y: 182, label: 'O', colorHint: '#ef4444' },
      { id: 'R1', x: 122, y: 292, label: 'I', colorHint: '#ef4444' }, { id: 'R2', x: 192, y: 292, label: 'O', colorHint: '#ef4444' },
      { id: 'FL', x: 280, y: 48, label: 'L', colorHint: '#ef4444' }, { id: 'FN', x: 280, y: 78, label: 'N', colorHint: '#9ca3af' }, { id: 'FE', x: 280, y: 108, label: 'E', colorHint: '#22c55e' },
      { id: 'ML', x: 280, y: 176, label: 'L', colorHint: '#ef4444' }, { id: 'MN', x: 280, y: 206, label: 'N', colorHint: '#9ca3af' }, { id: 'ME', x: 280, y: 236, label: 'E', colorHint: '#22c55e' },
      { id: 'RL', x: 280, y: 304, label: 'L', colorHint: '#ef4444' }, { id: 'RN', x: 280, y: 334, label: 'N', colorHint: '#9ca3af' }, { id: 'RE', x: 280, y: 364, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'L', b: 'F1', color: 'red' }, { a: 'F2', b: 'FL', color: 'red' },
      { a: 'L', b: 'M1', color: 'red' }, { a: 'M2', b: 'ML', color: 'red' },
      { a: 'L', b: 'R1', color: 'red' }, { a: 'R2', b: 'RL', color: 'red' },
      { a: 'N', b: 'FN', color: 'black' }, { a: 'N', b: 'MN', color: 'black' }, { a: 'N', b: 'RN', color: 'black' },
      { a: 'E', b: 'FE', color: 'green' }, { a: 'E', b: 'ME', color: 'green' }, { a: 'E', b: 'RE', color: 'green' }
    ],
    forbidden: [['L', 'N'], ['L', 'E'], ['FL', 'FN'], ['ML', 'MN']],
    winMsg: "✅ Shabaash! Fridge, Microwave aur RO teeno Earthing ke saath ready!"
  },

  // Level 44: Water Pump + Overhead Tank Float Switch
  {
    title: "Level 44: Auto Water Pump — DB → Float Switch → Pump Motor (Tank full hone par auto OFF).",
    parts: [
      { type: 'db', x: 16, y: 100, w: 74, h: 220, label: 'DB 16A' },
      { type: 'switch', x: 135, y: 55, w: 80, h: 90, label: 'MAIN SW' },
      { type: 'switch', x: 135, y: 205, w: 80, h: 90, label: 'FLOAT SW' },
      { type: 'socket', x: 280, y: 115, w: 112, h: 190, label: 'WATER PUMP' }
    ],
    terminals: [
      { id: 'L', x: 90, y: 145, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 90, y: 215, label: 'N', colorHint: '#9ca3af' },
      { id: 'E', x: 90, y: 285, label: 'E', colorHint: '#22c55e' },
      { id: 'S1', x: 135, y: 100, label: 'IN', colorHint: '#ef4444' }, { id: 'S2', x: 215, y: 100, label: 'OUT', colorHint: '#ef4444' },
      { id: 'F1', x: 135, y: 250, label: 'IN', colorHint: '#ef4444' }, { id: 'F2', x: 215, y: 250, label: 'OUT', colorHint: '#ef4444' },
      { id: 'PL', x: 280, y: 155, label: 'L', colorHint: '#ef4444' },
      { id: 'PN', x: 280, y: 215, label: 'N', colorHint: '#9ca3af' },
      { id: 'PE', x: 280, y: 275, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'L', b: 'S1', color: 'red' },
      { a: 'S2', b: 'F1', color: 'red' },
      { a: 'F2', b: 'PL', color: 'red' },
      { a: 'N', b: 'PN', color: 'black' },
      { a: 'E', b: 'PE', color: 'green' }
    ],
    forbidden: [['L', 'N'], ['PL', 'PN'], ['L', 'E']],
    winMsg: "✅ Perfect! Ab Float Switch ke saath tanki kabhi overflow nahi hogi!"
  },

  // Level 45: Outdoor Gate Lights + Motion Sensor
  {
    title: "Level 45: Smart Gate Lights — Sensor se dono outdoor lights ek saath control karo.",
    parts: [
      { type: 'db', x: 16, y: 110, w: 72, h: 205, label: 'DB' },
      { type: 'switch', x: 125, y: 115, w: 78, h: 120, label: 'SENSOR' },
      { type: 'bulb', x: 280, y: 40, w: 102, h: 125, label: 'GATE LT 1' },
      { type: 'bulb', x: 280, y: 215, w: 102, h: 125, label: 'GATE LT 2' }
    ],
    terminals: [
      { id: 'L', x: 88, y: 155, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 88, y: 255, label: 'N', colorHint: '#9ca3af' },
      { id: 'SL', x: 125, y: 145, label: 'L', colorHint: '#ef4444' },
      { id: 'SN', x: 125, y: 205, label: 'N', colorHint: '#9ca3af' },
      { id: 'SO', x: 203, y: 175, label: 'OUT', colorHint: '#ef4444' },
      { id: 'L1', x: 280, y: 80, label: 'L', colorHint: '#ef4444' }, { id: 'N1', x: 280, y: 130, label: 'N', colorHint: '#9ca3af' },
      { id: 'L2', x: 280, y: 255, label: 'L', colorHint: '#ef4444' }, { id: 'N2', x: 280, y: 305, label: 'N', colorHint: '#9ca3af' }
    ],
    required: [
      { a: 'L', b: 'SL', color: 'red' }, { a: 'N', b: 'SN', color: 'black' },
      { a: 'SO', b: 'L1', color: 'red' }, { a: 'L1', b: 'L2', color: 'red' },
      { a: 'N', b: 'N1', color: 'black' }, { a: 'N1', b: 'N2', color: 'black' }
    ],
    forbidden: [['L', 'N'], ['L1', 'N1'], ['L2', 'N2']],
    winMsg: "✅ Smart Home Expert! Motion Sensor se dono Gate Lights chalengi!"
  },

  // Level 46: TV Unit + Soundbar + Set-Top Box (Inverter Backup)
  {
    title: "Level 46: Living Room TV Unit — Teeno points ko Inverter (Yellow) + Neutral do, TV aur Soundbar ko Earth bhi.",
    parts: [
      { type: 'db', x: 14, y: 90, w: 72, h: 245, label: 'INV DB' },
      { type: 'switch', x: 122, y: 145, w: 74, h: 110, label: 'UNIT SW' },
      { type: 'socket', x: 280, y: 30, w: 112, h: 105, label: 'SMART TV' },
      { type: 'socket', x: 280, y: 155, w: 112, h: 105, label: 'SOUNDBAR' },
      { type: 'socket', x: 280, y: 280, w: 112, h: 105, label: 'SET-TOP' }
    ],
    terminals: [
      { id: 'INV', x: 86, y: 135, label: 'INV', colorHint: '#facc15' },
      { id: 'N', x: 86, y: 215, label: 'N', colorHint: '#9ca3af' },
      { id: 'E', x: 86, y: 295, label: 'E', colorHint: '#22c55e' },
      { id: 'S1', x: 122, y: 200, label: 'IN', colorHint: '#facc15' },
      { id: 'S2', x: 196, y: 200, label: 'OUT', colorHint: '#facc15' },
      { id: 'TL', x: 280, y: 58, label: 'INV', colorHint: '#facc15' }, { id: 'TN', x: 280, y: 88, label: 'N', colorHint: '#9ca3af' }, { id: 'TE', x: 280, y: 118, label: 'E', colorHint: '#22c55e' },
      { id: 'BL', x: 280, y: 183, label: 'INV', colorHint: '#facc15' }, { id: 'BN', x: 280, y: 213, label: 'N', colorHint: '#9ca3af' }, { id: 'BE', x: 280, y: 243, label: 'E', colorHint: '#22c55e' },
      { id: 'CL', x: 280, y: 308, label: 'INV', colorHint: '#facc15' }, { id: 'CN', x: 280, y: 338, label: 'N', colorHint: '#9ca3af' }
    ],
    required: [
      { a: 'INV', b: 'S1', color: 'yellow' },
      { a: 'S2', b: 'TL', color: 'yellow' }, { a: 'S2', b: 'BL', color: 'yellow' }, { a: 'S2', b: 'CL', color: 'yellow' },
      { a: 'N', b: 'TN', color: 'black' }, { a: 'N', b: 'BN', color: 'black' }, { a: 'N', b: 'CN', color: 'black' },
      { a: 'E', b: 'TE', color: 'green' }, { a: 'E', b: 'BE', color: 'green' }
    ],
    forbidden: [['INV', 'N'], ['TL', 'TN'], ['BL', 'BN']],
    winMsg: "✅ Shandaar! Light jane par bhi TV aur WiFi/Set-top chalta rahega!"
  },

  // Level 47: Master Bedside Dual Control (Fan + Light 2-Way)
  {
    title: "Level 47: Bedside Master Control — Night Lamp + Ceiling Light dono 1 Switch se.",
    parts: [
      { type: 'db', x: 16, y: 110, w: 72, h: 205, label: 'DB' },
      { type: 'switch', x: 125, y: 55, w: 78, h: 85, label: 'DOOR SW' },
      { type: 'switch', x: 125, y: 220, w: 78, h: 85, label: 'BED SW' },
      { type: 'bulb', x: 280, y: 40, w: 100, h: 125, label: 'CEILING LT' },
      { type: 'bulb', x: 280, y: 215, w: 100, h: 125, label: 'NIGHT LAMP' }
    ],
    terminals: [
      { id: 'L', x: 88, y: 155, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 88, y: 255, label: 'N', colorHint: '#9ca3af' },
      { id: 'D1', x: 125, y: 98, label: 'I', colorHint: '#ef4444' }, { id: 'D2', x: 203, y: 98, label: 'O', colorHint: '#ef4444' },
      { id: 'B1', x: 125, y: 262, label: 'I', colorHint: '#ef4444' }, { id: 'B2', x: 203, y: 262, label: 'O', colorHint: '#ef4444' },
      { id: 'CL', x: 280, y: 80, label: 'L', colorHint: '#ef4444' }, { id: 'CN', x: 280, y: 130, label: 'N', colorHint: '#9ca3af' },
      { id: 'NL', x: 280, y: 255, label: 'L', colorHint: '#ef4444' }, { id: 'NN', x: 280, y: 305, label: 'N', colorHint: '#9ca3af' }
    ],
    required: [
      { a: 'L', b: 'D1', color: 'red' }, { a: 'D2', b: 'CL', color: 'red' },
      { a: 'L', b: 'B1', color: 'red' }, { a: 'B2', b: 'NL', color: 'red' },
      { a: 'N', b: 'CN', color: 'black' }, { a: 'N', b: 'NN', color: 'black' }
    ],
    forbidden: [['L', 'N'], ['CL', 'CN'], ['NL', 'NN']],
    winMsg: "✅ Comfortable & Safe! Bedroom Door aur Bedside wiring complete!"
  },

  // Level 48: Balcony Area (Waterproof Socket + Wall Light + Exhaust)
  {
    title: "Level 48: Balcony Wiring — Waterproof Socket (Earth) + Wall Light (Switch).",
    parts: [
      { type: 'db', x: 16, y: 95, w: 74, h: 235, label: 'ELCB DB' },
      { type: 'switch', x: 130, y: 55, w: 78, h: 85, label: 'LT SW' },
      { type: 'bulb', x: 280, y: 35, w: 108, h: 125, label: 'WALL LT' },
      { type: 'switch', x: 130, y: 220, w: 78, h: 85, label: 'WP SW' },
      { type: 'socket', x: 280, y: 195, w: 112, h: 165, label: 'WP SOCKET' }
    ],
    terminals: [
      { id: 'L', x: 90, y: 140, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 90, y: 215, label: 'N', colorHint: '#9ca3af' },
      { id: 'E', x: 90, y: 290, label: 'E', colorHint: '#22c55e' },
      { id: 'S1', x: 130, y: 98, label: 'I', colorHint: '#ef4444' }, { id: 'S2', x: 208, y: 98, label: 'O', colorHint: '#ef4444' },
      { id: 'LL', x: 280, y: 78, label: 'L', colorHint: '#ef4444' }, { id: 'LN', x: 280, y: 130, label: 'N', colorHint: '#9ca3af' },
      { id: 'W1', x: 130, y: 262, label: 'I', colorHint: '#ef4444' }, { id: 'W2', x: 208, y: 262, label: 'O', colorHint: '#ef4444' },
      { id: 'WL', x: 280, y: 230, label: 'L', colorHint: '#ef4444' }, { id: 'WN', x: 280, y: 278, label: 'N', colorHint: '#9ca3af' }, { id: 'WE', x: 280, y: 325, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'L', b: 'S1', color: 'red' }, { a: 'S2', b: 'LL', color: 'red' },
      { a: 'L', b: 'W1', color: 'red' }, { a: 'W2', b: 'WL', color: 'red' },
      { a: 'N', b: 'LN', color: 'black' }, { a: 'N', b: 'WN', color: 'black' },
      { a: 'E', b: 'WE', color: 'green' }
    ],
    forbidden: [['L', 'N'], ['L', 'E'], ['WL', 'WN']],
    winMsg: "✅ Shabaash! Outdoor Balcony point barish aur shock se bilkul safe hai!"
  },

  // Level 49: Dual Split AC with Separate DP Switches
  {
    title: "Level 49: Dual AC Circuit — AC-1 aur AC-2 dono ko alag-alag DP Switch + Earth do.",
    parts: [
      { type: 'db', x: 14, y: 80, w: 72, h: 260, label: 'DB 32A' },
      { type: 'switch', x: 122, y: 40, w: 78, h: 120, label: 'AC1 DP' },
      { type: 'switch', x: 122, y: 220, w: 78, h: 120, label: 'AC2 DP' },
      { type: 'socket', x: 280, y: 30, w: 112, h: 140, label: 'AC 1 (HALL)' },
      { type: 'socket', x: 280, y: 210, w: 112, h: 140, label: 'AC 2 (BED)' }
    ],
    terminals: [
      { id: 'L', x: 86, y: 125, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 86, y: 210, label: 'N', colorHint: '#9ca3af' },
      { id: 'E', x: 86, y: 295, label: 'E', colorHint: '#22c55e' },
      { id: 'A1I', x: 122, y: 72, label: 'L-I', colorHint: '#ef4444' }, { id: 'A1O', x: 200, y: 72, label: 'L-O', colorHint: '#ef4444' },
      { id: 'A1NI', x: 122, y: 125, label: 'N-I', colorHint: '#9ca3af' }, { id: 'A1NO', x: 200, y: 125, label: 'N-O', colorHint: '#9ca3af' },
      { id: 'A2I', x: 122, y: 252, label: 'L-I', colorHint: '#ef4444' }, { id: 'A2O', x: 200, y: 252, label: 'L-O', colorHint: '#ef4444' },
      { id: 'A2NI', x: 122, y: 305, label: 'N-I', colorHint: '#9ca3af' }, { id: 'A2NO', x: 200, y: 305, label: 'N-O', colorHint: '#9ca3af' },
      { id: 'L1', x: 280, y: 65, label: 'L', colorHint: '#ef4444' }, { id: 'N1', x: 280, y: 100, label: 'N', colorHint: '#9ca3af' }, { id: 'E1', x: 280, y: 135, label: 'E', colorHint: '#22c55e' },
      { id: 'L2', x: 280, y: 245, label: 'L', colorHint: '#ef4444' }, { id: 'N2', x: 280, y: 280, label: 'N', colorHint: '#9ca3af' }, { id: 'E2', x: 280, y: 315, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'L', b: 'A1I', color: 'red' }, { a: 'A1O', b: 'L1', color: 'red' },
      { a: 'N', b: 'A1NI', color: 'black' }, { a: 'A1NO', b: 'N1', color: 'black' },
      { a: 'E', b: 'E1', color: 'green' },
      { a: 'L', b: 'A2I', color: 'red' }, { a: 'A2O', b: 'L2', color: 'red' },
      { a: 'N', b: 'A2NI', color: 'black' }, { a: 'A2NO', b: 'N2', color: 'black' },
      { a: 'E', b: 'E2', color: 'green' }
    ],
    forbidden: [['L', 'N'], ['L', 'E'], ['L1', 'N1'], ['L2', 'N2']],
    winMsg: "✅ Pro Electrician! Dono ACs alag DP switches se safely controlled hain!"
  },

  // Level 50: Residential Grand Finale — Full House Main DB
  {
    title: "Level 50 (FINALE): Full House DB — Lighting (INV), Power Sockets (Main), aur Heavy AC/Geyser (DP)!",
    parts: [
      { type: 'db', x: 14, y: 65, w: 76, h: 290, label: 'HOUSE DB' },
      { type: 'switch', x: 125, y: 35, w: 76, h: 78, label: 'LT SW' },
      { type: 'bulb', x: 280, y: 25, w: 112, h: 100, label: 'HALL LIGHT' },
      { type: 'socket', x: 280, y: 150, w: 112, h: 110, label: 'SOCKETS' },
      { type: 'switch', x: 125, y: 245, w: 78, h: 115, label: 'MAIN DP' },
      { type: 'socket', x: 280, y: 280, w: 112, h: 110, label: 'AC/GEYSER' }
    ],
    terminals: [
      { id: 'L', x: 90, y: 110, label: 'L', colorHint: '#ef4444' },
      { id: 'INV', x: 90, y: 161, label: 'INV', colorHint: '#facc15' },
      { id: 'N', x: 90, y: 212, label: 'N', colorHint: '#9ca3af' },
      { id: 'NI', x: 90, y: 264, label: 'N-INV', colorHint: '#9ca3af' },
      { id: 'E', x: 90, y: 315, label: 'E', colorHint: '#22c55e' },
      { id: 'S1', x: 125, y: 74, label: 'I', colorHint: '#facc15' }, { id: 'S2', x: 201, y: 74, label: 'O', colorHint: '#facc15' },
      { id: 'HL', x: 280, y: 55, label: 'INV', colorHint: '#facc15' }, { id: 'HN', x: 280, y: 95, label: 'N', colorHint: '#9ca3af' },
      { id: 'SL', x: 280, y: 178, label: 'L', colorHint: '#ef4444' }, { id: 'SN', x: 280, y: 208, label: 'N', colorHint: '#9ca3af' }, { id: 'SE', x: 280, y: 238, label: 'E', colorHint: '#22c55e' },
      { id: 'D1', x: 125, y: 275, label: 'L-I', colorHint: '#ef4444' }, { id: 'D2', x: 203, y: 275, label: 'L-O', colorHint: '#ef4444' },
      { id: 'DN1', x: 125, y: 330, label: 'N-I', colorHint: '#9ca3af' }, { id: 'DN2', x: 203, y: 330, label: 'N-O', colorHint: '#9ca3af' },
      { id: 'AL', x: 280, y: 308, label: 'L', colorHint: '#ef4444' }, { id: 'AN', x: 280, y: 338, label: 'N', colorHint: '#9ca3af' }, { id: 'AE', x: 280, y: 368, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'INV', b: 'S1', color: 'yellow' },
      { a: 'S2', b: 'HL', color: 'yellow' },
      { a: 'L', b: 'SL', color: 'red' },
      { a: 'L', b: 'D1', color: 'red' },
      { a: 'D2', b: 'AL', color: 'red' },
      { a: 'NI', b: 'HN', color: 'black' },
      { a: 'N', b: 'SN', color: 'black' },
      { a: 'N', b: 'DN1', color: 'black' },
      { a: 'DN2', b: 'AN', color: 'black' },
      { a: 'E', b: 'SE', color: 'green' },
      { a: 'E', b: 'AE', color: 'green' }
    ],
    forbidden: [['N', 'NI'], ['L', 'INV'], ['L', 'N'], ['L', 'E'], ['SL', 'SN'], ['AL', 'AN']],
    winMsg: "🏆 MUBARAK HO! Aapne Level 50 (Residential Master) poora kar liya! Ab Industrial 3-Phase / Motor / Star-Delta shuru hoga!"
  },
  
  // Level 51: 3-Phase DB Balancing (R-Y-B + Neutral + Earth)
  {
    title: "Level 51: 3-Phase Main DB — 3 alag floor loads ko R (Red), Y (Yellow), aur B (Blue) phase par balance karo!",
    parts: [
      { type: 'db', x: 14, y: 65, w: 76, h: 290, label: '3-PH DB' },
      { type: 'bulb', x: 275, y: 20, w: 115, h: 110, label: 'FLOOR 1 (R)' },
      { type: 'bulb', x: 275, y: 155, w: 115, h: 110, label: 'FLOOR 2 (Y)' },
      { type: 'bulb', x: 275, y: 290, w: 115, h: 110, label: 'FLOOR 3 (B)' }
    ],
    terminals: [
      { id: 'R', x: 90, y: 110, label: 'R', colorHint: '#ef4444' },
      { id: 'Y', x: 90, y: 165, label: 'Y', colorHint: '#facc15' },
      { id: 'B', x: 90, y: 220, label: 'B', colorHint: '#3b82f6' },
      { id: 'N', x: 90, y: 280, label: 'N', colorHint: '#9ca3af' },
      { id: 'R1', x: 275, y: 55, label: 'R', colorHint: '#ef4444' },
      { id: 'N1', x: 275, y: 95, label: 'N', colorHint: '#9ca3af' },
      { id: 'Y2', x: 275, y: 190, label: 'Y', colorHint: '#facc15' },
      { id: 'N2', x: 275, y: 230, label: 'N', colorHint: '#9ca3af' },
      { id: 'B3', x: 275, y: 325, label: 'B', colorHint: '#3b82f6' },
      { id: 'N3', x: 275, y: 365, label: 'N', colorHint: '#9ca3af' }
    ],
    required: [
      { a: 'R', b: 'R1', color: 'red' },
      { a: 'Y', b: 'Y2', color: 'yellow' },
      { a: 'B', b: 'B3', color: 'blue' },
      { a: 'N', b: 'N1', color: 'black' },
      { a: 'N', b: 'N2', color: 'black' },
      { a: 'N', b: 'N3', color: 'black' }
    ],
    forbidden: [['R', 'Y'], ['Y', 'B'], ['R', 'B'], ['R', 'N'], ['B', 'N']],
    winMsg: "✅ Shabaash! Teeno floors R-Y-B phase par bilkul barabar balance ho gaye!"
  },

  // Level 52: 3-Phase R-Y-B Pilot Indicator Lamps
  {
    title: "Level 52: Panel Indication — R, Y, B teenon Pilot Lamps ko unke phase aur common Neutral se jodo.",
    parts: [
      { type: 'db', x: 14, y: 80, w: 74, h: 260, label: 'MCCB IN' },
      { type: 'lamp', x: 280, y: 35, w: 105, h: 100, label: 'LAMP (R)' },
      { type: 'lamp', x: 280, y: 160, w: 105, h: 100, label: 'LAMP (Y)' },
      { type: 'lamp', x: 280, y: 285, w: 105, h: 100, label: 'LAMP (B)' }
    ],
    terminals: [
      { id: 'R', x: 88, y: 120, label: 'R', colorHint: '#ef4444' },
      { id: 'Y', x: 88, y: 175, label: 'Y', colorHint: '#facc15' },
      { id: 'B', x: 88, y: 230, label: 'B', colorHint: '#3b82f6' },
      { id: 'N', x: 88, y: 295, label: 'N', colorHint: '#9ca3af' },
      { id: 'LR', x: 280, y: 70, label: 'R', colorHint: '#ef4444' }, { id: 'NR', x: 280, y: 105, label: 'N', colorHint: '#9ca3af' },
      { id: 'LY', x: 280, y: 195, label: 'Y', colorHint: '#facc15' }, { id: 'NY', x: 280, y: 230, label: 'N', colorHint: '#9ca3af' },
      { id: 'LB', x: 280, y: 320, label: 'B', colorHint: '#3b82f6' }, { id: 'NB', x: 280, y: 355, label: 'N', colorHint: '#9ca3af' }
    ],
    required: [
      { a: 'R', b: 'LR', color: 'red' },
      { a: 'Y', b: 'LY', color: 'yellow' },
      { a: 'B', b: 'LB', color: 'blue' },
      { a: 'N', b: 'NR', color: 'black' },
      { a: 'N', b: 'NY', color: 'black' },
      { a: 'N', b: 'NB', color: 'black' }
    ],
    forbidden: [['R', 'Y'], ['Y', 'B'], ['R', 'N'], ['Y', 'N'], ['B', 'N']],
    winMsg: "✅ Zabardast! Panel ke R-Y-B teenon indication lamps ON ho gaye!"
  },

  // Level 53: Contactor Coil Wiring (A1 / A2)
  {
    title: "Level 53: Contactor Control — Switch se Contactor Coil (A1) ko Phase aur (A2) ko Neutral do.",
    parts: [
      { type: 'db', x: 16, y: 110, w: 72, h: 205, label: 'CTRL MCB' },
      { type: 'switch', x: 130, y: 65, w: 76, h: 85, label: 'CTRL SW' },
      { type: 'contactor', x: 265, y: 120, w: 120, h: 165, label: 'CONTACTOR' }
    ],
    terminals: [
      { id: 'L', x: 88, y: 155, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 88, y: 255, label: 'N', colorHint: '#9ca3af' },
      { id: 'S1', x: 130, y: 108, label: 'IN', colorHint: '#ef4444' },
      { id: 'S2', x: 206, y: 108, label: 'OUT', colorHint: '#ef4444' },
      { id: 'A1', x: 265, y: 165, label: 'A1', colorHint: '#ef4444' },
      { id: 'A2', x: 265, y: 245, label: 'A2', colorHint: '#9ca3af' }
    ],
    required: [
      { a: 'L', b: 'S1', color: 'red' },
      { a: 'S2', b: 'A1', color: 'red' },
      { a: 'N', b: 'A2', color: 'black' }
    ],
    forbidden: [['L', 'N'], ['A1', 'A2'], ['S1', 'N']],
    winMsg: "✅ Perfect! Contactor Coil energize ho gayi (Click! ON)!"
  },

  // Level 54: 3-Phase Direct Motor Power Wiring
  {
    title: "Level 54: 3-Phase Motor Power — MCCB se seedha Motor ke U, V, W terminals par R-Y-B + Earth jodo.",
    parts: [
      { type: 'db', x: 16, y: 80, w: 76, h: 260, label: 'MCCB 3P' },
      { type: 'motor', x: 265, y: 100, w: 125, h: 215, label: '3~ MOTOR' }
    ],
    terminals: [
      { id: 'R', x: 92, y: 120, label: 'R', colorHint: '#ef4444' },
      { id: 'Y', x: 92, y: 180, label: 'Y', colorHint: '#facc15' },
      { id: 'B', x: 92, y: 240, label: 'B', colorHint: '#3b82f6' },
      { id: 'E', x: 92, y: 300, label: 'E', colorHint: '#22c55e' },
      { id: 'U', x: 265, y: 135, label: 'U', colorHint: '#ef4444' },
      { id: 'V', x: 265, y: 185, label: 'V', colorHint: '#facc15' },
      { id: 'W', x: 265, y: 235, label: 'W', colorHint: '#3b82f6' },
      { id: 'ME', x: 265, y: 285, label: 'E', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'R', b: 'U', color: 'red' },
      { a: 'Y', b: 'V', color: 'yellow' },
      { a: 'B', b: 'W', color: 'blue' },
      { a: 'E', b: 'ME', color: 'green' }
    ],
    forbidden: [['R', 'Y'], ['Y', 'B'], ['R', 'B'], ['R', 'E']],
    winMsg: "✅ Shandaar! 3-Phase Motor bina kisi phase fault ke ghoomne lagi!"
  },

  // Level 55: Contactor Power Path (MCCB → Contactor → 3-Phase Motor)
  {
    title: "Level 55: Motor Power Path — R-Y-B ko Contactor ke through Motor tak pahunchao.",
    parts: [
      { type: 'db', x: 12, y: 90, w: 68, h: 240, label: 'MCCB' },
      { type: 'contactor', x: 135, y: 95, w: 100, h: 225, label: 'KM1' },
      { type: 'motor', x: 285, y: 110, w: 115, h: 195, label: 'MOTOR' }
    ],
    terminals: [
      { id: 'R', x: 80, y: 135, label: 'R', colorHint: '#ef4444' },
      { id: 'Y', x: 80, y: 205, label: 'Y', colorHint: '#facc15' },
      { id: 'B', x: 80, y: 275, label: 'B', colorHint: '#3b82f6' },
      { id: 'L1', x: 135, y: 135, label: 'L1', colorHint: '#ef4444' }, { id: 'T1', x: 235, y: 135, label: 'T1', colorHint: '#ef4444' },
      { id: 'L2', x: 135, y: 205, label: 'L2', colorHint: '#facc15' }, { id: 'T2', x: 235, y: 205, label: 'T2', colorHint: '#facc15' },
      { id: 'L3', x: 135, y: 275, label: 'L3', colorHint: '#3b82f6' }, { id: 'T3', x: 235, y: 275, label: 'T3', colorHint: '#3b82f6' },
      { id: 'U', x: 285, y: 145, label: 'U', colorHint: '#ef4444' },
      { id: 'V', x: 285, y: 205, label: 'V', colorHint: '#facc15' },
      { id: 'W', x: 285, y: 265, label: 'W', colorHint: '#3b82f6' }
    ],
    required: [
      { a: 'R', b: 'L1', color: 'red' }, { a: 'T1', b: 'U', color: 'red' },
      { a: 'Y', b: 'L2', color: 'yellow' }, { a: 'T2', b: 'V', color: 'yellow' },
      { a: 'B', b: 'L3', color: 'blue' }, { a: 'T3', b: 'W', color: 'blue' }
    ],
    forbidden: [['L1', 'L2'], ['L2', 'L3'], ['T1', 'T2'], ['T2', 'T3']],
    winMsg: "✅ Ustad! Contactor se 3-Phase Motor power wiring ekdum tight hai!"
  },

  // Level 56: Start/Stop Push Button Control (Series)
  {
    title: "Level 56: Start/Stop Control — MCB → STOP (NC) → START (NO) → Contactor Coil (A1) + A2 Neutral.",
    parts: [
      { type: 'db', x: 12, y: 110, w: 66, h: 200, label: 'MCB' },
      { type: 'button', x: 112, y: 45, w: 72, h: 88, label: 'STOP' },
      { type: 'button', x: 210, y: 45, w: 72, h: 88, label: 'START' },
      { type: 'contactor', x: 275, y: 195, w: 120, h: 165, label: 'COIL' }
    ],
    terminals: [
      { id: 'L', x: 78, y: 155, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 78, y: 255, label: 'N', colorHint: '#9ca3af' },
      { id: 'NC1', x: 112, y: 90, label: '1', colorHint: '#ef4444' }, { id: 'NC2', x: 184, y: 90, label: '2', colorHint: '#ef4444' },
      { id: 'NO1', x: 210, y: 90, label: '3', colorHint: '#ef4444' }, { id: 'NO2', x: 282, y: 90, label: '4', colorHint: '#ef4444' },
      { id: 'A1', x: 275, y: 240, label: 'A1', colorHint: '#ef4444' },
      { id: 'A2', x: 275, y: 315, label: 'A2', colorHint: '#9ca3af' }
    ],
    required: [
      { a: 'L', b: 'NC1', color: 'red' },
      { a: 'NC2', b: 'NO1', color: 'red' },
      { a: 'NO2', b: 'A1', color: 'red' },
      { a: 'N', b: 'A2', color: 'black' }
    ],
    forbidden: [['L', 'N'], ['A1', 'A2'], ['NC1', 'N']],
    winMsg: "✅ Shabaash! Start/Stop Push Button ki series control wiring perfect hai!"
  },

  // Level 57: Contactor Holding Circuit (Latching with NO Aux)
  {
    "title": "Level 57: Holding Circuit — START button ke parallel mein Contactor ka NO (13-14) contact jodo!",
    "parts": [
      {
        "type": "button",
        "x": 20,
        "y": 50,
        "w": 74,
        "h": 88,
        "label": "STOP"
      },
      {
        "type": "button",
        "x": 145,
        "y": 50,
        "w": 74,
        "h": 88,
        "label": "START"
      },
      {
        "type": "contactor",
        "x": 265,
        "y": 120,
        "w": 130,
        "h": 210,
        "label": "KM1 + NO"
      },
      {
        "type": "device",
        "x": 18,
        "y": 212,
        "w": 84,
        "h": 120,
        "label": "SUPPLY",
        "icon": ""
      }
    ],
    "terminals": [
      {
        "id": "P",
        "x": 60,
        "y": 250,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "L",
        "x": 20,
        "y": 95,
        "label": "1",
        "colorHint": "#ef4444"
      },
      {
        "id": "NC2",
        "x": 94,
        "y": 95,
        "label": "2",
        "colorHint": "#ef4444"
      },
      {
        "id": "NO1",
        "x": 145,
        "y": 95,
        "label": "3",
        "colorHint": "#ef4444"
      },
      {
        "id": "NO2",
        "x": 219,
        "y": 95,
        "label": "4",
        "colorHint": "#ef4444"
      },
      {
        "id": "K13",
        "x": 265,
        "y": 155,
        "label": "13",
        "colorHint": "#ef4444"
      },
      {
        "id": "K14",
        "x": 265,
        "y": 205,
        "label": "14",
        "colorHint": "#ef4444"
      },
      {
        "id": "A1",
        "x": 265,
        "y": 260,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "A2",
        "x": 265,
        "y": 310,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "N",
        "x": 60,
        "y": 310,
        "label": "N",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "P",
        "b": "L",
        "color": "red"
      },
      {
        "a": "NC2",
        "b": "NO1",
        "color": "red"
      },
      {
        "a": "NO2",
        "b": "A1",
        "color": "red"
      },
      {
        "a": "NO1",
        "b": "K13",
        "color": "red"
      },
      {
        "a": "NO2",
        "b": "K14",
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
        "P",
        "N"
      ],
      [
        "A1",
        "A2"
      ],
      [
        "L",
        "N"
      ],
      [
        "K13",
        "N"
      ]
    ],
    "winMsg": "🔥 ASLI ELECTRICIAN! Holding (Latching) ban gayi — button chhodne par bhi motor chalti rahegi!"
  },

  // Level 58: Overload Relay (OLR) Trip Safety
  {
    title: "Level 58: OLR Protection — Phase ko OLR (95-96 NC) se guzaro taaki overload par Coil cut ho!",
    parts: [
      { type: 'db', x: 14, y: 110, w: 68, h: 200, label: 'MCB' },
      { type: 'olr', x: 130, y: 95, w: 92, h: 175, label: 'OLR RELAY' },
      { type: 'contactor', x: 275, y: 120, w: 115, h: 175, label: 'KM1 COIL' }
    ],
    terminals: [
      { id: 'L', x: 82, y: 150, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 82, y: 260, label: 'N', colorHint: '#9ca3af' },
      { id: 'C95', x: 130, y: 150, label: '95', colorHint: '#ef4444' },
      { id: 'C96', x: 222, y: 150, label: '96', colorHint: '#ef4444' },
      { id: 'A1', x: 275, y: 165, label: 'A1', colorHint: '#ef4444' },
      { id: 'A2', x: 275, y: 255, label: 'A2', colorHint: '#9ca3af' }
    ],
    required: [
      { a: 'L', b: 'C95', color: 'red' },
      { a: 'C96', b: 'A1', color: 'red' },
      { a: 'N', b: 'A2', color: 'black' }
    ],
    forbidden: [['L', 'N'], ['A1', 'A2'], ['C95', 'N']],
    winMsg: "✅ Safe Design! Ab motor overload hone par OLR turant supply cut kar dega!"
  },

  // Level 59: Overload Trip Lamp (OLR 97-98 NO)
  {
    title: "Level 59: Trip Indication — OLR ke NO (97-98) se Fault Lamp jodo taaki trip par light jale!",
    parts: [
      { type: 'db', x: 14, y: 110, w: 68, h: 200, label: 'MCB' },
      { type: 'olr', x: 130, y: 95, w: 92, h: 175, label: 'OLR NO' },
      { type: 'lamp', x: 280, y: 130, w: 105, h: 150, label: 'TRIP (R)' }
    ],
    terminals: [
      { id: 'L', x: 82, y: 150, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 82, y: 260, label: 'N', colorHint: '#9ca3af' },
      { id: 'C97', x: 130, y: 215, label: '97', colorHint: '#ef4444' },
      { id: 'C98', x: 222, y: 215, label: '98', colorHint: '#ef4444' },
      { id: 'LL', x: 280, y: 175, label: 'L', colorHint: '#ef4444' },
      { id: 'LN', x: 280, y: 245, label: 'N', colorHint: '#9ca3af' }
    ],
    required: [
      { a: 'L', b: 'C97', color: 'red' },
      { a: 'C98', b: 'LL', color: 'red' },
      { a: 'N', b: 'LN', color: 'black' }
    ],
    forbidden: [['L', 'N'], ['LL', 'LN'], ['C97', 'N']],
    winMsg: "✅ Smart Panel! Trip aate hi Red Fault Lamp turant warn karega!"
  },

  // Level 60: 5-Pin Industrial 3-Phase Socket (R-Y-B-N-E)
  {
    title: "Level 60: Industrial 5-Pin Socket — R, Y, B, Neutral aur Earth sabhi 5 wires sahi lagao!",
    parts: [
      { type: 'db', x: 14, y: 65, w: 76, h: 290, label: 'TPN MCCB' },
      { type: 'socket', x: 265, y: 65, w: 130, h: 290, label: '5-PIN 63A' }
    ],
    terminals: [
      { id: 'R', x: 90, y: 105, label: 'R', colorHint: '#ef4444' },
      { id: 'Y', x: 90, y: 158, label: 'Y', colorHint: '#facc15' },
      { id: 'B', x: 90, y: 210, label: 'B', colorHint: '#3b82f6' },
      { id: 'N', x: 90, y: 262, label: 'N', colorHint: '#9ca3af' },
      { id: 'E', x: 90, y: 315, label: 'E', colorHint: '#22c55e' },
      { id: 'SR', x: 265, y: 105, label: 'L1', colorHint: '#ef4444' },
      { id: 'SY', x: 265, y: 158, label: 'L2', colorHint: '#facc15' },
      { id: 'SB', x: 265, y: 210, label: 'L3', colorHint: '#3b82f6' },
      { id: 'SN', x: 265, y: 262, label: 'N', colorHint: '#9ca3af' },
      { id: 'SE', x: 265, y: 315, label: 'PE', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'R', b: 'SR', color: 'red' },
      { a: 'Y', b: 'SY', color: 'yellow' },
      { a: 'B', b: 'SB', color: 'blue' },
      { a: 'N', b: 'SN', color: 'black' },
      { a: 'E', b: 'SE', color: 'green' }
    ],
    forbidden: [['R', 'Y'], ['Y', 'B'], ['R', 'N'], ['R', 'E'], ['B', 'N']],
    winMsg: "🏆 MUBARAK HO! Phase 1 (Level 60) poora hua! Ab DOL, Forward-Reverse aur Timer shuru hoga!"
  },
    // Level 61: DOL Starter (Power Wiring with OLR)
  {
    title: "Level 61: DOL Power — R-Y-B ko MCCB → Contactor (KM1) → OLR → 3~ Motor tak jodo.",
    parts: [
      { type: 'db', x: 10, y: 90, w: 62, h: 240, label: 'MCCB' },
      { type: 'contactor', x: 108, y: 90, w: 80, h: 240, label: 'KM1' },
      { type: 'olr', x: 215, y: 90, w: 72, h: 240, label: 'OLR' },
      { type: 'motor', x: 315, y: 110, w: 92, h: 200, label: 'MOTOR' }
    ],
    terminals: [
      { id: 'R', x: 72, y: 135, label: 'R', colorHint: '#ef4444' },
      { id: 'Y', x: 72, y: 205, label: 'Y', colorHint: '#facc15' },
      { id: 'B', x: 72, y: 275, label: 'B', colorHint: '#3b82f6' },
      { id: 'L1', x: 108, y: 135, label: 'L1', colorHint: '#ef4444' }, { id: 'T1', x: 188, y: 135, label: 'T1', colorHint: '#ef4444' },
      { id: 'L2', x: 108, y: 205, label: 'L2', colorHint: '#facc15' }, { id: 'T2', x: 188, y: 205, label: 'T2', colorHint: '#facc15' },
      { id: 'L3', x: 108, y: 275, label: 'L3', colorHint: '#3b82f6' }, { id: 'T3', x: 188, y: 275, label: 'T3', colorHint: '#3b82f6' },
      { id: 'O1', x: 215, y: 135, label: '1', colorHint: '#ef4444' }, { id: 'O2', x: 287, y: 135, label: '2', colorHint: '#ef4444' },
      { id: 'O3', x: 215, y: 205, label: '3', colorHint: '#facc15' }, { id: 'O4', x: 287, y: 205, label: '4', colorHint: '#facc15' },
      { id: 'O5', x: 215, y: 275, label: '5', colorHint: '#3b82f6' }, { id: 'O6', x: 287, y: 275, label: '6', colorHint: '#3b82f6' },
      { id: 'U', x: 315, y: 145, label: 'U', colorHint: '#ef4444' },
      { id: 'V', x: 315, y: 205, label: 'V', colorHint: '#facc15' },
      { id: 'W', x: 315, y: 265, label: 'W', colorHint: '#3b82f6' }
    ],
    required: [
      { a: 'R', b: 'L1', color: 'red' }, { a: 'T1', b: 'O1', color: 'red' }, { a: 'O2', b: 'U', color: 'red' },
      { a: 'Y', b: 'L2', color: 'yellow' }, { a: 'T2', b: 'O3', color: 'yellow' }, { a: 'O4', b: 'V', color: 'yellow' },
      { a: 'B', b: 'L3', color: 'blue' }, { a: 'T3', b: 'O5', color: 'blue' }, { a: 'O6', b: 'W', color: 'blue' }
    ],
    forbidden: [['L1', 'L2'], ['L2', 'L3'], ['O1', 'O3'], ['O3', 'O5']],
    winMsg: "✅ Shabaash! DOL Starter ki full 3-Phase Power path ekdum perfect hai!"
  },

  // Level 62: Full DOL Control Circuit (OLR + STOP + START + Coil)
  {
    title: "Level 62: DOL Control — MCB → OLR (95-96) → STOP → START → Coil A1 + Neutral A2.",
    parts: [
      { type: 'db', x: 10, y: 100, w: 60, h: 210, label: 'MCB' },
      { type: 'olr', x: 92, y: 45, w: 68, h: 110, label: 'OLR NC' },
      { type: 'button', x: 185, y: 45, w: 66, h: 90, label: 'STOP' },
      { type: 'button', x: 275, y: 45, w: 66, h: 90, label: 'START' },
      { type: 'contactor', x: 260, y: 200, w: 120, h: 155, label: 'KM1 COIL' }
    ],
    terminals: [
      { id: 'L', x: 70, y: 145, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 70, y: 260, label: 'N', colorHint: '#9ca3af' },
      { id: 'C95', x: 92, y: 95, label: '95', colorHint: '#ef4444' }, { id: 'C96', x: 160, y: 95, label: '96', colorHint: '#ef4444' },
      { id: 'NC1', x: 185, y: 90, label: '1', colorHint: '#ef4444' }, { id: 'NC2', x: 251, y: 90, label: '2', colorHint: '#ef4444' },
      { id: 'NO1', x: 275, y: 90, label: '3', colorHint: '#ef4444' }, { id: 'NO2', x: 341, y: 90, label: '4', colorHint: '#ef4444' },
      { id: 'A1', x: 260, y: 245, label: 'A1', colorHint: '#ef4444' },
      { id: 'A2', x: 260, y: 315, label: 'A2', colorHint: '#9ca3af' }
    ],
    required: [
      { a: 'L', b: 'C95', color: 'red' },
      { a: 'C96', b: 'NC1', color: 'red' },
      { a: 'NC2', b: 'NO1', color: 'red' },
      { a: 'NO2', b: 'A1', color: 'red' },
      { a: 'N', b: 'A2', color: 'black' }
    ],
    forbidden: [['L', 'N'], ['A1', 'A2'], ['C95', 'N']],
    winMsg: "✅ Zabardast! Complete DOL Control safety series ready hai!"
  },

  // Level 63: Remote Start/Stop Panel (2 Places Control)
  {
    "title": "Level 63: 2-Place Control — Local & Remote STOP series mein aur dono START parallel mein jodo!",
    "parts": [
      {
        "type": "button",
        "x": 16,
        "y": 40,
        "w": 72,
        "h": 85,
        "label": "STOP 1"
      },
      {
        "type": "button",
        "x": 112,
        "y": 40,
        "w": 72,
        "h": 85,
        "label": "STOP 2"
      },
      {
        "type": "button",
        "x": 215,
        "y": 30,
        "w": 76,
        "h": 85,
        "label": "START 1"
      },
      {
        "type": "button",
        "x": 215,
        "y": 145,
        "w": 76,
        "h": 85,
        "label": "START 2"
      },
      {
        "type": "contactor",
        "x": 310,
        "y": 225,
        "w": 92,
        "h": 135,
        "label": "KM1"
      },
      {
        "type": "device",
        "x": 18,
        "y": 212,
        "w": 84,
        "h": 120,
        "label": "SUPPLY",
        "icon": ""
      }
    ],
    "terminals": [
      {
        "id": "P",
        "x": 60,
        "y": 250,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "S1A",
        "x": 16,
        "y": 82,
        "label": "1",
        "colorHint": "#ef4444"
      },
      {
        "id": "S1B",
        "x": 88,
        "y": 82,
        "label": "2",
        "colorHint": "#ef4444"
      },
      {
        "id": "S2A",
        "x": 112,
        "y": 82,
        "label": "1",
        "colorHint": "#ef4444"
      },
      {
        "id": "S2B",
        "x": 184,
        "y": 82,
        "label": "2",
        "colorHint": "#ef4444"
      },
      {
        "id": "G1A",
        "x": 215,
        "y": 72,
        "label": "3",
        "colorHint": "#ef4444"
      },
      {
        "id": "G1B",
        "x": 291,
        "y": 72,
        "label": "4",
        "colorHint": "#ef4444"
      },
      {
        "id": "G2A",
        "x": 215,
        "y": 187,
        "label": "3",
        "colorHint": "#ef4444"
      },
      {
        "id": "G2B",
        "x": 291,
        "y": 187,
        "label": "4",
        "colorHint": "#ef4444"
      },
      {
        "id": "A1",
        "x": 310,
        "y": 265,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "A2",
        "x": 310,
        "y": 325,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "N",
        "x": 60,
        "y": 325,
        "label": "N",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "P",
        "b": "S1A",
        "color": "red"
      },
      {
        "a": "S1B",
        "b": "S2A",
        "color": "red"
      },
      {
        "a": "S2B",
        "b": "G1A",
        "color": "red"
      },
      {
        "a": "G1A",
        "b": "G2A",
        "color": "red"
      },
      {
        "a": "G1B",
        "b": "A1",
        "color": "red"
      },
      {
        "a": "G2B",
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
        "P",
        "N"
      ],
      [
        "A1",
        "A2"
      ],
      [
        "S1A",
        "N"
      ],
      [
        "G1A",
        "N"
      ]
    ],
    "winMsg": "✅ Smart Industrial Wiring! Ab motor machine ke paas se aur control room dono jagah se chalegi!"
  },

  // Level 64: Emergency Stop (E-Stop) Safety Loop
  {
    title: "Level 64: E-Stop Safety — Red Mushroom E-Stop button ko main control supply ke series mein lagao.",
    parts: [
      { type: 'db', x: 14, y: 110, w: 68, h: 200, label: 'CTRL' },
      { type: 'button', x: 125, y: 80, w: 84, h: 100, label: 'E-STOP' },
      { type: 'contactor', x: 265, y: 120, w: 120, h: 175, label: 'MAIN KM' }
    ],
    terminals: [
      { id: 'L', x: 82, y: 150, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 82, y: 260, label: 'N', colorHint: '#9ca3af' },
      { id: 'E1', x: 125, y: 130, label: 'NC1', colorHint: '#ef4444' },
      { id: 'E2', x: 209, y: 130, label: 'NC2', colorHint: '#ef4444' },
      { id: 'A1', x: 265, y: 165, label: 'A1', colorHint: '#ef4444' },
      { id: 'A2', x: 265, y: 255, label: 'A2', colorHint: '#9ca3af' }
    ],
    required: [
      { a: 'L', b: 'E1', color: 'red' },
      { a: 'E2', b: 'A1', color: 'red' },
      { a: 'N', b: 'A2', color: 'black' }
    ],
    forbidden: [['L', 'N'], ['A1', 'A2'], ['E1', 'N']],
    winMsg: "✅ Safety First! E-Stop dabate hi poora panel turant band ho jayega!"
  },

  // Level 65: Auto/Manual Selector Switch Control
  {
    "title": "Level 65: Auto/Manual Panel — Selector Switch se Coil ko AUTO (Timer) ya MANUAL (Button) par chalao.",
    "parts": [
      {
        "type": "switch",
        "x": 18,
        "y": 85,
        "w": 80,
        "h": 175,
        "label": "A/M SW"
      },
      {
        "type": "timer",
        "x": 145,
        "y": 40,
        "w": 90,
        "h": 115,
        "label": "AUTO TMR"
      },
      {
        "type": "button",
        "x": 145,
        "y": 195,
        "w": 90,
        "h": 95,
        "label": "MAN BTN"
      },
      {
        "type": "contactor",
        "x": 280,
        "y": 120,
        "w": 112,
        "h": 170,
        "label": "KM1"
      },
      {
        "type": "device",
        "x": 18,
        "y": 280,
        "w": 84,
        "h": 110,
        "label": "SUPPLY",
        "icon": ""
      }
    ],
    "terminals": [
      {
        "id": "P",
        "x": 60,
        "y": 322,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "CM",
        "x": 18,
        "y": 172,
        "label": "COM",
        "colorHint": "#ef4444"
      },
      {
        "id": "AU",
        "x": 98,
        "y": 125,
        "label": "AUTO",
        "colorHint": "#ef4444"
      },
      {
        "id": "MN",
        "x": 98,
        "y": 220,
        "label": "MAN",
        "colorHint": "#ef4444"
      },
      {
        "id": "T1",
        "x": 145,
        "y": 95,
        "label": "IN",
        "colorHint": "#ef4444"
      },
      {
        "id": "T2",
        "x": 235,
        "y": 95,
        "label": "OUT",
        "colorHint": "#ef4444"
      },
      {
        "id": "B1",
        "x": 145,
        "y": 242,
        "label": "IN",
        "colorHint": "#ef4444"
      },
      {
        "id": "B2",
        "x": 235,
        "y": 242,
        "label": "OUT",
        "colorHint": "#ef4444"
      },
      {
        "id": "A1",
        "x": 280,
        "y": 165,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "A2",
        "x": 280,
        "y": 255,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "N",
        "x": 60,
        "y": 362,
        "label": "N",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "P",
        "b": "CM",
        "color": "red"
      },
      {
        "a": "AU",
        "b": "T1",
        "color": "red"
      },
      {
        "a": "T2",
        "b": "A1",
        "color": "red"
      },
      {
        "a": "MN",
        "b": "B1",
        "color": "red"
      },
      {
        "a": "B2",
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
        "P",
        "N"
      ],
      [
        "AU",
        "MN"
      ],
      [
        "A1",
        "A2"
      ],
      [
        "AU",
        "N"
      ]
    ],
    "winMsg": "✅ Shandaar! Ab Panel Auto aur Manual dono mode mein smoothly kaam karega!"
  },

  // Level 66: Forward/Reverse Phase Swap (Power Wiring)
  {
    "title": "Level 66: Forward/Reverse — Motor ulta ghumane ke liye Reverse side me R aur Y phase swap karo! (U aur V par do rang: Forward aur Reverse ka phase)",
    "parts": [
      {
        "type": "contactor",
        "x": 18,
        "y": 40,
        "w": 96,
        "h": 155,
        "label": "FWD KM1"
      },
      {
        "type": "contactor",
        "x": 18,
        "y": 225,
        "w": 96,
        "h": 155,
        "label": "REV KM2"
      },
      {
        "type": "motor",
        "x": 270,
        "y": 105,
        "w": 120,
        "h": 205,
        "label": "3~ MOTOR"
      }
    ],
    "terminals": [
      {
        "id": "FR",
        "x": 114,
        "y": 75,
        "label": "R",
        "colorHint": "#ef4444"
      },
      {
        "id": "FY",
        "x": 114,
        "y": 118,
        "label": "Y",
        "colorHint": "#facc15"
      },
      {
        "id": "FB",
        "x": 114,
        "y": 160,
        "label": "B",
        "colorHint": "#3b82f6"
      },
      {
        "id": "RR",
        "x": 114,
        "y": 260,
        "label": "R",
        "colorHint": "#ef4444"
      },
      {
        "id": "RY",
        "x": 114,
        "y": 302,
        "label": "Y",
        "colorHint": "#facc15"
      },
      {
        "id": "RB",
        "x": 114,
        "y": 345,
        "label": "B",
        "colorHint": "#3b82f6"
      },
      {
        "id": "U",
        "x": 270,
        "y": 145,
        "label": "U",
        "colorHint": "#ef4444",
        "colorHint2": "#facc15"
      },
      {
        "id": "V",
        "x": 270,
        "y": 205,
        "label": "V",
        "colorHint": "#facc15",
        "colorHint2": "#ef4444"
      },
      {
        "id": "W",
        "x": 270,
        "y": 265,
        "label": "W",
        "colorHint": "#3b82f6"
      }
    ],
    "required": [
      {
        "a": "FR",
        "b": "U",
        "color": "red"
      },
      {
        "a": "FY",
        "b": "V",
        "color": "yellow"
      },
      {
        "a": "FB",
        "b": "W",
        "color": "blue"
      },
      {
        "a": "RR",
        "b": "V",
        "color": "red"
      },
      {
        "a": "RY",
        "b": "U",
        "color": "yellow"
      },
      {
        "a": "RB",
        "b": "W",
        "color": "blue"
      }
    ],
    "forbidden": [
      [
        "FR",
        "FY"
      ],
      [
        "FY",
        "FB"
      ],
      [
        "RR",
        "RY"
      ]
    ],
    "winMsg": "🔥 EXPERT MOVE! Do phase (R↔Y) swap karte hi Motor Reverse direction mein ghoomne lagi!"
  },

  // Level 67: Electrical Interlocking (FWD ↔ REV NC)
  {
    "title": "Level 67: Interlocking — L dono button tak do. KM1 coil ka supply KM2 (NC) se aur KM2 coil ka supply KM1 (NC) se guzaro!",
    "parts": [
      {
        "type": "button",
        "x": 14,
        "y": 60,
        "w": 68,
        "h": 85,
        "label": "FWD BTN"
      },
      {
        "type": "button",
        "x": 14,
        "y": 255,
        "w": 68,
        "h": 85,
        "label": "REV BTN"
      },
      {
        "type": "contactor",
        "x": 140,
        "y": 50,
        "w": 96,
        "h": 120,
        "label": "KM1 NC",
        "sub": "CONTACT"
      },
      {
        "type": "contactor",
        "x": 140,
        "y": 235,
        "w": 96,
        "h": 120,
        "label": "KM2 NC",
        "sub": "CONTACT"
      },
      {
        "type": "contactor",
        "x": 295,
        "y": 50,
        "w": 95,
        "h": 120,
        "label": "KM1 COIL"
      },
      {
        "type": "contactor",
        "x": 295,
        "y": 235,
        "w": 95,
        "h": 120,
        "label": "KM2 COIL"
      },
      {
        "type": "device",
        "x": 14,
        "y": 370,
        "w": 130,
        "h": 75,
        "label": "SUPPLY",
        "icon": ""
      }
    ],
    "terminals": [
      {
        "id": "A2F",
        "x": 295,
        "y": 145,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "A2R",
        "x": 295,
        "y": 330,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "N",
        "x": 108,
        "y": 420,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "FB",
        "x": 82,
        "y": 102,
        "label": "OUT",
        "colorHint": "#ef4444"
      },
      {
        "id": "RB",
        "x": 82,
        "y": 297,
        "label": "OUT",
        "colorHint": "#ef4444"
      },
      {
        "id": "K1I",
        "x": 140,
        "y": 110,
        "label": "NC1",
        "colorHint": "#ef4444"
      },
      {
        "id": "K1O",
        "x": 236,
        "y": 110,
        "label": "NC2",
        "colorHint": "#ef4444"
      },
      {
        "id": "K2I",
        "x": 140,
        "y": 295,
        "label": "NC1",
        "colorHint": "#ef4444"
      },
      {
        "id": "K2O",
        "x": 236,
        "y": 295,
        "label": "NC2",
        "colorHint": "#ef4444"
      },
      {
        "id": "A1F",
        "x": 295,
        "y": 110,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "A1R",
        "x": 295,
        "y": 295,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "L",
        "x": 48,
        "y": 420,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "FI",
        "x": 14,
        "y": 102,
        "label": "IN",
        "colorHint": "#ef4444"
      },
      {
        "id": "RI",
        "x": 14,
        "y": 297,
        "label": "IN",
        "colorHint": "#ef4444"
      }
    ],
    "required": [
      {
        "a": "L",
        "b": "RI",
        "color": "red"
      },
      {
        "a": "RI",
        "b": "FI",
        "color": "red"
      },
      {
        "a": "FB",
        "b": "K2I",
        "color": "red"
      },
      {
        "a": "K2O",
        "b": "A1F",
        "color": "red"
      },
      {
        "a": "RB",
        "b": "K1I",
        "color": "red"
      },
      {
        "a": "K1O",
        "b": "A1R",
        "color": "red"
      },
      {
        "a": "N",
        "b": "A2R",
        "color": "black"
      },
      {
        "a": "A2R",
        "b": "A2F",
        "color": "black"
      }
    ],
    "forbidden": [
      [
        "A1F",
        "A1R"
      ],
      [
        "FB",
        "A1R"
      ],
      [
        "RB",
        "A1F"
      ]
    ],
    "winMsg": "✅ Zero Short-Circuit! Electrical Interlocking se dono contactor ek saath kabhi ON nahi honge!",
    "h": 460
  },

  // Level 68: ON-Delay Timer Coil & Motor Start
  {
    title: "Level 68: ON-Delay Timer — Timer Coil (A1/A2) jodo aur uske NO (15-18) se Contactor chalu karo.",
    parts: [
      { type: 'db', x: 12, y: 110, w: 62, h: 200, label: 'MCB' },
      { type: 'timer', x: 125, y: 75, w: 96, h: 250, label: 'ON-DELAY' },
      { type: 'contactor', x: 278, y: 120, w: 115, h: 170, label: 'KM1 COIL' }
    ],
    terminals: [
      { id: 'L', x: 74, y: 150, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 74, y: 260, label: 'N', colorHint: '#9ca3af' },
      { id: 'TA1', x: 125, y: 120, label: 'A1', colorHint: '#ef4444' },
      { id: 'TA2', x: 125, y: 270, label: 'A2', colorHint: '#9ca3af' },
      { id: 'T15', x: 221, y: 140, label: '15', colorHint: '#ef4444' },
      { id: 'T18', x: 221, y: 220, label: '18', colorHint: '#ef4444' },
      { id: 'A1', x: 278, y: 165, label: 'A1', colorHint: '#ef4444' },
      { id: 'A2', x: 278, y: 255, label: 'A2', colorHint: '#9ca3af' }
    ],
    required: [
      { a: 'L', b: 'TA1', color: 'red' }, { a: 'N', b: 'TA2', color: 'black' },
      { a: 'L', b: 'T15', color: 'red' }, { a: 'T18', b: 'A1', color: 'red' },
      { a: 'N', b: 'A2', color: 'black' }
    ],
    forbidden: [['L', 'N'], ['TA1', 'TA2'], ['A1', 'A2']],
    winMsg: "✅ Shabaash! Timer set time ke baad Contactor ko automatically ON kar dega!"
  },

  // Level 69: OFF-Delay Timer Exhaust Fan
  {
    title: "Level 69: Cooling Fan Delay — Timer NC/NO se Exhaust Fan ko machine band hone ke baad bhi chalao.",
    parts: [
      { type: 'db', x: 14, y: 105, w: 66, h: 210, label: 'MCB' },
      { type: 'timer', x: 130, y: 80, w: 94, h: 240, label: 'OFF-DELAY' },
      { type: 'motor', x: 280, y: 115, w: 112, h: 185, label: 'EXH FAN' }
    ],
    terminals: [
      { id: 'L', x: 80, y: 150, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 80, y: 260, label: 'N', colorHint: '#9ca3af' },
      { id: 'TA1', x: 130, y: 130, label: 'A1', colorHint: '#ef4444' },
      { id: 'TA2', x: 130, y: 265, label: 'A2', colorHint: '#9ca3af' },
      { id: 'T15', x: 224, y: 150, label: '15', colorHint: '#ef4444' },
      { id: 'T18', x: 224, y: 225, label: '18', colorHint: '#ef4444' },
      { id: 'FL', x: 280, y: 170, label: 'L', colorHint: '#ef4444' },
      { id: 'FN', x: 280, y: 245, label: 'N', colorHint: '#9ca3af' }
    ],
    required: [
      { a: 'L', b: 'TA1', color: 'red' }, { a: 'N', b: 'TA2', color: 'black' },
      { a: 'L', b: 'T15', color: 'red' }, { a: 'T18', b: 'FL', color: 'red' },
      { a: 'N', b: 'FN', color: 'black' }
    ],
    forbidden: [['L', 'N'], ['FL', 'FN'], ['TA1', 'TA2']],
    winMsg: "✅ Smart Cooling! Machine band hone ke baad bhi fan panel ko thanda rakhega!"
  },

  // Level 70: Sequential Motor Start (Motor 1 → Motor 2)
  {
    title: "Level 70: Conveyor Sequence — Motor 1 (KM1) ke NO auxiliary (13-14) se Motor 2 (KM2) ko supply do.",
    parts: [
      { type: 'db', x: 12, y: 100, w: 62, h: 215, label: 'MCB' },
      { type: 'contactor', x: 118, y: 65, w: 96, h: 270, label: 'KM1 + NO' },
      { type: 'contactor', x: 275, y: 120, w: 112, h: 175, label: 'KM2' }
    ],
    terminals: [
      { id: 'L', x: 74, y: 140, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 74, y: 270, label: 'N', colorHint: '#9ca3af' },
      { id: 'A1', x: 118, y: 105, label: 'A1', colorHint: '#ef4444' },
      { id: 'A2', x: 118, y: 290, label: 'A2', colorHint: '#9ca3af' },
      { id: 'K13', x: 214, y: 145, label: '13', colorHint: '#ef4444' },
      { id: 'K14', x: 214, y: 225, label: '14', colorHint: '#ef4444' },
      { id: 'B1', x: 275, y: 165, label: 'A1', colorHint: '#ef4444' },
      { id: 'B2', x: 275, y: 255, label: 'A2', colorHint: '#9ca3af' }
    ],
    required: [
      { a: 'L', b: 'A1', color: 'red' }, { a: 'N', b: 'A2', color: 'black' },
      { a: 'L', b: 'K13', color: 'red' }, { a: 'K14', b: 'B1', color: 'red' },
      { a: 'N', b: 'B2', color: 'black' }
    ],
    forbidden: [['L', 'N'], ['A1', 'A2'], ['B1', 'B2']],
    winMsg: "✅ Shandaar! Ab Motor 2 tabhi chalegi jab Motor 1 already ON hogi!"
  },

  // Level 71: Star Connection Shorting Link (U2-V2-W2)
  {
    "title": "Level 71: Star Winding — Contactor ke T1-T2-T3 ko motor ke U2-V2-W2 se jodo, aur L1-L2-L3 ko Black link se short karo (Star point)!",
    "parts": [
      {
        "type": "contactor",
        "x": 18,
        "y": 70,
        "w": 96,
        "h": 270,
        "label": "STAR KM"
      },
      {
        "type": "motor",
        "x": 255,
        "y": 70,
        "w": 135,
        "h": 270,
        "label": "3~ WINDING"
      }
    ],
    "terminals": [
      {
        "id": "S1",
        "x": 114,
        "y": 120,
        "label": "T1",
        "colorHint": "#ef4444"
      },
      {
        "id": "S2",
        "x": 114,
        "y": 205,
        "label": "T2",
        "colorHint": "#facc15"
      },
      {
        "id": "S3",
        "x": 114,
        "y": 290,
        "label": "T3",
        "colorHint": "#3b82f6"
      },
      {
        "id": "U2",
        "x": 255,
        "y": 120,
        "label": "U2",
        "colorHint": "#ef4444"
      },
      {
        "id": "V2",
        "x": 255,
        "y": 205,
        "label": "V2",
        "colorHint": "#facc15"
      },
      {
        "id": "W2",
        "x": 255,
        "y": 290,
        "label": "W2",
        "colorHint": "#3b82f6"
      },
      {
        "id": "K1",
        "x": 18,
        "y": 120,
        "label": "L1",
        "colorHint": "#9ca3af"
      },
      {
        "id": "K2",
        "x": 18,
        "y": 205,
        "label": "L2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "K3",
        "x": 18,
        "y": 290,
        "label": "L3",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "K1",
        "b": "K2",
        "color": "black"
      },
      {
        "a": "K2",
        "b": "K3",
        "color": "black"
      },
      {
        "a": "S1",
        "b": "U2",
        "color": "red"
      },
      {
        "a": "S2",
        "b": "V2",
        "color": "yellow"
      },
      {
        "a": "S3",
        "b": "W2",
        "color": "blue"
      }
    ],
    "forbidden": [],
    "winMsg": "✅ Perfect Star Point! U2-V2-W2 short hote hi low starting current Star mode ready!"
  },

  // Level 72: Star-Delta Timer Switching (Star NC → Delta NO)
  {
    "title": "Level 72: Star-Delta Timer — Timer (A1/A2) aur COM (15) ko supply do, NC (16) se Star Coil aur NO (18) se Delta Coil jodo!",
    "parts": [
      {
        "type": "timer",
        "x": 18,
        "y": 90,
        "w": 105,
        "h": 230,
        "label": "S-D TIMER"
      },
      {
        "type": "contactor",
        "x": 265,
        "y": 45,
        "w": 120,
        "h": 135,
        "label": "STAR KM"
      },
      {
        "type": "contactor",
        "x": 265,
        "y": 225,
        "w": 120,
        "h": 135,
        "label": "DELTA KM"
      },
      {
        "type": "device",
        "x": 14,
        "y": 345,
        "w": 120,
        "h": 72,
        "label": "SUPPLY",
        "icon": ""
      }
    ],
    "terminals": [
      {
        "id": "C15",
        "x": 123,
        "y": 135,
        "label": "15 (COM)",
        "colorHint": "#ef4444"
      },
      {
        "id": "NC16",
        "x": 123,
        "y": 200,
        "label": "16 (NC)",
        "colorHint": "#ef4444"
      },
      {
        "id": "NO18",
        "x": 123,
        "y": 270,
        "label": "18 (NO)",
        "colorHint": "#ef4444"
      },
      {
        "id": "L",
        "x": 45,
        "y": 392,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "SA1",
        "x": 265,
        "y": 95,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "SA2",
        "x": 265,
        "y": 145,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "DA1",
        "x": 265,
        "y": 275,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "DA2",
        "x": 265,
        "y": 325,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "N",
        "x": 100,
        "y": 392,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "TA1",
        "x": 18,
        "y": 200,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "TA2",
        "x": 18,
        "y": 270,
        "label": "A2",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "L",
        "b": "TA1",
        "color": "red"
      },
      {
        "a": "TA1",
        "b": "C15",
        "color": "red"
      },
      {
        "a": "N",
        "b": "TA2",
        "color": "black"
      },
      {
        "a": "NC16",
        "b": "SA1",
        "color": "red"
      },
      {
        "a": "NO18",
        "b": "DA1",
        "color": "red"
      },
      {
        "a": "N",
        "b": "SA2",
        "color": "black"
      },
      {
        "a": "N",
        "b": "DA2",
        "color": "black"
      }
    ],
    "forbidden": [
      [
        "SA1",
        "DA1"
      ],
      [
        "SA1",
        "SA2"
      ],
      [
        "DA1",
        "DA2"
      ]
    ],
    "winMsg": "🏆 ASLI PANEL MASTER! Pehle Star chalega, phir Timer automatically Delta par shift kar dega!",
    "h": 440
  },

  // Level 73: Star-Delta Electrical Interlock
  {
    "title": "Level 73: S-D Interlock — Star (NC) se Delta ko aur Delta (NC) se Star ko safety lock lagao!",
    "parts": [
      {
        "type": "timer",
        "x": 14,
        "y": 100,
        "w": 72,
        "h": 210,
        "label": "TMR"
      },
      {
        "type": "contactor",
        "x": 140,
        "y": 45,
        "w": 94,
        "h": 125,
        "label": "DELTA NC",
        "sub": "CONTACT"
      },
      {
        "type": "contactor",
        "x": 140,
        "y": 235,
        "w": 94,
        "h": 125,
        "label": "STAR NC",
        "sub": "CONTACT"
      },
      {
        "type": "contactor",
        "x": 292,
        "y": 45,
        "w": 96,
        "h": 125,
        "label": "STAR"
      },
      {
        "type": "contactor",
        "x": 292,
        "y": 235,
        "w": 96,
        "h": 125,
        "label": "DELTA"
      },
      {
        "type": "device",
        "x": 14,
        "y": 345,
        "w": 120,
        "h": 72,
        "label": "SUPPLY",
        "icon": ""
      }
    ],
    "terminals": [
      {
        "id": "A2S",
        "x": 292,
        "y": 145,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "A2D",
        "x": 292,
        "y": 335,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "N",
        "x": 100,
        "y": 392,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "T16",
        "x": 86,
        "y": 145,
        "label": "16",
        "colorHint": "#ef4444"
      },
      {
        "id": "T18",
        "x": 86,
        "y": 265,
        "label": "18",
        "colorHint": "#ef4444"
      },
      {
        "id": "DNC1",
        "x": 140,
        "y": 105,
        "label": "NC1",
        "colorHint": "#ef4444"
      },
      {
        "id": "DNC2",
        "x": 234,
        "y": 105,
        "label": "NC2",
        "colorHint": "#ef4444"
      },
      {
        "id": "SNC1",
        "x": 140,
        "y": 295,
        "label": "NC1",
        "colorHint": "#ef4444"
      },
      {
        "id": "SNC2",
        "x": 234,
        "y": 295,
        "label": "NC2",
        "colorHint": "#ef4444"
      },
      {
        "id": "SA1",
        "x": 292,
        "y": 105,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "DA1",
        "x": 292,
        "y": 295,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "L",
        "x": 45,
        "y": 392,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "T15",
        "x": 86,
        "y": 205,
        "label": "15",
        "colorHint": "#ef4444"
      },
      {
        "id": "TA1",
        "x": 14,
        "y": 160,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "TA2",
        "x": 14,
        "y": 260,
        "label": "A2",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "L",
        "b": "TA1",
        "color": "red"
      },
      {
        "a": "TA1",
        "b": "T15",
        "color": "red"
      },
      {
        "a": "N",
        "b": "TA2",
        "color": "black"
      },
      {
        "a": "T16",
        "b": "DNC1",
        "color": "red"
      },
      {
        "a": "DNC2",
        "b": "SA1",
        "color": "red"
      },
      {
        "a": "T18",
        "b": "SNC1",
        "color": "red"
      },
      {
        "a": "SNC2",
        "b": "DA1",
        "color": "red"
      },
      {
        "a": "N",
        "b": "A2D",
        "color": "black"
      },
      {
        "a": "A2D",
        "b": "A2S",
        "color": "black"
      }
    ],
    "forbidden": [
      [
        "SA1",
        "DA1"
      ],
      [
        "T16",
        "DA1"
      ],
      [
        "T18",
        "SA1"
      ]
    ],
    "winMsg": "✅ Zero Blast Guarantee! Star aur Delta dono kabhi ek saath short nahi honge!",
    "h": 440
  },

  // Level 74: Run & Stop Pilot Lamp Indication
  {
    "title": "Level 74: Status Lamps — Contactor NO (13-14) se GREEN RUN Lamp aur NC (21-22) se RED STOP Lamp jodo.",
    "parts": [
      {
        "type": "contactor",
        "x": 20,
        "y": 80,
        "w": 110,
        "h": 245,
        "label": "KM1 AUX",
        "sub": "CONTACT"
      },
      {
        "type": "lamp",
        "x": 270,
        "y": 45,
        "w": 115,
        "h": 125,
        "label": "RUN (G)"
      },
      {
        "type": "lamp",
        "x": 270,
        "y": 225,
        "w": 115,
        "h": 125,
        "label": "STOP (R)"
      },
      {
        "type": "device",
        "x": 150,
        "y": 20,
        "w": 100,
        "h": 72,
        "label": "SUPPLY",
        "icon": ""
      }
    ],
    "terminals": [
      {
        "id": "P",
        "x": 175,
        "y": 68,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "K13",
        "x": 130,
        "y": 115,
        "label": "13",
        "colorHint": "#ef4444"
      },
      {
        "id": "K14",
        "x": 130,
        "y": 165,
        "label": "14",
        "colorHint": "#ef4444"
      },
      {
        "id": "K21",
        "x": 130,
        "y": 240,
        "label": "21",
        "colorHint": "#ef4444"
      },
      {
        "id": "K22",
        "x": 130,
        "y": 290,
        "label": "22",
        "colorHint": "#ef4444"
      },
      {
        "id": "GL",
        "x": 270,
        "y": 90,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "GN",
        "x": 270,
        "y": 140,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "RL",
        "x": 270,
        "y": 270,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "RN",
        "x": 270,
        "y": 320,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "N",
        "x": 225,
        "y": 68,
        "label": "N",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "P",
        "b": "K13",
        "color": "red"
      },
      {
        "a": "P",
        "b": "K21",
        "color": "red"
      },
      {
        "a": "K14",
        "b": "GL",
        "color": "red"
      },
      {
        "a": "K22",
        "b": "RL",
        "color": "red"
      },
      {
        "a": "N",
        "b": "GN",
        "color": "black"
      },
      {
        "a": "N",
        "b": "RN",
        "color": "black"
      }
    ],
    "forbidden": [
      [
        "P",
        "N"
      ],
      [
        "GL",
        "GN"
      ],
      [
        "RL",
        "RN"
      ],
      [
        "K14",
        "RL"
      ]
    ],
    "winMsg": "✅ Shandaar! Door se hi dikh jayega ki motor chal rahi hai ya ruki hui hai!"
  },

  // Level 75: Automatic Water Tank Float Switch
  {
    title: "Level 75: Auto Pump Panel — Tank Float Switch ko Pump Contactor ke Coil (A1) ke series mein jodo.",
    parts: [
      { type: 'db', x: 14, y: 110, w: 66, h: 200, label: 'MCB' },
      { type: 'switch', x: 125, y: 90, w: 92, h: 175, label: 'FLOAT SW' },
      { type: 'contactor', x: 275, y: 120, w: 115, h: 175, label: 'PUMP KM' }
    ],
    terminals: [
      { id: 'L', x: 80, y: 150, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 80, y: 260, label: 'N', colorHint: '#9ca3af' },
      { id: 'F1', x: 125, y: 140, label: 'COM', colorHint: '#ef4444' },
      { id: 'F2', x: 217, y: 140, label: 'NO', colorHint: '#ef4444' },
      { id: 'A1', x: 275, y: 165, label: 'A1', colorHint: '#ef4444' },
      { id: 'A2', x: 275, y: 255, label: 'A2', colorHint: '#9ca3af' }
    ],
    required: [
      { a: 'L', b: 'F1', color: 'red' },
      { a: 'F2', b: 'A1', color: 'red' },
      { a: 'N', b: 'A2', color: 'black' }
    ],
    forbidden: [['L', 'N'], ['A1', 'A2'], ['F1', 'N']],
    winMsg: "✅ Smart Automation! Tank khali hote hi motor chalu aur bharte hi band ho jayegi!"
  },

  // Level 76: Pressure Switch Air Compressor Control
  {
    title: "Level 76: Compressor Panel — Pressure Switch se Contactor Coil control karo taaki air pressure maintain rahe.",
    parts: [
      { type: 'db', x: 14, y: 110, w: 66, h: 200, label: 'MCB' },
      { type: 'switch', x: 125, y: 90, w: 92, h: 175, label: 'PRESS SW' },
      { type: 'contactor', x: 275, y: 120, w: 115, h: 175, label: 'COMP KM' }
    ],
    terminals: [
      { id: 'L', x: 80, y: 150, label: 'L', colorHint: '#ef4444' },
      { id: 'N', x: 80, y: 260, label: 'N', colorHint: '#9ca3af' },
      { id: 'P1', x: 125, y: 140, label: '1', colorHint: '#ef4444' },
      { id: 'P2', x: 217, y: 140, label: '2', colorHint: '#ef4444' },
      { id: 'A1', x: 275, y: 165, label: 'A1', colorHint: '#ef4444' },
      { id: 'A2', x: 275, y: 255, label: 'A2', colorHint: '#9ca3af' }
    ],
    required: [
      { a: 'L', b: 'P1', color: 'red' },
      { a: 'P2', b: 'A1', color: 'red' },
      { a: 'N', b: 'A2', color: 'black' }
    ],
    forbidden: [['L', 'N'], ['A1', 'A2'], ['P1', 'N']],
    winMsg: "✅ Shabaash! Compressor pressure full hote hi cut-off aur kam hote hi ON ho jayega!"
  },

  // Level 77: 2-Pump Duty / Standby Panel
  {
    "title": "Level 77: Duty/Standby — Selector Switch se Pump 1 ya Pump 2 ko chalane ki wiring karo.",
    "parts": [
      {
        "type": "switch",
        "x": 20,
        "y": 110,
        "w": 85,
        "h": 185,
        "label": "P1 / P2"
      },
      {
        "type": "contactor",
        "x": 265,
        "y": 45,
        "w": 120,
        "h": 135,
        "label": "PUMP 1"
      },
      {
        "type": "contactor",
        "x": 265,
        "y": 225,
        "w": 120,
        "h": 135,
        "label": "PUMP 2"
      },
      {
        "type": "device",
        "x": 14,
        "y": 315,
        "w": 100,
        "h": 88,
        "label": "SUPPLY",
        "icon": ""
      }
    ],
    "terminals": [
      {
        "id": "P",
        "x": 40,
        "y": 372,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "L",
        "x": 20,
        "y": 200,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "O1",
        "x": 105,
        "y": 155,
        "label": "P1",
        "colorHint": "#ef4444"
      },
      {
        "id": "O2",
        "x": 105,
        "y": 245,
        "label": "P2",
        "colorHint": "#ef4444"
      },
      {
        "id": "A1",
        "x": 265,
        "y": 95,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "A2",
        "x": 265,
        "y": 145,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "B1",
        "x": 265,
        "y": 275,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "B2",
        "x": 265,
        "y": 325,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "N",
        "x": 88,
        "y": 372,
        "label": "N",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "P",
        "b": "L",
        "color": "red"
      },
      {
        "a": "O1",
        "b": "A1",
        "color": "red"
      },
      {
        "a": "O2",
        "b": "B1",
        "color": "red"
      },
      {
        "a": "N",
        "b": "A2",
        "color": "black"
      },
      {
        "a": "N",
        "b": "B2",
        "color": "black"
      }
    ],
    "forbidden": [
      [
        "P",
        "N"
      ],
      [
        "O1",
        "O2"
      ],
      [
        "A1",
        "A2"
      ],
      [
        "B1",
        "B2"
      ]
    ],
    "winMsg": "✅ Zabardast! Duty/Standby switching se dono pumps ko barabar aaram milta hai!"
  },

  // Level 78: Phase Failure Relay (PFR / SPP) Safety
  {
    "title": "Level 78: SPP Protection — R-Y-B Phase Failure Relay me do, relay COM ko R phase do aur NO se Contactor Coil (A1) chalao.",
    "parts": [
      {
        "type": "db",
        "x": 12,
        "y": 75,
        "w": 66,
        "h": 260,
        "label": "MCCB"
      },
      {
        "type": "olr",
        "x": 132,
        "y": 65,
        "w": 92,
        "h": 280,
        "label": "SPP RELAY",
        "sub": "PHASE RELAY"
      },
      {
        "type": "contactor",
        "x": 282,
        "y": 120,
        "w": 110,
        "h": 175,
        "label": "MAIN KM"
      },
      {
        "type": "device",
        "x": 232,
        "y": 325,
        "w": 76,
        "h": 72,
        "label": "SUPPLY",
        "icon": ""
      }
    ],
    "terminals": [
      {
        "id": "A2",
        "x": 282,
        "y": 240,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "N",
        "x": 270,
        "y": 375,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "R",
        "x": 78,
        "y": 115,
        "label": "R",
        "colorHint": "#ef4444"
      },
      {
        "id": "Y",
        "x": 78,
        "y": 185,
        "label": "Y",
        "colorHint": "#facc15"
      },
      {
        "id": "B",
        "x": 78,
        "y": 255,
        "label": "B",
        "colorHint": "#3b82f6"
      },
      {
        "id": "PR",
        "x": 132,
        "y": 115,
        "label": "R",
        "colorHint": "#ef4444"
      },
      {
        "id": "PY",
        "x": 132,
        "y": 185,
        "label": "Y",
        "colorHint": "#facc15"
      },
      {
        "id": "PB",
        "x": 132,
        "y": 255,
        "label": "B",
        "colorHint": "#3b82f6"
      },
      {
        "id": "NO",
        "x": 224,
        "y": 170,
        "label": "NO",
        "colorHint": "#ef4444"
      },
      {
        "id": "A1",
        "x": 282,
        "y": 170,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "COM",
        "x": 224,
        "y": 240,
        "label": "COM",
        "colorHint": "#ef4444"
      }
    ],
    "required": [
      {
        "a": "R",
        "b": "PR",
        "color": "red"
      },
      {
        "a": "Y",
        "b": "PY",
        "color": "yellow"
      },
      {
        "a": "B",
        "b": "PB",
        "color": "blue"
      },
      {
        "a": "R",
        "b": "COM",
        "color": "red"
      },
      {
        "a": "NO",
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
        "R",
        "Y"
      ],
      [
        "Y",
        "B"
      ],
      [
        "PR",
        "PY"
      ]
    ],
    "winMsg": "✅ Motor Safe! Ek bhi phase gayab hua toh SPP Relay turant motor bacha lega!"
  },

  // Level 79: Voltmeter & Ammeter Panel Indication
  {
    "title": "Level 79: Metering Panel — Voltmeter R-Y (415V) par jodo; Ammeter ko B-phase CT ke S1-S2 se chalao aur CT S2 ko Earth karo!",
    "parts": [
      {
        "type": "db",
        "x": 14,
        "y": 80,
        "w": 68,
        "h": 255,
        "label": "3-PH IN"
      },
      {
        "type": "meter",
        "x": 268,
        "y": 50,
        "w": 118,
        "h": 125,
        "label": "VOLT (V)"
      },
      {
        "type": "meter",
        "x": 268,
        "y": 225,
        "w": 118,
        "h": 125,
        "label": "AMP (A)"
      },
      {
        "type": "ct",
        "x": 118,
        "y": 225,
        "w": 88,
        "h": 125,
        "label": "CT (B PH)",
        "icon": "⭕"
      }
    ],
    "terminals": [
      {
        "id": "R",
        "x": 82,
        "y": 120,
        "label": "R",
        "colorHint": "#ef4444"
      },
      {
        "id": "Y",
        "x": 82,
        "y": 185,
        "label": "Y",
        "colorHint": "#facc15"
      },
      {
        "id": "PE",
        "x": 82,
        "y": 265,
        "label": "PE",
        "colorHint": "#22c55e"
      },
      {
        "id": "V1",
        "x": 268,
        "y": 90,
        "label": "R",
        "colorHint": "#ef4444"
      },
      {
        "id": "V2",
        "x": 268,
        "y": 140,
        "label": "Y",
        "colorHint": "#facc15"
      },
      {
        "id": "I1",
        "x": 268,
        "y": 265,
        "label": "S1",
        "colorHint": "#3b82f6"
      },
      {
        "id": "S1",
        "x": 206,
        "y": 265,
        "label": "S1",
        "colorHint": "#3b82f6"
      },
      {
        "id": "S2",
        "x": 206,
        "y": 320,
        "label": "S2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "I2",
        "x": 268,
        "y": 320,
        "label": "S2",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "R",
        "b": "V1",
        "color": "red"
      },
      {
        "a": "Y",
        "b": "V2",
        "color": "yellow"
      },
      {
        "a": "S1",
        "b": "I1",
        "color": "blue"
      },
      {
        "a": "S2",
        "b": "I2",
        "color": "black"
      },
      {
        "a": "S2",
        "b": "PE",
        "color": "green"
      }
    ],
    "forbidden": [
      [
        "R",
        "Y"
      ],
      [
        "V1",
        "V2"
      ]
    ],
    "winMsg": "✅ Exact Reading! Panel par 415V Line Voltage aur Load Current dono dikh rahe hain!"
  },

  // Level 80: Industrial Star-Delta Panel Finale
  {
    "title": "Level 80 (FINALE): Master Control Panel — L → OLR (95-96) → Main KM, Timer aur 15 COM; Timer 16 se Star, 18 se Delta KM!",
    "parts": [
      {
        "type": "olr",
        "x": 14,
        "y": 95,
        "w": 72,
        "h": 220,
        "label": "OLR 95-96"
      },
      {
        "type": "timer",
        "x": 132,
        "y": 40,
        "w": 88,
        "h": 120,
        "label": "S-D TMR"
      },
      {
        "type": "contactor",
        "x": 132,
        "y": 220,
        "w": 88,
        "h": 120,
        "label": "MAIN KM"
      },
      {
        "type": "contactor",
        "x": 280,
        "y": 40,
        "w": 108,
        "h": 120,
        "label": "STAR KM"
      },
      {
        "type": "contactor",
        "x": 280,
        "y": 220,
        "w": 108,
        "h": 120,
        "label": "DELTA KM"
      },
      {
        "type": "device",
        "x": 14,
        "y": 345,
        "w": 120,
        "h": 72,
        "label": "SUPPLY",
        "icon": ""
      }
    ],
    "terminals": [
      {
        "id": "TA2",
        "x": 132,
        "y": 140,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "MA2",
        "x": 132,
        "y": 320,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "SA2",
        "x": 280,
        "y": 140,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "DA2",
        "x": 280,
        "y": 320,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "N",
        "x": 100,
        "y": 392,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "O96",
        "x": 86,
        "y": 150,
        "label": "96",
        "colorHint": "#ef4444"
      },
      {
        "id": "TA1",
        "x": 132,
        "y": 100,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "MA1",
        "x": 132,
        "y": 280,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "T16",
        "x": 220,
        "y": 65,
        "label": "16",
        "colorHint": "#ef4444"
      },
      {
        "id": "T18",
        "x": 220,
        "y": 140,
        "label": "18",
        "colorHint": "#ef4444"
      },
      {
        "id": "SA1",
        "x": 280,
        "y": 100,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "DA1",
        "x": 280,
        "y": 280,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "L",
        "x": 45,
        "y": 392,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "O95",
        "x": 86,
        "y": 235,
        "label": "95",
        "colorHint": "#ef4444"
      },
      {
        "id": "T15",
        "x": 220,
        "y": 102,
        "label": "15",
        "colorHint": "#ef4444"
      }
    ],
    "required": [
      {
        "a": "L",
        "b": "O95",
        "color": "red"
      },
      {
        "a": "O96",
        "b": "TA1",
        "color": "red"
      },
      {
        "a": "O96",
        "b": "MA1",
        "color": "red"
      },
      {
        "a": "O96",
        "b": "T15",
        "color": "red"
      },
      {
        "a": "T16",
        "b": "SA1",
        "color": "red"
      },
      {
        "a": "T18",
        "b": "DA1",
        "color": "red"
      },
      {
        "a": "N",
        "b": "MA2",
        "color": "black"
      },
      {
        "a": "MA2",
        "b": "TA2",
        "color": "black"
      },
      {
        "a": "TA2",
        "b": "SA2",
        "color": "black"
      },
      {
        "a": "SA2",
        "b": "DA2",
        "color": "black"
      }
    ],
    "forbidden": [
      [
        "SA1",
        "DA1"
      ],
      [
        "T16",
        "DA1"
      ],
      [
        "T18",
        "SA1"
      ]
    ],
    "winMsg": "🏆👑 CONGRATULATIONS! Phase 2 (Level 80) poora hua! Ab VFD, PLC, Transformer, Solar aur ATS (Levels 81–100) ki baari!",
    "h": 440
  },
  // Level 81: Step-Down Transformer (11kV Delta → 415V Star + Neutral Earthing)
  {
    title: "Level 81: Substation Trafo — HV Primary (R-Y-B) aur LV Secondary (R-Y-B-N) jodo + Neutral ko Earth (PE) karo!",
    parts: [
      { type: 'db', x: 10, y: 75, w: 62, h: 265, label: '11kV VCB' },
      { type: 'transformer', x: 118, y: 55, w: 122, h: 305, label: '1000 kVA' },
      { type: 'db', x: 288, y: 65, w: 106, h: 285, label: 'LV MSB' }
    ],
    terminals: [
      { id: 'HR', x: 72, y: 120, label: 'R', colorHint: '#ef4444' },
      { id: 'HY', x: 72, y: 195, label: 'Y', colorHint: '#facc15' },
      { id: 'HB', x: 72, y: 270, label: 'B', colorHint: '#3b82f6' },
      { id: 'P1', x: 118, y: 120, label: 'U1', colorHint: '#ef4444' }, { id: 'S1', x: 240, y: 100, label: 'u', colorHint: '#ef4444' },
      { id: 'P2', x: 118, y: 195, label: 'V1', colorHint: '#facc15' }, { id: 'S2', x: 240, y: 158, label: 'v', colorHint: '#facc15' },
      { id: 'P3', x: 118, y: 270, label: 'W1', colorHint: '#3b82f6' }, { id: 'S3', x: 240, y: 216, label: 'w', colorHint: '#3b82f6' },
      { id: 'SN', x: 240, y: 274, label: 'n', colorHint: '#9ca3af' },
      { id: 'LR', x: 288, y: 100, label: 'R', colorHint: '#ef4444' },
      { id: 'LY', x: 288, y: 158, label: 'Y', colorHint: '#facc15' },
      { id: 'LB', x: 288, y: 216, label: 'B', colorHint: '#3b82f6' },
      { id: 'LN', x: 288, y: 274, label: 'N', colorHint: '#9ca3af' },
      { id: 'PE', x: 288, y: 325, label: 'PE', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'HR', b: 'P1', color: 'red' }, { a: 'HY', b: 'P2', color: 'yellow' }, { a: 'HB', b: 'P3', color: 'blue' },
      { a: 'S1', b: 'LR', color: 'red' }, { a: 'S2', b: 'LY', color: 'yellow' }, { a: 'S3', b: 'LB', color: 'blue' },
      { a: 'SN', b: 'LN', color: 'black' }, { a: 'SN', b: 'PE', color: 'green' }
    ],
    forbidden: [['HR', 'HY'], ['HY', 'HB'], ['S1', 'S2'], ['LR', 'LN'], ['LR', 'PE']],
    winMsg: "⚡ Zabardast! Solid Neutral Earthing ke saath 1000 kVA Transformer ON ho gaya!"
  },

  // Level 82: VFD Power + Grounding Shield (EMC Safe)
  {
    title: "Level 82: VFD Drive — R-Y-B-E Input do, phir U-V-W Output aur Motor Body Earth sahi lagao!",
    parts: [
      { type: 'db', x: 10, y: 75, w: 62, h: 265, label: 'MCCB' },
      { type: 'vfd', x: 120, y: 65, w: 118, h: 285, label: 'VFD 75kW' },
      { type: 'motor', x: 288, y: 80, w: 108, h: 255, label: '3~ MOTOR' }
    ],
    terminals: [
      { id: 'R', x: 72, y: 115, label: 'R', colorHint: '#ef4444' },
      { id: 'Y', x: 72, y: 175, label: 'Y', colorHint: '#facc15' },
      { id: 'B', x: 72, y: 235, label: 'B', colorHint: '#3b82f6' },
      { id: 'E', x: 72, y: 300, label: 'PE', colorHint: '#22c55e' },
      { id: 'L1', x: 120, y: 115, label: 'L1', colorHint: '#ef4444' }, { id: 'U1', x: 238, y: 115, label: 'U', colorHint: '#ef4444' },
      { id: 'L2', x: 120, y: 175, label: 'L2', colorHint: '#facc15' }, { id: 'V1', x: 238, y: 175, label: 'V', colorHint: '#facc15' },
      { id: 'L3', x: 120, y: 235, label: 'L3', colorHint: '#3b82f6' }, { id: 'W1', x: 238, y: 235, label: 'W', colorHint: '#3b82f6' },
      { id: 'VE', x: 120, y: 300, label: 'PE', colorHint: '#22c55e' }, { id: 'VOE', x: 238, y: 300, label: 'PE', colorHint: '#22c55e' },
      { id: 'MU', x: 288, y: 115, label: 'U', colorHint: '#ef4444' },
      { id: 'MV', x: 288, y: 175, label: 'V', colorHint: '#facc15' },
      { id: 'MW', x: 288, y: 235, label: 'W', colorHint: '#3b82f6' },
      { id: 'ME', x: 288, y: 300, label: 'PE', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'R', b: 'L1', color: 'red' }, { a: 'U1', b: 'MU', color: 'red' },
      { a: 'Y', b: 'L2', color: 'yellow' }, { a: 'V1', b: 'MV', color: 'yellow' },
      { a: 'B', b: 'L3', color: 'blue' }, { a: 'W1', b: 'MW', color: 'blue' },
      { a: 'E', b: 'VE', color: 'green' }, { a: 'VOE', b: 'ME', color: 'green' }
    ],
    forbidden: [['L1', 'U1'], ['L2', 'V1'], ['L3', 'W1'], ['L1', 'L2'], ['U1', 'ME']],
    winMsg: "✅ Shandaar! Proper earthing ke saath 75kW VFD Drive bina noise ke smooth chalegi!"
  },

  // Level 83: VFD Analog Speed Potentiometer (+10V / AI1 / GND) + FWD Command
  {
    title: "Level 83: VFD Speed Pot — +10V, AI1 (Wiper) aur GND ko Potentiometer se jodo + DI1 par FWD signal do!",
    parts: [
      { type: 'switch', x: 14, y: 50, w: 88, h: 175, label: 'SPEED POT' },
      { type: 'button', x: 14, y: 255, w: 88, h: 95, label: 'FWD CMD' },
      { type: 'vfd', x: 242, y: 55, w: 148, h: 295, label: 'VFD CTRL' }
    ],
    terminals: [
      { id: 'P10', x: 102, y: 88, label: '+10V', colorHint: '#ef4444' },
      { id: 'PW', x: 102, y: 138, label: 'WIP', colorHint: '#facc15' },
      { id: 'PG', x: 102, y: 188, label: 'GND', colorHint: '#9ca3af' },
      { id: 'FC', x: 102, y: 280, label: 'COM', colorHint: '#9ca3af' },
      { id: 'FO', x: 102, y: 325, label: 'NO', colorHint: '#3b82f6' },
      { id: 'V10', x: 242, y: 88, label: '+10V', colorHint: '#ef4444' },
      { id: 'AI1', x: 242, y: 138, label: 'AI1', colorHint: '#facc15' },
      { id: 'GND', x: 242, y: 188, label: 'GND', colorHint: '#9ca3af' },
      { id: 'DCM', x: 242, y: 280, label: 'DCM', colorHint: '#9ca3af' },
      { id: 'DI1', x: 242, y: 325, label: 'DI1', colorHint: '#3b82f6' }
    ],
    required: [
      { a: 'P10', b: 'V10', color: 'red' },
      { a: 'PW', b: 'AI1', color: 'yellow' },
      { a: 'PG', b: 'GND', color: 'black' },
      { a: 'FC', b: 'DCM', color: 'black' },
      { a: 'FO', b: 'DI1', color: 'blue' }
    ],
    forbidden: [['P10', 'PG'], ['V10', 'GND'], ['V10', 'AI1'], ['DI1', 'V10']],
    winMsg: "🔥 EXPERT LEVEL! Ab knob ghumate hi 0 se 50Hz tak speed exact control hogi!"
  },

  // Level 84: PLC Sinking/Sourcing + 24V SMPS Protection
  {
    title: "Level 84: PLC Rack Power — 230V AC ko SMPS mein do, aur +24V/0V DC ko PLC CPU + DI Common par lagao!",
    parts: [
      { type: 'db', x: 10, y: 80, w: 62, h: 250, label: '230V MCB' },
      { type: 'transformer', x: 112, y: 70, w: 96, h: 270, label: 'SMPS 24V' },
      { type: 'plc', x: 262, y: 70, w: 130, h: 270, label: 'PLC CPU' }
    ],
    terminals: [
      { id: 'AL', x: 72, y: 130, label: 'L', colorHint: '#ef4444' },
      { id: 'AN', x: 72, y: 255, label: 'N', colorHint: '#9ca3af' },
      { id: 'SL', x: 112, y: 130, label: 'L', colorHint: '#ef4444' }, { id: 'DP', x: 208, y: 115, label: '+24V', colorHint: '#ef4444' },
      { id: 'SN', x: 112, y: 255, label: 'N', colorHint: '#9ca3af' }, { id: 'DM', x: 208, y: 210, label: '0V', colorHint: '#9ca3af' },
      { id: 'PE', x: 208, y: 295, label: 'PE', colorHint: '#22c55e' },
      { id: 'PL', x: 262, y: 115, label: 'L+', colorHint: '#ef4444' },
      { id: 'PM', x: 262, y: 210, label: 'M', colorHint: '#9ca3af' },
      { id: '1M', x: 262, y: 162, label: '1M', colorHint: '#9ca3af' },
      { id: 'PPE', x: 262, y: 295, label: 'PE', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'AL', b: 'SL', color: 'red' }, { a: 'AN', b: 'SN', color: 'black' },
      { a: 'DP', b: 'PL', color: 'red' }, { a: 'DM', b: 'PM', color: 'black' },
      { a: 'DM', b: '1M', color: 'black' }, { a: 'PE', b: 'PPE', color: 'green' }
    ],
    forbidden: [['AL', 'AN'], ['DP', 'DM'], ['AL', 'PL'], ['DP', '1M']],
    winMsg: "✅ PLC Ready! AC/DC isolation ke saath CPU aur 1M Common bilkul safe hain!"
  },

  // Level 85: PLC Interlock Sensor (START + STOP + Proximity Sensor)
  {
    "title": "Level 85: Automation Inputs — +24V (Red) buttons aur Sensor ko do, signal (Blue) I0.0/I0.1/I0.2 par, 0V Black.",
    "parts": [
      {
        "type": "button",
        "x": 14,
        "y": 30,
        "w": 74,
        "h": 85,
        "label": "START"
      },
      {
        "type": "button",
        "x": 14,
        "y": 150,
        "w": 74,
        "h": 85,
        "label": "STOP"
      },
      {
        "type": "timer",
        "x": 14,
        "y": 270,
        "w": 74,
        "h": 95,
        "label": "PROX PNP",
        "sub": "SENSOR"
      },
      {
        "type": "plc",
        "x": 245,
        "y": 55,
        "w": 145,
        "h": 295,
        "label": "PLC DI"
      },
      {
        "type": "device",
        "x": 14,
        "y": 385,
        "w": 150,
        "h": 72,
        "label": "24V DC",
        "icon": ""
      }
    ],
    "terminals": [
      {
        "id": "S1",
        "x": 88,
        "y": 72,
        "label": "NO",
        "colorHint": "#3b82f6"
      },
      {
        "id": "T1",
        "x": 88,
        "y": 192,
        "label": "NC",
        "colorHint": "#3b82f6"
      },
      {
        "id": "PX",
        "x": 88,
        "y": 300,
        "label": "SIG",
        "colorHint": "#3b82f6"
      },
      {
        "id": "PN",
        "x": 88,
        "y": 340,
        "label": "0V",
        "colorHint": "#9ca3af"
      },
      {
        "id": "I0",
        "x": 245,
        "y": 95,
        "label": "I0.0",
        "colorHint": "#3b82f6"
      },
      {
        "id": "I1",
        "x": 245,
        "y": 192,
        "label": "I0.1",
        "colorHint": "#3b82f6"
      },
      {
        "id": "I2",
        "x": 245,
        "y": 295,
        "label": "I0.2",
        "colorHint": "#3b82f6"
      },
      {
        "id": "M0",
        "x": 245,
        "y": 340,
        "label": "0V",
        "colorHint": "#9ca3af"
      },
      {
        "id": "V",
        "x": 48,
        "y": 432,
        "label": "+24V",
        "colorHint": "#ef4444"
      },
      {
        "id": "M",
        "x": 128,
        "y": 432,
        "label": "0V",
        "colorHint": "#9ca3af"
      },
      {
        "id": "SI",
        "x": 14,
        "y": 72,
        "label": "+24V",
        "colorHint": "#ef4444"
      },
      {
        "id": "TI",
        "x": 14,
        "y": 192,
        "label": "+24V",
        "colorHint": "#ef4444"
      },
      {
        "id": "PV",
        "x": 14,
        "y": 318,
        "label": "V+",
        "colorHint": "#ef4444"
      }
    ],
    "required": [
      {
        "a": "V",
        "b": "PV",
        "color": "red"
      },
      {
        "a": "PV",
        "b": "TI",
        "color": "red"
      },
      {
        "a": "TI",
        "b": "SI",
        "color": "red"
      },
      {
        "a": "M",
        "b": "PN",
        "color": "black"
      },
      {
        "a": "PN",
        "b": "M0",
        "color": "black"
      },
      {
        "a": "S1",
        "b": "I0",
        "color": "blue"
      },
      {
        "a": "T1",
        "b": "I1",
        "color": "blue"
      },
      {
        "a": "PX",
        "b": "I2",
        "color": "blue"
      }
    ],
    "forbidden": [
      [
        "I0",
        "I1"
      ],
      [
        "I1",
        "I2"
      ],
      [
        "PX",
        "PN"
      ]
    ],
    "winMsg": "✅ Conveyor Sensor Live! Object aate hi PLC turant detect kar lega!",
    "h": 470
  },

  // Level 86: PLC Dual Output → Interposing Relay → Solenoid & Alarm
  {
    title: "Level 86: PLC Output — Q0.0/Q0.1 se Relay coil (A1-A2), phir relay contact (11-14) se Valve aur Hooter chalao. 0V = Black wire.",
    parts: [
      { type: 'plc', x: 12, y: 75, w: 80, h: 260, label: 'PLC DQ' },
      { type: 'contactor', x: 140, y: 40, w: 86, h: 135, label: 'RLY 1' },
      { type: 'contactor', x: 140, y: 225, w: 86, h: 135, label: 'RLY 2' },
      { type: 'lamp', x: 286, y: 40, w: 104, h: 135, label: 'VALVE (G)' },
      { type: 'lamp', x: 286, y: 225, w: 104, h: 135, label: 'ALARM (R)' }
    ],
    terminals: [
      { id: 'Q0', x: 92, y: 115, label: 'Q0.0', colorHint: '#3b82f6' },
      { id: 'V', x: 92, y: 175, label: '+24V', colorHint: '#ef4444' },
      { id: 'M', x: 92, y: 235, label: '0V', colorHint: '#9ca3af' },
      { id: 'Q1', x: 92, y: 295, label: 'Q0.1', colorHint: '#facc15' },
      { id: 'R1A', x: 140, y: 80, label: 'A1', colorHint: '#3b82f6' },
      { id: 'R1B', x: 140, y: 140, label: 'A2', colorHint: '#9ca3af' },
      { id: 'C1', x: 226, y: 80, label: '11', colorHint: '#ef4444' },
      { id: 'R1N', x: 226, y: 140, label: '14', colorHint: '#ef4444' },
      { id: 'R2A', x: 140, y: 265, label: 'A1', colorHint: '#facc15' },
      { id: 'R2B', x: 140, y: 325, label: 'A2', colorHint: '#9ca3af' },
      { id: 'C2', x: 226, y: 265, label: '11', colorHint: '#ef4444' },
      { id: 'R2N', x: 226, y: 325, label: '14', colorHint: '#ef4444' },
      { id: 'VL', x: 286, y: 85, label: '+', colorHint: '#ef4444' },
      { id: 'VN', x: 286, y: 140, label: '0V', colorHint: '#9ca3af' },
      { id: 'AL', x: 286, y: 270, label: '+', colorHint: '#ef4444' },
      { id: 'AN', x: 286, y: 325, label: '0V', colorHint: '#9ca3af' }
    ],
    required: [
      { a: 'Q0', b: 'R1A', color: 'blue' },
      { a: 'Q1', b: 'R2A', color: 'yellow' },
      { a: 'M', b: 'R1B', color: 'black' },
      { a: 'R1B', b: 'R2B', color: 'black' },
      { a: 'V', b: 'C1', color: 'red' },
      { a: 'C1', b: 'C2', color: 'red' },
      { a: 'R1N', b: 'VL', color: 'red' },
      { a: 'R2N', b: 'AL', color: 'red' },
      { a: 'M', b: 'VN', color: 'black' },
      { a: 'VN', b: 'AN', color: 'black' }
    ],
    forbidden: [['Q0', 'VL'], ['Q1', 'AL'], ['R1A', 'R2A'], ['V', 'M']],
    winMsg: "✅ Shabaash! Dono field loads PLC card se 100% isolated aur safe hain!"
  },

  // Level 87: Hybrid Solar String + Battery Bank + DC Breaker
  {
    "title": "Level 87: Hybrid Solar DC — PV String (+ / -), Battery Bank (+ / -) aur Earth ko Hybrid Inverter se jodo!",
    "parts": [
      {
        "type": "db",
        "x": 12,
        "y": 35,
        "w": 72,
        "h": 185,
        "label": "PV STRING"
      },
      {
        "type": "db",
        "x": 12,
        "y": 225,
        "w": 72,
        "h": 145,
        "label": "BATTERY"
      },
      {
        "type": "solar",
        "x": 252,
        "y": 55,
        "w": 138,
        "h": 300,
        "label": "HYBRID INV"
      }
    ],
    "terminals": [
      {
        "id": "PP",
        "x": 84,
        "y": 78,
        "label": "PV+",
        "colorHint": "#ef4444"
      },
      {
        "id": "PN",
        "x": 84,
        "y": 138,
        "label": "PV-",
        "colorHint": "#9ca3af"
      },
      {
        "id": "BP",
        "x": 84,
        "y": 265,
        "label": "B+",
        "colorHint": "#facc15"
      },
      {
        "id": "BN",
        "x": 84,
        "y": 325,
        "label": "B-",
        "colorHint": "#9ca3af"
      },
      {
        "id": "IP",
        "x": 252,
        "y": 78,
        "label": "PV+",
        "colorHint": "#ef4444"
      },
      {
        "id": "IN",
        "x": 252,
        "y": 138,
        "label": "PV-",
        "colorHint": "#9ca3af"
      },
      {
        "id": "IBP",
        "x": 252,
        "y": 265,
        "label": "BAT+",
        "colorHint": "#facc15"
      },
      {
        "id": "IBN",
        "x": 252,
        "y": 325,
        "label": "BAT-",
        "colorHint": "#9ca3af"
      },
      {
        "id": "PE",
        "x": 252,
        "y": 200,
        "label": "PE",
        "colorHint": "#22c55e"
      },
      {
        "id": "GE",
        "x": 84,
        "y": 200,
        "label": "PE",
        "colorHint": "#22c55e"
      }
    ],
    "required": [
      {
        "a": "PP",
        "b": "IP",
        "color": "red"
      },
      {
        "a": "PN",
        "b": "IN",
        "color": "black"
      },
      {
        "a": "BP",
        "b": "IBP",
        "color": "yellow"
      },
      {
        "a": "BN",
        "b": "IBN",
        "color": "black"
      },
      {
        "a": "GE",
        "b": "PE",
        "color": "green"
      }
    ],
    "forbidden": [
      [
        "PP",
        "PN"
      ],
      [
        "BP",
        "BN"
      ],
      [
        "PP",
        "BP"
      ],
      [
        "IP",
        "IBP"
      ]
    ],
    "winMsg": "☀️🔋 Hybrid Ready! Din mein Solar se chalega aur raat ko Battery backup dega!"
  },

  // Level 88: Solar Anti-Islanding + Bidirectional Net Meter
  {
    title: "Level 88: Grid-Tie Net Meter — Solar AC (R-Y-B-N) ko kWh Meter se hote hue Main Busbar tak jodo!",
    parts: [
      { type: 'solar', x: 10, y: 70, w: 80, h: 270, label: 'INV AC' },
      { type: 'meter', x: 140, y: 70, w: 96, h: 270, label: 'kWh NET' },
      { type: 'db', x: 288, y: 70, w: 102, h: 270, label: 'GRID BUS' }
    ],
    terminals: [
      { id: 'SR', x: 90, y: 115, label: 'R', colorHint: '#ef4444' },
      { id: 'SY', x: 90, y: 175, label: 'Y', colorHint: '#facc15' },
      { id: 'SB', x: 90, y: 235, label: 'B', colorHint: '#3b82f6' },
      { id: 'SN', x: 90, y: 295, label: 'N', colorHint: '#9ca3af' },
      { id: 'MR1', x: 140, y: 115, label: 'R-IN', colorHint: '#ef4444' }, { id: 'MR2', x: 236, y: 115, label: 'R-OUT', colorHint: '#ef4444' },
      { id: 'MY1', x: 140, y: 175, label: 'Y-IN', colorHint: '#facc15' }, { id: 'MY2', x: 236, y: 175, label: 'Y-OUT', colorHint: '#facc15' },
      { id: 'MB1', x: 140, y: 235, label: 'B-IN', colorHint: '#3b82f6' }, { id: 'MB2', x: 236, y: 235, label: 'B-OUT', colorHint: '#3b82f6' },
      { id: 'MN1', x: 140, y: 295, label: 'N-IN', colorHint: '#9ca3af' }, { id: 'MN2', x: 236, y: 295, label: 'N-OUT', colorHint: '#9ca3af' },
      { id: 'GR', x: 288, y: 115, label: 'R', colorHint: '#ef4444' },
      { id: 'GY', x: 288, y: 175, label: 'Y', colorHint: '#facc15' },
      { id: 'GB', x: 288, y: 235, label: 'B', colorHint: '#3b82f6' },
      { id: 'GN', x: 288, y: 295, label: 'N', colorHint: '#9ca3af' }
    ],
    required: [
      { a: 'SR', b: 'MR1', color: 'red' }, { a: 'MR2', b: 'GR', color: 'red' },
      { a: 'SY', b: 'MY1', color: 'yellow' }, { a: 'MY2', b: 'GY', color: 'yellow' },
      { a: 'SB', b: 'MB1', color: 'blue' }, { a: 'MB2', b: 'GB', color: 'blue' },
      { a: 'SN', b: 'MN1', color: 'black' }, { a: 'MN2', b: 'GN', color: 'black' }
    ],
    forbidden: [['MR1', 'MR2'], ['MY1', 'MY2'], ['MB1', 'MB2'], ['SR', 'SY']],
    winMsg: "✅ Net Metering Active! Export aur Import dono units meter par accurately count hongi!"
  },

  // Level 89: Full ATS (4-Pole Grid ↔ DG) with Neutral Switching
  {
    title: "Level 89: ATS 4-Pole — Grid (R-Y-B-N) ko Source A aur DG (R-Y-B-N) ko Source B par bina cross kiye jodo!",
    parts: [
      { type: 'db', x: 10, y: 30, w: 72, h: 160, label: 'GRID 4P' },
      { type: 'db', x: 10, y: 220, w: 72, h: 160, label: 'DG 4P' },
      { type: 'ats', x: 245, y: 35, w: 145, h: 340, label: 'ATS PANEL' }
    ],
    terminals: [
      { id: 'GR', x: 82, y: 58, label: 'R', colorHint: '#ef4444' },
      { id: 'GY', x: 82, y: 95, label: 'Y', colorHint: '#facc15' },
      { id: 'GB', x: 82, y: 132, label: 'B', colorHint: '#3b82f6' },
      { id: 'GN', x: 82, y: 168, label: 'N', colorHint: '#9ca3af' },
      { id: 'DR', x: 82, y: 248, label: 'R', colorHint: '#ef4444' },
      { id: 'DY', x: 82, y: 285, label: 'Y', colorHint: '#facc15' },
      { id: 'DB', x: 82, y: 322, label: 'B', colorHint: '#3b82f6' },
      { id: 'DN', x: 82, y: 358, label: 'N', colorHint: '#9ca3af' },
      { id: 'A1', x: 245, y: 58, label: 'A-R', colorHint: '#ef4444' },
      { id: 'A2', x: 245, y: 95, label: 'A-Y', colorHint: '#facc15' },
      { id: 'A3', x: 245, y: 132, label: 'A-B', colorHint: '#3b82f6' },
      { id: 'A4', x: 245, y: 168, label: 'A-N', colorHint: '#9ca3af' },
      { id: 'B1', x: 245, y: 248, label: 'B-R', colorHint: '#ef4444' },
      { id: 'B2', x: 245, y: 285, label: 'B-Y', colorHint: '#facc15' },
      { id: 'B3', x: 245, y: 322, label: 'B-B', colorHint: '#3b82f6' },
      { id: 'B4', x: 245, y: 358, label: 'B-N', colorHint: '#9ca3af' }
    ],
    required: [
      { a: 'GR', b: 'A1', color: 'red' }, { a: 'GY', b: 'A2', color: 'yellow' }, { a: 'GB', b: 'A3', color: 'blue' }, { a: 'GN', b: 'A4', color: 'black' },
      { a: 'DR', b: 'B1', color: 'red' }, { a: 'DY', b: 'B2', color: 'yellow' }, { a: 'DB', b: 'B3', color: 'blue' }, { a: 'DN', b: 'B4', color: 'black' }
    ],
    forbidden: [['A1', 'B1'], ['A2', 'B2'], ['A3', 'B3'], ['A4', 'B4']],
    winMsg: "🔥 Zero Out-of-Phase! 4-Pole ATS ab bilkul safely Grid aur DG switch karega!"
  },

  // Level 90: APFC Capacitor Bank + CT Relay Feedback
  {
    title: "Level 90: APFC — Capacitor contactor se Bank, relay sensing (R-Y), OUT se coil A1, N se A2, aur CT S1-S2 ko k-l par jodo!",
    parts: [
      { type: 'db', x: 10, y: 65, w: 66, h: 300, label: 'BUSBAR' },
      { type: 'ct', x: 130, y: 4, w: 96, h: 50, label: 'CT' },
      { type: 'contactor', x: 130, y: 65, w: 96, h: 335, label: 'CAP KM' },
      { type: 'meter', x: 285, y: 45, w: 115, h: 150, label: 'APFC REL' },
      { type: 'db', x: 285, y: 205, w: 105, h: 145, label: '100 kVAR' }
    ],
        terminals: [
          { id: 'R', x: 76, y: 110, label: 'R', colorHint: '#ef4444' },
          { id: 'Y', x: 76, y: 185, label: 'Y', colorHint: '#facc15' },
          { id: 'B', x: 76, y: 260, label: 'B', colorHint: '#3b82f6' },
          { id: 'N', x: 76, y: 340, label: 'N', colorHint: '#9ca3af' },
          { id: 'S1', x: 130, y: 35, label: 'S1', colorHint: '#3b82f6' },
          { id: 'S2', x: 226, y: 35, label: 'S2', colorHint: '#9ca3af' },
          { id: 'C1', x: 130, y: 110, label: 'L1', colorHint: '#ef4444' },
          { id: 'T1', x: 226, y: 225, label: 'T1', colorHint: '#ef4444' },
          { id: 'C2', x: 130, y: 185, label: 'L2', colorHint: '#facc15' },
          { id: 'T2', x: 226, y: 275, label: 'T2', colorHint: '#facc15' },
          { id: 'C3', x: 130, y: 260, label: 'L3', colorHint: '#3b82f6' },
          { id: 'T3', x: 226, y: 325, label: 'T3', colorHint: '#3b82f6' },
          { id: 'A1', x: 130, y: 375, label: 'A1', colorHint: '#ef4444' },
          { id: 'A2', x: 226, y: 375, label: 'A2', colorHint: '#9ca3af' },
          { id: 'PR', x: 285, y: 80, label: 'V1', colorHint: '#ef4444' },
          { id: 'PY', x: 285, y: 125, label: 'V2', colorHint: '#facc15' },
          { id: 'OUT', x: 285, y: 170, label: 'OUT', colorHint: '#ef4444' },
          { id: 'IS1', x: 400, y: 80, label: 'k', colorHint: '#3b82f6' },
          { id: 'IS2', x: 400, y: 135, label: 'l', colorHint: '#9ca3af' },
          { id: 'K1', x: 285, y: 225, label: 'R', colorHint: '#ef4444' },
          { id: 'K2', x: 285, y: 275, label: 'Y', colorHint: '#facc15' },
          { id: 'K3', x: 285, y: 325, label: 'B', colorHint: '#3b82f6' }
    ],

    required: [
      { a: 'R', b: 'C1', color: 'red' },
      { a: 'T1', b: 'K1', color: 'red' },
      { a: 'Y', b: 'C2', color: 'yellow' },
      { a: 'T2', b: 'K2', color: 'yellow' },
      { a: 'B', b: 'C3', color: 'blue' },
      { a: 'T3', b: 'K3', color: 'blue' },
      { a: 'R', b: 'PR', color: 'red' },
      { a: 'Y', b: 'PY', color: 'yellow' },
      { a: 'OUT', b: 'A1', color: 'red' },
      { a: 'N', b: 'A2', color: 'black' },
      { a: 'S1', b: 'IS1', color: 'blue' },
      { a: 'S2', b: 'IS2', color: 'black' }
    ],
    forbidden: [['C1', 'C2'], ['C2', 'C3'], ['PR', 'PY'], ['A1', 'A2'], ['S1', 'S2']],
    winMsg: "✅ 0.99 Power Factor! Auto Capacitor bank ne industrial efficiency peak par pahuncha di!"
  },

  // Level 91: Chiller + Cooling Tower + Flow Switch Triple Interlock
  {
    "title": "Level 91: HVAC Triple Interlock — CT Fan (NO) → Water Flow Switch (NO) → Chiller Compressor Coil (A1)!",
    "parts": [
      {
        "type": "contactor",
        "x": 12,
        "y": 90,
        "w": 86,
        "h": 225,
        "label": "CT FAN",
        "sub": "CONTACT"
      },
      {
        "type": "switch",
        "x": 140,
        "y": 90,
        "w": 88,
        "h": 225,
        "label": "FLOW SW"
      },
      {
        "type": "contactor",
        "x": 275,
        "y": 90,
        "w": 112,
        "h": 225,
        "label": "CHILLER"
      },
      {
        "type": "device",
        "x": 14,
        "y": 345,
        "w": 120,
        "h": 72,
        "label": "SUPPLY",
        "icon": ""
      }
    ],
    "terminals": [
      {
        "id": "C14",
        "x": 98,
        "y": 150,
        "label": "14",
        "colorHint": "#ef4444"
      },
      {
        "id": "F1",
        "x": 140,
        "y": 150,
        "label": "COM",
        "colorHint": "#ef4444"
      },
      {
        "id": "F2",
        "x": 228,
        "y": 150,
        "label": "NO",
        "colorHint": "#ef4444"
      },
      {
        "id": "A1",
        "x": 275,
        "y": 150,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "A2",
        "x": 275,
        "y": 255,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "N",
        "x": 100,
        "y": 392,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "L",
        "x": 45,
        "y": 392,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "C13",
        "x": 12,
        "y": 150,
        "label": "13",
        "colorHint": "#ef4444"
      }
    ],
    "required": [
      {
        "a": "L",
        "b": "C13",
        "color": "red"
      },
      {
        "a": "C14",
        "b": "F1",
        "color": "red"
      },
      {
        "a": "F2",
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
        "C14",
        "A1"
      ],
      [
        "A1",
        "A2"
      ]
    ],
    "winMsg": "✅ Compressor Protected! Bina paani ke flow aur CT fan ke Chiller kabhi start nahi hoga!",
    "h": 440
  },

  // Level 92: Fire Alarm (FACP) AHU Trip + Exhaust Fan Force Start
  {
    "title": "Level 92: Fire Safety Matrix — FACP NC se Supply AHU band karo aur FACP NO se Smoke Exhaust Fan chalao!",
    "parts": [
      {
        "type": "olr",
        "x": 14,
        "y": 65,
        "w": 96,
        "h": 280,
        "label": "FACP RLY",
        "sub": "FIRE PANEL"
      },
      {
        "type": "contactor",
        "x": 262,
        "y": 40,
        "w": 126,
        "h": 135,
        "label": "AHU (STOP)"
      },
      {
        "type": "contactor",
        "x": 262,
        "y": 225,
        "w": 126,
        "h": 135,
        "label": "SMOKE FAN"
      },
      {
        "type": "device",
        "x": 145,
        "y": 172,
        "w": 82,
        "h": 128,
        "label": "SUPPLY",
        "icon": ""
      }
    ],
    "terminals": [
      {
        "id": "P",
        "x": 186,
        "y": 220,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "L",
        "x": 14,
        "y": 205,
        "label": "COM",
        "colorHint": "#ef4444"
      },
      {
        "id": "NC",
        "x": 110,
        "y": 108,
        "label": "NC",
        "colorHint": "#ef4444"
      },
      {
        "id": "NO",
        "x": 110,
        "y": 292,
        "label": "NO",
        "colorHint": "#ef4444"
      },
      {
        "id": "AA1",
        "x": 262,
        "y": 108,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "EA1",
        "x": 262,
        "y": 292,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "AA2",
        "x": 262,
        "y": 150,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "EA2",
        "x": 262,
        "y": 335,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "N",
        "x": 186,
        "y": 275,
        "label": "N",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "P",
        "b": "L",
        "color": "red"
      },
      {
        "a": "NC",
        "b": "AA1",
        "color": "red"
      },
      {
        "a": "NO",
        "b": "EA1",
        "color": "red"
      },
      {
        "a": "N",
        "b": "AA2",
        "color": "black"
      },
      {
        "a": "N",
        "b": "EA2",
        "color": "black"
      }
    ],
    "forbidden": [
      [
        "P",
        "N"
      ],
      [
        "NC",
        "EA1"
      ],
      [
        "NO",
        "AA1"
      ],
      [
        "AA1",
        "EA1"
      ]
    ],
    "winMsg": "🔥 Life Safety Champion! Fire aate hi AHU band hoga aur Smoke Fan dhuan bahar nikalega!"
  },

  // Level 93: Lift Safety Chain (Door + Limit + E-Stop in Series)
  {
    "title": "Level 93: Lift Safety Chain — E-Stop → Landing Door → Car Door → Brake Contactor A1 (strict series)!",
    "parts": [
      {
        "type": "button",
        "x": 10,
        "y": 80,
        "w": 72,
        "h": 95,
        "label": "E-STOP"
      },
      {
        "type": "switch",
        "x": 108,
        "y": 80,
        "w": 72,
        "h": 95,
        "label": "LAND DR"
      },
      {
        "type": "switch",
        "x": 205,
        "y": 80,
        "w": 72,
        "h": 95,
        "label": "CAR DR"
      },
      {
        "type": "contactor",
        "x": 280,
        "y": 220,
        "w": 112,
        "h": 145,
        "label": "BRAKE KM"
      },
      {
        "type": "device",
        "x": 14,
        "y": 218,
        "w": 80,
        "h": 145,
        "label": "SUPPLY",
        "icon": ""
      }
    ],
    "terminals": [
      {
        "id": "P",
        "x": 54,
        "y": 265,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "E1",
        "x": 10,
        "y": 128,
        "label": "1",
        "colorHint": "#ef4444"
      },
      {
        "id": "E2",
        "x": 82,
        "y": 128,
        "label": "2",
        "colorHint": "#ef4444"
      },
      {
        "id": "D1A",
        "x": 108,
        "y": 128,
        "label": "1",
        "colorHint": "#ef4444"
      },
      {
        "id": "D1B",
        "x": 180,
        "y": 128,
        "label": "2",
        "colorHint": "#ef4444"
      },
      {
        "id": "D2A",
        "x": 205,
        "y": 128,
        "label": "1",
        "colorHint": "#ef4444"
      },
      {
        "id": "D2B",
        "x": 277,
        "y": 128,
        "label": "2",
        "colorHint": "#ef4444"
      },
      {
        "id": "A1",
        "x": 280,
        "y": 265,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "A2",
        "x": 280,
        "y": 330,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "N",
        "x": 54,
        "y": 330,
        "label": "N",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "P",
        "b": "E1",
        "color": "red"
      },
      {
        "a": "E2",
        "b": "D1A",
        "color": "red"
      },
      {
        "a": "D1B",
        "b": "D2A",
        "color": "red"
      },
      {
        "a": "D2B",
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
        "P",
        "N"
      ],
      [
        "E2",
        "A1"
      ],
      [
        "D1B",
        "A1"
      ],
      [
        "A1",
        "A2"
      ]
    ],
    "winMsg": "✅ Zero Accident! Safety chain ka ek bhi contact khula toh Lift brake lock rahega!"
  },

  // Level 94: Smart Street Light (Photocell + Timer Override + Contactor)
  {
    "title": "Level 94: Street Light Panel — Photocell aur Astronomical Timer ko parallel mein rakh kar Contactor chalao!",
    "parts": [
      {
        "type": "timer",
        "x": 16,
        "y": 40,
        "w": 92,
        "h": 125,
        "label": "PHOTOCELL",
        "sub": "SENSOR"
      },
      {
        "type": "timer",
        "x": 16,
        "y": 225,
        "w": 92,
        "h": 125,
        "label": "ASTRO TMR"
      },
      {
        "type": "contactor",
        "x": 262,
        "y": 110,
        "w": 125,
        "h": 185,
        "label": "LIGHT KM"
      },
      {
        "type": "device",
        "x": 140,
        "y": 172,
        "w": 92,
        "h": 122,
        "label": "SUPPLY",
        "icon": ""
      }
    ],
    "terminals": [
      {
        "id": "P",
        "x": 186,
        "y": 218,
        "label": "L",
        "colorHint": "#ef4444"
      },
      {
        "id": "PI",
        "x": 16,
        "y": 102,
        "label": "IN",
        "colorHint": "#ef4444"
      },
      {
        "id": "TI",
        "x": 16,
        "y": 288,
        "label": "IN",
        "colorHint": "#ef4444"
      },
      {
        "id": "PO",
        "x": 108,
        "y": 102,
        "label": "OUT",
        "colorHint": "#ef4444"
      },
      {
        "id": "TO",
        "x": 108,
        "y": 288,
        "label": "OUT",
        "colorHint": "#ef4444"
      },
      {
        "id": "A1",
        "x": 262,
        "y": 155,
        "label": "A1",
        "colorHint": "#ef4444"
      },
      {
        "id": "A2",
        "x": 262,
        "y": 250,
        "label": "A2",
        "colorHint": "#9ca3af"
      },
      {
        "id": "N",
        "x": 186,
        "y": 268,
        "label": "N",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "P",
        "b": "PI",
        "color": "red"
      },
      {
        "a": "P",
        "b": "TI",
        "color": "red"
      },
      {
        "a": "PO",
        "b": "A1",
        "color": "red"
      },
      {
        "a": "TO",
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
        "P",
        "N"
      ],
      [
        "A1",
        "A2"
      ]
    ],
    "winMsg": "✅ Dual Redundancy! Chahe badal ho ya shaam, street lights time par ON ho jayengi!"
  },

  // Level 95: Dual 22kW EV Charger Load-Sharing Panel
  {
    "title": "Level 95: EV Hub — 4P RCBO se EV-1 (3-Phase: R-Y-B-N-PE) aur EV-2 7kW (single phase: R-N-PE) jodo!",
    "parts": [
      {
        "type": "db",
        "x": 12,
        "y": 65,
        "w": 72,
        "h": 285,
        "label": "RCBO 4P"
      },
      {
        "type": "vfd",
        "x": 255,
        "y": 28,
        "w": 132,
        "h": 200,
        "label": "EV-1 22kW"
      },
      {
        "type": "vfd",
        "x": 255,
        "y": 245,
        "w": 132,
        "h": 140,
        "label": "EV-2 7kW"
      }
    ],
    "terminals": [
      {
        "id": "R",
        "x": 84,
        "y": 105,
        "label": "R",
        "colorHint": "#ef4444"
      },
      {
        "id": "Y",
        "x": 84,
        "y": 162,
        "label": "Y",
        "colorHint": "#facc15"
      },
      {
        "id": "B",
        "x": 84,
        "y": 218,
        "label": "B",
        "colorHint": "#3b82f6"
      },
      {
        "id": "N",
        "x": 84,
        "y": 274,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "E",
        "x": 84,
        "y": 330,
        "label": "PE",
        "colorHint": "#22c55e"
      },
      {
        "id": "E1R",
        "x": 255,
        "y": 62,
        "label": "L1",
        "colorHint": "#ef4444"
      },
      {
        "id": "E1Y",
        "x": 255,
        "y": 95,
        "label": "L2",
        "colorHint": "#facc15"
      },
      {
        "id": "E1B",
        "x": 255,
        "y": 128,
        "label": "L3",
        "colorHint": "#3b82f6"
      },
      {
        "id": "E2N",
        "x": 255,
        "y": 320,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "E2E",
        "x": 255,
        "y": 360,
        "label": "PE",
        "colorHint": "#22c55e"
      },
      {
        "id": "E1N",
        "x": 255,
        "y": 162,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "E1E",
        "x": 255,
        "y": 198,
        "label": "PE",
        "colorHint": "#22c55e"
      },
      {
        "id": "E2L",
        "x": 255,
        "y": 282,
        "label": "L",
        "colorHint": "#ef4444"
      }
    ],
    "required": [
      {
        "a": "R",
        "b": "E1R",
        "color": "red"
      },
      {
        "a": "Y",
        "b": "E1Y",
        "color": "yellow"
      },
      {
        "a": "B",
        "b": "E1B",
        "color": "blue"
      },
      {
        "a": "N",
        "b": "E1N",
        "color": "black"
      },
      {
        "a": "E",
        "b": "E1E",
        "color": "green"
      },
      {
        "a": "R",
        "b": "E2L",
        "color": "red"
      },
      {
        "a": "N",
        "b": "E2N",
        "color": "black"
      },
      {
        "a": "E",
        "b": "E2E",
        "color": "green"
      }
    ],
    "forbidden": [
      [
        "R",
        "Y"
      ],
      [
        "Y",
        "B"
      ],
      [
        "R",
        "N"
      ],
      [
        "R",
        "E"
      ]
    ],
    "winMsg": "⚡ Fast Charging Hub Live! EV-1 (22kW, 3-phase) aur EV-2 (7kW, single phase) charging ke liye ready!"
  },

  // Level 96: Data Center Online UPS + Maintenance Bypass (STS)
  {
    title: "Level 96: Tier-4 Data Center — Server Bus ko UPS Output aur Static Bypass dono se zero-downtime wiring do!",
    parts: [
      { type: 'db', x: 10, y: 35, w: 72, h: 145, label: 'UPS INV' },
      { type: 'db', x: 10, y: 225, w: 72, h: 145, label: 'MAINT BYP' },
      { type: 'ats', x: 245, y: 65, w: 142, h: 275, label: 'STS/MBP' }
    ],
    terminals: [
      { id: 'UL', x: 82, y: 80, label: 'L', colorHint: '#facc15' },
      { id: 'UN', x: 82, y: 135, label: 'N', colorHint: '#9ca3af' },
      { id: 'BL', x: 82, y: 270, label: 'L', colorHint: '#ef4444' },
      { id: 'BN', x: 82, y: 325, label: 'N', colorHint: '#9ca3af' },
      { id: 'SL1', x: 245, y: 110, label: 'UPS-L', colorHint: '#facc15' },
      { id: 'SL2', x: 245, y: 200, label: 'BYP-L', colorHint: '#ef4444' },
      { id: 'SN', x: 245, y: 295, label: 'N', colorHint: '#9ca3af' }
    ],
    required: [
      { a: 'UL', b: 'SL1', color: 'yellow' },
      { a: 'BL', b: 'SL2', color: 'red' },
      { a: 'UN', b: 'SN', color: 'black' },
      { a: 'BN', b: 'SN', color: 'black' }
    ],
    forbidden: [['UL', 'BL'], ['SL1', 'SL2']],
    winMsg: "✅ 99.99% Uptime! Server bina 1 second band hue maintenance mode par ja sakta hai!"
  },

  // Level 97: VFD + DOL Bypass Interlock (3-Phase + Phase Match)
  {
    title: "Level 97: VFD/Bypass Panel — VFD (U-V-W) aur Bypass KM (T1-T2-T3) dono ko bina phase swap kiye Motor se jodo!",
    parts: [
      { type: 'vfd', x: 14, y: 35, w: 94, h: 155, label: 'VFD OUT' },
      { type: 'contactor', x: 14, y: 220, w: 94, h: 155, label: 'BYP KM' },
      { type: 'motor', x: 266, y: 95, w: 122, h: 225, label: 'AHU MTR' }
    ],
    terminals: [
      { id: 'VU', x: 108, y: 72, label: 'U', colorHint: '#ef4444' },
      { id: 'VV', x: 108, y: 112, label: 'V', colorHint: '#facc15' },
      { id: 'VW', x: 108, y: 152, label: 'W', colorHint: '#3b82f6' },
      { id: 'BU', x: 108, y: 258, label: 'T1', colorHint: '#ef4444' },
      { id: 'BV', x: 108, y: 298, label: 'T2', colorHint: '#facc15' },
      { id: 'BW', x: 108, y: 338, label: 'T3', colorHint: '#3b82f6' },
      { id: 'MU', x: 266, y: 140, label: 'U', colorHint: '#ef4444' },
      { id: 'MV', x: 266, y: 205, label: 'V', colorHint: '#facc15' },
      { id: 'MW', x: 266, y: 270, label: 'W', colorHint: '#3b82f6' }
    ],
    required: [
      { a: 'VU', b: 'MU', color: 'red' }, { a: 'VV', b: 'MV', color: 'yellow' }, { a: 'VW', b: 'MW', color: 'blue' },
      { a: 'BU', b: 'MU', color: 'red' }, { a: 'BV', b: 'MV', color: 'yellow' }, { a: 'BW', b: 'MW', color: 'blue' }
    ],
    forbidden: [['VU', 'VV'], ['BU', 'BV'], ['VU', 'MV'], ['BU', 'MW']],
    winMsg: "✅ Exact Phase Match! VFD fail hone par bhi fan seedhi direction mein bypass par chalega!"
  },

  // Level 98: Type-1+2 Lightning SPD + Earth Pit Grid
  {
    title: "Level 98: Lightning SPD — Main 415V DB ke paanchon poles (R-Y-B-N-PE) ko 40kA Surge Arrestor par sahi jodo!",
    parts: [
      { type: 'db', x: 12, y: 60, w: 74, h: 295, label: 'MAIN ACB' },
      { type: 'olr', x: 256, y: 60, w: 132, h: 295, label: 'SPD 40kA' }
    ],
    terminals: [
      { id: 'R', x: 86, y: 100, label: 'R', colorHint: '#ef4444' },
      { id: 'Y', x: 86, y: 155, label: 'Y', colorHint: '#facc15' },
      { id: 'B', x: 86, y: 210, label: 'B', colorHint: '#3b82f6' },
      { id: 'N', x: 86, y: 265, label: 'N', colorHint: '#9ca3af' },
      { id: 'E', x: 86, y: 320, label: 'PE', colorHint: '#22c55e' },
      { id: 'SR', x: 256, y: 100, label: 'L1', colorHint: '#ef4444' },
      { id: 'SY', x: 256, y: 155, label: 'L2', colorHint: '#facc15' },
      { id: 'SB', x: 256, y: 210, label: 'L3', colorHint: '#3b82f6' },
      { id: 'SN', x: 256, y: 265, label: 'N', colorHint: '#9ca3af' },
      { id: 'SE', x: 256, y: 320, label: 'PE', colorHint: '#22c55e' }
    ],
    required: [
      { a: 'R', b: 'SR', color: 'red' },
      { a: 'Y', b: 'SY', color: 'yellow' },
      { a: 'B', b: 'SB', color: 'blue' },
      { a: 'N', b: 'SN', color: 'black' },
      { a: 'E', b: 'SE', color: 'green' }
    ],
    forbidden: [['R', 'Y'], ['Y', 'B'], ['R', 'N'], ['R', 'E']],
    winMsg: "⚡ Surge Protected! Aasmani bijli ab seedha earth pit mein chali jayegi!"
  },

  // Level 99: Grand Plant Main LV Panel (Trafo → ACB → R-Y-B Lamps + Voltmeter)
  {
    "title": "Level 99: Grand LV Panel — Trafo se ACB tak R-Y-B-N do, phir teeno Phase Lamps (Phase + Neutral) aur Voltmeter (R-Y) lagao!",
    "parts": [
      {
        "type": "transformer",
        "x": 10,
        "y": 70,
        "w": 74,
        "h": 270,
        "label": "TRAFO LV"
      },
      {
        "type": "db",
        "x": 128,
        "y": 70,
        "w": 80,
        "h": 270,
        "label": "ACB MAIN"
      },
      {
        "type": "lamp",
        "x": 280,
        "y": 25,
        "w": 105,
        "h": 80,
        "label": "LAMP (R)"
      },
      {
        "type": "lamp",
        "x": 280,
        "y": 120,
        "w": 105,
        "h": 80,
        "label": "LAMP (Y)"
      },
      {
        "type": "lamp",
        "x": 280,
        "y": 215,
        "w": 105,
        "h": 80,
        "label": "LAMP (B)"
      },
      {
        "type": "meter",
        "x": 280,
        "y": 310,
        "w": 105,
        "h": 80,
        "label": "VOLT (V)"
      }
    ],
    "terminals": [
      {
        "id": "TR",
        "x": 84,
        "y": 120,
        "label": "R",
        "colorHint": "#ef4444"
      },
      {
        "id": "TY",
        "x": 84,
        "y": 205,
        "label": "Y",
        "colorHint": "#facc15"
      },
      {
        "id": "TB",
        "x": 84,
        "y": 290,
        "label": "B",
        "colorHint": "#3b82f6"
      },
      {
        "id": "AR",
        "x": 128,
        "y": 120,
        "label": "R",
        "colorHint": "#ef4444"
      },
      {
        "id": "OR",
        "x": 208,
        "y": 120,
        "label": "R",
        "colorHint": "#ef4444"
      },
      {
        "id": "AY",
        "x": 128,
        "y": 205,
        "label": "Y",
        "colorHint": "#facc15"
      },
      {
        "id": "OY",
        "x": 208,
        "y": 205,
        "label": "Y",
        "colorHint": "#facc15"
      },
      {
        "id": "AB",
        "x": 128,
        "y": 290,
        "label": "B",
        "colorHint": "#3b82f6"
      },
      {
        "id": "OB",
        "x": 208,
        "y": 290,
        "label": "B",
        "colorHint": "#3b82f6"
      },
      {
        "id": "LR",
        "x": 280,
        "y": 65,
        "label": "R",
        "colorHint": "#ef4444"
      },
      {
        "id": "LY",
        "x": 280,
        "y": 160,
        "label": "Y",
        "colorHint": "#facc15"
      },
      {
        "id": "LB",
        "x": 280,
        "y": 255,
        "label": "B",
        "colorHint": "#3b82f6"
      },
      {
        "id": "V1",
        "x": 280,
        "y": 335,
        "label": "R",
        "colorHint": "#ef4444"
      },
      {
        "id": "V2",
        "x": 280,
        "y": 370,
        "label": "Y",
        "colorHint": "#facc15"
      },
      {
        "id": "TN",
        "x": 84,
        "y": 325,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "AN",
        "x": 128,
        "y": 325,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "ON",
        "x": 208,
        "y": 325,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "NR",
        "x": 385,
        "y": 65,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "NY",
        "x": 385,
        "y": 160,
        "label": "N",
        "colorHint": "#9ca3af"
      },
      {
        "id": "NB",
        "x": 385,
        "y": 255,
        "label": "N",
        "colorHint": "#9ca3af"
      }
    ],
    "required": [
      {
        "a": "TR",
        "b": "AR",
        "color": "red"
      },
      {
        "a": "TY",
        "b": "AY",
        "color": "yellow"
      },
      {
        "a": "TB",
        "b": "AB",
        "color": "blue"
      },
      {
        "a": "TN",
        "b": "AN",
        "color": "black"
      },
      {
        "a": "OR",
        "b": "LR",
        "color": "red"
      },
      {
        "a": "OY",
        "b": "LY",
        "color": "yellow"
      },
      {
        "a": "OB",
        "b": "LB",
        "color": "blue"
      },
      {
        "a": "ON",
        "b": "NB",
        "color": "black"
      },
      {
        "a": "NB",
        "b": "NY",
        "color": "black"
      },
      {
        "a": "NY",
        "b": "NR",
        "color": "black"
      },
      {
        "a": "OR",
        "b": "V1",
        "color": "red"
      },
      {
        "a": "OY",
        "b": "V2",
        "color": "yellow"
      }
    ],
    "forbidden": [
      [
        "AR",
        "AY"
      ],
      [
        "AY",
        "AB"
      ],
      [
        "V1",
        "V2"
      ]
    ],
    "winMsg": "🔥 Bas 1 Level door ho! Ab aakhiri Grand Boss Level 100 ki baari!"
  },

  // Level 100: GRAND FINALE — Ultimate Automated Smart Substation
  {
    "title": "Level 100 (GRAND FINALE): Smart Substation — Trafo + Solar → ATS → PLC → VFD → Plant Motor + Earth!",
    "parts": [
      {
        "type": "transformer",
        "x": 8,
        "y": 40,
        "w": 66,
        "h": 120,
        "label": "TRAFO"
      },
      {
        "type": "solar",
        "x": 8,
        "y": 225,
        "w": 66,
        "h": 120,
        "label": "SOLAR"
      },
      {
        "type": "ats",
        "x": 112,
        "y": 100,
        "w": 72,
        "h": 215,
        "label": "ATS"
      },
      {
        "type": "plc",
        "x": 222,
        "y": 35,
        "w": 72,
        "h": 130,
        "label": "PLC"
      },
      {
        "type": "vfd",
        "x": 222,
        "y": 225,
        "w": 72,
        "h": 130,
        "label": "VFD"
      },
      {
        "type": "motor",
        "x": 328,
        "y": 115,
        "w": 78,
        "h": 175,
        "label": "PLANT"
      }
    ],
    "terminals": [
      {
        "id": "T1",
        "x": 74,
        "y": 100,
        "label": "R",
        "colorHint": "#ef4444"
      },
      {
        "id": "S1",
        "x": 74,
        "y": 285,
        "label": "Y",
        "colorHint": "#facc15"
      },
      {
        "id": "A1",
        "x": 112,
        "y": 145,
        "label": "A",
        "colorHint": "#ef4444"
      },
      {
        "id": "A2",
        "x": 112,
        "y": 245,
        "label": "B",
        "colorHint": "#facc15"
      },
      {
        "id": "AO",
        "x": 184,
        "y": 145,
        "label": "CTRL",
        "colorHint": "#3b82f6"
      },
      {
        "id": "AP",
        "x": 184,
        "y": 245,
        "label": "PWR",
        "colorHint": "#ef4444"
      },
      {
        "id": "PI",
        "x": 222,
        "y": 98,
        "label": "IN",
        "colorHint": "#3b82f6"
      },
      {
        "id": "PO",
        "x": 294,
        "y": 98,
        "label": "RUN",
        "colorHint": "#3b82f6"
      },
      {
        "id": "VI",
        "x": 222,
        "y": 285,
        "label": "IN",
        "colorHint": "#ef4444"
      },
      {
        "id": "VO",
        "x": 294,
        "y": 285,
        "label": "OUT",
        "colorHint": "#ef4444"
      },
      {
        "id": "M1",
        "x": 328,
        "y": 155,
        "label": "CMD",
        "colorHint": "#3b82f6"
      },
      {
        "id": "M2",
        "x": 328,
        "y": 245,
        "label": "PWR",
        "colorHint": "#ef4444"
      },
      {
        "id": "PE",
        "x": 184,
        "y": 290,
        "label": "PE",
        "colorHint": "#22c55e"
      },
      {
        "id": "ME",
        "x": 328,
        "y": 285,
        "label": "PE",
        "colorHint": "#22c55e"
      }
    ],
    "required": [
      {
        "a": "T1",
        "b": "A1",
        "color": "red"
      },
      {
        "a": "S1",
        "b": "A2",
        "color": "yellow"
      },
      {
        "a": "AO",
        "b": "PI",
        "color": "blue"
      },
      {
        "a": "AP",
        "b": "VI",
        "color": "red"
      },
      {
        "a": "PO",
        "b": "M1",
        "color": "blue"
      },
      {
        "a": "VO",
        "b": "M2",
        "color": "red"
      },
      {
        "a": "PE",
        "b": "ME",
        "color": "green"
      }
    ],
    "forbidden": [
      [
        "A1",
        "A2"
      ],
      [
        "PI",
        "VI"
      ],
      [
        "AO",
        "AP"
      ],
      [
        "M1",
        "M2"
      ]
    ],
    "winMsg": "🏆 Level 100 poora! Ab asli site ke 25 naye mushkil kaam (101–125) ki baari!"
  }
);

   
  


