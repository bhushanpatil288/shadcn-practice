import { Button } from "../ui/button"
import ExamplesLayout from "./ExamplesLayout"

const Buttons = ({heading}) => {
  return (
    <ExamplesLayout heading={heading}>
      <div className="text-center mt-3">
        <Button variant={"default"} size={"xs"}>click</Button>
        <Button variant={"secondary"} size={"sm"}>click</Button>
        <Button variant={"destructive"} size={"lg"}>click</Button>
        <Button variant={"ghost"} size={"lg"}>click</Button>
        <Button variant={"link"} size={"lg"}>click</Button>
      </div>
      <h3 className="text-center mt-3">Custom button</h3>
      <div className="text-center mt-1">
        <Button variant={"mayur"}>click</Button>
      </div>
    </ExamplesLayout>
  )
}

export default Buttons