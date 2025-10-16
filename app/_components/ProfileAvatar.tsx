"use client"
import { auth } from '@/configs/firebaseConfig';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import Image from 'next/image';
import React, { useEffect, useState } from 'react'
import { useAuthContext } from '../provider';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { User, CreditCard, HelpCircle, LogOut } from 'lucide-react';

function ProfileAvatar() {
    const user = useAuthContext();
    const router = useRouter();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const onButtonPress = () => {
        signOut(auth).then(() => {
            // Sign-out successful.
            router.replace('/login')
        }).catch((error) => {
            // An error happened.
            console.error('Logout error:', error);
        });
    }

    if (!mounted) {
        return <div className="w-[35px] h-[35px] rounded-full bg-gray-200 animate-pulse" />;
    }
    return (
        <div>
            <Popover >
                <PopoverTrigger>
                    {user?.user?.photoURL ? (
                        <img 
                            src={user.user.photoURL} 
                            alt={`${user.user.displayName || 'User'} profile`} 
                            className='w-[35px] h-[35px] rounded-full' 
                        />
                    ) : (
                        <div className='w-[35px] h-[35px] rounded-full bg-gray-300 flex items-center justify-center text-gray-600 font-semibold'>
                            {user?.user?.displayName?.charAt(0) || 'U'}
                        </div>
                    )}
                </PopoverTrigger>
                <PopoverContent className='w-64 p-0'>
                    <div className="p-4 border-b">
                        <div className="flex items-center gap-3">
                            {user?.user?.photoURL ? (
                                <img 
                                    src={user.user.photoURL} 
                                    alt={`${user.user.displayName || 'User'} profile`} 
                                    className='w-10 h-10 rounded-full' 
                                />
                            ) : (
                                <div className='w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 font-semibold'>
                                    {user?.user?.displayName?.charAt(0) || 'U'}
                                </div>
                            )}
                            <div>
                                <h3 className="font-semibold">{user?.user?.displayName || 'User'}</h3>
                                <p className="text-sm text-gray-500">{user?.user?.email}</p>
                            </div>
                        </div>
                    </div>
                    <div className="py-2">
                        <button className="w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-zinc-800 flex items-center gap-2">
                            <User className="h-4 w-4" />
                            Profile Settings
                        </button>
                        <button className="w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-zinc-800 flex items-center gap-2">
                            <CreditCard className="h-4 w-4" />
                            Buy Credits
                        </button>
                        <button className="w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-zinc-800 flex items-center gap-2">
                            <HelpCircle className="h-4 w-4" />
                            Help & Support
                        </button>
                        <hr className="my-2" />
                        <button onClick={onButtonPress} className="w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-zinc-800 flex items-center gap-2 text-red-600">
                            <LogOut className="h-4 w-4" />
                            Logout
                        </button>
                    </div>
                </PopoverContent>
            </Popover>
        </div>
    )
}

export default ProfileAvatar