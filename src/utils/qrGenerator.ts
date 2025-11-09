import QRCode from 'qrcode';

export const generateQRCode = async (data: string): Promise<string> => {
  try {
    const qrDataURL = await QRCode.toDataURL(data, {
      width: 200,
      margin: 1,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      }
    });
    return qrDataURL;
  } catch (error) {
    console.error('Error generating QR code:', error);
    return '';
  }
};

export const generateReceiptQR = async (saleData: any): Promise<string> => {
  const data = JSON.stringify({
    id: saleData.id,
    ticket: saleData.ticketNumero,
    fecha: saleData.fecha,
    total: saleData.total,
    vendedor: saleData.vendedorNombre
  });
  return generateQRCode(data);
};
