interface WorkTimeLineEntryProps {
  Company: string,
  Role: string,
  Description: string,
}

const WorkTimeLineEntry = (
  {Company, Role, Description}:WorkTimeLineEntryProps
) => {
  return (
    <div className="flex flex-col gap-2">
      <p className="italic font-bold text-lg">{Role} @ {Company}</p>
      <p className="text-sm">{Description}</p>
    </div>
  )
}

export default WorkTimeLineEntry