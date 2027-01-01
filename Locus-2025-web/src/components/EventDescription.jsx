import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  Tag,
  Trophy,
} from "lucide-react";
import {
  communityOutreachData,
  eventsData,
  mainEventsData,
} from "../data/eventDetails";

const getImageUrl = (url) => {
  if (!url) return url;
  if (url.startsWith("/assets/")) return url;

  let fileId = null;

  const driveMatch1 = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (driveMatch1) {
    fileId = driveMatch1[1];
  }

  if (!fileId) {
    const driveMatch2 = url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (driveMatch2) {
      fileId = driveMatch2[1];
    }
  }

  if (fileId) {
    return `https://lh3.googleusercontent.com/d/${fileId}=w1000`;
  }

  return url;
};

const normalizeExternalUrl = (url) => {
  if (!url) return "";
  const trimmed = url.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
};

const formatDateRange = (dateAndTime) => {
  if (!dateAndTime) return "TBA";
  const start = dateAndTime.start_date?.trim();
  const end = dateAndTime.end_date?.trim();
  if (!start) return end || "TBA";
  if (!end || end === start || end === "TBA") return start;
  return `${start} – ${end}`;
};

const formatRegistrationFee = (fee) => {
  if (fee === undefined || fee === null || fee === "") return "";
  if (typeof fee === "number") {
    return fee === 0 ? "Free" : `NPR ${fee}/-`;
  }
  return String(fee).trim();
};

const getStatusBadgeClasses = (status) => {
  const normalized = (status || "").trim().toLowerCase();
  if (
    normalized === "opened" ||
    normalized === "open" ||
    normalized === "coming soon" ||
    normalized === "upcoming"
  ) {
    return "bg-[#e879f9]/15 text-[#e879f9] border-[#e879f9]/40";
  }
  if (normalized === "active" || normalized === "ongoing") {
    return "bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/40";
  }
  return "bg-zinc-700/50 text-zinc-300 border-zinc-600/50";
};

const MetaCard = ({ icon: Icon, label, children }) => (
  <div className="bg-gray-900/60 border border-gray-700/60 rounded-lg p-3.5 sm:p-4 flex items-start gap-3 min-w-0">
    <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#e879f9] shrink-0 mt-0.5" />
    <div className="min-w-0 flex-1">
      <div className="text-xs uppercase tracking-wider font-semibold text-gray-400">
        {label}
      </div>
      <div className="mt-1 text-sm sm:text-base font-semibold text-white break-words leading-snug">
        {children}
      </div>
    </div>
  </div>
);

const DetailSection = ({ title, content }) => {
  if (!content || !content.trim()) return null;
  return (
    <div className="space-y-2 sm:space-y-2.5">
      {title && (
        <h3 className="text-lg sm:text-xl font-bold text-[#e879f9]">{title}</h3>
      )}
      <p className="text-sm sm:text-base text-gray-300 leading-relaxed whitespace-pre-line break-words">
        {content}
      </p>
    </div>
  );
};

