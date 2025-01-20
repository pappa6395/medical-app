
import { getAppointmentByDoctorId } from '@/actions/appointments';
import { getDoctors } from '@/actions/users';
import AdminDoctorPanel from '@/components/Dashboard/Doctor/AdminDoctorPanel';
import PanelHeader from '@/components/Dashboard/Doctor/PanelHeader';
import PatientPanel from '@/components/Dashboard/Doctor/PatientPanel';
import NotAuthorized from '@/components/NotAuthorized';
import { authOptions } from '@/lib/auth';
import { Doctor } from '@/utils/types';
import { UsersRound } from 'lucide-react';
import { getServerSession } from 'next-auth';
import React, { ReactNode } from 'react'


const PatientLayout = async ({children}: {children: ReactNode}) => {

    
    const session = await getServerSession(authOptions)
    const user = session?.user
    const userId = user?.id || ""
    const role = user?.role
    

    if (!userId) {
        return <div>You must be logged in to access this page.</div>
    }
    if (user?.role !== "ADMIN") {
      return <NotAuthorized/>
    }
    
    let doctors = [] as Doctor[];
    try {
      doctors = (await getDoctors()) || [];
    } catch (err) {
      console.error("Failed to fetch doctors", err);
      
    }



  return (

    <div>
      {/* Header */}
      {/* 2 Panels */}
      <div className="grid col-span-full grid-cols-1 md:grid-cols-12 dark:bg-slate-950">
        {/* Patient Panel */}
        <div className="col-span-5 py-3 border-r border-gray-100">
          <PanelHeader title={"Doctors"} count={doctors.length??0} icon={UsersRound}/>
          <div className='px-3'>
            <AdminDoctorPanel doctors={doctors} />
          </div>
        </div>
        <div className="md:col-span-7 col-span-full">
            {children}
        </div>
      </div>
      
    </div>


  )
}

export default PatientLayout