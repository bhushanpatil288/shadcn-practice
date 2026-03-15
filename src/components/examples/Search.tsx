import { Button } from '../ui/button'
import { Input } from '../ui/input'
import ExamplesLayout from './ExamplesLayout'

const Search = ({ heading }) => {
  return (
    <ExamplesLayout heading={heading}>
      <div className='flex gap-1 justify-center items-center'>
        <Input placeholder='Search...' />
        <Button>Search</Button>
      </div>
    </ExamplesLayout>
  )
}

export default Search