import multer from 'multer';

const storage = multer.diskStorage({}); // store in memory or temp

const upload = multer({ storage });

export default upload;