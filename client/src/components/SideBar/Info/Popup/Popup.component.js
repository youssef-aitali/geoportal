import React from "react";
import "./Popup.styles.scss";

const Popup = ({ popup_data_item }) => {
  switch (popup_data_item.source.split("-")[0]) {
    case "les_infractions":
      return (
        <div className="info-group">
          <h5>Infractions</h5>
          <p>
            <strong>Date du contrôle : </strong>
            {popup_data_item.properties.date_ctrl}
          </p>
          <p>
            <strong>Situation : </strong>
            {popup_data_item.properties.situation}
          </p>
          <p>
            <strong>Type des travaux : </strong>
            {popup_data_item.properties.type_trav}
          </p>
          <p>
            <strong>Infracteur : </strong>
            {popup_data_item.properties.infracteur}
          </p>
          <p>
            <strong>Type de l'infraction : </strong>
            {popup_data_item.properties.type_infra}
          </p>
        </div>
      );
    case "communes_aubm":
      return (
        <div className="info-group">
          <h5>Communes</h5>
          <p>Commune: {popup_data_item.properties.nom_fr}</p>
        </div>
      );
    case "provinces_aubm":
      return (
        <div className="info-group">
          <h5>Provinces</h5>
          <p>Province: {popup_data_item.properties.nom_fr}</p>
        </div>
      );
    case "les_restructurations":
      return (
        <div className="info-group">
          <h5>Restructurations</h5>
          <p>Restructurations: {popup_data_item.properties.Libelle}</p>
        </div>
      );
    case "ressort":
      return (
        <div className="info-group">
          <h5>Ressort territorial de l'AUBM</h5>
          {/* <p>Restructurations: {popup_data_item.Libelle}</p> */}
        </div>
      );
    case "pa":
    case "pdar":
      return (
        <div className="info-group">
          <h5>Documents d'urbanisme</h5>
          <p>
            <strong>Dénomination : </strong>
            {popup_data_item.properties.Nom}
          </p>
          <p>
            <strong>Décret n° : </strong>
            {popup_data_item.properties.num_decret}
          </p>
          <p>
            <strong>Date d'homologation : </strong>
            {popup_data_item.properties.date_hom}
          </p>
          <p>
            <strong>Bulletin officiel n° : </strong>
            {popup_data_item.properties.num_bo}
          </p>
          <p>
            <strong>Date du belltin officiel : </strong>
            {popup_data_item.properties.date_bo}
          </p>
        </div>
      );
    case "les_projets_investissement":
      return (
        <div className="info-group">
          <h5>Projets d'investissement</h5>
          <p>
            <strong>Projet : </strong>
            {popup_data_item.properties.PROJET}
          </p>
          <p>
            <strong>Promoteur : </strong>
            {popup_data_item.properties.PROMOTEUR}
          </p>
          <p>
            <strong>Secteur : </strong>
            {popup_data_item.properties.SECTEUR}
          </p>
          <p>
            <strong>Emplois : </strong>
            {popup_data_item.properties.EMPLOIS}
          </p>
          <p>
            <strong>Date CRUI : </strong>
            {popup_data_item.properties.DATE_CRUI}
          </p>
          <p>
            <strong>Avis EIE : </strong>
            {popup_data_item.properties.AVIS_EIE}
          </p>
          <p>
            <strong>Montant investi : </strong>
            {popup_data_item.properties.MONTANT_IN} DH
          </p>
        </div>
      );
    default:
      return null;
  }
};

export default Popup;
