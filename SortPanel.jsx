const SortPanel = ({ fields, sortRules, setSortRules, resetSort }) => {
  const selectedBeforeIndex = (targetIndex) => {
    return sortRules
      .slice(0, targetIndex)
      .map((rule) => rule.field)
      .filter((field) => field !== '');
  };

  const getAvailableFields = (index) => {
    const used = selectedBeforeIndex(index);
    return fields.filter((field) => !used.includes(field));
  };

  const isDisabled = (index) => {
    if (index === 0) return false;
    return sortRules[index - 1].field === '';
  };

  const changeRule = (index, key, value) => {
    const nextRules = sortRules.map((rule, ruleIndex) => (
      ruleIndex === index ? { ...rule, [key]: value } : rule
    ));

    for (let i = 1; i < nextRules.length; i += 1) {
      if (nextRules[i - 1].field === '') {
        nextRules[i] = { field: '', direction: 'asc' };
      }
    }

    setSortRules(nextRules);
  };

  return (
    <fieldset>
      <legend>Сортировка</legend>
      {sortRules.map((rule, index) => {
        const disabled = isDisabled(index);
        const availableFields = getAvailableFields(index);

        return (
          <div className="sort-row" key={index}>
            <span>{index + 1} уровень:</span>
            <select
              value={rule.field}
              disabled={disabled}
              onChange={(event) => changeRule(index, 'field', event.target.value)}
            >
              <option value="">Нет</option>
              {availableFields.map((field) => (
                <option key={field} value={field}>{field}</option>
              ))}
            </select>
            <select
              value={rule.direction}
              disabled={disabled || rule.field === ''}
              onChange={(event) => changeRule(index, 'direction', event.target.value)}
            >
              <option value="asc">По возрастанию</option>
              <option value="desc">По убыванию</option>
            </select>
          </div>
        );
      })}
      <input type="button" value="Очистить сортировку" onClick={resetSort} />
    </fieldset>
  );
};

export default SortPanel;
