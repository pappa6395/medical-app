import { PageProps } from '@/.next/types/app/(front)/service/[slug]/page'
import { getDoctorsBySymptomId, getOtherDoctorSymptomBySymptom } from '@/actions/doctors'
import SymptomPanel from '@/components/SymptomPanel'
import generateSlug from '@/utils/generateSlug'
import React from 'react'


const page = async ({
    params: paramsPromise, 
    searchParams 
}: PageProps) => {

    const { slug } = await paramsPromise

    const title = slug.split("-").join(" ")
    const { id } = await searchParams

    const symptoms = (await getDoctorsBySymptomId(id??""))?.data || []

    const symptomId = symptoms.map((symptom) => {
        return symptom.symptomIds = id
    })

    const doctorSymptom = symptoms?.map((doctor) => {
        return {
            id: doctor.id,
            name: `${doctor.firstName} ${doctor.lastName}`,
            email: doctor.email??"",
            phone: doctor.phone??"",
            slug: generateSlug(`${doctor.firstName} ${doctor.lastName}`),
            doctorProfile: doctor,
        }
    })

    const otherSymptoms = symptomId ? (await getOtherDoctorSymptomBySymptom(symptomId))?.data || [] : []


  return (

    <div className='p-8 dark:bg-green-800'>
        <SymptomPanel doctors={doctorSymptom} symptoms={otherSymptoms} title={title} />
    </div>
  )
}

export default page