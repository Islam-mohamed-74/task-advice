import "../styles/Divider.css";

export default function Divider() {
  return (
    <div className="divider-container">
      {/* Mobile Divider */}

      <img
        src="/public/images/pattern-divider-mobile.svg"
        alt=""
        className="divider-mobile"
      />

      {/* Desktop Divider */}

      <img
        src="/public/images/pattern-divider-desktop.svg"
        alt=""
        className="divider-desktop"
      />
    </div>
  );
}
