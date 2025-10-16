import { imagekit } from "@/lib/imagekit";
import { gemini } from "@/lib/openai";
import { updateDoc, collection, query, where, getDocs, setDoc, doc } from "firebase/firestore";
import { db } from "@/configs/firebaseConfig";
import { NextRequest, NextResponse } from "next/server";

const PROMPT =`Create a vibrant product showcase image featuring uploaded image in the center,surrounded by dynamic splashes of liquid or relevant
materil Use a clean,colorfull backgroung to make the product stand out.Include subtle elements related to the product's flavor, ingredients,or theme floating around to add context and visual interset.
Ensure the product is sharp and in focus,with motion and energy conveyed through the splash effects, Also give me image to video prompt for same in JSON format:{textToImage:'',imageToVideo:''}`

const AVATAR_PROMPT=`Create a vibrant product showcase image featuring the
uploaded product image being held naturally by the uploaded avatar
image. Position the product clearly in the avataris hands,
making it the focal point of the scene. Surround the product
with dynamic splashes of liquid or relevant materials that complement
the product. Use a clean, colorful background to make the product stand out.
Add subtle floating elements related to the productis flavor, ingredients,
or theme for extra context and visual interest. Ensure both the avatar and
! product are sharp, well-lit, and in focus, while motion and energy are conveyed
through the splash effects.Also give me image to video prompt for same
lin JSON format: {textToImage:'', imageToVideo:''}`


export async function POST(req:NextRequest) {
    const formData= await req.formData();
    const file = formData.get('file') as File;
    const description=formData.get('description');
    const size=formData?.get('size');
    const userEmail=formData?.get('userEmail');
    const avatar=formData?.get('avatar') as string;

    // Mock user info since we're using mock data mode
    const userInfo = {
        credits: 100,
        email: userEmail
    };

    //Save to Database (using mock data for now)
    const docId = Date.now().toString();
    console.log('Saving generation request:', {
        docId,
        userEmail,
        status: 'pending',
        description,
        size
    });
    
    


    //Upload Product Image
    const arrayBuffer = await file.arrayBuffer();
    const base64File=Buffer.from(arrayBuffer).toString('base64')

    let imagekitRef;
    if (imagekit) {
        imagekitRef = await imagekit.upload({
            file:base64File,
            fileName:Date.now()+".png",
            isPublished:true
        });
        console.log(imagekitRef.url);
    } else {
        // Mock response when ImageKit is not available
        imagekitRef = {
            url: `data:image/png;base64,${base64File}`,
            fileId: Date.now().toString()
        };
        console.log('ImageKit not configured, using base64 data URL');
    }

 


    //Generate Product Image Prompt using Gemini
    let json;
    
    if (gemini) {
        try {
            const model = gemini.getGenerativeModel({ model: "gemini-1.5-pro" });
            
            const prompt = avatar?.length > 2 ? AVATAR_PROMPT : PROMPT;
            const imageData = {
                inlineData: {
                    data: base64File,
                    mimeType: "image/png"
                }
            };

            const result = await model.generateContent([
                prompt,
                imageData
            ]);
            
            const response = await result.response;
            const textOutput = response.text().trim();
            
            try {
                json = JSON.parse(textOutput || '{}');
            } catch (error) {
                console.error('Error parsing JSON:', error);
                return NextResponse.json({ error: 'Failed to parse AI response' }, { status: 500 });
            }
        } catch (error) {
            console.error('Gemini API error:', error);
            return NextResponse.json({ error: 'AI service unavailable' }, { status: 500 });
        }
    } else {
        // Fallback when Gemini is not available
        console.warn('Gemini API not configured, using default prompts');
        json = {
            textToImage: description || 'Create a vibrant product showcase image',
            imageToVideo: 'Create a dynamic video showcasing the product with smooth camera movements'
        };
    }

    // For now, we'll use the original image as the generated image
    // In a real implementation, you would use a different image generation service
    // or integrate with DALL-E, Midjourney, or other image generation APIs
    
    const uploadResult = imagekitRef; // Use the original uploaded image for now

    //Update Doc (mock data for now)
    console.log('Generation completed:', {
        docId,
        finalProductImageUrl: uploadResult?.url,
        productImageUrl: imagekitRef.url,
        status: 'completed',
        imageToVideoPrompt: json?.imageToVideo
    });

    


    return NextResponse.json(uploadResult?.url);

}


