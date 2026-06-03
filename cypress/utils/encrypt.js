import CryptoJS from 'crypto-js';

const SECRET_KEY = 'AEZAKMIHESOYAMBAGUVIXROCKETMAN!!'; // <<< GANTI DENGAN KUNCI RAHASIA YANG BENAR

export const encrypt = (text, secretKey) => {
  if (!secretKey || secretKey.length !== 32) {
    throw new Error('Secret Key Invalid!!');
  }

  const key = CryptoJS.enc.Utf8.parse(secretKey);
  const iv = CryptoJS.lib.WordArray.random(16);

  const encrypted = CryptoJS.AES.encrypt(CryptoJS.enc.Utf8.parse(text), key, {
    iv,
    padding: CryptoJS.pad.Pkcs7,
    mode: CryptoJS.mode.CBC,
  });

  const encryptedData = iv.concat(encrypted.ciphertext);
  return CryptoJS.enc.Base64.stringify(encryptedData);
};

export const encryptPayload = (data) => {
  const PAYLOAD_KEY = SECRET_KEY;
  const newPayload = {};
  let newKeyPayload = (Math.random().toString(36) + Date.now().toString(36)).substr(2);
  newPayload[newKeyPayload] = encrypt(JSON.stringify(data), PAYLOAD_KEY);
  return newPayload;
};