import Buttons from "./components/examples/Buttons"
import InputOtp from "./components/examples/InputOtp"
import SkeletonExample from "./components/examples/SkeletonExample"
import Search from "./components/examples/Search"

const App = () => {
  return (
    <div className="container mx-auto">
      <h1 className="mb-5 text-center mt-5">Shadcn components</h1>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4 mx-10">

          <Buttons heading={"Buttons"} />

          <InputOtp heading={"InputOTP"} />

          <SkeletonExample heading={"Skeleton"} />

          <Search heading={"Input"} />
      </div>
    </div>
  )
}

export default App