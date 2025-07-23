import SearchTable from "./_components/SearchTable";
import Search from "./_components/Search";

export default async function SearchPage(props: {
  searchParams?: Promise<{
    query?: string;
  }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || "";

  return (
    <div className="flex flex-col gap-4 max-w-7xl mx-auto p-4">
      <Search />
      <SearchTable query={query} />
    </div>
  );
}
