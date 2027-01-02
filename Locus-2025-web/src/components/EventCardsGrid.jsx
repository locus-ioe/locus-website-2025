import React, { useMemo } from "react";
import { Link } from "react-router-dom";

const normalizeStatus = (status) => (status || "").trim().toLowerCase();

const getStatusPriority = (status) => {
  const normalized = normalizeStatus(status);
  if (normalized === "opened" || normalized === "open") return 0;
  if (normalized === "upcoming" || normalized === "coming soon") return 1;
  if (normalized === "closed") return 2;
  return 3;
};

const parseEventDate = (dateString) => {
  if (!dateString) return Number.NaN;
  const trimmed = dateString.trim();
  // Ignore Bikram Sambat numeric dates (e.g. "2082-10-10") so JS Date doesn't treat them as year 2082 AD
  if (/^20[5-9]\d[-/]/.test(trimmed)) return Number.NaN;
  const cleanedDate = trimmed.replace(/(\d+)(st|nd|rd|th)/i, "$1");
  return new Date(cleanedDate).getTime();
};
const getEventStatus = (event) => {
  const manualStatus = event.event_type?.status;
  const now = Date.now();
  const start = parseEventDate(event.registration?.deadline_start);
  const end = parseEventDate(event.registration?.deadline_end);

  if (now < start) return "Coming Soon";

  if (!Number.isNaN(end)) {
    const deadline = new Date(end).setHours(23, 59, 59, 999); // open until end of that day
    return now <= deadline ? "Opened" : "Closed";
  }

  return manualStatus; // no usable deadline, so keep the status from your data
};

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

const getStatusBadgeClasses = (status) => {
  const normalized = normalizeStatus(status);
  if (
    normalized === "opened" ||
    normalized === "open" ||
    normalized === "coming soon" ||
    normalized === "upcoming"
  ) {
    return "bg-[#d946ef]/20 text-[#d946ef] border-[#d946ef]/40";
  }
  if (normalized === "active" || normalized === "ongoing") {
    return "bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/40";
  }
  return "bg-zinc-700/60 text-zinc-300 border-zinc-600/40";
};

/**
 * Shared grid component that sorts events (Opened/Open first, Closed last)
 * and renders event cards with status badges.
 */
const EventCardsGrid = ({ events = [], numEventsToShow = events.length, eventOrder = [] }) => {
  const eventsToDisplay = useMemo(() => {
  const withStatus = events.map((event) => ({
  ...event,
  event_type: { ...event.event_type, status: getEventStatus(event) },
}));

const sorted = withStatus.sort((a, b) => {
      const priorityA = getStatusPriority(a.event_type?.status);
      const priorityB = getStatusPriority(b.event_type?.status);

      if (priorityA !== priorityB) {
        return priorityA - priorityB;
      }

      // Keep Call for Projects first if it is ever closed.
      if (priorityA === 2) {
        const isImportantProjectA = (a.title || "").trim().toLowerCase() === "call for projects";
        const isImportantProjectB = (b.title || "").trim().toLowerCase() === "call for projects";
        if (isImportantProjectA !== isImportantProjectB) {
          return isImportantProjectA ? -1 : 1;
        }
      }

      const eventOrderA = eventOrder.indexOf((a.title || "").trim().toUpperCase());
      const eventOrderB = eventOrder.indexOf((b.title || "").trim().toUpperCase());
      if (eventOrderA !== -1 || eventOrderB !== -1) {
        if (eventOrderA === -1) return 1;
        if (eventOrderB === -1) return -1;
        if (eventOrderA !== eventOrderB) return eventOrderA - eventOrderB;
      }

      const timeA = parseEventDate(a.date_and_time?.start_date);
      const timeB = parseEventDate(b.date_and_time?.start_date);

      if (!Number.isNaN(timeA) && !Number.isNaN(timeB)) {
        return timeB - timeA;
      }
      return 0;
    });

    return sorted.slice(0, numEventsToShow);
  }, [events, numEventsToShow, eventOrder]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-12">
      {eventsToDisplay.map((event) => {
        const status = event.event_type?.status;
        const isClosed = normalizeStatus(status) === "closed";
        const CardWrapper = isClosed ? "div" : Link;
        const cardProps = isClosed ? {} : { to: `/event/${event.title}` };

        return (
          <CardWrapper
            key={`${event.id}-${event.title}`}
            {...cardProps}
            className={`group relative w-full mx-auto bg-gray-900 rounded-xl shadow-md overflow-hidden transform transition-all duration-300 hover:scale-[1.03] hover:shadow-xl ${isClosed ? "cursor-not-allowed" : ""
              }`}
          >
            <div className="aspect-w-5 aspect-h-6 bg-gray-900">
              <img
                src={getImageUrl(event.imgSrc)}
                alt={`Event ${event.title}`}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            {/* Gradient overlay at bottom to ensure badges and buttons are distinct from the photo */}
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none" />
            {/* Floating Buttons */}
            <div className="absolute bottom-3.5 left-3.5 right-3.5 flex justify-between items-center z-10 gap-2">
              {status && (
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md border shadow-sm ${getStatusBadgeClasses(
                    status
                  )}`}
                >
                  {status}
                </span>
              )}
              {!isClosed && normalizeStatus(status) !== "coming soon" && (
                <span className="ml-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-[#d946ef] hover:text-white bg-[#d946ef]/20 hover:bg-[#d946ef]/35 border border-[#d946ef]/40 hover:border-[#d946ef]/70 backdrop-blur-md shadow-sm transition-all duration-300 cursor-pointer">
                  <span>More</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-0.5 font-bold">
                    →
                  </span>
                </span>
              )}
            </div>
          </CardWrapper>
        );
      })}
    </div>
  );
};

export default EventCardsGrid;
