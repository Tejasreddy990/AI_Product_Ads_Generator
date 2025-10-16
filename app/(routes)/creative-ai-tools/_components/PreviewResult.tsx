import { useAuthContext } from "@/app/provider";
import { db } from "@/configs/firebaseConfig";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Download, Loader2Icon, LoaderCircle, Play, Sparkles } from "lucide-react";
import axios from "axios";

export type PreviewProduct = {
  id: string;
  finalProductImageUrl: string;
  productImageUrl: string;
  status: string;
  description: string;
  size: string;
  imageToVideoStatus:string;
  videoUrl: string;
};
function PreviewResult() {
  const { user } = useAuthContext();
  const [productList, setProductList] = useState<PreviewProduct[]>([]);
  const [loading, setLoading] = useState(false);

  // State to track generated results
  const [generatedResults, setGeneratedResults] = useState<PreviewProduct[]>([]);

  useEffect(() => {
    if (!user?.email) return;
    
    // Start with empty array - results will be added when generated
    setProductList([]);
  }, [user?.email]);

  // Listen for new generated results
  useEffect(() => {
    const handleStorageChange = () => {
      const results = localStorage.getItem('generatedResults');
      if (results) {
        setProductList(JSON.parse(results));
      }
    };

    // Check for existing results
    const existingResults = localStorage.getItem('generatedResults');
    if (existingResults) {
      setProductList(JSON.parse(existingResults));
    }

    // Listen for new results
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const DownloadImage=async(imageUrl:string)=>{
    try {
      const result=await fetch(imageUrl);
      const blob=await result.blob();
      const blobUrl=window.URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href=blobUrl;
      a.setAttribute('download',`ai-ad-${Date.now()}.png`);
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error('Download failed:', error);
      alert('Download failed. Please try again.');
    }
  }
  
  const GenerateVideo=async(config:any)=>{
    setLoading(true);
    try {
      const result=await axios.post('/api/generate-product-video',{
        imageUrl:config?.finalProductImageUrl,
        imageToVideoPrompt:config?.imageToVideoPrompt || 'Create a dynamic video showcasing the product with smooth camera movements',
        uid:user?.uid || 'mock-uid',
        docId:config?.id
      });
      
      // Update the result with video URL
      const updatedResults = productList.map(item => 
        item.id === config.id 
          ? { ...item, videoUrl: result.data, imageToVideoStatus: 'completed' }
          : item
      );
      
      setProductList(updatedResults);
      
      // Update localStorage
      localStorage.setItem('generatedResults', JSON.stringify(updatedResults));
      
      console.log('Video generated:', result.data);
    } catch (error) {
      console.error('Video generation error:', error);
      alert('Failed to generate video. Please try again.');
    } finally {
      setLoading(false);
    }
  }


  const clearResults = () => {
    setProductList([]);
    localStorage.removeItem('generatedResults');
    window.dispatchEvent(new Event('storage'));
  };

  return (
    <div className='p-5 rounded-2xl border'>
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-bold text-2xl">Generated Results</h2>
        {productList.length > 0 && (
          <Button 
            variant="outline" 
            size="sm" 
            onClick={clearResults}
            className="text-red-600 hover:text-red-700"
          >
            Clear All
          </Button>
        )}
      </div>
      
      {productList?.length === 0 ? (
        <div className="text-center py-8">
          <div className="text-gray-500 mb-4">
            <Sparkles className="h-12 w-12 mx-auto mb-2" />
            <p>No generated ads yet. Upload an image and generate your first AI ad!</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {productList?.map((product, index) => (
            <div key={index} className="border rounded-lg overflow-hidden">
              {product?.status === 'completed' ? (
                <div>
                  <div className="relative">
                    <Image 
                      src={product.finalProductImageUrl || '/product-image.png'} 
                      alt={product.description || 'Generated product image'} 
                      width={500}
                      height={300}
                      className='w-full h-[250px] object-cover'
                    />
                    <div className="absolute top-2 right-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
                      {product.size}
                    </div>
                  </div>
                  
                  <div className="p-3">
                    <p className="text-sm text-gray-600 mb-2">{product.description || 'AI Generated Ad'}</p>
                    
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <Button 
                          variant={'outline'} 
                          size="sm"
                          onClick={() => DownloadImage(product.finalProductImageUrl)}
                        >
                          <Download className="h-4 w-4 mr-1" />
                          Download
                        </Button>
                        <Button 
                          variant={'outline'} 
                          size="sm"
                          onClick={() => window.open(product.finalProductImageUrl, '_blank')}
                        >
                          <Sparkles className="h-4 w-4 mr-1" />
                          View
                        </Button>
                      </div>
                      
                      {!product?.videoUrl && (
                        <Button 
                          disabled={product?.imageToVideoStatus === 'pending'}
                          size="sm"
                          onClick={() => GenerateVideo(product)}
                        >
                          {product?.imageToVideoStatus === 'pending' ? (
                            <LoaderCircle className="animate-spin h-4 w-4 mr-1" />
                          ) : (
                            <Play className="h-4 w-4 mr-1" />
                          )}
                          Animate
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-[250px] bg-gray-100 rounded-lg">
                  <Loader2Icon className="animate-spin h-8 w-8 mb-2" />
                  <h3 className="text-lg font-medium">Generating...</h3>
                  <p className="text-sm text-gray-500">Please wait while we create your ad</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PreviewResult;
