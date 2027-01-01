import React from "react";
import { eventsData } from "../data/eventDetails";
import EventCardsGrid from "./EventCardsGrid";

const preEventOrder = [
  "HARDWARE-FELLOWSHIP",
  "LOCUS ALUMNI CONNECT",
  "15 DAYS OF LEARNING",
  "HACK-A-WEEK",
  "SOFTWARE-FELLOWSHIP",
  "ELECTRICAL DESIGN WORKSHOP",
  "LOCUS CUP 2027",
  "FLASHMOB",
];

const EventsListSection = ({ numEventsToShow = eventsData.length }) => {
  return (
    <EventCardsGrid
      events={eventsData}
      numEventsToShow={numEventsToShow}
      eventOrder={preEventOrder}
    />
  );
};

export default EventsListSection;
