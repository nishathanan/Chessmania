import { useState } from 'react'

function KingPiece() {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="king-wrapper"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className={`king-container ${hovered ? 'hovered' : ''}`}>

        <div className="orbit-ring ring-1">
          <div className="orbit-particle"></div>
        </div>
        <div className="orbit-ring ring-2">
          <div className="orbit-particle"></div>
        </div>
        <div className="orbit-ring ring-3">
          <div className="orbit-particle"></div>
        </div>

        <div className="hud-line hud-top-left"></div>
        <div className="hud-line hud-top-right"></div>
        <div className="hud-line hud-bottom-left"></div>
        <div className="hud-line hud-bottom-right"></div>

        <div className="king-core">
          <div className="core-inner"></div>
        </div>

        <div className="king-piece">♔</div>

        {hovered && (
          <>
            <div className="data-particle p1"></div>
            <div className="data-particle p2"></div>
            <div className="data-particle p3"></div>
            <div className="data-particle p4"></div>
            <div className="data-particle p5"></div>
            <div className="data-particle p6"></div>
          </>
        )}
      </div>

      {hovered && (
        <div className="hud-label">
          <span>UNIT: KING</span>
          <span>CLASS: ROYAL</span>
          <span>STATUS: ACTIVE</span>
        </div>
      )}
    </div>
  )
}

export default KingPiece