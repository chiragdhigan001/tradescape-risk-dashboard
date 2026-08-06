import { Activity } from "lucide-react";

function Header() {
  return (
    <header className="header">
      <div className="brand">
        <div className="brand-icon">
          <Activity size={22} />
        </div>

        <div>
          <h1>Tradescape</h1>
          <p>Trader Risk Dashboard</p>
        </div>
      </div>

      <div className="live-status">
        <span />
        Evaluation Account
      </div>
    </header>
  );
}

export default Header;