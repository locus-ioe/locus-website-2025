import React from "react";
import { mainEventsData } from "../data/eventDetails";
import EventCardsGrid from "./EventCardsGrid";

const MainEventsListSection = ({ numEventsToShow = mainEventsData.length }) => {
  return (
    <EventCardsGrid events={mainEventsData} numEventsToShow={numEventsToShow} />
  );
};

export default MainEventsListSection;
