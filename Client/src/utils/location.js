// client/src/utils/location.js
export default function getLocation() {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve({ address: "Geolocation not supported", lat: null, lng: null });
      return;
    }

    const options = { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 };
    let resolved = false;

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        if (resolved) return;
        resolved = true;
        resolve({
          address: `${pos.coords.latitude.toFixed(5)}, ${pos.coords.longitude.toFixed(5)}`,
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        });
      },
      () => {
        if (resolved) return;
        resolved = true;
        resolve({ address: "Location unavailable", lat: null, lng: null });
      },
      options
    );

    // fallback after 12s
    setTimeout(() => {
      if (!resolved) {
        resolved = true;
        resolve({ address: "Location timeout", lat: null, lng: null });
      }
    }, 12000);
  });
}
