import ExamplesLayout from './ExamplesLayout'
import { Skeleton } from '../ui/skeleton'
import { Card, CardContent, CardHeader } from "../ui/card"

const SkeletonExample = ({ heading }) => {
  return (
    <ExamplesLayout heading={heading}>
      <Card className="w-full max-w-xs">
        <CardHeader>
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-4 w-1/2" />
        </CardHeader>
        <CardContent>
          <Skeleton className="aspect-video w-full" />
        </CardContent>
      </Card>
    </ExamplesLayout>
  )
}

export default SkeletonExample