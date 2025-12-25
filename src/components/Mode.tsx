const Mode = () => {
  return (
    <div className="mode">
      <div>
        <p>
          <span>Difficulty:</span>
        </p>
        <button>Easy</button>
        <button>Medium</button>
        <button>Hard</button>
      </div>
      <div>
        <p>
          <span>Mode:</span>
        </p>
        <button>Timed(60s)</button>
        <button>Passage</button>
      </div>
    </div>
  );
};

export default Mode;
