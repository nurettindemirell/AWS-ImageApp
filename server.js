import express from 'express';
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import 'dotenv/config';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.json());
app.use(express.static('public'));

const s3Client = new S3Client({ region: process.env.AWS_REGION });





// tarayıcı endpointi
app.get('/get-upload-url', async (req, res) => {
    const fileName = req.query.file;
    const command = new PutObjectCommand({
        Bucket: process.env.UPLOAD_BUCKET,
        Key: fileName,
        ContentType: req.query.type
    });

    try {
        const url = await getSignedUrl(s3Client, command, { expiresIn: 300 });
        res.json({ url });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(3000, () => console.log('Sunucu http://localhost:3000 adresinde çalışıyor'));