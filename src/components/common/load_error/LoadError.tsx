// Shown instead of a lazy dialog whose files couldn't be fetched (offline, or replaced by a newer
// deploy), so the rest of the page keeps working. It reuses the feedback toast's styles.
function LoadError({ onClose }: { onClose: () => void }) {
  return (
    <div role="alert">
      <button type="button" className="notification error show" onClick={onClose}>
        Couldn't open this. Please check your connection and reload the page.
      </button>
    </div>
  );
}

export default LoadError;