const EventDescription = () => {
  const { title } = useParams();
  const decodedTitle = title ? decodeURIComponent(title) : "";

  const allEvents = [...eventsData, ...mainEventsData, ...communityOutreachData];
  const event =
    allEvents.find((item) => item.title === title) ||
    allEvents.find((item) => item.title === decodedTitle);

  if (!event) {
    return (
      <div className="py-12 px-4">
        <div className="max-w-lg mx-auto bg-gray-900/80 border border-gray-700/60 rounded-xl p-6 sm:p-8 text-center space-y-4">
          <h2 className="text-2xl font-bold text-white">Event Not Found</h2>
          <p className="text-sm sm:text-base text-gray-400">
            The requested event could not be found.
          </p>
          <Link
            to="/events"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#e879f9]/10 border border-[#e879f9]/40 text-[#e879f9] font-semibold rounded-lg hover:bg-[#c026d3]/80 hover:text-white transition-all duration-300"
          >
            <ArrowLeft size={18} />
            <span>Back to Events</span>
          </Link>
        </div>
      </div>
    );
  }

  const registrationUrl = normalizeExternalUrl(event.registration_link);
  const prizePoolText = event.prize?.prizePool?.trim();
  const formattedFee = formatRegistrationFee(event.registration?.fee);
  const isClosed =
    (event.event_type?.status || "").trim().toLowerCase() === "closed";

  return (
    <div className="py-6 sm:py-10 lg:py-12">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
            <span className="text-[#e879f9]">Event</span>
            <span className="text-white"> Detail</span>
          </h2>
          <div className="h-1 bg-gradient-to-r from-transparent via-[#e879f9] to-transparent w-3/4 sm:w-1/2 mx-auto rounded-full" />
        </div>

        {/* Back to Events Button */}
        <div className="mb-4 sm:mb-6">
          <Link to="/events">
            <button
              type="button"
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-[#e879f9]/10 border border-[#e879f9]/40 text-[#e879f9] text-sm sm:text-base font-semibold rounded-lg hover:bg-[#c026d3]/80 hover:text-white transition-all duration-300 hover:shadow-[0_0_14px_rgba(192,38,211,0.16)]"
            >
              <ArrowLeft size={18} />
              <span>Back to Events</span>
            </button>
          </Link>
        </div>

        {/* Main Content Card */}
        <div className="bg-gradient-to-b from-gray-900/90 to-gray-800/90 border border-gray-700/60 hover:border-[#e879f9]/50 rounded-xl p-4 sm:p-7 lg:p-10 shadow-[0_0_30px_rgba(232,121,249,0.18)] transition-all duration-500">
          <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-10 items-start">
            {/* Left Column: Poster & Actions */}
            <div className="w-full lg:w-1/3 flex flex-col items-center">
              <div className="w-full max-w-sm lg:max-w-none flex flex-col gap-4 sm:gap-5">
                {event.imgSrc && (
                  <img
                    src={getImageUrl(event.imgSrc)}
                    referrerPolicy="no-referrer"
                    className="w-full rounded-xl border border-gray-700/60 shadow-lg object-cover"
                    alt={event.title}
                  />
                )}

                {event.registration?.button_text && registrationUrl && !isClosed && (
                  <a
                    href={registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#e879f9] hover:bg-[#d946ef] text-white text-base sm:text-lg font-bold rounded-lg transition-all duration-300 hover:shadow-[0_0_24px_rgba(232,121,249,0.45)] active:scale-[0.99] text-center"
                  >
                    <span>{event.registration.button_text}</span>
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>
                )}

                {/* Further Info Section */}
                {event.furtherInfo && event.furtherInfo.length > 0 && (
                  <div className="w-full pt-1">
                    <h3 className="text-base sm:text-lg font-bold text-[#e879f9] mb-3 text-center lg:text-left">
                      Further Info
                    </h3>
                    <div className="flex flex-col gap-2.5">
                      {event.furtherInfo.map((info, index) => (
                        <a
                          key={index}
                          href={normalizeExternalUrl(info.url)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between gap-3 px-4 py-3 bg-gray-900/60 hover:bg-[#e879f9]/10 border border-gray-700/60 hover:border-[#e879f9] rounded-lg transition-all duration-300"
                        >
                          <span className="text-sm text-gray-300 group-hover:text-[#e879f9] transition-colors font-medium break-words">
                            {info.title}
                          </span>
                          <ExternalLink className="w-4 h-4 shrink-0 text-gray-500 group-hover:text-[#e879f9] transition-colors" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Event Details */}
            <div className="w-full lg:w-2/3 min-w-0 flex flex-col gap-5 sm:gap-6">
              {/* Title & Category */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                {event.title && (
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight break-words">
                    {event.title}
                  </h1>
                )}
                {event.event_type?.category && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-gray-900/80 text-gray-200 border border-gray-700/70">
                    <Tag className="w-3.5 h-3.5 text-[#e879f9]" />
                    <span className="capitalize">{event.event_type.category}</span>
                  </span>
                )}
              </div>

              {/* Prize Pool */}
              {event.event_type?.category !== "Workshop" && prizePoolText && (
                <div className="bg-gray-900/60 border border-[#e879f9]/50 p-3.5 sm:p-4 rounded-lg flex items-center justify-center gap-2 text-center">
                  <Trophy className="w-5 h-5 text-[#e879f9] shrink-0" />
                  <span className="text-base sm:text-lg font-bold text-[#e879f9] break-words">
                    {prizePoolText}
                  </span>
                </div>
              )}

              {/* Structured Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {event.date_and_time && (
                  <MetaCard icon={Calendar} label="Date">
                    {formatDateRange(event.date_and_time)}
                  </MetaCard>
                )}

                {event.date_and_time?.time && (
                  <MetaCard icon={Clock} label="Time">
                    {event.date_and_time.time}
                  </MetaCard>
                )}

                {event.event_type?.mode && (
                  <MetaCard icon={MapPin} label="Mode">
                    <span className="capitalize">{event.event_type.mode}</span>
                  </MetaCard>
                )}

                {event.event_type?.status && (
                  <MetaCard icon={CheckCircle2} label="Status">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-xs sm:text-sm font-semibold border ${getStatusBadgeClasses(
                        event.event_type.status
                      )}`}
                    >
                      {event.event_type.status}
                    </span>
                  </MetaCard>
                )}

                {formattedFee && (
                  <MetaCard icon={Tag} label="Registration Fee">
                    {formattedFee}
                  </MetaCard>
                )}

                {event.registration?.deadline && (
                  <MetaCard icon={Calendar} label="Registration Deadline">
                    {event.registration.deadline}
                  </MetaCard>
                )}
              </div>

              {/* Description & Sections */}
              <DetailSection content={event.description} />
              <DetailSection title="Why Join?" content={event.whyJoin} />
              <DetailSection title="Rules and Regulations" content={event.rules} />
              <DetailSection title="Info" content={event.info} />
            </div>
          </div>

          {/* Contacts Footer */}
          {event.contacts?.length > 0 && (
            <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-gray-700/60">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
                <div className="space-y-1.5 text-sm sm:text-base">
                  <h4 className="font-bold text-[#e879f9] mb-2">Contact</h4>
                  {event.contacts.map((person) => (
                    <div
                      key={person.name}
                      className="flex flex-wrap items-center gap-x-2 gap-y-1 text-gray-300"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#e879f9] shrink-0" />
                      <span className="font-medium text-white">{person.name}:</span>
                      {person.phone ? (
                        <a
                          href={`tel:${person.phone.trim()}`}
                          className="text-gray-300 hover:text-[#e879f9] transition-colors"
                        >
                          {person.phone.trim()}
                        </a>
                      ) : (
                        <span>N/A</span>
                      )}
                    </div>
                  ))}
                </div>
                <div className="text-xs sm:text-sm font-bold tracking-wider text-gray-400">
                  LOCUS_EVENTS
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventDescription;
