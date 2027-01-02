import "./App.css";
import MapView from "./routes/MapView/MapView.component";
import { MapProvider } from "./contexts/map.context";
import "mapbox-gl/dist/mapbox-gl.css";
import "font-gis/css/font-gis.css";

function App() {
  return (
    <MapProvider>
      <MapView />
    </MapProvider>
  );
}

export default App;
