import multer from "multer";
import path from "path";
import fs from "fs";

// Windows + OneDrive safe absolute path:
const uploadPath = path.join(process.cwd(), "public", "temp");

// Ensure folder exists:
if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
}

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadPath);         // <- absolute path
    },
    filename: function (req, file, cb) {
        const safeName = file.originalname.replace(/\s+/g, "_");
        cb(null, safeName);           // <- removes spaces
    }
});

export const upload = multer({
    storage,
});
