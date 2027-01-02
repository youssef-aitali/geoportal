import mapboxgl from "mapbox-gl";
import "./Collapsible.scss";
import CursorCoordinatesControl from "../CursorCoordinates_Control/CursorCoordinates";
/* 
<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
.collapsible {
  background-color: #777;
  color: white;
  cursor: pointer;
  padding: 18px;
  width: 100%;
  border: none;
  text-align: left;
  outline: none;
  font-size: 15px;
}

.active, .collapsible:hover {
  background-color: #555;
}

.content {
  padding: 0 18px;
  display: none;
  overflow: hidden;
  background-color: #f1f1f1;
}
</style>
</head>
<body>

<h2>Collapsibles</h2>

<p>A Collapsible:</p>
<button type="button" class="collapsible">Open Collapsible</button>
<div class="content">
  <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
</div>

<script>
var coll = document.getElementsByClassName("collapsible");
var i;

  coll[0].addEventListener("click", function() {
    this.classList.toggle("active");
    var content = this.nextElementSibling;
    if (content.style.display === "block") {
      content.style.display = "none";
    } else {
      content.style.display = "block";
    }
  });

</script>

</body>
</html>
 */

class CollapsibleControl {
  onAdd(map) {
    this._map = map;
    this._container = document.createElement("div");
    this._container.className =
      "mapboxgl-ctrl mapboxgl-ctrl-group collapsible-container";

    const collapsibleIcon = document.createElement("i");
    collapsibleIcon.setAttribute("class", "bi bi-info-square-fill");
    this._container.appendChild(collapsibleIcon);

    const collapsibleContent = document.createElement("div");
    collapsibleContent.setAttribute("class", "content");

    const scale = new mapboxgl.ScaleControl({ maxWidth: 100, unit: "metric" });
    const scale_element = scale.onAdd(this._map);
    scale_element.classList.remove("mapboxgl-ctrl-group");

    const scaleContainer = document.createElement("div");
    scaleContainer.setAttribute("class", "scale-container");
    scaleContainer.appendChild(scale_element);
    collapsibleContent.appendChild(scaleContainer);

    const cursor_coordinates = new CursorCoordinatesControl();
    collapsibleContent.appendChild(cursor_coordinates.onAdd(this._map));

    this._container.appendChild(collapsibleContent);

    collapsibleIcon.addEventListener("click", function () {
      this.classList.toggle("active");
      let content = this.nextElementSibling;
      if (content.style.display === "flex") {
        content.style.display = "none";
      } else {
        content.style.display = "flex";
      }
    });

    return this._container;
  }

  onRemove() {
    this._container.parentNode.removeChild(this._container);
    this._map = undefined;
  }
}

export default CollapsibleControl;
