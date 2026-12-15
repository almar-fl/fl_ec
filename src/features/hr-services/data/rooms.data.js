/**
 * rooms.data.js
 * ----------------------------------------------------------------------------
 * STATIC data for Room Booking: the bookable rooms.
 * Later this file is replaced by an API call in features/hr-services/services/.
 *
 * `color` is the room's color: top border of its card, dot in the schedule,
 * capacity badge and the highlight of the schedule row.
 *
 * TO CHANGE X, EDIT Y
 *   - Add a room          -> copy one object (id must be unique)
 *   - Room color          -> `color` (6-digit hex)
 *   - Amenities           -> `amenities` (card shows the first 3, then "+N";
 *                            see MAX_AMENITIES in RoomCard.jsx)
 * ----------------------------------------------------------------------------
 */

export const ROOMS = [
    {
        id: "sequoia",
        name: "Sequoia Boardroom",
        building: "Building A",
        floor: 5,
        capacity: 20,
        color: "#059669",
        amenities: ["Projector", "Video Conf", "Whiteboard", "Catering"],
    },
    {
        id: "cedar",
        name: "Cedar Meeting Room",
        building: "Building A",
        floor: 3,
        capacity: 10,
        color: "#3b82f6",
        amenities: ["TV Screen", "Video Conf", "Whiteboard"],
    },
    {
        id: "birch",
        name: "Birch Huddle Space",
        building: "Building B",
        floor: 2,
        capacity: 6,
        color: "#f59e0b",
        amenities: ["TV Screen", "Whiteboard"],
    },
    {
        id: "maple",
        name: "Maple Conference Suite",
        building: "Building B",
        floor: 1,
        capacity: 30,
        color: "#8b5cf6",
        amenities: ["Dual Projectors", "Video Conf", "Whiteboard", "Sound System"],
    },
    {
        id: "willow",
        name: "Willow Focus Room",
        building: "Building A",
        floor: 2,
        capacity: 4,
        color: "#ec4899",
        amenities: ["TV Screen"],
    },
    {
        id: "oak",
        name: "Oak Training Center",
        building: "Building C",
        floor: 1,
        capacity: 50,
        color: "#f97316",
        amenities: ["Projector", "Multiple Screens", "Video Conf", "Microphones", "Whiteboard"],
    },
];