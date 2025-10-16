"use client"
import React, { useEffect, useState } from "react";
import FormInput from "../_components/Forminput";
import PreviewResult from "../_components/PreviewResult";
import axios from "axios";
import { useAuthContext } from "@/app/provider";
import { useRouter } from "next/navigation";

type FormData={
    file?:File|undefined,
    description:string,
    size:string,
    imageUrl?:string,
    avatar?:string
}

function ProductImages({title, enableAvatar}:any){
    
    const [formData,setFormData] = useState<FormData>();
    const [loading,setLoading] = useState(false);
    const [mounted, setMounted] = useState(false);
    const {user}=useAuthContext();
    const router = useRouter();
    
    useEffect(() => {
        setMounted(true);
    }, []);
    
    useEffect(() => {
        if (mounted && !user) {
          router.push('/login');
        }
      }, [user, router, mounted]);


    const onHandleInputChange=(field:string,value:string)=>{
        setFormData((prev:any) =>(
            {
                ...prev,
                [field]:value
            }
        ))
    }

    const OnGenerate=async()=>{
        if(!formData?.file && !formData?.imageUrl){
            alert('Please upload Product Image or select a sample');
            return;
        }
        
        setLoading(true);
        try {
            const formData_ = new FormData();
            if (formData?.file) {
                formData_.append('file', formData.file);
            } else if (formData?.imageUrl) {
                // Convert image URL to file for API
                const response = await fetch(formData.imageUrl);
                const blob = await response.blob();
                const file = new File([blob], 'product.png', { type: 'image/png' });
                formData_.append('file', file);
            }
            
            formData_.append('description', formData?.description ?? '');
            formData_.append('size', formData?.size ?? '1024x1024');
            formData_.append('userEmail', user?.email ?? '');
            formData_.append('avatar', formData?.avatar ?? '');

            //Make API Call
            const result = await axios.post('/api/generate-product-image', formData_);
            console.log('Generation result:', result.data);
            
            // Create a new result object
            const newResult = {
                id: Date.now().toString(),
                finalProductImageUrl: result.data,
                productImageUrl: formData?.imageUrl || URL.createObjectURL(formData?.file!),
                status: 'completed',
                description: formData?.description || 'AI Generated Ad',
                size: formData?.size || '1024x1024',
                imageToVideoStatus: 'pending',
                videoUrl: ''
            };
            
            // Store in localStorage
            const existingResults = JSON.parse(localStorage.getItem('generatedResults') || '[]');
            existingResults.unshift(newResult); // Add to beginning
            localStorage.setItem('generatedResults', JSON.stringify(existingResults));
            
            // Trigger storage event to update other components
            window.dispatchEvent(new Event('storage'));
            
            // Show success message
            alert('Image generated successfully! Check the results section.');
            
        } catch (error) {
            console.error('Generation error:', error);
            alert('Failed to generate image. Please try again.');
        } finally {
            setLoading(false);
        }
    }


    if (!mounted) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
            </div>
        );
    }

    return(
        <div>
            <h2 className="font-bold text-2xl mb-3">{title?title:'AI Product Image Generator'}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                    <FormInput onHandleInputChange={(field:string,value:string)=>onHandleInputChange(field,value)}
                        OnGenerate={OnGenerate}
                        loading={loading}
                        enableAvatar={enableAvatar}
                        />
                </div>
                <div className="md:col-span-2">
                    <PreviewResult/>
                </div>
            </div>
        </div>
    )
}

export default ProductImages