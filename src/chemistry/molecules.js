const water = {
  name: "Water",
  formula: "H2O",
  molecularWeight: 18.015,

  atoms: [
    {
      id: 0,
      element: "O",
      x: 110,
      y: 100
    },
    {
      id: 1,
      element: "H",
      x: 45,
      y: 45
    },
    {
      id: 2,
      element: "H",
      x: 175,
      y: 45
    }
  ],

  bonds: [
    {
      from: 0,
      to: 1,
      type: "single"
    },
    {
      from: 0,
      to: 2,
      type: "single"
    }
  ]
}

export { water }