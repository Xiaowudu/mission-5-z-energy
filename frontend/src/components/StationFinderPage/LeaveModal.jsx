import styles from "./LeaveModal.module.css";

// Props:
// onLeave — called when user confirms they want to leave
// onStay  — called when user wants to stay (also used by the X button)
export default function LeaveModal({ onLeave, onStay }) {
  return (
    // Fixed overlay covers the entire page behind the modal
    <div className={styles.modalOverlay}>
      <div className={styles.modalCard}>
        {/* X button also calls onStay*/}
        <button className={styles.modalClose} onClick={onStay}>
          ✕
        </button>

        <p className={styles.modalMessage}>
          Going back to the home page will clear your current search and all
          selected filters.
        </p>

        <p className={styles.modalWarning}>This can't be undone.</p>

        <div className={styles.modalButtons}>
          {/* Leave, navigates away from page and clears the search */}
          <button className={styles.modalBtnLeave} onClick={onLeave}>
            Leave &amp; lose my results
          </button>

          {/* Stay, closes the modal and keeps everything  */}
          <button className={styles.modalBtnStay} onClick={onStay}>
            Stay &amp; keep my results
          </button>
        </div>
      </div>
    </div>
  );
}
