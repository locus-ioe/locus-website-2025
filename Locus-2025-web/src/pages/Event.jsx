import EventsList from "../components/EventsList";
import MainEventsList from "../components/MainEventsList";
import CommunityOutreachList from "../components/CommunityOutreachList";
// import EventDescription from '../components/EventDescription'
const Event = () => {
  return (
    <>
      <MainEventsList />
      <EventsList />
      <CommunityOutreachList />
    </>
    // <div><EventDescription /></div>
  );
};

export default Event;
