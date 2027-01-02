import "./FitExtent.scss";

class FitExtentControl {
  onAdd(map) {
    this._map = map;
    this._container = document.createElement("div");
    this._container.className =
      "mapboxgl-ctrl mapboxgl-ctrl-group fitExtent-container";
    this.iconElement = document.createElement("i");
    this.iconElement.className = "fg-home fg-lg";
    this._container.appendChild(this.iconElement);
    this._container.addEventListener("click", () =>
      this._map.flyTo({
        center: [-6.361245, 32.32947],
        zoom: 8,
        duration: 1500,
        essential: true,
        easing(t) {
          return 1 - Math.pow(1 - t, 3);
        },
      })
    );
    return this._container;
  }

  onRemove() {
    this._container.parentNode.removeChild(this._container);
    this._map = undefined;
  }
}

export default FitExtentControl;
