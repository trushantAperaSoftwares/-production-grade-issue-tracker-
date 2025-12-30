import React from 'react'
import { TextField } from '@radix-ui/themes'
import { FiSearch } from 'react-icons/fi'
import { TextArea } from '@radix-ui/themes'
import { Button } from '@radix-ui/themes'

const NewIssuePage = () => {
  return (
    <div className='max-w-xl space-y-3'>
      <TextField.Root placeholder="Title..">
        <TextField.Slot>
          <FiSearch size={16} />
        </TextField.Slot>
      </TextField.Root>
      <TextArea placeholder="Reply to comment…" />
        <Button>Submit new Issues</Button>
    </div>
  )
}

export default NewIssuePage
