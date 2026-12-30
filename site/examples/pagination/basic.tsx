import { useState } from "react";
import { Pagination } from "devign";

export default function Example() {
  const [page, setPage] = useState(4);
  return <Pagination currentPage={page} totalPages={12} onPageChange={setPage} />;
}
