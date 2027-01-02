import "./Basemaps.scss";

import basemaps_thumbnail from "../../../assets/images/basemaps_thumbnail.png";
import satellite_streets_thumbnail from "../../../assets/images/satellite_streets.png";
import mapbox_satellite_thumbnail from "../../../assets/images/mapbox_satellite.png";
import streets_thumbnail from "../../../assets/images/streets.png";
import light_thumbnail from "../../../assets/images/light.png";
import dark_thumbnail from "../../../assets/images/dark.png";

const BASEMAPS_LIST = [
  {
    name: "Satellite Streets",
    imageURL: satellite_streets_thumbnail,
    styleURL: "mapbox://styles/youssefaitali/cli7l6oey02ov01pr84tbhkbc",
    isActive: true,
  },
  {
    name: "Mapbox Satellite",
    imageURL: mapbox_satellite_thumbnail,
    styleURL: "mapbox://styles/mapbox/satellite-v9",
    isActive: false,
  },
  {
    name: "Streets",
    imageURL: streets_thumbnail,
    styleURL: "mapbox://styles/youssefaitali/clmuffpqj00nk01nsc6phegxj",
    isActive: false,
  },
  {
    name: "Light",
    imageURL: light_thumbnail,
    styleURL: "mapbox://styles/youssefaitali/clmufwljz00no01ns6tkt1wnc",
    isActive: false,
  },
  {
    name: "Dark",
    imageURL: dark_thumbnail,
    styleURL: "mapbox://styles/youssefaitali/clmug5g5202gf01nz806u01m0",
    isActive: false,
  },
];

class BasemapsControl {
  onAdd(map) {
    this._map = map;
    this._container = document.createElement("div");
    this._container.className = "mapboxgl-ctrl basemaps-container";

    const baseMapsThumbnail = document.createElement("i");
    baseMapsThumbnail.setAttribute("class", "basemaps-thumbnail");
    baseMapsThumbnail.style.backgroundImage = `url(${basemaps_thumbnail})`;
    this._container.appendChild(baseMapsThumbnail);

    const basemapsContent = document.createElement("div");
    basemapsContent.setAttribute("class", "content");

    this._container.appendChild(basemapsContent);

    const formElement = document.createElement("form");

    BASEMAPS_LIST.forEach(({ name, imageURL, styleURL }, index) => {
      //Adding radio input
      const baseMapInputElement = document.createElement("input");
      baseMapInputElement.setAttribute("type", "radio");
      baseMapInputElement.setAttribute("name", "basemap");
      baseMapInputElement.setAttribute("value", styleURL);
      baseMapInputElement.setAttribute("id", name);
      index === 0 && baseMapInputElement.setAttribute("checked", true);

      //Adding radio label
      const baseMapLabelElement = document.createElement("label");
      baseMapLabelElement.appendChild(baseMapInputElement);

      const baseMapThumbNail = document.createElement("img");
      baseMapThumbNail.src = imageURL;

      const baseMapThumbNailContainer = document.createElement("div");

      baseMapThumbNailContainer.appendChild(baseMapThumbNail);
      baseMapLabelElement.appendChild(baseMapThumbNailContainer);
      formElement.appendChild(baseMapLabelElement);
    });

    basemapsContent.appendChild(formElement);

    baseMapsThumbnail.addEventListener("click", function () {
      this.classList.toggle("active");
      let content = this.nextElementSibling;
      if (content.style.display === "flex") {
        content.style.display = "none";
      } else {
        content.style.display = "flex";
      }
    });

    for (const input of this._container.getElementsByTagName("input")) {
      input.addEventListener("click", () => {
        this._map.getStyle().name !== input.id &&
          this._map.setStyle(input.value, { diff: false });
      });
    }

    return this._container;
  }

  onRemove() {
    this._container.parentNode.removeChild(this._container);
    this._map = undefined;
  }
}

export default BasemapsControl;
