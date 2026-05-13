export const initialFilters = {
  filterName: '',
  filterPriceFrom: '',
  filterPriceTo: '',
  filterHorseFrom: '',
  filterHorseTo: '',
  filterVolumeFrom: '',
  filterVolumeTo: ''
};

const Filter = ({ filters, setFilters, resetFilters }) => {
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFilters({ ...filters, [name]: value });
  };

  return (
    <fieldset>
      <legend>Фильтры для поиска</legend>

      <label>
        Название:
        <input name="filterName" type="text" value={filters.filterName} onChange={handleChange} />
      </label>
      <br />

      <label>
        Стоимость от:
        <input name="filterPriceFrom" type="number" value={filters.filterPriceFrom} onChange={handleChange} />
      </label>
      <br />

      <label>
        Стоимость до:
        <input name="filterPriceTo" type="number" value={filters.filterPriceTo} onChange={handleChange} />
      </label>
      <br />

      <label>
        Мощность от:
        <input name="filterHorseFrom" type="number" value={filters.filterHorseFrom} onChange={handleChange} />
      </label>
      <br />

      <label>
        Мощность до:
        <input name="filterHorseTo" type="number" value={filters.filterHorseTo} onChange={handleChange} />
      </label>
      <br />

      <label>
        Объём от:
        <input name="filterVolumeFrom" type="number" step="0.1" value={filters.filterVolumeFrom} onChange={handleChange} />
      </label>
      <br />

      <label>
        Объём до:
        <input name="filterVolumeTo" type="number" step="0.1" value={filters.filterVolumeTo} onChange={handleChange} />
      </label>
      <br />

      <input type="button" value="Очистить фильтр" onClick={resetFilters} />
    </fieldset>
  );
};

export default Filter;
