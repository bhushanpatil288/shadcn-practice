const ExamplesLayout = ({children, heading}) => {
  return (
    <div className="border rounded-xl shadow p-3 w-full">
      <h3 className="text-center">{heading}</h3>
      <div className="text-center mt-3">
        {children}
      </div>
    </div>
  )
}

export default ExamplesLayout