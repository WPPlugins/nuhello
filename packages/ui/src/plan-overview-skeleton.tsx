export function PlanOverviewSkeleton() {
  return (
    <div className="flex flex-col gap-5">
      <div className="nh-skeleton h-[220px] rounded-box" />
      <div className="grid gap-4 md:grid-cols-3">
        {[0, 1, 2].map((index) => (
          <div key={index} className="nh-skeleton h-[320px] rounded-box" />
        ))}
      </div>
    </div>
  )
}
