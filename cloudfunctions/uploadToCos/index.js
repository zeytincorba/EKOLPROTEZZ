const COS = require('cos-nodejs-sdk-v5');

const secretId = process.env.COS_SECRET_ID;
const secretKey = process.env.COS_SECRET_KEY;
const bucket = process.env.COS_BUCKET;
const region = process.env.COS_REGION || 'ap-guangzhou';

exports.main = async (event) => {
  const { fileName, fileType, base64Data } = event;

  if (!secretId || !secretKey || !bucket) {
    return { success: false, error: 'COS credentials are missing.' };
  }

  if (!fileName || !base64Data) {
    return { success: false, error: 'fileName and base64Data are required.' };
  }

  const cos = new COS({
    SecretId: secretId,
    SecretKey: secretKey,
  });

  const key = `uploads/${Date.now()}-${fileName}`;
  const buffer = Buffer.from(base64Data, 'base64');

  try {
    await cos.putObject({
      Bucket: bucket,
      Region: region,
      Key: key,
      Body: buffer,
      ContentType: fileType || 'application/octet-stream',
      StorageClass: 'STANDARD',
    });

    const url = `https://${bucket}.cos.${region}.myqcloud.com/${key}`;
    return { success: true, url, key };
  } catch (error) {
    console.error('COS upload failed:', error);
    return { success: false, error: error.message || String(error) };
  }
};
