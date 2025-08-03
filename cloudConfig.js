const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET  // we can not modify names of keys.
});


const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'wanderlust_DEV', // The name of the folder in Cloudinary
        allowedFormats: ['jpg', 'png', 'jpeg'], // Allowed formats
    },
});

module.exports = { cloudinary, storage };