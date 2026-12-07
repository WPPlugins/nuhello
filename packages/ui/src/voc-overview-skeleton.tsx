export function VocOverviewSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      <div className="nh-skeleton h-[168px] rounded-box" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[0, 1, 2, 3].map((index) => (
          <div key={index} className="nh-skeleton h-[92px] rounded-box" />
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <div className="nh-skeleton h-96 rounded-box" />
        <div className="flex flex-col gap-4">
          <div className="nh-skeleton h-44 rounded-box" />
          <div className="nh-skeleton h-40 rounded-box" />
        </div>
      </div>
    </div>
  )
}
