"use client"
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useAuthContext } from "@/app/provider";
import { db } from "@/configs/firebaseConfig";
import { query, collection, where, onSnapshot } from "firebase/firestore";
import { PreviewProduct } from "../../creative-ai-tools/_components/PreviewResult";
import { Link, Play } from "lucide-react";

function UsersAdsList(){
    const [adsList,setAdsList] = useState<PreviewProduct[]>([]);

      const { user } = useAuthContext();
      const [productList, setProductList] = useState<PreviewProduct[]>();
      const [loading, setLoading]=useState(false);
    
      useEffect(() => {
        if (!user?.email) return;
        const q = query(
          collection(db, "users"),
          where("userEmail", "==", user?.email)
        );
    
        const unSub = onSnapshot(q, (querySnapshot) => {
          const matchedDocs: any[] = [];
          querySnapshot.forEach((doc) => {
            matchedDocs.push({ id: doc.id, ...doc.data() });
          });
          console.log(matchedDocs);
          setAdsList(matchedDocs);
        });
    
        return () => unSub();
      }, [user?.email]);
    
      const DownloadImage=async(imageUrl:string)=>{
        const result=await fetch(imageUrl);
        const blob=await result.blob();
        const blobUrl=window.URL.createObjectURL(blob);
    
        const a = document.createElement('a');
        a.href=blobUrl;
    
        a.setAttribute('download','adgenie');
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(blobUrl);
      }
    return(
        <div>
            <h2 className="font-bold text-2xl mb-2 mt-5">My Ads</h2>
            {adsList?.length == 0 &&
                <div className="p-5 border-dashed border-2 rounded-2xl flex flex-col items-center justify-center mt-6 gap-3">
                    <Image src={'/signboard.png'} alt="empty"
                        width={200}
                        height={200}
                        className="w-20"
                    />
                    <h2 className="text-xl">You don't have any ads created</h2>
                    <Link href={user?'/creative-ai-tools/product-images':'/login'}>
                      <Button>Create New Ads</Button>
                    </Link>
                </div>
            }
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">   
                {adsList.map((ad, index) => (
                    <div key={index}>
                        <Image
                            src={ad.finalProductImageUrl}
                            alt={ad.finalProductImageUrl}
                            width={400}
                            height={400}
                            className="w-full h-[250px] lg:h-[350px]object-cover rounded-xl"
                        />
                        <div className="flex items-center mt-2 justify-between">
                            <Link href={ad.finalProductImageUrl} target="_blank">
                             <Button className="" variant={'outline'}>View</Button>
                            </Link>
                           
                            {ad.videoUrl &&
                            <Link href={ad.finalProductImageUrl} target="_blank">
                            <Button><Play/></Button>
                            </Link>}

                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default UsersAdsList