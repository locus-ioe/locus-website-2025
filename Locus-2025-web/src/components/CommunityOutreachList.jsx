import "./EventsList.css";
import EventCardsGrid from "./EventCardsGrid";
import { communityOutreachData } from "../data/eventDetails";

const CommunityOutreachList = () => {
  return (
    <div className="text-center mt-12 md:mt-20 px-4">
      <h1 className="text-[#e879f9] text-3xl md:text-5xl mb-3 md:mb-3">
        Community Outreach
      </h1>
      <div className="h-0.5 bg-[#e879f9] w-[80%] mx-auto mb-10 md:mb-16"></div>
      <EventCardsGrid events={communityOutreachData} />
    </div>
  );
};

export default CommunityOutreachList;
