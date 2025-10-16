"use client"
import React, { useEffect, useState } from 'react'
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Calendar, Home, Inbox, Megaphone, Search, Settings, Wallet2, Image as ImageIcon, Video, User, CreditCard, HelpCircle, LogOut } from "lucide-react"
import Image from 'next/image'
import { useParams, usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useAuthContext } from '../provider'
import ProfileAvatar from './ProfileAvatar'

const items = [
    {
        title: "Dashboard",
        url: "/app",
        icon: Home,
    },
    {
        title: "Creative Tools",
        url: "/creative-ai-tools",
        icon: Inbox,
        children: [
            {
                title: "Product Images",
                url: "/creative-ai-tools/product-images",
                icon: ImageIcon,
            },
            {
                title: "Product Videos",
                url: "/creative-ai-tools/product-video",
                icon: Video,
            },
            {
                title: "Product Avatars",
                url: "/creative-ai-tools/product-avatar",
                icon: User,
            },
        ]
    },
    {
        title: "My Ads",
        url: "/my-ads",
        icon: Megaphone,
    },
    {
        title: "Upgrade Plan",
        url: "/upgrade",
        icon: Wallet2,
    },
]

export function AppSidebar() {
    const path = usePathname();
    const { user } = useAuthContext();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return null;
    }

    return (
        <Sidebar>
            <SidebarHeader>
                <div className='p-4'>
                    <Image src={'/logo.svg'} alt='logo' width={100} height={100}
                        className='w-full h-full' />
                    <h2 className='text-sm text-gray-400 text-center'>Build Awesome</h2>
                </div>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>

                    <SidebarGroupContent>
                        <SidebarMenu className='mt-5'>
                            {items.map((item, index) => (
                                <div key={index}>
                                    <a href={item.url} className={`p-2 text-lg flex gap-2 items-center
                                     hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg
                                     ${path == item.url && 'bg-gray-100 dark:bg-zinc-800'}`}>
                                        <item.icon className='h-5 w-5' />
                                        <span>{item.title}</span>
                                    </a>
                                    {item.children && (
                                        <div className="ml-6 mt-1 space-y-1">
                                            {item.children.map((child, childIndex) => (
                                                <a href={child.url} key={childIndex} className={`p-2 text-sm flex gap-2 items-center
                                                 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg
                                                 ${path == child.url && 'bg-gray-100 dark:bg-zinc-800'}`}>
                                                    <child.icon className='h-4 w-4' />
                                                    <span>{child.title}</span>
                                                </a>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter>
              {!user?  <Link href={'/login'}>
                  <Button className='w-full'>Sign in</Button>
                </Link>
                :
                <div className='flex justify-between items-center p-2 p-4 bg-zinc-800 round-lg'>
                    <h2>Profile</h2>
                    <ProfileAvatar/>
                </div>}
            </SidebarFooter>
        </Sidebar>
    )
}