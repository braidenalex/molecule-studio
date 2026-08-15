function Molecule2D({ molecule }) {
  return (
    <div className="molecule-2d">

      {/* Draw bonds */}
      {molecule.bonds.map((bond, index) => {
        const atom1 = molecule.atoms.find(
          (atom) => atom.id === bond.from
        )

        const atom2 = molecule.atoms.find(
          (atom) => atom.id === bond.to
        )

        const x1 = atom1.x + 22
        const y1 = atom1.y + 22

        const x2 = atom2.x + 22
        const y2 = atom2.y + 22

        const length = Math.sqrt(
          (x2 - x1) ** 2 + (y2 - y1) ** 2
        )

        const angle =
          Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI)

        return (
          <div
            key={index}
            style={{
              position: "absolute",
              left: `${x1}px`,
              top: `${y1}px`,
              width: `${length}px`,
              height: "4px",
              backgroundColor: "black",
              transform: `rotate(${angle}deg)`,
              transformOrigin: "left center",
              zIndex: 1,
            }}
          />
        )
      })}


      {/* Draw atoms */}
      {molecule.atoms.map((atom) => (
        <div
          key={atom.id}
          style={{
            position: "absolute",
            left: `${atom.x}px`,
            top: `${atom.y}px`,
            width: "45px",
            height: "45px",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor:
              atom.element === "O"
                ? "#ff6b6b"
                : "#ffffff",
            color: "black",
            border: "2px solid black",
            fontSize: "18px",
            fontWeight: "bold",
            zIndex: 2,
          }}
        >
          {atom.element}
        </div>
      ))}

    </div>
  )
}

export default Molecule2D