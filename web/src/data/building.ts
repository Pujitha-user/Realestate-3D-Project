export type Room = {
  name: string;
  widthM: number;
  depthM: number;
  x: number;
  y: number;
};

export type Apartment = {
  id: string;
  floor: number;
  type: string;
  areaSqft: number;
  beds: number;
  baths: number;
  balconies: number;
  status: "available" | "reserved" | "sold";
  rooms: Room[];
};

export type Floor = {
  level: number;
  name: string;
  apartments: Apartment[];
};

export type Tower = {
  id: string;
  name: string;
  floors: Floor[];
};

const apartmentLayouts: Record<number, Room[]> = {
  2: [
    { name: "Living + Dining", widthM: 6.2, depthM: 4.8, x: 0, y: 0 },
    { name: "Kitchen", widthM: 3.2, depthM: 2.8, x: 6.2, y: 0 },
    { name: "Bedroom 01", widthM: 4.1, depthM: 3.8, x: 0, y: 4.8 },
    { name: "Bedroom 02", widthM: 3.8, depthM: 3.6, x: 4.1, y: 4.8 },
  ],
  3: [
    { name: "Living + Dining", widthM: 6.4, depthM: 5.2, x: 0, y: 0 },
    { name: "Kitchen", widthM: 3.4, depthM: 3, x: 6.4, y: 0 },
    { name: "Bedroom 01", widthM: 4.2, depthM: 3.8, x: 0, y: 5.2 },
    { name: "Bedroom 02", widthM: 3.7, depthM: 3.7, x: 4.2, y: 5.2 },
    { name: "Bedroom 03", widthM: 3.5, depthM: 3.5, x: 7.9, y: 5.2 },
  ],
  4: [
    { name: "Living + Dining", widthM: 7, depthM: 5.5, x: 0, y: 0 },
    { name: "Kitchen", widthM: 3.8, depthM: 3.2, x: 7, y: 0 },
    { name: "Bedroom 01", widthM: 4.4, depthM: 4, x: 0, y: 5.5 },
    { name: "Bedroom 02", widthM: 4, depthM: 3.8, x: 4.4, y: 5.5 },
    { name: "Bedroom 03", widthM: 3.8, depthM: 3.8, x: 8.4, y: 5.5 },
    { name: "Bedroom 04", widthM: 3.6, depthM: 3.7, x: 12.2, y: 5.5 },
  ],
};

function createApartment(
  towerId: string,
  floor: number,
  position: number,
): Apartment {
  const isPenthouse = floor >= 19;
  const isCorner = position === 0 || position === 3;
  const beds = isPenthouse ? 4 : position === 1 ? 2 : 3;
  const type = isPenthouse
    ? "Penthouse"
    : isCorner
      ? "3 Bed Corner"
      : `${beds} Bed`;
  const areaSqft = isPenthouse
    ? 3150 + (floor - 19) * 180 + position * 65
    : beds === 2
      ? 1280 + floor * 7 + position * 24
      : isCorner
        ? 1860 + floor * 9 + position * 31
        : 1640 + floor * 8 + position * 28;
  const statusNumber = (floor * 3 + position + (towerId === "east" ? 1 : 0)) % 7;

  return {
    id: `${towerId}-${floor}-${position + 1}`,
    floor,
    type,
    areaSqft,
    beds,
    baths: beds === 2 ? 2 : beds === 4 ? 4 : 3,
    balconies: position === 1 ? 1 : 2,
    status:
      statusNumber === 0
        ? "reserved"
        : statusNumber === 1
          ? "sold"
          : "available",
    rooms: apartmentLayouts[beds].map((room) => ({ ...room })),
  };
}

function createTower(id: string, name: string): Tower {
  return {
    id,
    name,
    floors: Array.from({ length: 20 }, (_, index) => {
      const level = index + 1;
      return {
        level,
        name: level >= 19 ? `Sky residence ${level}` : `Level ${level}`,
        apartments: Array.from({ length: 4 }, (_, position) =>
          createApartment(id, level, position),
        ),
      };
    }),
  };
}

export const BUILDING: Tower[] = [
  createTower("west", "The West Tower"),
  createTower("east", "The East Tower"),
];
