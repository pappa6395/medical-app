

import { PageProps } from '@/.next/types/app/(front)/category/page'
import { getService } from '@/actions/services'
import { getDoctors } from '@/actions/users'
import CategoryPanel from '@/components/CategoryPanel'
import { Doctor } from '@/utils/types'
import { Service } from '@prisma/client'
import React from 'react'



const page = async ({
    searchParams 
}: PageProps) => {
     
    
    const { mode } = await searchParams
    console.log("Mode:", mode);
    
      let allDoctors = [] as Doctor[]
    try {
      allDoctors = (await getDoctors()) || [];
    } catch (err) {
      console.log("Failed to fetch doctor data:", err);
    }

    const doctors = allDoctors.filter(
    (doctor) => doctor.doctorProfile?.operationMode === mode);

      let services = [] as Service[];
    try {
      services = (await getService()).data || []
    } catch (err) {
      console.log("Failed to fetch services:", err);
      
    }
    
    
  return (

    <div className='p-8 dark:bg-green-800'>
        <CategoryPanel mode={mode} doctors={doctors} services={services}/>
    </div>

  )
}

export default page