const multer=require("multer");
const path=require("path");
const fs=require ("fs");
  //create folder if not exists
  const uploadDir="uploads/";
  if (!fs.existsSync(uploadDir))
  {fs.mkdirSync(uploadDir,{recursive:true}); }

const storage = multer.diskStorage({
  destination: (req, file, cb) => {    //stocker les fichiers dans dossier uploads
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + "-" + Math.round(Math.random() * 1e9);    //donner nom specifique au fichier selectionné 
    cb(null, uniqueName + path.extname(file.originalname));
  },
});

  const fileFilter=(req,file,cb)=>{
     const allowed = [".jpg", ".jpeg", ".png", ".gif", ".webp"];
      const ext = path.extname(file.originalname).toLowerCase();  //permettre de selectionnée uniquement d'image
if (file.mimetype.startsWith("image/") && allowed.includes(ext) )
    {cb (null,true);}                         
else
{cb(new Error("Only image files are allowed!"),false);}

  };

const upload=multer({
storage,
limits:{fileSize:2*1024*1024,} , //Maximum 2Mo
fileFilter,
});

module.exports=upload;