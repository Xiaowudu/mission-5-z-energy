import styles from "./LeaveModal.module.css";

// Props:
// onLeave  — called when user confirms they want to leave
// onStay   — called when user wants to stay on the page
export default function LeaveModal({ onLeave, onStay }) {
  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalCard}>
        <button className={styles.modalClose} onClick={onStay}>
          ✕
        </button>

        <p className={styles.modalMessage}>
          Going back to the home page will clear your current search and all
          selected filters.
        </p>
        <p className={styles.modalWarning}>This can't be undone.</p>

        <div className={styles.modalButtons}>
          <button className={styles.modalBtnLeave} onClick={onLeave}>
            Leave &amp; lose my results
          </button>
          <button className={styles.modalBtnStay} onClick={onStay}>
            Stay &amp; keep my results
          </button>
        </div>
      </div>
    </div>
  );
}
