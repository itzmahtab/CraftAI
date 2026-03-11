import React from 'react'
import Image from 'next/image'
import logo from '@/logo.gif'
import { Button } from '@/components/ui/button'
import { Save } from 'lucide-react'


const ProjectHeader = () => {
  return (
    <div className='flex items-center justify-between g-4 p-3 shadow'>
         <div className="flex items-center gap-3">
                <Image
                  src="/logo.gif"
                  alt="Logo"
                  width={120}
                  height={45}
                  className="rounded-full"
                />
                </div>
                <Button> <Save /> Save</Button>
      
    </div>
  )
}

export default ProjectHeader
