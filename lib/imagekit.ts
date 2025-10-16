import ImageKit from "imagekit";

// Check if ImageKit credentials are available
const publicKey = process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY;
const privateKey = process.env.NEXT_PUBLIC_IMAGEKIT_PRIVATE_KEY;
const urlEndpoint = process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT;

export const imagekit = (publicKey && privateKey && urlEndpoint && 
    !publicKey.includes('your_') && !privateKey.includes('your_') && !urlEndpoint.includes('your_'))
    ? new ImageKit({
        publicKey,
        privateKey,
        urlEndpoint
    })
    : null;