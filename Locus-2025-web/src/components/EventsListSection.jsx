import React from "react";
import { eventsData } from "../data/eventDetails";
import EventCardsGrid from "./EventCardsGrid";

const EventsListSection = ({ numEventsToShow = eventsData.length }) => {
  return <EventCardsGrid events={eventsData} numEventsToShow={numEventsToShow} />;
};

export default EventsListSection;
