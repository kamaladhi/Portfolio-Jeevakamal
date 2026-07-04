import { ImageResponse } from 'next/og'

// Route segment config
export const runtime = 'edge'

// Image metadata
export const size = {
  width: 32,
  height: 32,
}
export const contentType = 'image/png'

// Image generation
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 20,
          background: 'linear-gradient(to bottom right, #9333ea, #4f46e5)',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          borderRadius: '25%',
          fontWeight: 800,
          fontFamily: 'sans-serif',
          textShadow: '0px 2px 4px rgba(0,0,0,0.4)'
        }}
      >
        JK
      </div>
    ),
    {
      ...size,
    }
  )
}
