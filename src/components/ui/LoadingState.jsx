export default function LoadingState() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="animate-pulse rounded-lg border border-gray-200 bg-white p-4">
          <div className="h-44 rounded-md bg-gray-100" />
          <div className="mt-4 h-4 w-2/3 rounded bg-gray-100" />
          <div className="mt-3 h-4 w-1/2 rounded bg-gray-100" />
          <div className="mt-5 h-10 rounded bg-gray-100" />
        </div>
      ))}
    </div>
  )
}
