const getPagination = (page, limit) => {
  const pageNumber = parseInt(page, 10) || 1;
  const pageSize = parseInt(limit, 10) || 10;
  const skip = (pageNumber - 1) * pageSize;

  return { skip, take: pageSize, page: pageNumber, limit: pageSize };
};

const getPagingData = (totalItems, page, limit) => {
  const totalPages = Math.ceil(totalItems / limit);

  return {
    totalItems,
    totalPages,
    currentPage: page,
    limit,
  };
};

module.exports = {
  getPagination,
  getPagingData,
};
