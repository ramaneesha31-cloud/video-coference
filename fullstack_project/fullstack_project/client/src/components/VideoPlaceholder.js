import React from 'react';

/*
Placeholder component for Agora integration.
To implement video calls:
- Get Agora App ID & Temp Token from Agora console
- Use agora-rtc-react or agora-rtc-sdk-ng to create client, join channel and publish tracks
This file is intentionally minimal. If you want, I can implement a full Agora example next.
*/

export default function VideoPlaceholder(){
  return (
    <div style={{ border: '1px dashed #ccc', padding: 20 }}>
      <h5>Video Call (placeholder)</h5>
      <p>Use Agora SDK to implement real-time video. Ask me and I'll add a complete example.</p>
    </div>
  );
}
