import "./LeaveModal.css";

// Props:
// onLeave  — called when user confirms they want to leave
// onStay   — called when user wants to stay on the page
export default function LeaveModal({ onLeave, onStay }) {
  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <button className="modal-close" onClick={onStay}>
          ✕
        </button>

        <p className="modal-message">
          Going back to the home page will clear your current search and all
          selected filters.
        </p>
        <p className="modal-warning">This can't be undone.</p>

        <div className="modal-buttons">
          <button className="modal-btn-leave" onClick={onLeave}>
            Leave &amp; lose my results
          </button>
          <button className="modal-btn-stay" onClick={onStay}>
            Stay &amp; keep my results
          </button>
        </div>
      </div>
    </div>
  );
}
