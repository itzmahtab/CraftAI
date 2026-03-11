"use client"
 import React, {  useState } from 'react'
 import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Loader, Send } from 'lucide-react'
import { ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { AnimatedGradientText } from '@/components/ui/animated-gradient-text'
import { suggestions } from '@/data/constant'
import { useAuth, useUser } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import axios from 'axios'


 function Hero() {

    
    const [userInput, setUserInput] = useState<string>('')
    const [device, setDevice] = useState<string>('website')
    const {user}= useUser()
    const router= useRouter()
    const [loading,setLoading] = useState<boolean>(false)   

    const onCreateProject = async ()   =>{
        if(!user){
            router.push('/sign-in')
            return; 

        }

        if(!userInput){
            return;
        }
        setLoading(true)
        const projectId = crypto.randomUUID()
        //create project and redirect to project page
        const result = await axios.post('/api/project',{
            userInput:userInput,
            device:device,
            projectId:projectId,
        })
        console.log(result.data)
        setLoading(false)
        // redirect to project page
        router.push(`/project/${projectId}`)
    }



   return (
     <div className='p-10 md:px-24 lg:px-48 xl:px-60 mt-20'>
        <div className="group relative mx-auto flex items-center justify-center rounded-full px-4 py-1.5 shadow-[inset_0_-8px_10px_#8fdfff1f] transition-shadow duration-500 ease-out hover:shadow-[inset_0_-5px_10px_#8fdfff3f]
        max-w-sm">
      <span
        className={cn(
          "animate-gradient absolute inset-0 block h-full w-full rounded-[inherit] bg-gradient-to-r from-[#ffaa40]/50 via-[#9c40ff]/50 to-[#ffaa40]/50 bg-[length:300%_100%] p-[1px]"
        )}
        style={{
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "destination-out",
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "subtract",
          WebkitClipPath: "padding-box",
        }}
      />
      🎉 <hr className="mx-2 h-4 w-px shrink-0 bg-neutral-500" />
      <AnimatedGradientText className="text-sm font-medium">
        Introducing CrafT Ai
      </AnimatedGradientText>
      <ChevronRight className="ml-1 size-4 stroke-neutral-500 transition-transform duration-300 ease-in-out group-hover:translate-x-0.5" />
    </div>
       <h2 className='text-5xl font-bold text-center'>Design High Quality <span className='text-purple-600'>Websites and Mobile App </span>  Designs</h2>
       <p className='text-2xl text-gray-600 text-center mt-4'>Imagine your idea and turns it into reality</p>


        <div className="flex w-full justify-center gap-6">
      <InputGroup className='max-w-xl bg-white z-20 mt-10'>
        <InputGroupTextarea
          data-slot="input-group-control"
          className="flex field-sizing-content min-h-16 w-full resize-none rounded-md bg-transparent px-3 py-2.5 text-base transition-[color,box-shadow] outline-none md:text-sm"
          placeholder="Enter what you want to design..."
          value={userInput}
          onChange={(e)=> setUserInput(e.target.value)}
        />
        <InputGroupAddon align="block-end">
        <Select defaultValue='website' onValueChange={(value)=>setDevice(value)}>
      <SelectTrigger className="w-full max-w-48">
        <SelectValue placeholder="Type" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Type</SelectLabel>
          
          <SelectItem value="website">Website</SelectItem>
          <SelectItem value="mobile">Mobile App</SelectItem>
          
        </SelectGroup>
      </SelectContent>
    </Select>
          <InputGroupButton className="ml-auto" 
          disabled={loading} size="sm" variant="default" onClick={()=>onCreateProject()}>
{
    loading? <Loader className='animate-spin'/> :             <Send className="h-4 w-4" />

}          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>

    <div className='flex gap-5 items-center ml-30'>
        {suggestions.map((suggestion,index)=>(

            <div key={index} className='p-2 border-2 border-purple-100 rounded-lg mt-4 flex flex-col items-center bg-white/50 backdrop-blur-sm z-20 cursor-pointer transition-transform duration-300 hover:scale-105'
            onClick={()=>setUserInput(suggestion?.description)}>
                <h2>
                    {suggestion?.icon} 
                </h2>
                <h2>
                    {suggestion?.name}
                </h2>
                
            </div>
        ))}
    </div>
     </div>
     
   )
 }
 
 export default Hero
 