 
const SectionHeader = ({ label = 'LABEL', icon }) => {
  return (
    <div className="sh-wrapper">
      {/* Icon — defaults to person icon, can pass custom SVG */}
      <span className="sh-icon">
        {icon ? icon : (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
            xmlns="http://www.w3.org/2000/svg"
            stroke="#999BDA" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round"
          >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        )}
      </span>
 
      {/* Label text */}
      <span className="sh-label">{label}</span>
    </div>
  );
};
 
export default SectionHeader;
 