import { ImageResponse } from 'next/og';

// Mengatur dimensi favicon dan tipe MIME gambar
export const size = {
  width: 32,
  height: 32,
};
export const contentType = 'image/png';

// Fungsi generate favicon dinamis
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 24,
          background: 'linear-gradient(135deg, #d946ef 0%, #06b6d4 100%)', // warna fuchsia ke cyan neon
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 900,
          borderRadius: '50%', // bentuknya bulat penuh
          border: '2px solid rgba(255,255,255,0.2)', // glow efek sedikit
        }}
      >
        V
      </div>
    ),
    { ...size }
  );
}
