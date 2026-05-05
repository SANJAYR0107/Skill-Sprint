import "../styles/topbar.css";

export default function Topbar({
  onToggleSidebar,
  isSidebarOpen,
  themeMode,
  onThemeChange,
}) {
  const modes = ["light", "dark"];
  const labels = {
    light: "Light",
    dark: "Dark",
  };
  const currentIndex = Math.max(0, modes.indexOf(themeMode));
  const nextMode = modes[(currentIndex + 1) % modes.length];

  return (
    <div className="topbar">
      <button
        type="button"
        className="menu-btn"
        onClick={onToggleSidebar}
        aria-label={isSidebarOpen ? "Hide menu" : "Show menu"}
      >
        <span />
        <span />
        <span />
      </button>
      <button
        type="button"
        className="bulb-toggle"
        onClick={() => onThemeChange(nextMode)}
        aria-label={`Theme: ${labels[themeMode]}. Tap to switch to ${labels[nextMode]}`}
        title={`Theme: ${labels[themeMode]} (next: ${labels[nextMode]})`}
      >
        <span className="bulb-label">{labels[themeMode]}</span>
      </button>
    </div>
  );
}
