const sorter = (array) => {
  if (!Array.isArray(array)) return [];
  const sorted = [...array].sort((a, b) => b.review - a.review);
  return sorted.slice(0, 3);
};

export default sorter;
