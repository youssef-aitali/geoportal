import MapboxDraw from "@mapbox/mapbox-gl-draw";
import { createCircle, getCircleCenter } from "./circle_geojson";
import { distance, initialBearing } from "./geodesy";
import createGeodesicGeojson from "./create_geodesic_geojson";
import dragPan from "./drag_pan";

const DrawCircleMode = {};

DrawCircleMode.onSetup = function () {
  let state = {};
  /* this.clearSelectedFeatures();
    doubleClickZoom.disable(this);
    dragPan.disable(this);
    this.updateUIClasses({ mouse: Constants.cursors.ADD });
    this.setActionableState(); // default actionable state is false for all actions
    return {}; */
  console.log("ON SETUP");
  this.clearSelectedFeatures();
  this.map.doubleClickZoom.disable(this);
  dragPan.disable(this);
  this.updateUIClasses({ mouse: MapboxDraw.constants.cursors.ADD });
  this.setActionableState(); // default actionable state is false for all actions
  console.log(this.map);
  return state;
};

DrawCircleMode.onMouseDown = DrawCircleMode.onTouchStart = function (state, e) {
  /* const center = [e.lngLat.lng, e.lngLat.lat];
    const circle = this.newFeature(createCircle(center, Number.EPSILON));
    this.addFeature(circle);
    state.circle = circle; */
  console.log("ON MOUSE DOWN");
  const center = [e.lngLat.lng, e.lngLat.lat];
  const circle = this.newFeature(createCircle(center, Number.EPSILON));
  this.addFeature(circle);
  state.circle = circle;
};

DrawCircleMode.onDrag = DrawCircleMode.onTouchMove = function (state, e) {
  /* if (state.circle) {
      const geojson = state.circle.toGeoJSON();
      const center = getCircleCenter(geojson);
      const handle = [e.lngLat.lng, e.lngLat.lat];
      const radius = distance(center, handle);
      const handleBearing = initialBearing(center, handle);
      state.circle.properties[Constants.properties.CIRCLE_RADIUS] = radius;
      state.circle[Constants.properties.CIRCLE_HANDLE_BEARING] = handleBearing;
      state.circle.changed();
    } */
  console.log("ON DRAG");
  if (state.circle) {
    const geojson = state.circle.toGeoJSON();
    const center = getCircleCenter(geojson);
    const handle = [e.lngLat.lng, e.lngLat.lat];
    const radius = distance(center, handle);
    const handleBearing = initialBearing(center, handle);
    state.circle.properties["circleRadius"] = radius;
    state.circle["circleHandleBearing"] = handleBearing;
    state.circle.changed();
    console.log(state.circle);
  }
};

DrawCircleMode.onMouseUp = DrawCircleMode.onTouchEnd = function (state, e) {
  /* this.map.fire(Constants.events.CREATE, { features: [state.circle.toGeoJSON()] });
    return this.changeMode(Constants.modes.SIMPLE_SELECT, { featureIds: [state.circle.id] }); */
  console.log("ON MOUSE UP");
  this.map.fire(MapboxDraw.constants.events.CREATE, {
    features: [state.circle.toGeoJSON()],
  });
  console.log(state.circle);
  return this.changeMode(MapboxDraw.constants.modes.SIMPLE_SELECT, {
    featureIds: [state.circle.id],
  });
};

DrawCircleMode.onKeyUp = function (state, e) {
  /* if (CommonSelectors.isEscapeKey(e)) {
      if (state.circle) {
        this.deleteFeature([state.circle.id], { silent: true });
      }
      this.changeMode(Constants.modes.SIMPLE_SELECT);
    } else if (CommonSelectors.isEnterKey(e)) {
      this.changeMode(Constants.modes.SIMPLE_SELECT, { featureIds: [state.circle.id] });
    } */
  console.log("ON KEY UP");
  if (MapboxDraw.lib.CommonSelectors.isEscapeKey(e)) {
    if (state.circle) {
      this.deleteFeature([state.circle.id], { silent: true });
    }
    this.changeMode(MapboxDraw.constants.modes.SIMPLE_SELECT);
  } else if (MapboxDraw.lib.CommonSelectors.isEnterKey(e)) {
    this.changeMode(MapboxDraw.constants.modes.SIMPLE_SELECT, {
      featureIds: [state.circle.id],
    });
  }
};

DrawCircleMode.onStop = function (state) {
  /* this.updateUIClasses({ mouse: Constants.cursors.NONE });
    doubleClickZoom.enable(this);
    dragPan.enable(this);
    this.activateUIButton(); */
  console.log("ON STOP");
  this.updateUIClasses({ mouse: MapboxDraw.constants.cursors.NONE });
  this.map.doubleClickZoom.enable(this);
  dragPan.enable(this);
  this.activateUIButton();
};

DrawCircleMode.toDisplayFeatures = function (state, geojson, display) {
  // if (state.circle) {
  //   const isActivePolygon = geojson.properties.id === state.circle.id;
  //   geojson.properties.active = (isActivePolygon) ? Constants.activeStates.ACTIVE : Constants.activeStates.INACTIVE;
  // }
  // const displayGeodesic = (geojson) => {
  //   const geodesicGeojson = createGeodesicGeojson(geojson, { ctx: this._ctx });
  //   geodesicGeojson.forEach(display);
  // };
  // displayGeodesic(geojson);
  console.log("DISPLAY CIRCLE");
  if (state.circle) {
    const isActivePolygon = geojson.properties.id === state.circle.id;
    geojson.properties.active = isActivePolygon
      ? MapboxDraw.constants.activeStates.ACTIVE
      : MapboxDraw.constants.activeStates.INACTIVE;
  }
  const displayGeodesic = (geojson) => {
    const geodesicGeojson = createGeodesicGeojson(geojson, { ctx: this._ctx });
    geodesicGeojson.forEach(display);
  };
  displayGeodesic(geojson);
};

DrawCircleMode.onTrash = function (state) {
  this.deleteFeature([state.circle.id], { silent: true });
  this.changeMode(MapboxDraw.constants.modes.SIMPLE_SELECT);
};

export default DrawCircleMode;
