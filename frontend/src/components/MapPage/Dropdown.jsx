import dropdown from "../../assets/dropdown.png";

const FilterButtonMultiSelectPopup = ({ label, options, open, setOpen, selected, setSelected }) => {
  const isOpen = open === label;
  const toggleOption = (option) => {
    if (selected.includes(option)) {
      if (selected.length === 1) {
      return; // do nothing
      }
      setSelected(selected.filter(item => item !== option));
    } else {
      setSelected([...selected, option]);
    }
  };

  return (
    <div className="filter-wrapper">
      <button className="filter-btn" onClick={() => setOpen(isOpen ? null : label)}>
        {label}
        <img className="icon" src={dropdown}></img>
      </button>

      {isOpen && (
      <div className="dropdown">
        <div className="dropdown-header">
          <span>{label}</span>
          <span className="close" onClick={() => setOpen(null)}>✕</span>
        </div>

        {options.map(option => (
              <div
                key={option}
                 className={`option ${selected.includes(option) ? 'active' : ''}`}
                 onClick={() => toggleOption(option)}
              >
                {option}
              </div>
        ))}
      </div>
      )}
    </div>
  );
};

const FilterButtonSingleSelectPopup = ({ label, options, open, setOpen, selected, setSelected }) => {
  const isOpen = open === label;
  return (
    <div className="filter-wrapper">
      <button className="filter-btn" onClick={() => setOpen(isOpen ? null : label)}>
        {label}
        <img className="icon" src={dropdown}></img>
      </button>

      {isOpen && (
      <div className="dropdown">
        <div className="dropdown-header">
          <span>{label}</span>
          <span className="close" onClick={() => setOpen(null)}>✕</span>
        </div>

        {options.map((option,i) => (
              <div
                key={i}
                 className={`option ${selected === option ? 'active' : ''}`}
                 onClick={() => setSelected(option)}
              >
                {option}
              </div>
        ))}
      </div>
      )}
    </div>
  );
};

export {FilterButtonMultiSelectPopup, FilterButtonSingleSelectPopup}