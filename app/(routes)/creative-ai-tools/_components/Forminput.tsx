"use client"
import { ImagePlus, Loader2Icon, Monitor, Smartphone, Sparkle, Square } from "lucide-react";
import React, { useState } from "react";
import Image from "next/image";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button";

const sampleProduct=[
    '/headphone.png',
    '/juice-can.png',
    '/perfume.png',
    '/burger.png',
    '/ice-creame.png'
]

const AvatarList=[
    {
        name:'Avatar 1',
        imageUrl:'Image kit Avatar Url 1'
    },
    {
         name:'Avatar 2',
        imageUrl:'Image kit Avatar Url 2'
    },
    {
         name:'Avatar 3',
        imageUrl:'Image kit Avatar Url 3'
    },
    {
         name:'Avatar 4',
        imageUrl:'Image kit Avatar Url 4'         
    },
    {
         name:'Avatar 5',
        imageUrl:'Image kit Avatar Url 5'         
    },
    {
         name:'Avatar 6',
        imageUrl:'Image kit Avatar Url 6'         
    },
    {
         name:'Avatar 7',
        imageUrl:'Image kit Avatar Url 7'         
    },
    {
         name:'Avatar 8',
        imageUrl:'Image kit Avatar Url 8'         
    },
    {
         name:'Avatar 9',
        imageUrl:'Image kit Avatar Url 9'         
    },
    {
         name:'Avatar 10',
        imageUrl:'Avatar Url 10'         
    }
]

type Props={
    onHandleInputChange:any,
    OnGenerate:any,
    loading:boolean,
    enableAvatar:boolean
}

function FormInput({onHandleInputChange,OnGenerate,loading,enableAvatar}:Props){

    const [preview, setPreview] = useState<string |null>()
    const [selectedAvatar, setSelectedAvatar]=useState<string>();

    const onFileSelect = (files:FileList | null)=>{
        if(!files || files?.length == 0) return;
        const file=files[0];
        if(file.size > 5*1024*1024){
            alert('File size greater than 5 MB')
            return;
        }
        onHandleInputChange('file',file);
        setPreview(URL.createObjectURL(file));
    }
    return(
        <div>
            <div>
                <h2 className="font-semibold">1. Upload Product Image</h2>
                <div>
                    <label htmlFor="imageUpload" className="mt-2 border-dashed border-2 rounded-xl flex flex-col p-4 items-center justify-center min-h-[200px] cursor-pointer">
                     {!preview?  <div className="flex flex-col items-center gap-3">
                            <ImagePlus className="h-8 w-8 opacity-40"/>
                            <h2 className="text-xl">Click here to upload Image</h2>
                            <p className="opacity-45">upload image upto 5MB</p>
                        </div>
                        :<Image src={preview} alt="preview" width={300} height={300}
                            className="w-full h-full max-h-[200px] object-contain rounded-lg"
                        />} 
                    </label>
                    <input type="file" id="imageUpload" className="hidden"accept="image/*"
                        onChange={(event) =>onFileSelect(event.target.files)}
                    />
                </div>
                 {/* sample product */}
                 {!enableAvatar && <div>
                    <h2 className="opacity-40 text-center mt-3"> Select Sample product</h2>
                <div className="flex gap-5 items-center">
                    {sampleProduct.map((product,index) =>(
                        <Image src={product} alt={product} width={100} height={100} key={index}
                            className="w-[60px] h-[60px] rounded-lg cursor-pointer hover:scale-105 transition-all"
                            onClick={()=>{setPreview(product);
                                onHandleInputChange('imageUrl',product)
                            }}
                        />
                    ))}
                    </div>
                </div>}
            </div>


            {enableAvatar &&<div className="mt-8">
                <h2 className="font-semibold">Select Avatar</h2>
                <div className="grid grid-cols-4 gap-3 mt-2">
                    {AvatarList.map((avatar,index) =>(
                        <Image src={avatar.imageUrl} alt={avatar.name} width={200} height={200}
                            className={`rounded-lg h-[00px] w-[80px] cursor-pointer object-cover
                                ${avatar.name === selectedAvatar && 'border-2 border-primary'}
                            `} key={index} 
                            onClick={()=>{setSelectedAvatar(avatar.name);onHandleInputChange('avatar',avatar.imageUrl)}}
                        />
                    ))}
                </div>        
            </div>}
            <div className="mt-8">
                <h2 className="font-semibold">2. Describe Your Product (Optional)</h2>
                <Textarea 
                    placeholder="Describe your product, its features, target audience, or any specific requirements for the ad..."
                    className="mt-2"
                    onChange={(e) => onHandleInputChange('description', e.target.value)}
                />
            </div>
            <div className="mt-8">
                <h2 className="font-semibold">3. Select Image Size</h2>
                <Select onValueChange={(value) =>onHandleInputChange('size',value)}>
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select Resolution" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="1024x1024">
                            <div className="flex gap-2 items-center">
                                <Square className="h-4 w-4"/>
                                <span>1:1</span>
                            </div>
                        </SelectItem>
                        <SelectItem value="1536x1024">
                            <div className="flex gap-2 items-center">
                                <Monitor className="h-4 w-4"/>
                                <span>16:9</span>
                            </div></SelectItem>
                        <SelectItem value="1024x1536">
                            <div className="flex gap-2 items-center">
                                <Smartphone className="h-4 w-4"/>
                                <span>9:16</span>
                            </div></SelectItem>
                    </SelectContent>
                </Select>
            </div>
             <Button 
             disabled={loading}
             className="mt-5 w-full" onClick={OnGenerate}>
                {loading?<Loader2Icon className="animate-spin"/>:<Sparkle/>}Generate </Button>
            <h2 className="mt-1 text-xs opacity-35 text-center">5 Credits to Generate</h2>
        </div>
    )
}

export default FormInput