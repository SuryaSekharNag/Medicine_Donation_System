import QRCode from "qrcode";

// Returns a Data URL for quick preview/storage (you can store it if needed)
export const generateQRCodeDataURL = async (payload) => {
  return QRCode.toDataURL(JSON.stringify(payload));
};
