interface WorkTimeLineEntryProps {
  Company: string,
  Role: string,
  Description: string,
  CurrentJob:boolean
}

const WorkTimeLineEntry = (
  {Company, Role, Description, CurrentJob}:WorkTimeLineEntryProps
) => {
  return (
    <div className="flex flex-col gap-2">
      
      <p>{Role} @ {Company}</p>
      <p>{Description}</p>
    </div>
  )
}

export default WorkTimeLineEntry