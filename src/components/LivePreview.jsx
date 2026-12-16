function LivePreview({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="preview-overlay" onClick={onClose}>
      <div className="preview-box" onClick={(e) => e.stopPropagation()}>
        <div className="preview-bar">
          <span>{project.title}</span>
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            Open in new tab ↗
          </a>
          <button onClick={onClose}>✕</button>
        </div>
        <iframe src={project.liveUrl} title={project.title} />
      </div>
    </div>
  );
}

export default LivePreview;
