window.STREAMAPD_DATA = {
  chapters: [
    { time: 0, label: "Overview", stamp: "00:00" },
    { time: 6, label: "Two mismatches", stamp: "00:06" },
    { time: 44, label: "StreamAgent", stamp: "00:44" },
    { time: 55, label: "StreamAPD", stamp: "00:55" },
    { time: 67, label: "Case studies", stamp: "01:07" },
    { time: 114.5, label: "Main results", stamp: "01:54" }
  ],

  models: [
    { name: "Qwen3-VL-8B", sub: "+ StreamAPD", icon: "assets/logos/kf_indigo.png", ours: true, cTop: "var(--indigo)", cBase: "var(--indigo-pale)" },
    { name: "Qwen3.5-9B", sub: "+ StreamAPD", icon: "assets/logos/kf_violet.png", ours: true, cTop: "var(--violet)", cBase: "var(--violet-pale)" },
    { name: "Qwen3.5-4B", sub: "+ StreamAPD", icon: "assets/logos/kf_coral.png", ours: true, cTop: "var(--coral)", cBase: "var(--coral-pale)" },
    { name: "AURA", sub: "(8B)", icon: "assets/logos/icon_aura.png", ours: false },
    { name: "JoyAI-VL", sub: "(8B)", icon: "assets/logos/icon_joyai.png", ours: false },
    { name: "StreamOPD", sub: "(4B)", icon: "assets/logos/icon_streamopd.png", ours: false },
    { name: "VideoChat3", sub: "(4B)", icon: "assets/logos/icon_videochat3.png", ours: false },
    { name: "StreamForest", sub: "(7B)", icon: "assets/logos/icon_streamforest.png", ours: false },
    { name: "ThinkStream", sub: "(3B)", icon: "assets/logos/icon_thinkstream.png", ours: false }
  ],

  benchmarks: [
    {
      id: "overall",
      name: "Overall",
      decimals: 1,
      min: 0,
      max: 54,
      base: [42.36, 35.70, 38.15],
      vals: [49.99, 48.84, 46.52, 42.70, 39.20, 37.69, 36.67, 34.34, 25.60]
    },
    {
      id: "ovo",
      name: "OVO-Bench",
      decimals: 1,
      min: 44,
      max: 70,
      base: [61.53, 61.24, 59.17],
      vals: [64.07, 66.33, 63.41, 65.85, 60.08, 61.25, 58.67, 51.89, 51.15]
    },
    {
      id: "sbreal",
      name: "SB-Real",
      decimals: 1,
      min: 70,
      max: 91,
      base: [83.36, 84.76, 81.80],
      vals: [85.04, 88.36, 86.64, 83.60, 78.44, 84.24, 81.48, 75.72, 75.88]
    },
    {
      id: "ovbench",
      name: "OVBench",
      decimals: 1,
      min: 28,
      max: 66,
      base: [53.83, 46.70, 43.46],
      vals: [57.57, 60.17, 56.11, 53.84, 59.42, 47.85, 59.45, 62.96, 34.74]
    },
    {
      id: "odvbench",
      name: "ODVBench",
      decimals: 1,
      min: 42,
      max: 74,
      base: [58.22, 56.52, 54.35],
      vals: [63.45, 63.63, 63.78, 60.52, 64.76, 53.12, 70.34, 60.05, 49.43]
    },
    {
      id: "sbpro",
      name: "SB-Pro",
      decimals: 1,
      min: 10,
      max: 60,
      base: [40.80, 27.20, 33.60],
      vals: [55.20, 55.60, 43.20, 56.00, 28.00, 37.60, 24.40, 20.80, 19.60]
    },
    {
      id: "phostream",
      name: "PhoStream",
      decimals: 1,
      min: 8,
      max: 61,
      base: [36.07, 36.77, 32.28],
      vals: [54.27, 42.00, 48.91, 57.04, 33.12, 32.08, 13.30, 23.04, 15.67]
    },
    {
      id: "omnimmi",
      name: "OmniMMI",
      decimals: 1,
      min: 0,
      max: 29,
      base: [22.77, 14.80, 15.57],
      vals: [23.80, 25.93, 19.77, 21.97, 17.77, 12.53, 14.67, 12.03, 4.63]
    },
    {
      id: "vispeak",
      name: "ViSpeak",
      decimals: 2,
      min: 0,
      max: 2.7,
      base: [2.14, 0.82, 2.12],
      vals: [2.44, 2.00, 2.13, 0.87, 1.34, 1.84, 1.27, 1.73, 0.08]
    },
    {
      id: "spot",
      name: "SPOT-Bench",
      decimals: 1,
      min: 0,
      max: 20,
      base: [3.48, 3.76, 4.53],
      vals: [18.00, 15.24, 11.12, 7.36, 9.05, 3.47, 6.13, 0.82, 1.93]
    },
    {
      id: "ipibench",
      name: "IPIBench",
      decimals: 1,
      min: 0,
      max: 34,
      base: [20.77, 8.89, 14.39],
      vals: [29.65, 31.09, 29.60, 3.39, 14.51, 7.94, 12.78, 1.60, 1.39]
    }
  ]
};
