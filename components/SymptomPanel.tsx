"use client"

import React from 'react'
import DoctorCard from './DoctorCard'
import Link from 'next/link'
import { Menu } from 'lucide-react'
import { Doctor } from '@/utils/types'
import { Service, Speciality, Symptom } from '@prisma/client'
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdownMenu"

const ServicePanel = ({
    doctors,
    symptoms,
    title,
}: {
    doctors: Doctor[] | undefined,
    symptoms: Symptom[],
    title: string,
}) => {


  return (

    <div className='grid'>
        <div className='flex justify-start items-center pb-5 ml-3 mt-auto'>
            <h1 
                className='scroll-m-20 text-3xl font-extrabold 
                tracking-tight lg:text-4xl capitalize'
            >
                {title} ({doctors?.length.toString().padStart(2,"0")})
            </h1>
            <div className='block md:hidden'>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline"><Menu className='w-4 h-4' /></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56">
                        <DropdownMenuLabel>Operations</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                            {symptoms.map((symptom,i) => {
                                return (
                                    <div key={i}>
                                        <DropdownMenuItem asChild>
                                            <Link 
                                                href={`/symptom/${symptom.slug}?id=${symptom.id}`}
                                                className='hover:text-blue-600'
                                            >
                                                {symptom.title}
                                            </Link>
                                        </DropdownMenuItem>
                                    </div>
                                )
                            })}
                        <DropdownMenuSeparator />
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </div>
        <div className='w-full grid grid-cols-12 justify-center gap-4 lg:gap-10'>
            <div className='hidden md:block md:col-span-3 shadow border 
            border-gray-200/50 rounded-sm p-6 dark:bg-emerald-900 overflow-scroll'>
                <h2 className='scroll-m-20 text-xl font-semibold 
                tracking-tight lg:text-2xl capitalize'
                >
                    Other Symptoms
                </h2>
                {symptoms && symptoms.length > 0 && (
                    <div className='py-3 flex flex-col text-sm gap-2'>
                        {symptoms.map((symptom) => {
                            return (
                                <Link 
                                    href={`/symptom/${symptom.slug}?id=${symptom.id}`}
                                    key={symptom.id} 
                                    className='hover:text-blue-600 font-medium
                                    text-lg py-3'
                                >
                                    {symptom.title}
                                </Link>
                            )
                        })}
                    </div>
                )}
            </div>
            <div className='col-span-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                {doctors && doctors.length > 0 ? (
                    doctors.map((doctor) => {
                        return (
                        <DoctorCard key={doctor.id} doctor={doctor} />
                        )
                    })
                ) : "No doctor available in this category."} 
            </div>
           
           
        </div>
    </div>

  )
}

export default ServicePanel