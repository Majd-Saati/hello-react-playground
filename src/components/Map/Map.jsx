import { GoogleMap, useLoadScript, Marker } from "@react-google-maps/api";

const mapContainerStyle = {
    width: "100%",
    height: "50vh",
    border: '2px solid rgba(0, 0, 0, 0.2)',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)'
  };
const center = {
  lat: 23.8859,
  lng: 45.0792,
};

const options = {
  disableDefaultUI: true,
  zoomControl: true,
};

const Map = () => {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: "AIzaSyCuTilAfnGfkZtIx0T3qf-eOmWZ_N2LpoY",
  });
  if (loadError) return <div>Error loading maps</div>;
  if (!isLoaded) return <div>Loading Maps</div>;

  return (
    <GoogleMap
      mapContainerStyle={mapContainerStyle}
      zoom={6}
      center={center}
      options={options}
    >
      <Marker position={center} />
    </GoogleMap>
  );
};

export default Map;
