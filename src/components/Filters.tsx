import React from 'react';

type Category = 'all' | 'nature' | 'city' | 'abstract';

interface FiltersProps {
  currentFilter: Category;
  onFilterChange: (filter: Category) => void;
}

const FILTER_LABELS: Record<Category, string> = {
  all: 'все',
  nature: 'природа',
  city: 'город',
  abstract: 'абстракт'
};

const Filters: React.FC<FiltersProps> = ({ currentFilter, onFilterChange }) => {
  return null;
};

export default Filters;
