import { useEffect, useMemo, useState } from 'react';
import TableHead from './TableHead.jsx';
import TableBody from './TableBody.jsx';
import Filter, { initialFilters } from './Filter.jsx';
import SortPanel from './SortPanel.jsx';

const emptySortRules = [
  { field: '', direction: 'asc' },
  { field: '', direction: 'asc' },
  { field: '', direction: 'asc' }
];

const normalizeSortValue = (value, field) => {
  if (field === 'Стоимость' || field === 'Мощность') {
    return Number(value);
  }

  if (field === 'Объём') {
    if (value === null || value === undefined || value === '—') {
      return -Infinity;
    }
    return Number(value);
  }

  return String(value).toLowerCase();
};

const Table = ({ data, amountRows = 10, usePagination = true }) => {
  const [activePage, setActivePage] = useState(1);
  const [filters, setFilters] = useState(initialFilters);
  const [sortRules, setSortRules] = useState(emptySortRules);

  const fields = Object.keys(data[0]);

  const filteredData = useMemo(() => {
    const priceFrom = filters.filterPriceFrom === '' ? -Infinity : Number(filters.filterPriceFrom);
    const priceTo = filters.filterPriceTo === '' ? Infinity : Number(filters.filterPriceTo);
    const horseFrom = filters.filterHorseFrom === '' ? -Infinity : Number(filters.filterHorseFrom);
    const horseTo = filters.filterHorseTo === '' ? Infinity : Number(filters.filterHorseTo);
    const volumeFrom = filters.filterVolumeFrom === '' ? -Infinity : Number(filters.filterVolumeFrom);
    const volumeTo = filters.filterVolumeTo === '' ? Infinity : Number(filters.filterVolumeTo);

    return data.filter((car) => {
      const volume = car['Объём'];

      const byName = car['Название'].toLowerCase().includes(filters.filterName.toLowerCase().trim());
      const byPrice = car['Стоимость'] >= priceFrom && car['Стоимость'] <= priceTo;
      const byHorse = car['Мощность'] >= horseFrom && car['Мощность'] <= horseTo;
      const byVolume = volume === null ? true : volume >= volumeFrom && volume <= volumeTo;

      return byName && byPrice && byHorse && byVolume;
    });
  }, [data, filters]);

  const sortedData = useMemo(() => {
    const activeRules = sortRules.filter((rule) => rule.field !== '');
    const result = [...filteredData];

    if (activeRules.length === 0) {
      return result;
    }

    result.sort((first, second) => {
      for (const rule of activeRules) {
        const firstValue = normalizeSortValue(first[rule.field], rule.field);
        const secondValue = normalizeSortValue(second[rule.field], rule.field);

        let compare = 0;

        if (typeof firstValue === 'number' && typeof secondValue === 'number') {
          compare = firstValue - secondValue;
        } else {
          compare = String(firstValue).localeCompare(String(secondValue), 'ru');
        }

        if (compare !== 0) {
          return rule.direction === 'desc' ? -compare : compare;
        }
      }

      return 0;
    });

    return result;
  }, [filteredData, sortRules]);

  useEffect(() => {
    setActivePage(1);
  }, [filters, sortRules]);

  const pageCount = Math.max(1, Math.ceil(sortedData.length / Number(amountRows)));
  const startIndex = (activePage - 1) * Number(amountRows);
  const currentRows = usePagination
    ? sortedData.slice(startIndex, startIndex + Number(amountRows))
    : sortedData;

  const resetFilters = () => setFilters(initialFilters);
  const resetSort = () => setSortRules(emptySortRules);

  return (
    <>
      <Filter filters={filters} setFilters={setFilters} resetFilters={resetFilters} />
      <SortPanel fields={fields} sortRules={sortRules} setSortRules={setSortRules} resetSort={resetSort} />

      <table border="1" width="100%">
        <TableHead head={fields} />
        <TableBody body={currentRows} />
      </table>

      {usePagination && (
        <div className="pagination">
          {Array.from({ length: pageCount }, (_, index) => index + 1).map((page) => (
            <span
              key={page}
              className={page === activePage ? 'page-number active' : 'page-number'}
              onClick={() => setActivePage(page)}
            >
              {page}
            </span>
          ))}
        </div>
      )}
    </>
  );
};

export default Table;
