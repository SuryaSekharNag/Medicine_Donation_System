import React from 'react';
import QRCode from 'qrcode.react';

export default function QRCodeDisplay({ value }) {
  return (
    <div className="p-4 bg-white shadow rounded">
      <QRCode value={value} size={150} />
    </div>
  );
}
